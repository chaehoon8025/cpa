/* ===================================================
   Claude에게 질문 (2026-12-14 사용자 지시)
   - 계정 저장판(Claude 아티팩트)에서만 보임 — 홈페이지(GitHub Pages)엔 없음
     · mkartifact.py 가 이 컴포넌트를 앱 옆 별도 root(#ask-root)에 붙인다
     · claude.use("sample") 이 null 이면(권한 없음 · 일반 브라우저) 버튼 자체를 숨김
   - 오른쪽 아래 찾기(🔍) 버튼 바로 위 💬 버튼 → 아래에서 질문 창이 열림
   - 질문할 때 「지금 화면」(제목 · 보이는 부분 텍스트)을 같이 보냄 — 퀴즈 화면이면 문제 · 보기 · 해설이 자동으로 들어감
   - 대화는 창을 닫아도 유지, 「새 대화」로 비움 (새로고침하면 사라짐)
   =================================================== */
import React, { useEffect, useRef, useState } from "react";

const BG = "#171D24";
const LINE = "#2A3038";
const INK = "#EDE7D9";
const SUB = "#8A8F98";
const ACC = "#D9A75F";
const mono = "'IBM Plex Mono', ui-monospace, monospace";

const SYSTEM = `너는 한국 공인회계사(CPA) 1차 · 2차 시험을 준비하는 학생의 튜터야.
- 학생은 CPA 공부 앱(세법 · 상법 · 재무회계 · 경제학 · 재무관리 등)을 보면서 질문한다. 아래 [지금 화면]은 학생이 보고 있는 앱 화면의 텍스트다(표 · 수식이 깨져 있을 수 있음).
- 한국어로, 시험에 바로 쓰이게 짧고 정확하게 답해. 결론 먼저, 근거(법조문 · 기준서 문단 · 공식)는 확실할 때만 적어. 모르거나 개정 여부가 불확실하면 그렇다고 말해.
- 화면 내용과 다른 말을 할 때는 어느 쪽이 맞는지 이유를 들어 설명해.
- 계산 문제는 풀이 과정을 단계별로 보여줘.
- 형식 : 짧은 문단과 "- " 목록 위주, 강조는 **굵게**만. 표는 쓰지 마.`;

/* 지금 화면의 텍스트 : 맨 위(경로 · 제목) + 화면에 보이는 부분 앞뒤 */
function screenText() {
  const root = document.getElementById("root");
  if (!root) return "";
  const head = (root.innerText || "").slice(0, 400);
  const vh = window.innerHeight;
  const parts = [];
  const seen = new Set();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  let total = 0;
  while ((n = walker.nextNode())) {
    const t = n.nodeValue.replace(/\s+/g, " ").trim();
    if (!t) continue;
    const el = n.parentElement;
    if (!el || seen.has(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) continue;
    seen.add(el);
    const s = (el.innerText || t).replace(/[ \t]+/g, " ").trim();
    if (!s) continue;
    parts.push(s);
    total += s.length;
    if (total > 9000) break;
  }
  // 부모 · 자식 요소가 둘 다 잡힌 중복 줄 제거
  const out = [];
  for (const s of parts) if (!out.some((o) => o.includes(s))) out.push(s);
  return `${head}\n…\n${out.join("\n")}`.slice(0, 10000);
}

/* 답변 표시 : 이스케이프 후 **굵게** · 줄바꿈만 */
function esc(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function fmt(s) {
  return esc(s)
    .replace(/^#{1,4}\s*(.+)$/gm, "<b>$1</b>")
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/\n/g, "<br>");
}

export default function AskClaude() {
  const [sample, setSample] = useState(null);
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]); // {role, content(보낸 전체), show(화면 표시용)}
  const [q, setQ] = useState("");
  const [withScreen, setWithScreen] = useState(true);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const abortRef = useRef(null);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const lastCtxRef = useRef("");

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        if (!window.claude || !window.claude.use) return;
        const s = await window.claude.use("sample");
        if (alive && s) setSample(() => s);
      } catch (e) {}
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [msgs, open]);
  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  if (!sample) return null;

  const send = async () => {
    const text = q.trim();
    if (!text || busy) return;
    setErr("");
    let content = text;
    if (withScreen) {
      const ctx = screenText();
      if (ctx && ctx !== lastCtxRef.current) {
        content = `[지금 화면]\n${ctx}\n\n[질문]\n${text}`;
        lastCtxRef.current = ctx;
      } else content = `[질문]\n${text}`;
    }
    const first = msgs.length === 0;
    const sentContent = first ? `${SYSTEM}\n\n${content}` : content;
    const next = [...msgs, { role: "user", content: sentContent, show: text, screen: withScreen }];
    setMsgs([...next, { role: "assistant", content: "", show: "" }]);
    setQ("");
    setBusy(true);
    const ac = new AbortController();
    abortRef.current = ac;
    try {
      const res = await sample(
        next.map((m) => ({ role: m.role, content: m.content })),
        {
          signal: ac.signal,
          cache: false,
          onText: ({ text: whole }) =>
            setMsgs((cur) => {
              const c = cur.slice();
              c[c.length - 1] = { role: "assistant", content: whole, show: whole };
              return c;
            }),
        }
      );
      setMsgs((cur) => {
        const c = cur.slice();
        c[c.length - 1] = { role: "assistant", content: res.text, show: res.text + (res.truncated ? "\n\n(답변이 길어서 잘렸어요)" : "") };
        return c;
      });
    } catch (e) {
      const code = e && e.code;
      if (code === "not_granted") {
        setSample(null);
        return;
      }
      const partial = e && e.text;
      setMsgs((cur) => {
        const c = cur.slice();
        if (partial) c[c.length - 1] = { role: "assistant", content: partial, show: partial };
        else c.pop(), c.pop();
        return c;
      });
      if (!partial) setQ(text);
      setErr(code === "rate_limited" ? "질문이 너무 많아요. 잠시 후 다시 해주세요." : ac.signal.aborted ? "" : "답변을 받지 못했어요. 다시 시도해 주세요.");
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  const reset = () => {
    if (abortRef.current) abortRef.current.abort();
    setMsgs([]);
    setErr("");
    lastCtxRef.current = "";
  };

  const btnBase = { cursor: "pointer", borderRadius: 6, fontSize: 13, minHeight: 36, padding: "0 12px" };

  if (!open)
    return (
      <button
        onClick={() => setOpen(true)}
        aria-label="Claude에게 질문"
        style={{
          position: "fixed",
          right: 16,
          bottom: "calc(72px + env(safe-area-inset-bottom))",
          width: 46,
          height: 46,
          borderRadius: "50%",
          cursor: "pointer",
          background: BG,
          border: `1px solid ${ACC}`,
          color: INK,
          fontSize: 18,
          zIndex: 55,
          boxShadow: "0 2px 10px rgba(0,0,0,0.4)",
        }}
      >
        💬
        {msgs.length > 0 && (
          <span style={{ position: "absolute", top: 2, right: 2, width: 9, height: 9, borderRadius: "50%", background: ACC }} />
        )}
      </button>
    );

  return (
    <div
      data-find-skip=""
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        height: "72vh",
        display: "flex",
        flexDirection: "column",
        background: "#12181F",
        borderTop: `1px solid ${ACC}`,
        zIndex: 60,
        fontFamily: "'Noto Sans KR', system-ui, sans-serif",
      }}
    >
      <style>{`#ask-root, #ask-root * { box-sizing: border-box; min-width: 0; }`}</style>
      <div style={{ width: "100%", maxWidth: 900, margin: "0 auto", padding: "10px 12px 0", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: mono, fontSize: 11.5, color: ACC, flex: 1 }}>Claude에게 질문</span>
        {msgs.length > 0 && (
          <button onClick={reset} style={{ ...btnBase, background: "transparent", border: `1px solid ${LINE}`, color: "#C7C2B4" }}>
            새 대화
          </button>
        )}
        <button
          onClick={() => setOpen(false)}
          aria-label="닫기"
          style={{ cursor: "pointer", background: "transparent", border: `1px solid ${LINE}`, borderRadius: 4, color: "#C7C2B4", fontSize: 13, width: 36, height: 36 }}
        >
          ✕
        </button>
      </div>

      <div ref={listRef} style={{ flex: 1, overflowY: "auto", width: "100%", maxWidth: 900, margin: "0 auto", padding: "10px 12px" }}>
        {msgs.length === 0 && (
          <div style={{ color: SUB, fontSize: 13.5, lineHeight: 1.7, padding: "8px 2px" }}>
            지금 보고 있는 화면 내용을 같이 보내서 물어봐요.
            <br />예 : 「이 문제 왜 ②번이야?」 · 「이거 소득세랑 뭐가 달라?」 · 「계산 과정 다시 보여줘」
          </div>
        )}
        {msgs.map((m, i) =>
          m.role === "user" ? (
            <div key={i} style={{ display: "flex", justifyContent: "flex-end", margin: "8px 0" }}>
              <div style={{ maxWidth: "85%", background: "#24303C", color: INK, borderRadius: 10, padding: "8px 12px", fontSize: 14.5, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                {m.show}
                {m.screen && <div style={{ fontSize: 11, color: SUB, marginTop: 3 }}>+ 지금 화면</div>}
              </div>
            </div>
          ) : (
            <div key={i} style={{ margin: "8px 0", color: INK, fontSize: 14.5, lineHeight: 1.75 }}>
              {m.show ? <span dangerouslySetInnerHTML={{ __html: fmt(m.show) }} /> : <span style={{ color: SUB }}>생각하는 중…</span>}
            </div>
          )
        )}
        {err && <div style={{ color: "#E07A6A", fontSize: 13, margin: "6px 0" }}>{err}</div>}
      </div>

      <div style={{ width: "100%", maxWidth: 900, margin: "0 auto", padding: "8px 12px calc(10px + env(safe-area-inset-bottom))", borderTop: `1px solid ${LINE}` }}>
        <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: SUB, marginBottom: 6, cursor: "pointer" }}>
          <input type="checkbox" checked={withScreen} onChange={(e) => setWithScreen(e.target.checked)} style={{ width: 16, height: 16 }} />
          지금 화면 내용 같이 보내기
        </label>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
          <textarea
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send();
              }
            }}
            rows={2}
            placeholder="질문을 입력하세요"
            style={{
              flex: 1,
              resize: "none",
              background: BG,
              color: INK,
              border: `1px solid ${LINE}`,
              borderRadius: 8,
              padding: "9px 10px",
              fontSize: 16,
              lineHeight: 1.45,
              fontFamily: "inherit",
            }}
          />
          {busy ? (
            <button onClick={() => abortRef.current && abortRef.current.abort()} style={{ ...btnBase, minHeight: 44, background: "transparent", border: `1px solid ${ACC}`, color: ACC }}>
              멈춤
            </button>
          ) : (
            <button
              onClick={send}
              disabled={!q.trim()}
              style={{ ...btnBase, minHeight: 44, background: q.trim() ? ACC : "#3A4048", border: 0, color: "#12181F", fontWeight: 700 }}
            >
              보내기
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
