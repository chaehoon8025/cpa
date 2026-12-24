import React, { useState, useEffect, useRef } from "react";
import { pageWrap, inner, divider, mono, serif, Breadcrumb, SUBJECT_COLOR } from "./common.jsx";

/* ===================================================
   챕터 퀴즈 — 반복학습 (2026-12-08)
   - 데이터 : quiz_*.js 의 { "법인세-10": { S: {구역키: 이름}, Q: [[구역, 문제, [선지], 정답idx, 해설], ...] } }
   - 2번 연속 맞히면 「외움」, 틀리면 2~3문제 뒤에 다시 나옴
   - 진행 상황 : window.storage (홈페이지에서는 이 기기 브라우저)
=================================================== */
const OK = "#5DBB6A";
const NG = "#E07070";
const HLQ = "rgba(230, 200, 70, 0.32)";

const shuffle = (a) => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

const Html = ({ h, style }) => <span style={style} dangerouslySetInnerHTML={{ __html: h }} />;

function QuizScreen({ crumbItems, eyebrow, title, data, storageKey, accent }) {
  const ACC = accent || SUBJECT_COLOR["세무회계"];
  const { S, Q } = data;
  const fresh = (sec = "all") => ({ seen: {}, streak: {}, mastered: {}, sec, queue: [] });
  const [st, setSt] = useState(null);
  const [cur, setCur] = useState(null); // { i, order, picked }
  const timer = React.useRef(null);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const loaded = useRef(false);
  const available = typeof window !== "undefined" && window.storage && typeof window.storage.get === "function";

  // 진도는 문제 번호가 아니라 「문제 문장」 기준 ID로 저장 → 문제를 추가 · 정렬 · 선지 수정해도 진도 유지
  const ids = React.useMemo(() => {
    const cnt = {};
    return Q.map((q) => {
      const t = String(q[1]).replace(/<[^>]+>/g, "").replace(/\s+/g, "");
      let h = 5381;
      for (let k = 0; k < t.length; k++) h = ((h << 5) + h + t.charCodeAt(k)) | 0;
      const base = (h >>> 0).toString(36);
      cnt[base] = (cnt[base] || 0) + 1;
      return cnt[base] > 1 ? base + "_" + cnt[base] : base;
    });
  }, [Q]);
  const idx = React.useMemo(() => Object.fromEntries(ids.map((x, i) => [x, i])), [ids]);
  const mapKeys = (o, f) => {
    const r = {};
    Object.keys(o || {}).forEach((k) => {
      const v = f(k);
      if (v !== undefined && v !== null) r[v] = o[k];
    });
    return r;
  };
  const toSaved = (x) => ({
    v: 2,
    sec: x.sec,
    seen: mapKeys(x.seen, (i) => ids[i]),
    streak: mapKeys(x.streak, (i) => ids[i]),
    mastered: mapKeys(x.mastered, (i) => ids[i]),
    queue: (x.queue || []).map((i) => ids[i]).filter(Boolean),
  });
  const fromSaved = (x) => {
    if (x.v !== 2) return { ...fresh(), ...x }; // 예전 형식(번호 기준) → 그대로 읽고 다음 저장부터 ID 형식
    return {
      ...fresh(),
      sec: x.sec || "all",
      seen: mapKeys(x.seen, (k) => idx[k]),
      streak: mapKeys(x.streak, (k) => idx[k]),
      mastered: mapKeys(x.mastered, (k) => idx[k]),
      queue: (x.queue || []).map((k) => idx[k]).filter((i) => i !== undefined),
    };
  };

  const pool = (s) => Q.map((_, i) => i).filter((i) => s.sec === "all" || Q[i][0] === s.sec);
  const rebuild = (s) => ({ ...s, queue: shuffle(pool(s).filter((i) => !s.mastered[i])) });

  useEffect(() => {
    (async () => {
      let s = null;
      if (available) {
        try {
          const r = await window.storage.get(storageKey, false);
          if (r && r.value) s = JSON.parse(r.value);
        } catch (e) {}
      }
      s = s ? fromSaved(s) : fresh();
      if (s.sec !== "all" && !S[s.sec]) s.sec = "all";
      if (!s.queue || !s.queue.length || s.queue.some((i) => !Q[i])) s = rebuild(s);
      loaded.current = true;
      setSt(s);
    })();
  }, [storageKey]);

  useEffect(() => {
    if (!st || !loaded.current || !available) return;
    const t = setTimeout(() => {
      window.storage.set(storageKey, JSON.stringify(toSaved(st)), false).catch(() => {});
    }, 400);
    return () => clearTimeout(t);
  }, [st]);

  // 다음 문제 고르기
  useEffect(() => {
    if (!st || cur) return;
    let s = st;
    let q = s.queue.filter((i) => !s.mastered[i] && pool(s).includes(i));
    if (!q.length) {
      const left = pool(s).filter((i) => !s.mastered[i]);
      if (!left.length) return;
      q = shuffle(left);
    }
    if (q.length !== s.queue.length || q.some((x, k) => x !== s.queue[k])) {
      setSt({ ...s, queue: q });
      return;
    }
    setCur({ i: q[0], order: shuffle(Q[q[0]][2].map((_, k) => k)), picked: null });
  }, [st, cur]);

  if (!st) return null;

  const P = pool(st);
  const m = P.filter((i) => st.mastered[i]).length;
  const one = P.filter((i) => !st.mastered[i] && st.streak[i] > 0).length;
  const done = P.length > 0 && m === P.length;

  const answer = (o) => {
    if (!cur || cur.picked !== null) return;
    const i = cur.i;
    const ok = o === Q[i][3];
    const s = { ...st, seen: { ...st.seen }, streak: { ...st.streak }, mastered: { ...st.mastered }, queue: st.queue.slice(1) };
    s.seen[i] = (s.seen[i] || 0) + 1;
    if (ok) {
      s.streak[i] = (s.streak[i] || 0) + 1;
      if (s.streak[i] >= 2) s.mastered[i] = 1;
      else s.queue.splice(Math.min(s.queue.length, 6 + Math.floor(Math.random() * 4)), 0, i);
    } else {
      s.streak[i] = 0;
      s.queue.splice(Math.min(s.queue.length, 2 + Math.floor(Math.random() * 2)), 0, i);
    }
    setCur({ ...cur, picked: o });
    setSt(s);
    clearTimeout(timer.current);
  };
  const next = () => { clearTimeout(timer.current); setCur(null); };
  const pickSec = (k) => {
    setCur(null);
    setSt(rebuild({ ...st, sec: k }));
  };
  const resetSec = () => {
    const s = { ...st, streak: { ...st.streak }, mastered: { ...st.mastered } };
    P.forEach((i) => {
      delete s.mastered[i];
      delete s.streak[i];
    });
    setCur(null);
    setSt(rebuild(s));
  };

  const chip = (k, label) => {
    const on = st.sec === k;
    return (
      <button
        key={k}
        onClick={() => pickSec(k)}
        style={{
          cursor: "pointer",
          fontSize: 12.5,
          padding: "6px 11px",
          borderRadius: 16,
          border: `1px solid ${on ? ACC : "#2A3038"}`,
          background: on ? ACC : "#171D24",
          color: on ? "#12181F" : "#C7C2B4",
          fontWeight: on ? 700 : 400,
          minHeight: 34,
        }}
      >
        {label}
      </button>
    );
  };

  const q = cur && Q[cur.i];
  const ok = cur && cur.picked !== null && cur.picked === q[3];

  return (
    <div style={pageWrap}>
      <style>{`.qz mark{background:${HLQ};color:inherit;border-radius:2px;padding:0 2px}`}</style>
      <div style={inner} className="qz">
        <Breadcrumb items={crumbItems} />
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 8 }}>{eyebrow}</div>
          <h1 style={{ fontFamily: serif, fontSize: 24, fontWeight: 700, margin: 0 }}>{title}</h1>
          <div style={{ fontSize: 13, color: "#8A8F98", marginTop: 6 }}>
            하이라이트 위주 · 한 문제를 <b style={{ color: "#EDE7D9" }}>2번 연속</b> 맞혀야 「외움」, 틀리면 곧 다시 나와요
          </div>
          <div style={divider} />
        </div>

        <div style={{ height: 10, borderRadius: 6, background: "#2A3038", overflow: "hidden", display: "flex" }}>
          <i style={{ width: `${(m / Math.max(P.length, 1)) * 100}%`, background: OK }} />
          <i style={{ width: `${(one / Math.max(P.length, 1)) * 100}%`, background: ACC }} />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: 13, color: "#8A8F98", margin: "8px 0 14px" }}>
          <span>외움 <b style={{ color: "#EDE7D9" }}>{m}</b></span>
          <span>1번 맞힘 <b style={{ color: "#EDE7D9" }}>{one}</b></span>
          <span>남음 <b style={{ color: "#EDE7D9" }}>{P.length - m - one}</b></span>
          <span>전체 <b style={{ color: "#EDE7D9" }}>{P.length}</b>문항</span>
        </div>

        {Object.keys(S).length > 1 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
            {chip("all", "전체")}
            {Object.entries(S).map(([k, v]) => chip(k, v))}
          </div>
        )}

        {done ? (
          <div style={{ background: "#171D24", border: "1px solid #2A3038", borderLeft: `4px solid ${OK}`, borderRadius: 6, padding: "28px 18px", textAlign: "center" }}>
            <div style={{ fontFamily: serif, fontSize: 21, fontWeight: 700, marginBottom: 8 }}>이 범위는 다 외웠어요</div>
            <div style={{ fontSize: 13, color: "#8A8F98", marginBottom: 16 }}>다른 구역을 고르거나 처음부터 다시 돌려 보세요</div>
            <button onClick={resetSec} style={{ cursor: "pointer", background: ACC, color: "#12181F", border: 0, borderRadius: 6, padding: "10px 18px", fontWeight: 700, fontSize: 14 }}>
              이 범위 다시 풀기
            </button>
          </div>
        ) : q ? (
          <div onClick={cur.picked !== null ? next : undefined} style={{ cursor: cur.picked !== null ? "pointer" : "default", background: "#171D24", border: "1px solid #2A3038", borderLeft: `4px solid ${ACC}`, borderRadius: 6, padding: "16px 16px 14px" }}>
            <div style={{ fontSize: 12, color: ACC, marginBottom: 6 }}>
              {S[q[0]]}
              {st.streak[cur.i] && cur.picked === null ? " · 1번 맞힘" : ""}
              {!st.seen[cur.i] && cur.picked === null ? " · 처음" : ""}
            </div>
            <div style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.65, marginBottom: 12, color: "#EDE7D9" }}>
              <Html h={q[1]} />
            </div>
            {q[5] ? <div style={{ margin: "-2px 0 14px", maxWidth: 320 }}><Html h={q[5]} /></div> : null}
            <div style={{ display: "grid", gap: 8 }}>
              {cur.order.map((o, k) => {
                const picked = cur.picked !== null;
                const isAns = o === q[3];
                const bd = picked ? (isAns ? OK : o === cur.picked ? NG : "#2A3038") : "#2A3038";
                const bg = picked ? (isAns ? "rgba(93,187,106,.13)" : o === cur.picked ? "rgba(224,112,112,.13)" : "transparent") : "transparent";
                return (
                  <button
                    key={o}
                    onClick={(e) => { e.stopPropagation(); picked ? next() : answer(o); }}
                    style={{
                      textAlign: "left",
                      cursor: picked ? "default" : "pointer",
                      display: "flex",
                      gap: 10,
                      padding: "11px 13px",
                      borderRadius: 6,
                      border: `1px solid ${bd}`,
                      background: bg,
                      color: "#EDE7D9",
                      fontSize: 14,
                      lineHeight: 1.55,
                      minHeight: 44,
                    }}
                  >
                    <span style={{ color: "#8A8F98", flexShrink: 0 }}>{"①②③④⑤"[k]}</span>
                    <Html h={q[2][o]} />
                  </button>
                );
              })}
            </div>
            {cur.picked !== null && (
              <>
                <div style={{ marginTop: 12, padding: "11px 13px", borderRadius: 6, background: "rgba(138,90,43,.14)", fontSize: 13.5, lineHeight: 1.7, color: "#C7C2B4" }}>
                  <b style={{ color: ok ? OK : NG }}>{ok ? (st.mastered[cur.i] ? "정답 — 외움!" : "정답 — 한 번 더 나와요") : "오답 — 곧 다시 나와요"}</b>
                  <br />
                  <Html h={q[4]} />
                </div>
                <div style={{ textAlign: "right", marginTop: 10, fontSize: 12, color: "#8A8F98" }}>
                  화면을 누르면 다음 문제
                </div>
              </>
            )}
          </div>
        ) : null}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 18, gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontFamily: mono, fontSize: 11, color: "#5B6470" }}>{available ? (window.__CPA_SYNC ? "진행 상황은 계정에 저장돼요" : "진행 상황은 이 기기에 저장돼요") : "이 미리보기에서는 저장 안 됨"}</span>
          <button
            onClick={() => {
              setCur(null);
              setSt(rebuild(fresh(st.sec)));
            }}
            style={{ cursor: "pointer", background: "transparent", border: "1px solid #2A3038", borderRadius: 6, color: "#8A8F98", fontSize: 12.5, padding: "7px 12px" }}
          >
            처음부터 다시
          </button>
        </div>
      </div>
    </div>
  );
}

/** 챕터 목록 줄 오른쪽에 붙는 퀴즈 버튼 */
function QuizButton({ onClick, accent, count }) {
  const ACC = accent || SUBJECT_COLOR["세무회계"];
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label="퀴즈"
      style={{
        cursor: "pointer",
        flexShrink: 0,
        alignSelf: "stretch",
        minWidth: 62,
        padding: "0 12px",
        background: "#171D24",
        border: "none",
        borderLeft: "1px solid #22282F",
        color: ACC,
        fontFamily: mono,
        fontSize: 12,
        fontWeight: 700,
      }}
    >
      퀴즈
      {count ? <div style={{ fontSize: 10, fontWeight: 400, color: "#5B6470" }}>{count}문항</div> : null}
    </button>
  );
}

export { QuizScreen, QuizButton };
