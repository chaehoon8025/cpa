import React, { useState, useEffect } from "react";
import {
  SUBJECT_COLOR,
  CHAPTER_WORKSHEETS,
  pageWrap,
  inner,
  divider,
  box,
  mono,
  serif,
  frameTh,
  frameTd,
  frameTdLabel,
  Breadcrumb,
  K,
  VK,
  Mn,
  CRITICAL_COLOR,
  CONNECTOR_COLOR,
  MNEMONIC_BG,
  ContentBox,
  NotesSection,
  FrameHeader,
  Hl,
  U,
  OX,
  HL_GREEN,
  HL_BLUE,
  HL_YELLOW,
  HL_PINK,
  UL_GREEN,
  UL_BLUE,
  UL_RED,
  UL_BLACK,
  FrameBox,
  hasFrameBox,
} from "./common.jsx";

/* ===================================================
   경제학 - 대분류(미시/거시) / Part / 챕터 구조
=================================================== */
const MICRO_ECONOMICS_PARTS = [
  { part: "Part 1", title: "수요 · 공급의 이론", chapters: ["경제학의 기초", "수요 · 공급의 원리", "수요 · 공급의 탄력성", "수요 · 공급이론의 응용"] },
  {
    part: "Part 2",
    title: "소비자이론",
    chapters: ["한계효용이론", "무차별곡선이론", "현시선호이론", "소비자이론의 응용", "불확실성하의 소비자선택(기대효용이론)"],
  },
  { part: "Part 3", title: "생산자이론", chapters: ["생산이론", "비용이론"] },
  { part: "Part 4", title: "시장이론", chapters: ["완전경쟁시장", "독점시장", "독점적 경쟁시장", "과점시장", "게임이론"] },
  { part: "Part 5", title: "생산요소시장과 소득분배이론", chapters: ["생산요소시장", "기능별 소득분배이론", "계층별 소득분배이론"] },
  {
    part: "Part 6",
    title: "일반균형과 후생경제학",
    chapters: ["일반균형과 파레토 효율성", "후생경제학", "시장실패", "공공선택이론", "정보경제학과 행동경제학"],
  },
];

const MACRO_ECONOMICS_PARTS = [
  {
    part: "Part 1",
    title: "국민소득결정이론",
    chapters: ["거시경제의 순환과 국민소득", "고전학파의 국민소득결정이론", "케인즈의 국민소득결정이론"],
  },
  {
    part: "Part 2",
    title: "소비함수와 투자함수",
    chapters: ["소비함수론", "투자함수론"],
  },
  {
    part: "Part 3",
    title: "화폐금융론",
    chapters: ["금융제도와 화폐공급", "화폐수요와 금융정책"],
  },
  {
    part: "Part 4",
    title: "총수요·총공급이론",
    chapters: ["IS-LM 모형", "재정정책과 금융정책", "총수요·총공급"],
  },
  {
    part: "Part 5",
    title: "인플레이션과 실업",
    chapters: ["물가와 인플레이션", "노동시장과 실업", "필립스곡선과 스태그플레이션"],
  },
  {
    part: "Part 6",
    title: "거시경제학파와 안정화정책",
    chapters: ["각 학파 모형의 주요내용", "새고전학파·새케인즈학파", "안정화정책과 관련된 논쟁"],
  },
  {
    part: "Part 7",
    title: "경기변동과 경제성장",
    chapters: ["경기변동론", "경제성장론"],
  },
  {
    part: "Part 8",
    title: "국제무역론",
    chapters: ["국제무역이론", "무역정책론"],
  },
  {
    part: "Part 9",
    title: "국제금융론",
    chapters: ["환율, 환율결정이론, 환율제도", "국제수지론"],
  },
];

const ECONOMICS_CATEGORIES = {
  미시경제: MICRO_ECONOMICS_PARTS,
  거시경제: MACRO_ECONOMICS_PARTS,
};

/* ===================================================
   화면: 경제학 챕터 목록 (미시경제/거시경제 탭 + Part별 그룹)
=================================================== */
/* 경제학 주요문제 한 달 문제풀이 계획 (2026-12-22 ~ 2027-01-20, 짜집기 PDF 「k번째」 기준) */
const ECON_PLAN = [["2026-12-22", "화", "미시1장 · 미시2장 · 미시3장", "32"], ["2026-12-23", "수", "미시4장 · 미시5장 · 미시6장 1~8번째", "35"], ["2026-12-24", "목", "미시6장 9~41번째", "33"], ["2026-12-25", "금", "미시6장 42~57번째 · 미시7장 · 미시8장 1~9번째", "34"], ["2026-12-26", "토", "미시8장 10~19번째 · 미시9장 · 미시10장 1~13번째", "33"], ["2026-12-27", "일", "미시10장 14~19번째 · 미시11장", "31"], ["2026-12-28", "월", "주간 복습 — 이번 주 ★ 표시 · 틀린 문제 재풀이", "—"], ["2026-12-29", "화", "미시12장 · 미시13장 1~15번째", "36"], ["2026-12-30", "수", "미시13장 16~38번째 · 거시1장 1~10번째", "33"], ["2026-12-31", "목", "거시1장 11~15번째 · 거시2장 · 거시3장 · 미시14장", "35"], ["2027-01-01", "금", "미시15장 · 미시16장", "35"], ["2027-01-02", "토", "거시6장 · 거시7장 · 거시8장 1~11번째", "31"], ["2027-01-03", "일", "거시8장 12~19번째 · 거시9장 · 거시10장 1~14번째", "33"], ["2027-01-04", "월", "주간 복습 — 이번 주 ★ 표시 · 틀린 문제 재풀이", "—"], ["2027-01-05", "화", "거시10장 15~34번째 · 미시17장 1~13번째", "33"], ["2027-01-06", "수", "미시17장 14~21번째 · 미시18장 · 미시19장 · 거시11장 1~17번째", "34"], ["2027-01-07", "목", "거시11장 18~32번째 · 거시12장", "32"], ["2027-01-08", "금", "거시13장 · 거시14장 1~7번째", "35"], ["2027-01-09", "토", "거시14장 8~24번째 · 미시20장 1~16번째", "33"], ["2027-01-10", "일", "미시20장 17~22번째 · 미시21장 · 미시22장 1~20번째", "34"], ["2027-01-11", "월", "주간 복습 — 이번 주 ★ 표시 · 틀린 문제 재풀이", "—"], ["2027-01-12", "화", "미시22장 21~37번째 · 미시24장", "33"], ["2027-01-13", "수", "거시15장 · 거시16장 · 거시17장 · 거시18장", "30"], ["2027-01-14", "목", "거시19장 · 거시20장 1~26번째", "37"], ["2027-01-15", "금", "거시20장 27~42번째 · 거시21장 1~17번째", "33"], ["2027-01-16", "토", "거시21장 18~32번째 · 거시22장 1~19번째", "34"], ["2027-01-17", "일", "거시22장 20~29번째 · 거시23장", "33"], ["2027-01-18", "월", "주간 복습 — 이번 주 ★ 표시 · 틀린 문제 재풀이", "—"], ["2027-01-19", "화", "최종 복습 — 전체 ★ 문제 · 3분 넘게 쓰고 틀린 문제 재풀이", "—"], ["2027-01-20", "수", "최종 복습 — 오답 2회차 · 앱 퀴즈 전체 돌리기", "—"]];
function EconPlan({ accent, defaultOpen = false }) {
  const KEY = "econ-plan-2612";
  const [open, setOpen] = useState(defaultOpen);
  const [done, setDone] = useState({});
  const ok = typeof window !== "undefined" && window.storage && typeof window.storage.get === "function";
  useEffect(() => {
    if (!ok) return;
    (async () => {
      try {
        const r = await window.storage.get(KEY, false);
        if (r && r.value) setDone(JSON.parse(r.value));
      } catch (e) {}
    })();
  }, []);
  const toggle = (d) => {
    const next = { ...done, [d]: !done[d] };
    setDone(next);
    if (ok) window.storage.set(KEY, JSON.stringify(next), false).catch(() => {});
  };
  const t = new Date();
  const today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  const todayRow = ECON_PLAN.find((r) => r[0] === today);
  const isNum = (c) => /^\d+$/.test(c);
  const solved = ECON_PLAN.filter((r) => done[r[0]] && isNum(r[3])).reduce((a, r) => a + Number(r[3]), 0);
  const td = { padding: "7px 8px", fontSize: 13, color: "#EDE7D9", borderBottom: "1px solid #22282F", verticalAlign: "top" };
  return (
    <div style={{ border: `1px solid ${accent}`, borderRadius: 4, background: "#151B22", marginBottom: 20 }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{ width: "100%", textAlign: "left", cursor: "pointer", background: "transparent", border: "none", padding: "12px 14px", color: "#EDE7D9" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14.5, fontWeight: 700, flexWrap: "wrap" }}>
          <span style={{ color: accent, fontFamily: mono, width: 12 }}>{open ? "▾" : "▸"}</span>
          한 달 문제풀이 계획표
          <span style={{ fontSize: 12, color: "#8A8F98", fontWeight: 400 }}>12/22 ~ 1/20 · 주요문제 802 · 완료 {solved}문제</span>
        </div>
        {todayRow && (
          <div style={{ fontSize: 13, color: "#C7C2B4", marginTop: 6, paddingLeft: 20 }}>
            오늘 <b style={{ color: "#9BD08A" }}>{todayRow[2]}</b>
            {isNum(todayRow[3]) && ` (${todayRow[3]}문제)`}
            {done[today] && <span style={{ color: "#7DBB6A" }}> ✓ 완료</span>}
          </div>
        )}
      </button>
      {open && (
        <div style={{ padding: "0 14px 14px" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 520 }}>
              <tbody>
                {ECON_PLAN.map(([d, w, s, c]) => {
                  const rev = s.includes("복습");
                  const isToday = d === today;
                  return (
                    <tr key={d} style={{ background: isToday ? "rgba(125,187,106,0.10)" : "transparent", opacity: done[d] ? 0.5 : 1 }}>
                      <td style={{ ...td, width: 28 }}>
                        <input type="checkbox" checked={!!done[d]} onChange={() => toggle(d)} style={{ cursor: "pointer" }} />
                      </td>
                      <td style={{ ...td, whiteSpace: "nowrap", color: isToday ? "#9BD08A" : "#8A8F98", fontFamily: mono, fontSize: 12.5 }}>
                        {d.slice(5).replace("-", "/")} {w}
                      </td>
                      <td style={{ ...td, color: rev ? "#E0A050" : "#EDE7D9", fontWeight: rev ? 700 : 400, textDecoration: done[d] ? "line-through" : "none" }}>{s}</td>
                      <td style={{ ...td, textAlign: "right", whiteSpace: "nowrap", color: "#8A8F98" }}>{isNum(c) ? `${c}문제` : ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: 12.5, color: "#8A8F98", lineHeight: 1.8, marginTop: 10 }}>
            · 「k~m번째」 = 짜집기 PDF 위 「전체 N문제 중 k번째」 기준 · 미시 23장은 주요문제 리스트에 없음 · 거시 Part 2(4장 소비함수 · 5장 투자함수)는 버림
            <br />· 문제당 약 90초 — 넘으면 ★ 치고 넘어가기 · ★ 문제와 3분 넘게 쓰고 틀린 문제는 월요일 복습에서 다시
            <br />· 미시 1~9장 · 거시 1~2장은 풀기 전에 앱 주요문제 OX 퀴즈 먼저 · 밀리면 그 주 월요일 복습일에 채우기
          </div>
        </div>
      )}
    </div>
  );
}

function EconomicsChapterScreen({ onHome, onOpen, search, quiz = {}, onQuiz, QuizButton }) {
  const [tab, setTab] = useState("미시경제");
  const ACCENT = SUBJECT_COLOR["경제학"];
  const parts = ECONOMICS_CATEGORIES[tab];

  // 연속 챕터 번호 계산 (Part 구분과 무관하게 1부터)
  let running = 0;

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={[{ label: "홈", onClick: onHome }, { label: "경제학" }]} />
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 8 }}>
            ACCT 401 · 경제학
          </div>
          <h1 style={{ fontFamily: serif, fontSize: 30, fontWeight: 700, margin: 0 }}>챕터를 선택하세요</h1>
          <div style={divider} />
        </div>

        {search}

        <EconPlan accent={ACCENT} />

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {Object.keys(ECONOMICS_CATEGORIES).map((t) => {
            const active = t === tab;
            const count = ECONOMICS_CATEGORIES[t].reduce((sum, p) => sum + p.chapters.length, 0);
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  cursor: "pointer",
                  padding: "10px 18px",
                  borderRadius: 4,
                  border: `1px solid ${active ? ACCENT : "#2A3038"}`,
                  background: active ? ACCENT : "#171D24",
                  color: active ? "#12181F" : "#8A8F98",
                  fontFamily: mono,
                  fontSize: 13,
                  fontWeight: active ? 700 : 400,
                }}
              >
                {t}
                <span style={{ marginLeft: 6, opacity: 0.7 }}>{count}</span>
              </button>
            );
          })}
        </div>

        {parts.length === 0 ? (
          <div style={{ ...box, padding: "18px 20px", fontFamily: mono, fontSize: 13, color: "#8A8F98" }}>
            챕터 목록은 아직 준비 중입니다
          </div>
        ) : (
          parts.map((p) => (
            <div key={p.part} style={{ marginBottom: 18 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                  marginBottom: 8,
                  paddingLeft: 2,
                }}
              >
                <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, letterSpacing: 1 }}>
                  {p.part.toUpperCase()}
                </span>
                <span style={{ fontFamily: serif, fontSize: 15, fontWeight: 700, color: "#EDE7D9" }}>
                  {p.title}
                </span>
              </div>
              <div style={{ border: "1px solid #2A3038", borderRadius: 4, overflow: "hidden" }}>
                {p.chapters.map((title, i) => {
                  running += 1;
                  const num = running;
                  const has = !!CHAPTER_WORKSHEETS[`${tab}-${num}`];
                  return (
                    <div key={num} style={{ display: "flex", alignItems: "stretch", background: "#171D24" }}>
                    <button
                                            onClick={() => onOpen({ category: tab, num, title })}
                      style={{
                        flex: 1,
                      minWidth: 0,
                        textAlign: "left",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                        padding: "13px 18px",
                        background: "#171D24",
                        borderTop: i === 0 ? "none" : "1px solid #22282F",
                        borderLeft: `4px solid ${has ? ACCENT : "transparent"}`,
                      }}
                    >
                      <span style={{ fontFamily: mono, fontSize: 13, color: has ? ACCENT : "#5B6470", width: 26, flexShrink: 0 }}>
                        {String(num).padStart(2, "0")}
                      </span>
                      <span style={{ fontSize: 14, color: "#C7C2B4", flex: 1 }}>{title}</span>
                      {has && <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT }}>{hasFrameBox(ECON_SUBSECTIONS[`${tab}-${num}`]) ? "틀 있음" : "내용 있음"}</span>}
                    </button>
                    {quiz[`${tab}-${num}`] && QuizButton && <QuizButton accent={ACCENT} count={quiz[`${tab}-${num}`].Q.length} onClick={() => onQuiz({ category: tab, num, title })} />}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


/* ===================================================
   경제학 (객관식 다이어트 미시편) — 공통 도우미 (2026-10-31)
=================================================== */
const E_ACC = "#5E7A2E";
const E_P = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.85, wordBreak: "keep-all" };
const E_NOTE = { fontSize: 12, color: "#8A8F98", lineHeight: 1.8, wordBreak: "keep-all" };
const E_TD = { ...frameTd, fontSize: 12.5, verticalAlign: "top", wordBreak: "keep-all", lineHeight: 1.8 };
const E_TDC = { ...E_TD, textAlign: "center", verticalAlign: "middle" };
const E_TH = { ...frameTh, fontSize: 11.5, textAlign: "center", wordBreak: "keep-all" };
const E_LAB = { ...frameTdLabel, fontSize: 12.5, textAlign: "center", verticalAlign: "middle", wordBreak: "keep-all" };
const E_TBL = { width: "100%", borderCollapse: "collapse" };
const E_SCROLL = { overflowX: "auto" };
const E_IND = { paddingLeft: 14 };
const E_BOX = {
  background: "#12181F",
  border: "1px solid #2A3038",
  borderRadius: 4,
  padding: "10px 14px",
  fontSize: 12.5,
  color: "#C7C2B4",
  lineHeight: 1.9,
  wordBreak: "keep-all",
};
const E_STAR = <span style={{ color: CRITICAL_COLOR, marginRight: 4 }}>★</span>;
const E_MATH = { fontFamily: "'Times New Roman', serif", fontStyle: "italic" };

/* 손글씨 메모 (보라) */
function EMe({ children }) {
  return <span style={{ color: CONNECTOR_COLOR, fontSize: 11.5 }}>{children}</span>;
}
/* 손글씨 동그라미 */
function ECirc({ children, c = "#6FA8C7" }) {
  return <span style={{ border: `1px solid ${c}`, borderRadius: 10, padding: "0 4px" }}>{children}</span>;
}
/* 이탤릭 수식 글자 */
function Ei({ children }) {
  return <span style={E_MATH}>{children}</span>;
}
/* 분수 */
function EFrac({ n, d }) {
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", margin: "0 3px" }}>
      <span style={{ borderBottom: "1px solid #C7C2B4", padding: "0 3px", lineHeight: 1.35 }}>{n}</span>
      <span style={{ padding: "0 3px", lineHeight: 1.35 }}>{d}</span>
    </span>
  );
}

/* 그래프 (고정 px, 데이터 좌표)
   items: {t:"line", pts:[[x,y],...], c, w, dash, label, lx, ly}
          {t:"fn", f:x=>y, from, to, c, w, dash}      — 곡선
          {t:"pt", x, y, open, label, dx, dy, c}
          {t:"txt", x, y, s, c, a, size}
          {t:"arrow", from:[x,y], to:[x,y], c}
          {t:"xt", x, s} / {t:"yt", y, s}              — 축 눈금 + 점선
          {t:"area", pts:[[x,y],...], c}               — 면적 */
let E_GID = 0;
function EG({ w = 250, h = 190, xM = 10, yM = 10, xl = "Q", yl = "P", items = [], title, ox = true, axisNeg }) {
  const ytl = Math.max(0, ...items.filter((it) => it.t === "yt").map((it) => String(it.s).length));
  const L = Math.max(30, ytl * 6.6 + 10), R = 18, T = 16, B = 26;
  const sx = (x) => L + (x / xM) * (w - L - R);
  const sy = (y) => h - B - (y / yM) * (h - B - T);
  const id = `eg${++E_GID}`;
  const out = [];
  items.forEach((it, i) => {
    const c = it.c || "#6FA8C7";
    if (it.t === "area") {
      out.push(<polygon key={i} points={it.pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")} fill={it.c || "rgba(111,168,199,0.25)"} stroke="none" />);
    } else if (it.t === "line" || it.t === "fn") {
      let pts = it.pts;
      if (it.t === "fn") {
        pts = [];
        const n = 60;
        for (let k = 0; k <= n; k++) {
          const x = it.from + ((it.to - it.from) * k) / n;
          pts.push([x, it.f(x)]);
        }
      }
      out.push(
        <polyline
          key={i}
          points={pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")}
          fill="none"
          stroke={c}
          strokeWidth={it.w || 2}
          strokeDasharray={it.dash ? "3 3" : undefined}
        />
      );
      if (it.label) {
        const [lx, ly] = pts[pts.length - 1];
        const X = sx(it.lx ?? lx) + 4;
        const tooR = X + String(it.label).length * 7 > w - 2;
        out.push(
          <text key={i + "l"} x={tooR ? X - 8 : X} y={sy(it.ly ?? ly) + (tooR ? -6 : 4)} textAnchor={tooR ? "end" : "start"} fill={c} fontSize="11" fontStyle="italic" fontFamily="serif">
            {it.label}
          </text>
        );
      }
    } else if (it.t === "pt") {
      out.push(
        <circle key={i} cx={sx(it.x)} cy={sy(it.y)} r="3.2" fill={it.open === false ? it.c || "#EDE7D9" : "#12181F"} stroke={it.c || "#EDE7D9"} strokeWidth="1.3" />
      );
      if (it.label)
        out.push(
          <text key={i + "l"} x={sx(it.x) + (it.dx ?? 5)} y={sy(it.y) + (it.dy ?? -5)} fill={it.c || "#EDE7D9"} fontSize="10.5" fontStyle="italic" fontFamily="serif">
            {it.label}
          </text>
        );
    } else if (it.t === "txt") {
      const tw = String(it.s).length * (it.size || 10.5) * 0.95;
      const tooR = !it.a && sx(it.x) + tw > w - 2;
      out.push(
        <text key={i} x={tooR ? w - 2 : sx(it.x)} y={sy(it.y)} fill={it.c || "#C7C2B4"} fontSize={it.size || 10.5} textAnchor={tooR ? "end" : it.a || "start"}>
          {it.s}
        </text>
      );
    } else if (it.t === "arrow") {
      out.push(
        <line key={i} x1={sx(it.from[0])} y1={sy(it.from[1])} x2={sx(it.to[0])} y2={sy(it.to[1])} stroke={it.c || "#EDE7D9"} strokeWidth="1.3" markerEnd={`url(#${id}a)`} />
      );
    } else if (it.t === "xt") {
      if (it.line !== false && it.y != null)
        out.push(<line key={i + "d"} x1={sx(it.x)} y1={sy(it.y)} x2={sx(it.x)} y2={sy(0)} stroke="#5B6470" strokeDasharray="2 3" />);
      out.push(
        <text key={i} x={sx(it.x)} y={h - B + 14} fill="#8A8F98" fontSize="10" textAnchor="middle" fontStyle="italic" fontFamily="serif">
          {it.s}
        </text>
      );
    } else if (it.t === "yt") {
      if (it.line !== false && it.x != null)
        out.push(<line key={i + "d"} x1={sx(0)} y1={sy(it.y)} x2={sx(it.x)} y2={sy(it.y)} stroke="#5B6470" strokeDasharray="2 3" />);
      out.push(
        <text key={i} x={L - 4} y={sy(it.y) + 3.5} fill="#8A8F98" fontSize="10" textAnchor="end" fontStyle="italic" fontFamily="serif">
          {it.s}
        </text>
      );
    }
  });
  return (
    <div style={{ display: "inline-block", textAlign: "center", verticalAlign: "top", margin: "4px 6px" }}>
      {title && <div style={{ fontSize: 11.5, color: "#6FA8C7", marginBottom: 2 }}>{title}</div>}
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block" }}>
        <defs>
          <marker id={`${id}a`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#EDE7D9" />
          </marker>
        </defs>
        <line x1={L} y1={T - 6} x2={L} y2={h - B} stroke="#8A8F98" strokeWidth="1.1" />
        <line x1={L} y1={h - B} x2={w - 6} y2={h - B} stroke="#8A8F98" strokeWidth="1.1" />
        <text x={L - 12} y={T} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif">{yl}</text>
        <text x={w - 3} y={h - 6} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif" textAnchor="end">{xl}</text>
        {ox && <text x={L - 12} y={h - 8} fill="#8A8F98" fontSize="10" fontStyle="italic" fontFamily="serif">O</text>}
        {out}
      </svg>
    </div>
  );
}
function EGRow({ children }) {
  return <div style={{ overflowX: "auto", textAlign: "center", whiteSpace: "nowrap", margin: "6px 0" }}>{children}</div>;
}

/* OX 문제 — 답은 빈칸 버튼을 누르면 가려진다 (2026-10-31) */
function EOX({ items }) {
  return (
    <div>
      {items.map(([q, a], i) => (
        <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", padding: "6px 0", borderBottom: "1px solid #22282F" }}>
          <b style={{ color: E_ACC, fontFamily: mono, fontSize: 12, flexShrink: 0, width: 22, paddingTop: 2 }}>{String(i + 1).padStart(2, "0")}</b>
          <div style={{ ...E_P, flex: 1 }}>{q}</div>
          <div style={{ flexShrink: 0, fontSize: 13, color: "#8A8F98", whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 4 }}>
            [ <OX>{a}</OX> ]
          </div>
        </div>
      ))}
    </div>
  );
}

/* ===================================================
   CH.01 경제학의 기초 (p.3~8)
=================================================== */
function EcBasicsContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const node = { border: "1px solid #2A3038", borderRadius: 4, padding: "6px 10px", background: "#1A2027", textAlign: "center", color: "#EDE7D9", fontSize: 12 };
  const cap = { fontSize: 11.5, color: "#8A8F98", textAlign: "center", margin: "4px 0" };
  const down = <div style={{ textAlign: "center", color: "#8A8F98" }}>↓</div>;
  const row3 = (l, c, r) => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 30px 1.1fr 30px 1fr", alignItems: "center", gap: 2 }}>
      <div style={node}>{l}</div>
      <div style={{ textAlign: "center", color: "#8A8F98" }}>←</div>
      <div style={node}>{c}</div>
      <div style={{ textAlign: "center", color: "#8A8F98" }}>→</div>
      <div style={node}>{r}</div>
    </div>
  );
  const one = (c) => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 30px 1.1fr 30px 1fr" }}>
      <div />
      <div />
      <div style={node}>{c}</div>
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="미시경제 · CH.01 경제학의 기초" title="경제학의 기초" />

        {/* 1 */}
        <ContentBox accent={ACCENT} label="1. 경제문제의 발생과 해결">
          <div style={E_SCROLL}>
            <div style={{ minWidth: 560 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr 1fr", alignItems: "start" }}>
                <div>
                  <div style={node}>
                    경제주체
                    <br />
                    (가계, 기업, 정부, 해외)
                  </div>
                  <div style={cap}>(무한한 욕망)</div>
                </div>
                <div style={{ textAlign: "center", color: "#8A8F98", paddingTop: 10 }}>───┬───</div>
                <div>
                  <div style={node}>
                    경제객체
                    <br />
                    (재화, 서비스, 자원)
                  </div>
                  <div style={cap}>
                    (<ECirc>상대적으로</ECirc> 희소한 자원)
                  </div>
                </div>
              </div>
              {down}
              {one("희소성의 원칙")}
              <div style={cap}>(경제문제의 발생원인)</div>
              {down}
              {row3(
                <>
                  3대 경제문제
                  <br />
                  (P. A. Samuelson)
                </>,
                "경제문제(선택의 문제)",
                "기회비용 vs. 매몰비용"
              )}
              <div style={cap}>(제한된 자원의 합리적 선택(choice)의 문제)</div>
              {down}
              {row3(
                "Pareto 최적화",
                <>
                  경제문제의 해결
                  <br />
                  (시장가격기구)
                </>,
                "일반균형(Walras균형)"
              )}
              <div style={cap}>(A. Smith의 보이지 않는 손)</div>
              {down}
              {one("시장실패")}
              {down}
              {one("정부의 시장개입")}
              {down}
              {one("정부실패")}
            </div>
          </div>
        </ContentBox>

        {/* 2 */}
        <ContentBox accent={ACCENT} label="2. 경제주체">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <tbody>
                <tr>
                  <td style={E_LAB} rowSpan={3}>가 계</td>
                  <td style={E_TDC} rowSpan={3}>효용극대화</td>
                  <td style={E_TDC}>
                    <Ei>X</Ei>, <Ei>Y</Ei>
                  </td>
                  <td style={E_TDC}>
                    <Ei>MRS</Ei>
                    <sub>
                      <Ei>XY</Ei>
                    </sub>{" "}
                    = <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} />
                  </td>
                </tr>
                <tr>
                  <td style={E_TDC}>여가, 소득</td>
                  <td style={E_TDC}>
                    <Ei>
                      MRS<sub>lM</sub> = w
                    </Ei>
                  </td>
                </tr>
                <tr>
                  <td style={E_TDC}>현재소비, 미래소비</td>
                  <td style={E_TDC}>
                    <Ei>
                      MRS<sub>C₁C₂</sub>
                    </Ei>{" "}
                    = (1 + <Ei>r</Ei>)
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB} rowSpan={2}>기 업</td>
                  <td style={E_TDC} rowSpan={2}>이윤극대화</td>
                  <td style={E_TDC}>생산물시장</td>
                  <td style={E_TDC}>
                    <Ei>MR = MC</Ei>
                  </td>
                </tr>
                <tr>
                  <td style={E_TDC}>요소시장</td>
                  <td style={E_TDC}>
                    <Ei>
                      MRP<sub>L</sub> = MFC<sub>L</sub>
                    </Ei>
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB} rowSpan={2}>정 부</td>
                  <td style={E_TDC} rowSpan={2}>사회후생극대화</td>
                  <td style={E_TDC}>효율성</td>
                  <td style={E_TDC}>파레토 효율성(효용가능경계)</td>
                </tr>
                <tr>
                  <td style={E_TDC}>공평성</td>
                  <td style={E_TDC}>사회후생함수(사회무차별곡선)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 3 */}
        <ContentBox accent={ACCENT} label="3. 경제객체">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <tbody>
                <tr>
                  <td style={E_LAB} rowSpan={2}>재 화</td>
                  <td style={E_TDC}>자유재</td>
                  <td style={E_TD}>비용을 지급하지 않고 얻을 수 있는 재화</td>
                  <td style={E_TDC}>경제행위의 대상이 아님</td>
                </tr>
                <tr>
                  <td style={E_TDC}>경제재</td>
                  <td style={E_TD}>비용을 지급해야만 얻을 수 있는 재화</td>
                  <td style={E_TDC} rowSpan={2}>경제행위의 대상</td>
                </tr>
                <tr>
                  <td style={E_LAB}>서비스</td>
                  <td style={E_TD} colSpan={2}>재화의 생산 · 교환 · 분배 · 소비와 관련된 무형의 행위</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 4 */}
        <ContentBox accent={ACCENT} label="4. 희소성의 법칙과 경제문제">
          <div style={E_P}>
            (1) <b>희소성의 법칙</b> : 인간의 재화와 용역에 대한 욕망은 무한한 반면 이러한 물질적 욕망을 충족시켜 줄 수 있는
            수단인 자원은 상대적으로 희소하다는 것
            <br />
            (2) <b>경제학의 출발점</b> : 자원의 희소성
            <br />
            (3) <b>경제학의 전개</b> : 합리적 선택(choice)의 문제
          </div>
        </ContentBox>

        {/* 5 */}
        <ContentBox accent={ACCENT} label="5. 경제원칙">
          <div style={E_P}>
            <span style={{ color: "#6FA8C7" }}>최소의 비용으로 최대의 효과를 얻는다는 것 (순편익 극대화)</span>
            <br />→ 동일한 만족을 위해 최소의 비용을 지불하거나, 주어진 비용으로 최대의 만족을 획득
            <br />
            &nbsp;&nbsp;&nbsp;‘자원배분의 경제적 효율성의 원리’ 또는 ‘경제적 합리주의’라고도 함
          </div>
        </ContentBox>

        {/* 6 */}
        <ContentBox accent={ACCENT} label="6. 기회비용(opportunity cost) vs. 매몰비용(sunk cost)">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 520 }}>
              <thead>
                <tr>
                  <th style={E_TH}>기회비용(opportunity cost)</th>
                  <th style={E_TH}>매몰비용(sunk cost)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_TD}>
                    포기한 것의 가치로 나타낸 선택한 것의 가치
                    <br />
                    (기회비용 = 포기한 기회로 나타낸 비용)
                  </td>
                  <td style={E_TD}>일단 지출이 확정되어서 더 이상 회수가 불가능한 비용</td>
                </tr>
                <tr>
                  <td style={E_TD}>합리적 의사결정 시 반드시 고려해야 하는 비용</td>
                  <td style={E_TD}>합리적 의사결정 시에 고려해서는 안 되는 비용</td>
                </tr>
                <tr>
                  <td style={E_TD}>경제적 비용은 모두 기회비용의 개념임</td>
                  <td style={E_TD}>경제학적 비용에서 제외됨</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 7 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              {E_STAR}7. 생산가능곡선(PPC : production possibility curve)
            </>
          }
        >
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 600 }}>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 120 }}>개 념</td>
                  <td style={E_TD} colSpan={2}>
                    경제내의 모든 생산요소를 가장 효율적으로 투입했을 때 생산가능한 생산물의 조합을 나타내는 곡선
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>일반적 형태</td>
                  <td style={E_TD}>
                    ① 우하향
                    <br />
                    &nbsp;&nbsp;− 자원의 희소성을 반영
                    <br />② 원점에 대하여 오목한 형태
                    <br />
                    &nbsp;&nbsp;− 기회비용체증(<Ei>MRT</Ei>체증)을 의미
                    <br />③ <Ei>A</Ei>점 : 비효율적인 생산점
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<Ei>B</Ei>, <Ei>C</Ei>점 : 효율적인 생산점
                    <br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<Ei>D</Ei>점 : 현재의 생산능력으로는 생산이 불가능한 점
                  </td>
                  <td style={{ ...E_TDC, width: 230 }}>
                    <EG
                      w={210}
                      h={170}
                      xl="X"
                      yl="Y"
                      items={[
                        { t: "fn", f: (x) => Math.sqrt(Math.max(0, 81 - x * x)), from: 0, to: 9 },
                        { t: "pt", x: 3, y: Math.sqrt(72), label: "B", dy: -7 },
                        { t: "pt", x: 7.5, y: Math.sqrt(81 - 56.25), label: "C" },
                        { t: "pt", x: 3.5, y: 4, label: "A" },
                        { t: "pt", x: 8, y: 8, label: "D", dx: -16 },
                      ]}
                    />
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>도 출</td>
                  <td style={E_TD} colSpan={2}>
                    생산의 계약곡선으로부터 도출 → 생산의 pareto효율 충족 (
                    <Ei>
                      MRTS<sup>X</sup>
                      <sub>LK</sub> = MRTS<sup>Y</sup>
                      <sub>LK</sub>
                    </Ei>
                    )
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>예외적인 형태</td>
                  <td style={E_TD} colSpan={2}>
                    • 우하향하는 직선의 형태 : 기회비용불변(<Ei>MRT</Ei>불변)을 의미
                    <br />• 우하향하면서 원점에 볼록한 형태 : 기회비용체감(<Ei>MRT</Ei>체감)을 의미
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    <Hl c={HL_YELLOW}>한계변환율</Hl>
                    <br />(
                    <Hl c={HL_YELLOW}>
                      <Ei>
                        MRT<sub>XY</sub>
                      </Ei>
                    </Hl>
                    )
                  </td>
                  <td style={E_TD} colSpan={2}>
                    •{" "}
                    <Ei>
                      MRT<sub>XY</sub>
                    </Ei>{" "}
                    = | <EFrac n={<Ei>ΔY</Ei>} d={<Ei>ΔX</Ei>} /> | ={" "}
                    <EFrac n={<Ei>MC<sub>X</sub></Ei>} d={<Ei>MC<sub>Y</sub></Ei>} /> = <Ei>PPC</Ei>의 접선의 기울기
                    <br />
                    &nbsp;&nbsp;= <Ei>X</Ei>재 한 단위의 추가생산을 위해 포기해야 하는 <Ei>Y</Ei>재의 수량
                    <br />
                    &nbsp;&nbsp;= (<Ei>Y</Ei>재로 표시한) <Ei>X</Ei>재 생산의 기회비용
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    <Ei>PCC</Ei>의 바깥쪽 이동요인
                    <br />
                    <EMe>┐ 비교</EMe>
                  </td>
                  <td style={E_TD} colSpan={2}>
                    • 잠재적 생산능력의 증가
                    <br />
                    &nbsp;&nbsp;① 기술진보 : 생산성향상, 과학기술발전
                    <br />
                    &nbsp;&nbsp;② 노동증가 : 인구증가, 교육수준향상, 경제활동참가율증가, 해외노동자유입
                    <br />
                    &nbsp;&nbsp;③ 자본증가 : 해외자본유입, 천연자원발견, 자본축적
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    <EMe>┘ 비교</EMe>
                    <br />
                    <Ei>PCC</Ei> 내부에서 <Ei>PCC</Ei> 곡선상으로의 이동
                  </td>
                  <td style={E_TD} colSpan={2}>
                    • 경제적 비효율성의 감소
                    <br />
                    &nbsp;&nbsp;유휴생산설비감소, 실업의 감소, 노동분쟁의 해결, 독점규제, 시장실패치유
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>기술진보</td>
                  <td style={E_TD} colSpan={2}>
                    <Ei>X</Ei>재 산업의 기술진보 → <Ei>X</Ei>재의 기회비용 감소(<Ei>Y</Ei>재의 기회비용 증가)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 10, color: CONNECTOR_COLOR, fontSize: 12.5, lineHeight: 2.4, borderLeft: `1px solid ${CONNECTOR_COLOR}`, paddingLeft: 10, marginLeft: 14 }}>
            <Ei>
              MRT<sup style={{ fontStyle: "normal" }}>한국</sup>
              <sub>XY</sub>
            </Ei>{" "}
            = 2 = <EFrac n={<Ei>MC<sub>X</sub></Ei>} d={<Ei>MC<sub>Y</sub></Ei>} /> = <EFrac n={<Ei>ΔY</Ei>} d={<Ei>ΔX</Ei>} />
            <br />
            <Ei>
              MRS<sup style={{ fontStyle: "normal" }}>철수</sup>
              <sub>XY</sub>
            </Ei>{" "}
            = 2 = <EFrac n={<Ei>MU<sub>X</sub></Ei>} d={<Ei>MU<sub>Y</sub></Ei>} /> = <EFrac n={<Ei>ΔY</Ei>} d={<Ei>ΔX</Ei>} />
            <br />
            <Ei>
              MRTS<sup style={{ fontStyle: "normal" }}>현대</sup>
              <sub>LK</sub>
            </Ei>{" "}
            = 2 = <EFrac n={<Ei>MP<sub>L</sub></Ei>} d={<Ei>MP<sub>K</sub></Ei>} /> = <EFrac n={<Ei>ΔK</Ei>} d={<Ei>ΔL</Ei>} />
          </div>
        </ContentBox>

        {/* 8 */}
        <ContentBox accent={ACCENT} label="8. 구성의 오류 vs. 인과의 오류">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 520 }}>
              <thead>
                <tr>
                  <th style={E_TH}>구성의 오류(fallacy of composition)</th>
                  <th style={E_TH}>인과의 오류(post hoc fallacy)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_TD}>
                    ① 부분적으로 타당한 사실을 전체적으로도 옳다고 과장되게 추론함에 따라 발생하는 오류
                    <br />② 절약의 역설
                    <br />③ 연역법(deduction) 사용 시 자주 발생
                  </td>
                  <td style={E_TD}>
                    ① 단순한 시간적 선후관계를 인과관계로 단정 지음으로 인해 발생하는 오류
                    <br />② “까마귀 날자 배 떨어진다”
                    <br />③ 귀납법(induction) 사용 시 주로 발생
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 9 */}
        <ContentBox accent={ACCENT} label="9. 유량 vs. 저량">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 480 }}>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 120 }}>유량(flow)</td>
                  <td style={E_TD}>
                    일정 기간에 걸쳐 측정된 변수
                    <br />
                    (예 수요, 공급, 투자, 수출, 수입, 국제수지, <Ei>GDP</Ei>)
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>저량(stock)</td>
                  <td style={E_TD}>
                    특정시점에서 측정된 변수
                    <br />
                    (예 통화량, 인구, 외환보유고, 재고, 국부)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 10 */}
        <ContentBox accent={ACCENT} label="10. 실증경제학 vs. 규범경제학 …… 가치판단의 유무에 따른 분류">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 520 }}>
              <thead>
                <tr>
                  <th style={E_TH}>실증경제학(positive economics)</th>
                  <th style={E_TH}>규범경제학(normative economics)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_TD}>가치판단의 개입 없이 객관적 인과관계만을 분석하는 분야(~이다)</td>
                  <td style={E_TD}>
                    주관적인 가치판단을 근거로 바람직한 경제상태를 설정하고 개선방법을 모색하는 분야(~이어야 한다)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 11 */}
        <ContentBox accent={ACCENT} label="11. OX 문제">
          <EOX
            items={[
              ["경제주체의 욕망에 비해 자원이 절대적으로 부족한 것을 희소성의 법칙이라고 한다.", "×"],
              ["희소성의 법칙 때문에 기회비용이 발생하며 기회비용은 선택을 위해 포기한 것의 가치로 측정되고 항상 0보다 크거나 같다.", "○"],
              ["결혼이나 데이트(date) 혹은 범죄행위도 경제행위이다.", "○"],
              ["생산가능곡선이 우하향하면 반드시 기회비용이 0보다 크다.", "○"],
              ["시장에서 값을 흥정하는 것은 경제적 효율성에 입각한 경제행위이다.", "○"],
              ["시간은 경제학적 의미의 자원이다.", "○"],
              ["시장의 균형은 이기심보다 이타심을 가정할 때 달성이 용이하다.", "×"],
              ["불우이웃을 돕는 것은 경제원칙에 어긋나는 일이다.", "×"],
              ["자본주의경제에서 노동은 자본이나 토지처럼 상품이다.", "○"],
              ["모든 사회구성원들이 가난을 면하더라도 그 사회에는 여전히 희소성의 법칙이 지배할 것이다.", "○"],
              ["「오늘 최고온도는 30℃다」는 실증적인 표현이고, 「이 장미꽃은 아름답다」는 규범적인 표현이다.", "○"],
              ["소득, 수요, 통화량, 국제수지, 저축, 인구, 재산 중에서 유량개념은 4개이다.", "○"],
              ["「소비의 크기는 소득의 크기에 의하여 결정된다」는 가설에서 소비는 종속변수, 소득은 독립변수이다.", "○"],
              ["경제이론과 경제사는 규범경제학에 속하고 경제정책론은 실증경제학에 속한다.", "×"],
              ["“까마귀 날자 배 떨어진다.”라는 속담은 구성의 오류를 나타낸다.", "×"],
              ["생산가능곡선상의 모든 점은 소비의 파레토효율성을 만족한다.", "×"],
              [<>한국의 <Ei>MRT<sub>XY</sub></Ei>가 미국의 <Ei>MRT<sub>XY</sub></Ei>보다 작다면 한국은 미국보다 <Ei>X</Ei>재 생산의 기회비용이 작다.</>, "○"],
              ["한 나라의 자연실업률이 감소하면 생산가능곡선은 바깥쪽으로 이동한다.", "○"],
              [<>독점기업에게 완벽한 한계비용가격설정(MC-Pricing)을 실시하면 <Ei>PPC</Ei> 내부에서 <Ei>PPC</Ei>곡선상으로 이동하게 된다.</>, "○"],
              [<><Ei>X</Ei>재 산업의 기술진보는 <Ei>Y</Ei>재 생산의 기회비용을 증가시킨다.</>, "○"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-ec1-basics" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.02 수요 · 공급의 원리 (p.17~24)
=================================================== */
const EC2_EYE = "미시경제 · CH.02 수요 · 공급의 원리";
const D_LINE = { t: "line", pts: [[1, 9], [8, 2]], label: "D" };

function Ec2DemandContent({ crumbItems }) {
  const ACCENT = E_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC2_EYE} title="Ⅰ. 수요" />

        {/* 1 */}
        <ContentBox accent={ACCENT} label="1. 수요(demand)">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={{ ...E_TH, width: 130 }}>구 분</th>
                  <th style={E_TH} colSpan={2}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_LAB}>수요의 개념</td>
                  <td style={E_TD} colSpan={2}>
                    일정기간 동안 소비자가 재화 · 서비스를 구매하고자 하는 욕구(계획)
                    <br />
                    (수요량 = 구체적인 수요의 크기 = 구매하고자 하는 수량)
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>수요의 특징</td>
                  <td style={E_TD} colSpan={2}>
                    ① 유량(flow) 개념
                    <br />② 사전적(ex ante) 개념 (구매계획, 욕구) → (수요량 ≠ 구매량)
                    <br />③ 능력(구매력)이 뒷받침된 개념 (유효수요)
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB} rowSpan={2}>수요함수</td>
                  <td style={E_TD}>일반적인 수요함수</td>
                  <td style={E_TD}>
                    <Ei>
                      Q<sup>D</sup> = f(P, M, P<sub>r</sub>, P<sup>e</sup>, …)
                    </Ei>
                  </td>
                </tr>
                <tr>
                  <td style={E_TD}>ceteris paribus 가정하의 수요함수</td>
                  <td style={E_TD}>
                    <Ei>
                      Q<sup>D</sup> = f(P)
                    </Ei>
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>수요곡선</td>
                  <td style={E_TDC} colSpan={2}>
                    <EG items={[D_LINE]} />
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>수요의 법칙</td>
                  <td style={E_TD} colSpan={2}>
                    가격(<Ei>P</Ei>)과 수요량(<Ei>Q<sup>D</sup></Ei>) 사이의 반비례 관계
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>수요의 법칙의 예외</td>
                  <td style={E_TD} colSpan={2}>기펜재, 베블렌효과</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2 */}
        <ContentBox accent={ACCENT} label="2. 수요량의 변화 vs. 수요의 변화">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={{ ...E_TH, width: 70 }}>구 분</th>
                  <th style={E_TH}>수요량의 변화</th>
                  <th style={E_TH}>수요의 변화</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_LAB}>의 미</td>
                  <td style={E_TDC}>
                    <EG
                      title="〈수요곡선상의 변화〉"
                      items={[
                        D_LINE,
                        { t: "pt", x: 2.5, y: 7.5, label: "a" },
                        { t: "pt", x: 6, y: 4, label: "b" },
                        { t: "arrow", from: [4, 7.6], to: [6, 5.6] },
                        { t: "txt", x: 5.2, y: 7.6, s: "수요량 증가" },
                        { t: "arrow", from: [5.2, 4.4], to: [3.2, 6.4] },
                        { t: "txt", x: 0.6, y: 4.6, s: "수요량 감소" },
                      ]}
                    />
                  </td>
                  <td style={E_TDC}>
                    <EG
                      title="〈수요곡선 자체의 변화〉"
                      items={[
                        { t: "line", pts: [[0.5, 6], [5, 1]], label: "D₂" },
                        { t: "line", pts: [[2.5, 9], [7, 3]], label: "D₀" },
                        { t: "line", pts: [[4.5, 10], [9.2, 4]], label: "D₁" },
                        { t: "arrow", from: [4.6, 7.4], to: [6.6, 7.4] },
                        { t: "txt", x: 4.4, y: 7.9, s: "수요증가" },
                        { t: "arrow", from: [4.6, 5.2], to: [2.8, 5.2] },
                        { t: "txt", x: 3.4, y: 4.2, s: "수요감소" },
                      ]}
                    />
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>원 인</td>
                  <td style={E_TD}>
                    가격(<Ei>P</Ei>)의 변화
                  </td>
                  <td style={E_TD}>가격 이외의 변화(소득, 관련재의 가격 등)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 3 */}
        <ContentBox accent={ACCENT} label="3. 수요량과 수요의 변화요인">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={E_TH} colSpan={2}>요 인</th>
                  <th style={E_TH}>영 향</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 70 }}>
                    수요량
                    <br />
                    변화
                    <br />
                    요인
                  </td>
                  <td style={{ ...E_LAB, width: 140 }}>
                    가격(<Ei>P</Ei>)
                  </td>
                  <td style={E_TD}>
                    • 수요량의 변화요인(수요곡선상의 변화요인)
                    <br />• 수요의 법칙 : 수요량(<Ei>Q</Ei>)은 가격(<Ei>P</Ei>)에 반비례함
                    <br />• 기펜재 : 수요량이 가격에 비례함(수요의 법칙의 예외)
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB} rowSpan={6}>
                    수요
                    <br />
                    변화
                    <br />
                    요인
                  </td>
                  <td style={E_LAB}>
                    소득(<Ei>M</Ei>)
                  </td>
                  <td style={E_TD}>
                    • 정상재(+) : 소득 증가 시 수요가 증가하는 재화
                    <br />• 열등재(−) : 소득 증가 시 수요가 감소하는 재화
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    관련재의 가격(
                    <Ei>
                      P<sub>r</sub>
                    </Ei>
                    )
                  </td>
                  <td style={E_TD}>
                    • 대체재(+) : 관련재의 가격 상승 시 수요가 증가하는 재화
                    <br />• 보완재(−) : 관련재의 가격 상승 시 수요가 감소하는 재화
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    미래의 가격변동에 대한 기대 · 예상(
                    <Ei>
                      P<sup>e</sup>
                    </Ei>
                    )
                  </td>
                  <td style={E_TD}>미래에 가격상승이 예상되면 현재의 수요는 증가</td>
                </tr>
                <tr>
                  <td style={E_LAB}>소득분배</td>
                  <td style={E_TD}>소득분배가 변하면 수요도 변화함</td>
                </tr>
                <tr>
                  <td style={E_LAB}>기호 · 선호</td>
                  <td style={E_TD}>기호 · 선호 증가 → 수요증가</td>
                </tr>
                <tr>
                  <td style={E_LAB}>인구(소비자수)</td>
                  <td style={E_TD}>소비자 수 증가 → 수요증가</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 4 */}
        <ContentBox accent={ACCENT} label="4. 개별수요곡선 vs. 시장수요곡선">
          <div style={{ ...E_NOTE, textAlign: "center", color: "#C7C2B4" }}>세로축 절편이 동일한 경우</div>
          <EGRow>
            <EG w={190} h={160} xM={16} yM={12} title="(a) 개인 A" items={[{ t: "line", pts: [[0, 10], [5, 0]], c: "#C7C2B4", label: "Dᴬ", lx: 3, ly: 4 }, { t: "yt", y: 10, s: "10" }, { t: "xt", x: 5, s: "5" }]} />
            <EG w={190} h={160} xM={16} yM={12} title="(b) 개인 B" items={[{ t: "line", pts: [[0, 10], [10, 0]], c: "#C7C2B4", label: "Dᴮ", lx: 6, ly: 4 }, { t: "yt", y: 10, s: "10" }, { t: "xt", x: 10, s: "10" }]} />
            <EG w={190} h={160} xM={16} yM={12} title="(c) 시장전체(A+B)" items={[{ t: "line", pts: [[0, 10], [15, 0]], label: "D시장", lx: 7, ly: 6.5 }, { t: "yt", y: 10, s: "10" }, { t: "xt", x: 15, s: "15" }]} />
          </EGRow>
          <div style={{ ...E_NOTE, textAlign: "center", color: "#C7C2B4", marginTop: 8 }}>세로축 절편이 상이한 경우</div>
          <EGRow>
            <EG w={190} h={160} xM={16} yM={12} title="(a) 개인 A" items={[{ t: "line", pts: [[0, 5], [10, 0]], c: "#C7C2B4", label: "Dᴬ", lx: 5, ly: 3.2 }, { t: "yt", y: 5, s: "5" }, { t: "xt", x: 10, s: "10" }]} />
            <EG w={190} h={160} xM={16} yM={12} title="(b) 개인 B" items={[{ t: "line", pts: [[0, 10], [5, 0]], c: "#C7C2B4", label: "Dᴮ", lx: 3, ly: 7 }, { t: "yt", y: 10, s: "10" }, { t: "yt", y: 5, s: "5" }, { t: "xt", x: 5, s: "5" }]} />
            <EG
              w={190}
              h={160}
              xM={16}
              yM={12}
              title="(c) 시장전체(A+B)"
              items={[
                { t: "line", pts: [[0, 5], [5, 0]], c: "#5B6470", w: 1, dash: true },
                { t: "line", pts: [[0, 5], [10, 0]], c: "#5B6470", w: 1, dash: true },
                { t: "line", pts: [[0, 10], [2.5, 5], [15, 0]], label: "D시장", lx: 7, ly: 4.5 },
                { t: "yt", y: 10, s: "10" },
                { t: "yt", y: 5, s: "5" },
                { t: "xt", x: 5, s: "5" },
                { t: "xt", x: 10, s: "10" },
                { t: "xt", x: 15, s: "15" },
              ]}
            />
          </EGRow>
          <div style={{ ...E_BOX, marginTop: 8 }}>
            ① 개별수요곡선의 수평(<Ei>Q</Ei>)의 합 = 시장수요곡선
            <br />② 시장수요곡선은 개별수요곡선 보다 반드시 더욱 완만한 형태(작은 기울기)
            <br />③ 예외적으로 공공재(public goods)의 시장수요곡선은 개별수요곡선의 수직(<Ei>P</Ei>)의 합(비경합성)
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-ec2-demand" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec2SupplyContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const S_LINE = { t: "line", pts: [[1, 1], [8, 8.5]], label: "S" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC2_EYE} title="Ⅱ. 공급" />

        {/* 1 */}
        <ContentBox accent={ACCENT} label="1. 공급(supply)">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 130 }}>개 념</td>
                  <td style={E_TD} colSpan={2}>
                    일정기간 동안 생산자가 재화 · 서비스를 판매하고자 하는 욕구(계획)
                    <br />
                    (공급량 = 구체적인 공급의 크기 = 판매하고자 하는 수량)
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>특 징</td>
                  <td style={E_TD} colSpan={2}>
                    ① 유량(flow) 개념
                    <br />② 사전적(ex ante) 개념 (공급계획, 욕구) → (공급량 ≠ 판매량)
                    <br />③ 능력(생산력)이 뒷받침된 개념
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB} rowSpan={2}>공급함수</td>
                  <td style={E_TD}>일반적인 공급함수</td>
                  <td style={E_TD}>
                    <Ei>Q<sup>S</sup> = f(P,</Ei> 기술수준, 요소가격, 경기전망, …<Ei>)</Ei>
                  </td>
                </tr>
                <tr>
                  <td style={E_TD}>ceteris paribus가정하의 공급함수</td>
                  <td style={E_TD}>
                    <Ei>
                      Q<sup>S</sup> = f(P)
                    </Ei>
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>공급곡선</td>
                  <td style={E_TDC} colSpan={2}>
                    <EG items={[S_LINE]} />
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>공급의 법칙</td>
                  <td style={E_TD} colSpan={2}>
                    가격(<Ei>P</Ei>)과 공급량(<Ei>Q<sup>S</sup></Ei>) 사이의 비례 관계
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>공급법칙의 예외</td>
                  <td style={E_TD} colSpan={2}>후방굴절노동공급곡선</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2 */}
        <ContentBox accent={ACCENT} label="2. 공급량의 변화와 공급의 변화">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={{ ...E_TH, width: 70 }}>구 분</th>
                  <th style={E_TH}>공급량의 변화</th>
                  <th style={E_TH}>공급의 변화</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_LAB}>의 미</td>
                  <td style={E_TDC}>
                    <EG
                      title="〈공급곡선상의 변화〉"
                      items={[
                        S_LINE,
                        { t: "pt", x: 2.5, y: 2.6, label: "a", dx: -10 },
                        { t: "pt", x: 6.5, y: 6.9, label: "b", dx: -10 },
                        { t: "arrow", from: [3, 5], to: [5, 7] },
                        { t: "txt", x: 0.3, y: 6, s: "공급량 증가" },
                        { t: "arrow", from: [6, 5], to: [4, 3] },
                        { t: "txt", x: 5, y: 3, s: "공급량 감소" },
                      ]}
                    />
                  </td>
                  <td style={E_TDC}>
                    <EG
                      title="〈공급곡선 자체의 변화〉"
                      items={[
                        { t: "line", pts: [[0.5, 3], [4.5, 9]], label: "S₂" },
                        { t: "line", pts: [[2.5, 1], [6.5, 8]], label: "S₀" },
                        { t: "line", pts: [[5.5, 1], [9.2, 7.5]], label: "S₁" },
                        { t: "arrow", from: [5.3, 5.6], to: [7, 5.6] },
                        { t: "txt", x: 5.4, y: 6.2, s: "공급증가" },
                        { t: "arrow", from: [4.8, 5.6], to: [3, 5.6] },
                        { t: "txt", x: 1.8, y: 4.6, s: "공급감소" },
                      ]}
                    />
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>원 인</td>
                  <td style={E_TD}>
                    가격(<Ei>P</Ei>)의 변화
                  </td>
                  <td style={E_TD}>가격 이외의 변화(기술진보, 임금인상 등)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 3 */}
        <ContentBox accent={ACCENT} label="3. 공급량과 공급의 변화요인">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={E_TH} colSpan={2}>요 인</th>
                  <th style={E_TH}>영 향</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 70 }}>
                    공급량
                    <br />
                    변화
                    <br />
                    요인
                  </td>
                  <td style={{ ...E_LAB, width: 140 }}>
                    가격(<Ei>P</Ei>)
                  </td>
                  <td style={E_TD}>
                    • 공급량의 변화요인(공급곡선상의 변화요인)
                    <br />• 공급의 법칙 : 공급량은 가격(<Ei>P</Ei>)에 비례함
                    <br />• 공급의 법칙의 예외 : 후방굴절노동공급곡선
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB} rowSpan={6}>
                    공급
                    <br />
                    변화
                    <br />
                    요인
                  </td>
                  <td style={E_LAB}>생산요소의 가격</td>
                  <td style={E_TD}>요소가격 상승 → 공급감소</td>
                </tr>
                <tr>
                  <td style={E_LAB}>관련상품의 가격</td>
                  <td style={E_TD}>
                    • 생산의 대체재(−) : 관련재 가격 상승 시 공급감소
                    <br />• 생산의 보완재(+) : 관련재 가격 상승 시 공급증가
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>기술수준</td>
                  <td style={E_TD}>기술진보 → 공급증가</td>
                </tr>
                <tr>
                  <td style={E_LAB}>기업의 목표</td>
                  <td style={E_TD}>이윤극대화 생산량 &lt; 매출액극대화 생산량</td>
                </tr>
                <tr>
                  <td style={E_LAB}>조 세</td>
                  <td style={E_TD}>조세부과 → 공급감소</td>
                </tr>
                <tr>
                  <td style={E_LAB}>미래의 가격변동에 대한 기대 · 예상</td>
                  <td style={E_TD}>미래에 가격상승이 예상되면 현재의 공급은 감소</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 4 */}
        <ContentBox accent={ACCENT} label="4. 개별공급곡선 vs. 시장공급곡선">
          <EGRow>
            <EG w={190} h={160} xM={14} yM={300} items={[{ t: "line", pts: [[1, 50], [6, 250]], c: "#C7C2B4", label: "Sᴬ" }, { t: "pt", x: 2.25, y: 100 }, { t: "pt", x: 5, y: 200 }, { t: "yt", y: 100, x: 2.25, s: "100" }, { t: "yt", y: 200, x: 5, s: "200" }, { t: "xt", x: 2.25, y: 100, s: "2" }, { t: "xt", x: 5, y: 200, s: "5" }]} />
            <EG w={190} h={160} xM={14} yM={300} items={[{ t: "line", pts: [[1.5, 50], [8, 220]], c: "#C7C2B4", label: "Sᴮ" }, { t: "pt", x: 3, y: 100 }, { t: "pt", x: 7, y: 200 }, { t: "yt", y: 100, x: 3, s: "100" }, { t: "yt", y: 200, x: 7, s: "200" }, { t: "xt", x: 3, y: 100, s: "3" }, { t: "xt", x: 7, y: 200, s: "7" }]} />
            <EG w={190} h={160} xM={14} yM={300} items={[{ t: "line", pts: [[2, 70], [13, 230]] }, { t: "txt", x: 6, y: 260, s: "S시장 = Sᴬ + Sᴮ", c: "#6FA8C7" }, { t: "pt", x: 5, y: 100 }, { t: "pt", x: 12, y: 200 }, { t: "yt", y: 100, x: 5, s: "100" }, { t: "yt", y: 200, x: 12, s: "200" }, { t: "xt", x: 5, y: 100, s: "5" }, { t: "xt", x: 12, y: 200, s: "12" }]} />
          </EGRow>
          <div style={{ ...E_BOX, marginTop: 8 }}>
            ① 개별공급곡선의 수평(<Ei>Q</Ei>)의 합 = 시장공급곡선
            <br />② 시장공급곡선은 개별공급곡선 보다 반드시 더욱 완만한 형태(작은 기울기)
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-ec2-supply" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec2EquilibriumContent({ crumbItems }) {
  const ACCENT = E_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC2_EYE} title="Ⅲ. 시장의 균형" />

        {/* 1 */}
        <ContentBox accent={ACCENT} label="1. 균형의 결정">
          <EGRow>
            <EG
              w={300}
              h={210}
              items={[
                { t: "line", pts: [[1.5, 9], [8, 1]], c: "#C7C2B4", label: "D" },
                { t: "line", pts: [[1.5, 1], [8, 9]], label: "S" },
                { t: "pt", x: 4.75, y: 5, label: "E", dy: -7 },
                { t: "yt", y: 5, x: 4.75, s: "P₀" },
                { t: "xt", x: 4.75, y: 5, s: "Q₀" },
                { t: "arrow", from: [7, 5], to: [5.1, 5] },
                { t: "txt", x: 7.2, y: 4.2, s: "균형" },
              ]}
            />
          </EGRow>
        </ContentBox>

        {/* 2 */}
        <ContentBox accent={ACCENT} label="2. 가격(price)의 종류">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 520 }}>
              <thead>
                <tr>
                  <th style={{ ...E_TH, width: 120 }}>종 류</th>
                  <th style={E_TH}>의 미</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_LAB}>절대가격</td>
                  <td style={E_TD}>
                    그 상품 1단위와 교환되는 화폐액
                    <br />
                    (예 : <Ei>P<sub>X</sub></Ei> = 100원, <Ei>P<sub>Y</sub></Ei> = 200원)
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>상대가격</td>
                  <td style={E_TD}>
                    서로 다른 상품 사이의 교환비율
                    <br />
                    (예 : <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> = <EFrac n={<Ei>ΔY</Ei>} d={<Ei>ΔX</Ei>} /> ={" "}
                    <Ei>X</Ei>재의 상대가격 = <Ei>X</Ei>재 소비의 기회비용)
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>잠재가격</td>
                  <td style={E_TD}>
                    재화의 기회비용을 정확히 반영하는 가격
                    <br />• 완전경쟁 : <span style={{ border: "1px solid #6FA8C7", padding: "0 4px" }}>시장가격 = 잠재가격</span> → 효율적
                    <br />• 불완전경쟁 : <span style={{ border: "1px solid #6FA8C7", padding: "0 4px" }}>시장가격 ≠ 잠재가격</span> → 비효율적
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 3 */}
        <ContentBox accent={ACCENT} label="3. OX 문제">
          <EOX
            items={[
              ["‘수요’가 증가하는 것과 ‘수요량’이 증가하는 것은 같은 의미이다.", "×"],
              ["실제로 구입한 수량이 수요량과 다를 수도 있다.", "○"],
              ["욕망이 무한한 것이기 때문에 수요는 무한히 클 수 있다.", "×"],
              ["공급의 법칙에 따르면 사과의 가격이 상승하면 사과의 공급은 증가한다.", "×"],
              ["공급이 불변인 상태에서 시장수요가 증가하면 균형가격은 상승하고 균형거래량은 감소한다.", "×"],
              ["시장수요곡선은 개별수요곡선보다 완만하다.", "○"],
              ["한 재화의 가격이 상승할 때 그 재화와 보완재 관계에 있는 재화의 수요는 증가한다.", "×"],
              ["소득이 증가할 때 수요가 증가하는 재화는 대체재이다.", "×"],
              ["대체재의 가격이 상승하면 수요곡선은 우측으로 이동한다.", "○"],
              ["수요가격이란 소비자가 지불할 용의 있는 최고가격이며, 공급가격이란 생산자가 판매할 용의 있는 최고가격이다.", "×"],
              ["미래의 가격 상승이 예상되면 그 재화의 현재의 수요는 감소하고 공급은 증가한다.", "×"],
              [<>수요함수가 <Ei>P</Ei> = 10 − <Ei>Q</Ei>로 동일한 소비자가 10명이 있다면 시장수요함수는 <Ei>P</Ei> = 10 − 10<Ei>Q</Ei>이다.</>, "×"],
              [<><Ei>P<sub>X</sub></Ei> = 100원이고 <Ei>P<sub>Y</sub></Ei> = 200원이면 <Ei>Y</Ei>재로 표시한 <Ei>X</Ei>재의 상대가격은 <EFrac n="1" d="2" />이다.</>, "○"],
              ["수요함수에서 가격은 독립변수이다.", "○"],
              ["편승효과(bandwagon effect)란 상품 소비자의 수가 증가함에 따라 그 상품 수요가 감소하는 음(−)의 네트워크효과를 의미한다.", "×"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-ec2-equilibrium" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.03 수요 · 공급의 탄력성 (p.34~42)
=================================================== */
const EC3_EYE = "미시경제 · CH.03 수요 · 공급의 탄력성";
const E_DARK = "#C7C2B4";
function ECmp({ l, op, r }) {
  return (
    <div style={{ display: "inline-block", background: "rgba(111,168,199,0.18)", border: "1px solid #3E6A85", borderRadius: 6, padding: "3px 8px", fontSize: 11, color: "#EDE7D9", marginTop: 2 }}>
      ({l}) <b style={{ fontSize: 13 }}>{op}</b> ({r})
    </div>
  );
}
function EGc({ children, cmp }) {
  return (
    <div style={{ display: "inline-block", verticalAlign: "top", textAlign: "center" }}>
      {children}
      {cmp && <div>{cmp}</div>}
    </div>
  );
}

function Ec3ConceptContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const blue = { background: "#2B5C86", color: "#EDE7D9", borderRadius: 3, padding: "6px 14px", textAlign: "center", display: "inline-block" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC3_EYE} title="Ⅰ. 탄력성의 개념" />

        <ContentBox accent={ACCENT} label="1. 함수, 독립변수, 종속변수">
          <div style={{ ...E_P, textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
              <span style={blue}>
                종속변수
                <br />
                (결과)
              </span>
              <span style={{ fontSize: 11.5, color: "#8A8F98" }}>
                함수관계
                <br />
                ←────────
                <br />
                (인과관계)
              </span>
              <span style={blue}>
                독립변수
                <br />
                (원인)
              </span>
            </div>
            <table style={{ margin: "10px auto 0", borderCollapse: "collapse" }}>
              <tbody>
                {[
                  ["", "Y", "f(X)"],
                  ["수요함수", "Qᴰ", "f(P)"],
                  ["공급함수", "Qˢ", "f(P)"],
                ].map(([a, b, c]) => (
                  <tr key={a}>
                    <td style={{ padding: "2px 18px" }}>{a}</td>
                    <td style={{ padding: "2px 18px" }}>
                      <Ei>{b}</Ei>
                    </td>
                    <td style={{ padding: "2px 18px" }}>=</td>
                    <td style={{ padding: "2px 18px" }}>
                      <Ei>{c}</Ei>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 탄력성의 개념">
          <div style={{ ...E_P, textAlign: "center" }}>
            탄력성 = <EFrac n="반응(결과) 변화율(%)" d="자극(원인) 변화율(%)" /> = <EFrac n="종속변수의 변화율(%)" d="독립변수의 변화율(%)" />
          </div>
          <div style={{ ...E_BOX, textAlign: "center", marginTop: 10 }}>
            <Ei>A</Ei>의 <Ei>B</Ei>탄력성 = <EFrac n={<><Ei>A</Ei>의 변화율</>} d={<><Ei>B</Ei>의 변화율</>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 수요 · 공급이론에서 탄력성의 종류">
          <table style={{ ...E_TBL }}>
            <thead>
              <tr>
                <th style={E_TH}>수 요</th>
                <th style={E_TH}>공 급</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...E_TD, textAlign: "center" }}>
                  ① 수요의 가격탄력성
                  <br />② 수요의 소득탄력성
                  <br />③ 수요의 교차탄력성
                </td>
                <td style={E_TDC}>공급의 가격탄력성</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-ec3-concept" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec3PriceElasticityContent({ crumbItems }) {
  const ACCENT = E_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC3_EYE} title="Ⅱ. 수요의 가격탄력성" />

        <ContentBox accent={ACCENT} label="1. 수요의 가격탄력성(ε)의 정의">
          <div style={{ ...E_P, textAlign: "center" }}>
            <Ei>ε</Ei> = − <EFrac n="수요량의 변화율" d="가격의 변화율" /> = − <EFrac n={<Ei>ΔQ/Q</Ei>} d={<Ei>ΔP/P</Ei>} /> = −{" "}
            <EFrac n={<Ei>ΔQ</Ei>} d={<Ei>ΔP</Ei>} /> · <EFrac n={<Ei>P</Ei>} d={<Ei>Q</Ei>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 수요의 가격탄력성의 유형">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={E_TH}>탄력성의 크기</th>
                  <th style={E_TH}>의 미</th>
                  <th style={E_TH}>수요곡선의 형태</th>
                  <th style={E_TH}>예</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["ε = 0", "완전비탄력적", "수직선", "마약중독자의 마약, 불치병환자의 치료약"],
                  ["0 < ε < 1", "비탄력적", "가파른 우하향", "대부분의 필수재, 담배 · 커피 등"],
                  ["ε = 1", "단위탄력적", "직각쌍곡선", <>• 특정 재화에 일정액을 지출하는 경우<br />• 특정 재화에 소득의 일정비율을 지출하는 경우</>],
                  ["1 < ε < ∞", "탄력적", "완만한 우하향", "대부분의 사치재"],
                  ["ε = ∞", "완전탄력적", "수평선", "완전경쟁기업이 직면하는 수요곡선"],
                ].map(([a, b, c, d], i) => (
                  <tr key={i}>
                    <td style={E_TDC}>
                      <Ei>{a}</Ei>
                    </td>
                    <td style={E_TDC}>{b}</td>
                    <td style={E_TDC}>{c}</td>
                    <td style={E_TD}>{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 수요의 가격탄력성의 측정(점탄력성)">
          <EGRow>
            <EG
              w={300}
              h={220}
              items={[
                { t: "line", pts: [[0, 8], [5, 4]] },
                { t: "line", pts: [[5, 4], [10, 0]], c: E_DARK },
                { t: "pt", x: 5, y: 4, label: "E" },
                { t: "yt", y: 8, s: "A", line: false },
                { t: "yt", y: 4, x: 5, s: "B" },
                { t: "xt", x: 5, y: 4, s: "C" },
                { t: "xt", x: 10, s: "D" },
                { t: "txt", x: 3, y: 7, s: "분모", c: "#C7C2B4" },
                { t: "txt", x: 7.6, y: 3, s: "분자", c: "#C7C2B4" },
                { t: "txt", x: 0.3, y: 6, s: "〈분모〉", c: "#6FA8C7", size: 9.5 },
                { t: "txt", x: 0.3, y: 2, s: "〈분자〉", c: "#6FA8C7", size: 9.5 },
                { t: "txt", x: 2.1, y: 0.6, s: "분모", c: "#6FA8C7", size: 9.5 },
                { t: "txt", x: 7, y: 0.6, s: "분자", c: "#6FA8C7", size: 9.5 },
              ]}
            />
          </EGRow>
          <div style={E_P}>
            ※ 수요곡선상의 <Ei>E</Ei>점에서의 가격탄력성(동일한 점에서 수요곡선의 기울기와 탄력성은 반비례)
            <div style={E_IND}>
              <Ei>ε</Ei> = − <EFrac n={<Ei>ΔQ</Ei>} d={<Ei>ΔP</Ei>} /> · <EFrac n={<Ei>P</Ei>} d={<Ei>Q</Ei>} />에서 (
              <EFrac n={<Ei>ΔQ</Ei>} d={<Ei>ΔP</Ei>} />
              )는 수요곡선상의 접선의 기울기의 역수이므로
              <br />
              <Ei>ε</Ei> = − <EFrac n={<Ei>ΔQ</Ei>} d={<Ei>ΔP</Ei>} /> · <EFrac n={<Ei>P</Ei>} d={<Ei>Q</Ei>} /> ={" "}
              <EFrac n={<Ei>CD</Ei>} d={<Ei>EC</Ei>} /> × <EFrac n={<Ei>EC</Ei>} d={<Ei>OC</Ei>} /> = <EFrac n={<Ei>CD</Ei>} d={<Ei>OC</Ei>} /> ={" "}
              <EFrac n={<Ei>BO</Ei>} d={<Ei>AB</Ei>} /> = <EFrac n={<Ei>ED</Ei>} d={<Ei>AE</Ei>} />
            </div>
            ※ 일정구간에서의 호탄력성(수정공식) = <EFrac n={<Ei>ΔQ</Ei>} d={<Ei>Q₁ + Q₂</Ei>} /> / <EFrac n={<Ei>ΔP</Ei>} d={<Ei>P₁ + P₂</Ei>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 서로 다른 선형 수요곡선상의 한 점에서의 가격탄력성">
          <EGRow>
            <EGc cmp={<ECmp l="A점에서의 탄력성" op="=" r="B점에서의 탄력성" />}>
              <EG w={200} h={170} title="(a) 절편이 동일할 때 P₀에서" items={[
                { t: "line", pts: [[0, 9], [4.5, 0]], c: E_DARK, label: "D₁" },
                { t: "line", pts: [[0, 9], [9, 0]], label: "D₂" },
                { t: "pt", x: 1.5, y: 6, label: "A", dx: -10, dy: 12 },
                { t: "pt", x: 3, y: 6, label: "B" },
                { t: "yt", y: 6, x: 3, s: "P₀" },
              ]} />
            </EGc>
            <EGc cmp={<ECmp l="A점에서의 탄력성" op=">" r="B점에서의 탄력성" />}>
              <EG w={200} h={170} title="(b) 평행할 때 P₀에서" items={[
                { t: "line", pts: [[0, 7], [6, 0]], c: E_DARK, label: "D₁" },
                { t: "line", pts: [[0, 9.5], [8.2, 0]], label: "D₂" },
                { t: "pt", x: 2, y: 4.67, label: "A", dx: -10, dy: 12 },
                { t: "pt", x: 4.15, y: 4.67, label: "B" },
                { t: "yt", y: 4.67, x: 4.15, s: "P₀" },
                { t: "xt", x: 2, y: 4.67, s: "Q₀" },
                { t: "xt", x: 4.15, y: 4.67, s: "Q₁" },
              ]} />
            </EGc>
            <EGc cmp={<ECmp l="D₁의 탄력성" op="<" r="D₂의 탄력성" />}>
              <EG w={200} h={170} title="(c) 교차하는 점에서" items={[
                { t: "line", pts: [[2, 8.5], [5.5, 1]], c: E_DARK, label: "D₁" },
                { t: "line", pts: [[1, 7], [8, 3.5]], label: "D₂" },
                { t: "pt", x: 3.5, y: 5.75, label: "A" },
                { t: "yt", y: 5.75, x: 3.5, s: "P₀" },
                { t: "xt", x: 3.5, y: 5.75, s: "Q₀" },
              ]} />
            </EGc>
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 탄력성과 수요곡선의 형태, 총수입(TR)의 관계">
          <EGRow>
            <EG
              w={270}
              h={210}
              title="〈수요의 가격탄력성이 일정한 경우〉"
              items={[
                { t: "fn", f: (x) => 9 / x, from: 0.95, to: 9.5, c: E_DARK, label: "직각쌍곡선(ε=1)" },
                { t: "line", pts: [[4, 0], [4, 10]], label: "수직선(ε=0)", lx: 4.2, ly: 9.3 },
                { t: "line", pts: [[0, 5], [9, 5]], label: "수평선(ε=∞)", lx: 6, ly: 5.6 },
              ]}
            />
            <div style={{ display: "inline-block", verticalAlign: "top" }}>
              <EG
                w={270}
                h={190}
                title="〈ε와 총수입(TR)의 관계〉"
                items={[
                  { t: "area", pts: [[1.5, 0], [1.5, 7.7], [2.5, 7.7], [2.5, 0]] },
                  { t: "line", pts: [[0, 9], [5, 4.5]] },
                  { t: "line", pts: [[5, 4.5], [10, 0]], c: E_DARK },
                  { t: "pt", x: 0, y: 9 },
                  { t: "pt", x: 5, y: 4.5 },
                  { t: "pt", x: 10, y: 0 },
                  { t: "yt", y: 8.6, x: 1.5, s: "P₁" },
                  { t: "yt", y: 7.7, x: 2.5, s: "P₂" },
                  { t: "xt", x: 1.5, y: 8.6, s: "Q₁" },
                  { t: "xt", x: 2.5, y: 7.7, s: "Q₂" },
                  { t: "xt", x: 5, y: 4.5, s: "Q₀" },
                  { t: "txt", x: 1.75, y: 3.5, s: "A", c: "#EDE7D9" },
                  { t: "txt", x: 1.6, y: 8.05, s: "B", c: "#EDE7D9", size: 9 },
                  { t: "txt", x: 0.3, y: 9.6, s: "ε=∞", size: 9.5 },
                  { t: "txt", x: 3, y: 8, s: "ε>1(탄력적)", size: 9.5 },
                  { t: "txt", x: 5.4, y: 5, s: "ε=1", size: 9.5 },
                  { t: "txt", x: 6.8, y: 3.4, s: "ε<1(비탄력적)", size: 9.5 },
                  { t: "txt", x: 8.6, y: 0.8, s: "ε=0", size: 9.5 },
                ]}
              />
              <EG
                w={270}
                h={170}
                yl="TR"
                items={[
                  { t: "fn", f: (x) => x * (10 - x), from: 0, to: 5 },
                  { t: "fn", f: (x) => x * (10 - x), from: 5, to: 10, c: E_DARK, label: "총판매수입", lx: 7.2, ly: 23 },
                  { t: "pt", x: 1.5, y: 12.75 },
                  { t: "pt", x: 2.5, y: 18.75 },
                  { t: "xt", x: 1.5, y: 12.75, s: "Q₁" },
                  { t: "xt", x: 2.5, y: 18.75, s: "Q₂" },
                  { t: "xt", x: 5, y: 25, s: "Q₀" },
                  { t: "yt", y: 12.75, x: 1.5, s: "TR₁" },
                  { t: "yt", y: 18.75, x: 2.5, s: "TR₂" },
                ]}
                yM={28}
              />
            </div>
          </EGRow>
          <div style={{ ...E_P, color: "#6FA8C7" }}>※ 동일한 점(좌표)에서 곡선의 기울기와 탄력성의 상대적 크기는 기본적으로 반비례 관계에 있다.</div>
          <div style={{ ...E_SCROLL, marginTop: 8 }}>
            <table style={{ ...E_TBL, minWidth: 480 }}>
              <thead>
                <tr>
                  <th style={E_TH} rowSpan={2}>수요의 가격탄력성(ε)</th>
                  <th style={E_TH} colSpan={2}>
                    지출액 또는 총수입(<Ei>TR = P × Q</Ei>)
                  </th>
                </tr>
                <tr>
                  <th style={E_TH}>가격하락 시</th>
                  <th style={E_TH}>가격상승 시</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["ε < 1", "TR ⇩", "TR ⇧"],
                  ["ε = 1", "TR : 불변", "TR : 불변"],
                  ["ε > 1", "TR ⇧", "TR ⇩"],
                ].map(([a, b, c]) => (
                  <tr key={a}>
                    <td style={E_TDC}>
                      <Ei>{a}</Ei>
                    </td>
                    <td style={E_TDC}>{b}</td>
                    <td style={E_TDC}>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="6. 특정 재화에 항상 일정액(k원)을 지출하는 경우">
          <div style={E_P}>
            ① 수요함수가 <Ei>PQ = k</Ei> 또는 <Ei>Q</Ei> = <EFrac n={<Ei>k</Ei>} d={<Ei>P</Ei>} />의 형태
            <br />② 수요곡선이 직각쌍곡선의 형태
            <br />③ 수요의 가격탄력성 = 1, 수요의 소득탄력성 = 0, 수요의 교차탄력성 = 0
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="7. 특정 재화에 항상 소득의 일정비율(k%)을 지출하는 경우">
          <div style={E_P}>
            ① 수요함수가 <Ei>PQ = k × M</Ei> 또는 <Ei>Q</Ei> = <EFrac n={<Ei>k × M</Ei>} d={<Ei>P</Ei>} />의 형태
            <br />② 수요곡선이 직각쌍곡선의 형태
            <br />③ 수요의 가격탄력성 = 1, 수요의 소득탄력성 = 1, 수요의 교차탄력성 = 0
            <br />④ Cobb-Douglas 효용함수(
            <Ei>
              U = AX<sup>α</sup>Y<sup>β</sup>
            </Ei>
            )
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-ec3-price" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec3IncomeCrossContent({ crumbItems }) {
  const ACCENT = E_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC3_EYE} title="Ⅲ. 소득탄력성과 교차탄력성" />

        <ContentBox accent={ACCENT} label="1. 수요의 소득탄력성(εM)">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 110 }}>정 의</td>
                <td style={E_TD}>
                  <Ei>ε<sub>M</sub></Ei> = <EFrac n="수요의 변화율" d="소득의 변화율" /> = <EFrac n={<Ei>ΔQ/Q</Ei>} d={<Ei>ΔM/M</Ei>} /> ={" "}
                  <EFrac n={<Ei>ΔQ</Ei>} d={<Ei>ΔM</Ei>} /> · <EFrac n={<Ei>M</Ei>} d={<Ei>Q</Ei>} />
                </td>
              </tr>
              <tr>
                <td style={E_LAB} rowSpan={2}>구 분</td>
                <td style={E_TD}>
                  <Ei>ε<sub>M</sub></Ei> &gt; 0 : 정상재(사치재 : <Ei>ε<sub>M</sub></Ei> &gt; 1, 필수재 : 0 &lt; <Ei>ε<sub>M</sub></Ei> &lt; 1)
                </td>
              </tr>
              <tr>
                <td style={E_TD}>
                  <Ei>ε<sub>M</sub></Ei> &lt; 0 : 열등재
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...E_P, color: "#6FA8C7", marginTop: 6 }}>※ 사치재와 필수재의 구별기준은 수요의 소득탄력성(εM)임에 주의하라.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 수요의 교차탄력성(εXY)">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 110 }}>정 의</td>
                <td style={E_TD}>
                  <Ei>ε<sub>XY</sub></Ei> = <EFrac n={<><Ei>X</Ei>재의 수요변화율</>} d={<><Ei>Y</Ei>재의 가격변화율</>} /> ={" "}
                  <EFrac n={<Ei>ΔQ<sub>X</sub>/Q<sub>X</sub></Ei>} d={<Ei>ΔP<sub>Y</sub>/P<sub>Y</sub></Ei>} /> ={" "}
                  <EFrac n={<Ei>ΔQ<sub>X</sub></Ei>} d={<Ei>ΔP<sub>Y</sub></Ei>} /> · <EFrac n={<Ei>P<sub>Y</sub></Ei>} d={<Ei>Q<sub>X</sub></Ei>} />
                </td>
              </tr>
              <tr>
                <td style={E_LAB} rowSpan={3}>구 분</td>
                <td style={E_TD}>
                  <Ei>ε<sub>XY</sub></Ei> &gt; 0 : 대체재
                </td>
              </tr>
              <tr>
                <td style={E_TD}>
                  <Ei>ε<sub>XY</sub></Ei> = 0 : 독립재
                </td>
              </tr>
              <tr>
                <td style={E_TD}>
                  <Ei>ε<sub>XY</sub></Ei> &lt; 0 : 보완재
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-ec3-income" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec3SupplyElasticityContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const two = (title, s1, s2, A, B, opts, cmp) => (
    <EGc cmp={cmp}>
      <EG w={190} h={165} title={title} items={[{ t: "line", pts: s1, c: E_DARK, label: "S₁" }, { t: "line", pts: s2, label: "S₂" }, { t: "pt", x: A[0], y: A[1], label: "A", dx: -10 }, { t: "pt", x: B[0], y: B[1], label: "B" }, ...opts]} />
    </EGc>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC3_EYE} title="Ⅳ. 공급의 가격탄력성" />

        <ContentBox accent={ACCENT} label="1. 공급의 가격탄력성(η) 정의">
          <div style={{ ...E_P, textAlign: "center" }}>
            <Ei>η</Ei> = <EFrac n="공급량의 변화율" d="가격의 변화율" /> = <EFrac n={<Ei>ΔQ/Q</Ei>} d={<Ei>ΔP/P</Ei>} /> ={" "}
            <EFrac n={<Ei>ΔQ</Ei>} d={<Ei>ΔP</Ei>} /> · <EFrac n={<Ei>P</Ei>} d={<Ei>Q</Ei>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 공급의 가격탄력성 유형">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 520 }}>
              <thead>
                <tr>
                  <th style={E_TH}>탄력성의 크기</th>
                  <th style={E_TH}>의 미</th>
                  <th style={E_TH}>공급곡선의 형태</th>
                  <th style={E_TH}>예</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_TDC}><Ei>η = 0</Ei></td>
                  <td style={E_TDC}>완전비탄력적</td>
                  <td style={E_TDC}>수직선</td>
                  <td style={E_TDC}>토지</td>
                </tr>
                <tr>
                  <td style={E_TDC}><Ei>0 &lt; η &lt; 1</Ei></td>
                  <td style={E_TDC}>비탄력적</td>
                  <td style={E_TDC}>가로축 절편의 우상향의 직선</td>
                  <td style={E_TDC}>농산물 등</td>
                </tr>
                <tr>
                  <td style={E_TDC}><Ei>η = 1</Ei></td>
                  <td style={E_TDC}>단위탄력적</td>
                  <td style={E_TDC}>원점을 출발하는 우상향의 직선</td>
                  <td style={E_TDC} rowSpan={2}>공산품 등</td>
                </tr>
                <tr>
                  <td style={E_TDC}><Ei>1 &lt; η &lt; ∞</Ei></td>
                  <td style={E_TDC}>탄력적</td>
                  <td style={E_TDC}>세로축 절편의 우상향의 직선</td>
                </tr>
                <tr>
                  <td style={E_TDC}><Ei>η = ∞</Ei></td>
                  <td style={E_TDC}>완전탄력적</td>
                  <td style={E_TDC}>수평선</td>
                  <td style={E_TDC} />
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 공급의 가격탄력성 측정">
          <EGRow>
            <EG
              w={300}
              h={210}
              items={[
                { t: "line", pts: [[1, 0], [9, 6.4]], label: "S" },
                { t: "fn", f: (x) => 3.2 + 0.8 * (x - 5) + 0.55 * (x - 5) * (x - 5), from: 3.9, to: 7.5, c: E_DARK, label: "S" },
                { t: "pt", x: 5, y: 3.2, label: "E", dy: 12 },
                { t: "yt", y: 3.2, x: 5, s: "C" },
                { t: "xt", x: 5, y: 3.2, s: "D" },
                { t: "xt", x: 1, s: "B" },
                { t: "txt", x: 2.4, y: 0.5, s: "분자", c: "#C7C2B4" },
                              ]}
            />
          </EGRow>
          <div style={E_P}>
            <EMe>(분자 = BD, 분모 = OD)</EMe>
            <br />※ 공급곡선상의 <Ei>E</Ei>점에서의 가격탄력성(동일한 점에서 공급곡선의 기울기와 탄력성은 반비례)
            <div style={E_IND}>
              <Ei>η</Ei> = <EFrac n={<Ei>ΔQ</Ei>} d={<Ei>ΔP</Ei>} /> × <EFrac n={<Ei>P</Ei>} d={<Ei>Q</Ei>} /> = <EFrac n={<Ei>BD</Ei>} d={<Ei>DE</Ei>} /> ×{" "}
              <EFrac n={<Ei>OC</Ei>} d={<Ei>OD</Ei>} /> = <EFrac n={<Ei>BD</Ei>} d={<Ei>OD</Ei>} />
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 탄력성과 공급곡선의 형태">
          <EGRow>
            <EGc cmp={<div style={{ ...E_NOTE, color: "#EDE7D9" }}>공급곡선상의 모든 점에서 η &gt; 1</div>}>
              <EG w={190} h={170} title="(a) 가격축을 지날 때" items={[{ t: "line", pts: [[0, 2], [7, 9]], label: "S" }, { t: "pt", x: 3.5, y: 5.5, label: "E" }, { t: "yt", y: 5.5, x: 3.5, s: "A" }, { t: "xt", x: 3.5, y: 5.5, s: "B" }, { t: "txt", x: 1, y: 0.6, s: "분모 OB, 분자 CB", c: "#8A8F98", size: 9 }]} />
            </EGc>
            <EGc cmp={<div style={{ ...E_NOTE, color: "#EDE7D9" }}>공급곡선상의 모든 점에서 η = 1</div>}>
              <EG w={190} h={170} title="(b) 원점을 통과할 때" items={[{ t: "line", pts: [[0, 0], [8, 8]], label: "S" }, { t: "pt", x: 5, y: 5, label: "E" }, { t: "yt", y: 5, x: 5, s: "A" }, { t: "xt", x: 5, y: 5, s: "B" }, { t: "txt", x: 1, y: 0.6, s: "분모 = 분자", c: "#8A8F98", size: 9 }]} />
            </EGc>
            <EGc cmp={<div style={{ ...E_NOTE, color: "#EDE7D9" }}>공급곡선상의 모든 점에서 η &lt; 1</div>}>
              <EG w={190} h={170} title="(c) 수량축을 지날 때" items={[{ t: "line", pts: [[2, 0], [9, 7.5]], label: "S" }, { t: "pt", x: 6.5, y: 4.8, label: "E" }, { t: "yt", y: 4.8, x: 6.5, s: "A" }, { t: "xt", x: 6.5, y: 4.8, s: "B" }, { t: "xt", x: 2, s: "C" }, { t: "txt", x: 2.6, y: 1.2, s: "분자 CB, 분모 OB", c: "#8A8F98", size: 9 }]} />
            </EGc>
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 동일한 공급곡선 상의 각 점에서의 탄력성">
          <EGRow>
            <EG w={200} h={170} title="(a) 세로축을 통과할 때" items={[{ t: "line", pts: [[0, 2.5], [8, 6]], c: E_DARK, label: "S(η>1)" }, { t: "pt", x: 2, y: 3.37, label: "A", dx: -10 }, { t: "pt", x: 7, y: 5.56, label: "B", dx: -10 }, { t: "arrow", from: [2.5, 4.4], to: [6, 5.9], c: "#6FA8C7" }, { t: "txt", x: 1.2, y: 6.6, s: "η=1에 근접", c: "#6FA8C7", size: 9.5 }, { t: "txt", x: 4, y: 3.6, s: "작아진다", c: "#6FA8C7", size: 9.5 }]} />
            <EG w={200} h={170} title="(b) 가로축을 통과할 때" items={[{ t: "line", pts: [[1.5, 0], [8, 6.5]], c: E_DARK, label: "S(η<1)" }, { t: "pt", x: 2.5, y: 1, label: "C", dx: -10 }, { t: "pt", x: 6.8, y: 5.3, label: "D", dx: -10 }, { t: "arrow", from: [2.6, 3], to: [5.6, 6], c: "#6FA8C7" }, { t: "txt", x: 0.6, y: 5.4, s: "η=1에 근접", c: "#6FA8C7", size: 9.5 }, { t: "txt", x: 4.8, y: 3, s: "커진다", c: "#6FA8C7", size: 9.5 }]} />
            <EG w={200} h={170} title="(c) 원점을 통과할 때" items={[{ t: "line", pts: [[0, 0], [7, 7]], c: E_DARK, label: "S(η=1)" }, { t: "pt", x: 1.5, y: 1.5, label: "E", dx: -10 }, { t: "pt", x: 6, y: 6, label: "F", dx: -10 }, { t: "arrow", from: [1.5, 3.5], to: [4.5, 6.5], c: "#6FA8C7" }, { t: "txt", x: 0.6, y: 6, s: "항상 η=1", c: "#6FA8C7", size: 9.5 }, { t: "txt", x: 3.8, y: 3, s: "일정하다", c: "#6FA8C7", size: 9.5 }]} />
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="6. 공급의 가격탄력성이 일정한 경우">
          <EGRow>
            <EG
              w={320}
              h={210}
              items={[
                { t: "line", pts: [[4.5, 0], [4.5, 10]], c: E_DARK },
                { t: "line", pts: [[0, 0], [8, 8]] },
                { t: "line", pts: [[0, 4.5], [10, 4.5]] },
                { t: "txt", x: 1.2, y: 9.6, s: "수직선(η=0)", c: E_DARK },
                { t: "txt", x: 6.3, y: 8.6, s: "원점 통과 직선(η=1)", c: "#6FA8C7" },
                { t: "txt", x: 6.8, y: 5.1, s: "수평선(η=∞)", c: "#6FA8C7" },
              ]}
            />
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="7. 서로 다른 공급곡선 상의 한 점에서의 탄력성">
          <EGRow>
            {two("(a) 가로축 절편 동일, P₀", [[2, 0], [5, 9]], [[2, 0], [8, 8]], [3.67, 5], [5, 5], [{ t: "yt", y: 5, x: 5, s: "P₀" }], <ECmp l="A점에서의 탄력성" op="<" r="B점에서의 탄력성" />)}
            {two("(b) 평행, P₀", [[1.5, 0], [6, 8.5]], [[3.5, 0], [8, 8.5]], [4.15, 5], [6.15, 5], [{ t: "yt", y: 5, x: 6.15, s: "P₀" }], <ECmp l="A점에서의 탄력성" op=">" r="B점에서의 탄력성" />)}
            {two("(c) 평행, Q₀", [[1.5, 0], [6, 8.5]], [[3.5, 0], [8, 8.5]], [4.5, 5.67], [4.5, 1.9], [{ t: "xt", x: 4.5, y: 5.67, s: "Q₀" }], <ECmp l="A점에서의 탄력성" op=">" r="B점에서의 탄력성" />)}
          </EGRow>
          <EGRow>
            {two("(d) 세로축 절편 동일, Q₀", [[0, 3], [6, 9]], [[0, 3], [7, 6.5]], [3, 6], [3, 4.5], [{ t: "xt", x: 3, y: 6, s: "Q₀" }], <ECmp l="A점에서의 탄력성" op="<" r="B점에서의 탄력성" />)}
            {two("(e) 평행, P₀", [[0, 3], [7, 7]], [[0, 1], [8, 5.6]], [4.4, 5.5], [7.85, 5.5], [{ t: "yt", y: 5.5, x: 7.85, s: "P₀" }], <ECmp l="A점에서의 탄력성" op=">" r="B점에서의 탄력성" />)}
            {two("(f) 평행, Q₀", [[0, 3], [7, 7]], [[0, 1], [8, 5.6]], [4, 5.3], [4, 3.3], [{ t: "xt", x: 4, y: 5.3, s: "Q₀" }], <ECmp l="A점에서의 탄력성" op=">" r="B점에서의 탄력성" />)}
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="8. 수요 · 공급의 가격탄력성 결정요인">
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={E_TH}>수요의 가격탄력성 결정요인</th>
                <th style={E_TH}>공급의 가격탄력성 결정요인</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_TD}>
                  • 대체재의 존재 또는 수(+)
                  <br />• 가계 소비지출에서 차지하는 비중(+)
                  <br />• 일상생활에서의 중요도(−)
                  <br />• 재화의 분류범위(−)
                  <br />• 기간의 장단(+)
                </td>
                <td style={E_TD}>
                  • 유휴자본이나 실업이 존재하는 경우(+)
                  <br />• 진입 · 탈퇴의 자유로움(+)
                  <br />• 저장가능성(+)
                  <br />• 저장비용(−)
                  <br />• 기간의 장단(+)
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="9. OX 문제">
          <EOX
            items={[
              ["수요의 가격탄력성에서 탄력성값의 부호가 음(−)인가 아니면 양(+)인가는 매우 중요하다.", "×"],
              ["탄력성이란 종속변수의 변화율을 독립변수의 변화율로 나눈 값이다.", "○"],
              ["수요량의 변화율에 비해 가격의 변화율이 클 때 수요의 가격탄력성은 1보다 크다.", "×"],
              ["수요곡선이 우하향의 직선이면 수요곡선상의 어느 점에서 탄력성을 측정하여도 그 값은 모두 일정하다.", "×"],
              ["수요곡선이 직선이면 수요곡선상의 모든 점에서 탄력성이 다르게 측정된다.", "×"],
              ["직각쌍곡선의 수요곡선상의 어느 점에서 수요의 가격탄력성을 측정하여도 탄력성은 항상 1로 일정하다.", "○"],
              ["수요곡선이 수직선인 경우 수요는 가격이 높아질수록 더 탄력적이다.", "×"],
              ["특정 재화에 항상 일정액을 지출하는 경우 수요의 가격탄력성은 1이다.", "○"],
              ["수요의 가격탄력성이 1보다 크면 시장가격이 상승할 때 소비자의 지출액은 감소한다.", "○"],
              ["재화 수요가 가격에 비탄력적이면 가격을 인하해야 기업의 판매수입이 증가한다.", "×"],
              ["수요의 가격탄력성은 단기에 크고 장기에는 상대적으로 작다.", "×"],
              ["가계소득에서 차지하는 지출비중이 클수록 그 재화의 수요의 가격탄력성은 커진다.", "○"],
              ["어떤 소비자가 자신의 모든 소득을 오직 한 재화의 소비에만 지출한다면 수요의 가격탄력성 값은 영(0)이다.", "×"],
              [<>전체소득 중 <EFrac n="1" d="3" />은 사과에, 나머지 <EFrac n="2" d="3" />는 배에 지출하는 경우 사과와 배의 교차탄력성은 영(0)이다.</>, "○"],
              ["공급곡선이 우상향의 직선이면 공급의 가격탄력성은 1이다.", "×"],
              ["공급곡선이 수직이면 공급의 가격탄력성은 항상 영(0)이다.", "○"],
              [<>수량축(<Ei>X</Ei>축)에서 출발하는 선형 공급곡선의 경우 탄력성값은 언제나 1보다 크다.</>, "×"],
              ["소득이 10% 증가할 때 어떤 상품에 대한 수요가 0.9% 증가했다면 이 상품은 열등재이다.", "×"],
              ["수요곡선이나 공급곡선이 비선형(non-linear)이면 점탄력성은 계산할 수 없다.", "×"],
              ["수요의 소득탄력성이 0보다 작으면 보완재이다.", "×"],
              ["수요의 소득탄력성이 1보다 크면 정상재이며 1보다 작으면 열등재이다.", "×"],
              ["수요의 교차탄력성이 1보다 작으면 두 재화는 상호 보완관계에 있다.", "×"],
              [<>수요함수가 <Ei>P</Ei> = 60 − <Ei>Q</Ei>일 때 수요량이 30인 점에서 수요의 가격탄력성은 1이다.</>, "○"],
              [<>수량축(<Ei>X</Ei>축)에서 출발하는 선형 공급곡선의 경우 가격이 상승하면 공급의 가격탄력성은 작아진다.</>, "×"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-ec3-supply" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.04 수요 · 공급이론의 응용 (p.61~68)
=================================================== */
const EC4_EYE = "미시경제 · CH.04 수요 · 공급이론의 응용";
const E_AREA_D = "rgba(70,120,190,0.75)";
const E_AREA_L = "rgba(111,168,199,0.22)";
const E_AREA_G = "rgba(199,194,180,0.25)";
function ESide({ rows }) {
  return (
    <div style={{ display: "inline-block", verticalAlign: "middle", fontSize: 12, color: "#6FA8C7", lineHeight: 2, textAlign: "left", margin: "0 10px" }}>
      {rows.map(([a, b], i) => (
        <div key={i} style={{ display: "flex", gap: 10, borderTop: i === rows.length - 1 ? "1px solid #6FA8C7" : "none" }}>
          <span style={{ width: 120 }}>{a}</span>
          <span style={{ color: "#C7C2B4" }}>
            <Ei>{b}</Ei>
          </span>
        </div>
      ))}
    </div>
  );
}

function Ec4SurplusContent({ crumbItems }) {
  const ACCENT = E_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC4_EYE} title="Ⅰ. 소비자잉여와 생산자잉여" />

        <ContentBox accent={ACCENT} label="1. 소비자잉여와 생산자잉여">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={E_TH}>〈소비자잉여(A)〉</th>
                  <th style={E_TH}>〈생산자잉여(C)〉</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_TD}>
                    ① 소비자가 어떤 상품을 소비하기 위해 지불할 용의가 있는 금액(<Ei>A + B</Ei>)과 실제로 지불한 금액(<Ei>B</Ei>)의 차이
                    <br />② 가격과 수요곡선 사이의 면적(<Ei>A</Ei>)
                  </td>
                  <td style={E_TD}>
                    ① 생산자가 어떤 상품을 판매하여 얻은 판매수입(<Ei>C + D</Ei>)과 그 상품을 판매할 때 최소한 받고자 하는 금액(<Ei>D</Ei>)의 차이
                    <br />② 가격과 공급곡선 사이의 면적(<Ei>C</Ei>)
                  </td>
                </tr>
                <tr>
                  <td style={E_TDC}>
                    <EG
                      items={[
                        { t: "area", pts: [[0, 9], [0, 5], [4, 5]], c: E_AREA_D },
                        { t: "area", pts: [[0, 5], [4, 5], [4, 0], [0, 0]], c: E_AREA_L },
                        { t: "line", pts: [[0, 9], [7, 2]], label: "D" },
                        { t: "pt", x: 4, y: 5, label: "E" },
                        { t: "yt", y: 5, s: "P₀", line: false },
                        { t: "xt", x: 4, s: "Q₀" },
                        { t: "txt", x: 1, y: 6.2, s: "A", c: "#EDE7D9" },
                        { t: "txt", x: 1.6, y: 2.4, s: "B", c: "#EDE7D9" },
                      ]}
                    />
                  </td>
                  <td style={E_TDC}>
                    <EG
                      items={[
                        { t: "area", pts: [[0, 2], [0, 6], [4, 6]], c: E_AREA_D },
                        { t: "area", pts: [[0, 0], [0, 2], [4, 6], [4, 0]], c: E_AREA_L },
                        { t: "line", pts: [[0, 2], [7.5, 9.5]], label: "S" },
                        { t: "pt", x: 4, y: 6, label: "E" },
                        { t: "yt", y: 6, s: "P₀", line: false },
                        { t: "xt", x: 4, s: "Q₀" },
                        { t: "txt", x: 1, y: 4.7, s: "C", c: "#EDE7D9" },
                        { t: "txt", x: 2.4, y: 1.8, s: "D", c: "#EDE7D9" },
                      ]}
                    />
                  </td>
                </tr>
                <tr>
                  <th style={E_TH} colSpan={2}>〈사회적 총잉여(A + C)〉</th>
                </tr>
                <tr>
                  <td style={E_TDC} colSpan={2}>
                    <EG
                      items={[
                        { t: "area", pts: [[0, 9], [0, 5.5], [3.5, 5.5]], c: E_AREA_D },
                        { t: "area", pts: [[0, 5.5], [3.5, 5.5], [0, 2]], c: E_AREA_L },
                        { t: "line", pts: [[0, 9], [6, 3]], c: E_DARK, label: "D" },
                        { t: "line", pts: [[0, 2], [6, 8]], label: "S" },
                        { t: "pt", x: 3.5, y: 5.5, label: "E" },
                        { t: "yt", y: 5.5, s: "P₀", line: false },
                        { t: "xt", x: 3.5, y: 5.5, s: "Q₀" },
                        { t: "txt", x: 0.9, y: 6.6, s: "A", c: "#EDE7D9" },
                        { t: "txt", x: 0.9, y: 4.3, s: "C", c: "#EDE7D9" },
                      ]}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-ec4-surplus" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec4PriceControlContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const lbl = (x, y, s) => ({ t: "txt", x, y, s, c: "#EDE7D9", size: 10 });
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC4_EYE} title="Ⅱ. 가격통제" />

        <ContentBox accent={ACCENT} label="1. 가격통제">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={E_TH}>〈최고가격제(가격상한제)〉</th>
                  <th style={E_TH}>〈최저가격제(가격하한제)〉</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_TD}>
                    ① 정부가 소비자보호, 물가안정을 위해 최고가격을 설정하고, 설정된 최고가격 이하로만 거래하도록 규제하는 제도(공공요금규제, 금리규제 등)
                    <br />② 반드시 시장균형가격보다 낮은 수준에서 최고가격을 설정해야 함(<Ei>P<sub>최고</sub> &lt; P*</Ei>)
                    <br />
                    <span style={{ color: "#6FA8C7" }}>※ 시장균형가격보다 높은 최고가격제는 시장에 아무런 효과도 없음</span>
                    <br />③ <Ei>P</Ei>⇩, 거래량 감소, 초과수요 발생
                    <br />④ 소비자잉여 증가 : +(<Ei>d − c</Ei>)
                    <br />⑤ 생산자잉여 감소 : −(<Ei>d + e</Ei>)
                    <br />⑥ 사회적 총잉여 감소 : −(<Ei>c + e</Ei>)
                    <br />⑦ 암시장 발생(<Ei>P<sub>최고</sub> &lt; P* &lt; P<sub>암시장</sub></Ei>)
                    <br />⑧ 최고가격제의 소비자보호 효과(<Ei>d</Ei>)는 공급곡선의 기울기에 비례함(<Ei>η</Ei>에 반비례)
                  </td>
                  <td style={E_TD}>
                    ① 정부가 생산자, 노동자를 보호하기 위해 최저가격을 설정하고, 설정된 최저가격 이상으로만 거래하도록 규제하는 제도(농산물가격지지제도, 최저임금제 등)
                    <br />② 반드시 시장균형가격보다 높은 수준에서 최저가격을 설정해야 함(<Ei>P<sub>최저</sub> &gt; P*</Ei>)
                    <br />
                    <span style={{ color: "#6FA8C7" }}>※ 시장균형가격보다 낮은 최저가격제는 시장에 아무런 효과도 없음</span>
                    <br />③ <Ei>P</Ei>⇧, 거래량 감소, 초과공급 발생
                    <br />④ 소비자잉여 감소 : −(<Ei>b + c</Ei>)
                    <br />⑤ 생산자잉여 증가 : +(<Ei>b − e</Ei>)
                    <br />⑥ 사회적 총잉여 감소 : −(<Ei>c + e</Ei>)
                    <br />⑦ 암시장 발생(<Ei>P<sub>암시장</sub> &lt; P* &lt; P<sub>최저</sub></Ei>)
                    <br />⑧ 최저가격제의 공급자보호 효과(<Ei>b</Ei>)는 수요곡선의 기울기에 비례함(<Ei>ε</Ei>에 반비례)
                  </td>
                </tr>
                <tr>
                  <td style={E_TDC}>
                    <EG
                      w={270}
                      h={210}
                      items={[
                        { t: "area", pts: [[0, 5], [2.5, 5], [2.5, 2.5], [0, 2.5]], c: E_AREA_D },
                        { t: "area", pts: [[2.5, 7.5], [2.5, 5], [5, 5]], c: E_AREA_L },
                        { t: "area", pts: [[2.5, 5], [2.5, 2.5], [5, 5]], c: E_AREA_L },
                        { t: "line", pts: [[0, 10], [9, 1]], label: "D" },
                        { t: "line", pts: [[0, 0], [8, 8]], label: "S" },
                        { t: "line", pts: [[0, 2.5], [10, 2.5]], c: E_DARK, w: 2.5 },
                        { t: "pt", x: 2.5, y: 7.5 },
                        { t: "pt", x: 2.5, y: 2.5 },
                        { t: "pt", x: 7.5, y: 2.5 },
                        { t: "yt", y: 7.5, x: 2.5, s: "P암시장" },
                        { t: "yt", y: 5, x: 5, s: "P*" },
                        { t: "yt", y: 2.5, s: "P최고", line: false },
                        { t: "xt", x: 2.5, y: 7.5, s: "Qs" },
                        { t: "xt", x: 5, y: 5, s: "Q*" },
                        { t: "xt", x: 7.5, y: 2.5, s: "Qᴰ" },
                        lbl(0.9, 8.3, "a"),
                        lbl(0.9, 6, "b"),
                        lbl(3, 5.7, "c"),
                        lbl(1, 3.5, "d"),
                        lbl(3, 3.9, "e"),
                        lbl(1, 1, "f"),
                        { t: "txt", x: 4.4, y: 1.4, s: "ED", c: "#C7C2B4" },
                      ]}
                    />
                  </td>
                  <td style={E_TDC}>
                    <EG
                      w={270}
                      h={210}
                      items={[
                        { t: "area", pts: [[0, 7.5], [2.5, 7.5], [2.5, 5], [0, 5]], c: E_AREA_D },
                        { t: "area", pts: [[2.5, 7.5], [2.5, 5], [5, 5]], c: E_AREA_L },
                        { t: "area", pts: [[2.5, 5], [2.5, 2.5], [5, 5]], c: E_AREA_L },
                        { t: "line", pts: [[0, 10], [9, 1]], label: "D" },
                        { t: "line", pts: [[0, 0], [8.5, 8.5]], label: "S" },
                        { t: "line", pts: [[0, 7.5], [10, 7.5]], c: E_DARK, w: 2.5 },
                        { t: "pt", x: 2.5, y: 7.5 },
                        { t: "pt", x: 2.5, y: 2.5 },
                        { t: "pt", x: 7.5, y: 7.5 },
                        { t: "yt", y: 7.5, s: "P최저", line: false },
                        { t: "yt", y: 5, x: 5, s: "P*" },
                        { t: "yt", y: 2.5, x: 2.5, s: "P암시장" },
                        { t: "xt", x: 2.5, y: 2.5, s: "Qᴰ" },
                        { t: "xt", x: 5, y: 5, s: "Q*" },
                        { t: "xt", x: 7.5, y: 7.5, s: "Qs" },
                        lbl(0.9, 8.4, "a"),
                        lbl(1, 6, "b"),
                        lbl(3, 5.7, "c"),
                        lbl(1, 3.5, "d"),
                        lbl(3, 3.9, "e"),
                        lbl(1, 1, "f"),
                        { t: "txt", x: 4.4, y: 8.2, s: "ES", c: "#C7C2B4" },
                      ]}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-ec4-control" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec4TaxContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const taxG = (title, d, s, s2, F, E, extra = []) => (
    <EG w={220} h={180} title={title} items={[{ t: "line", pts: d, c: E_DARK, label: "D" }, { t: "line", pts: s, c: E_DARK, label: "S" }, { t: "line", pts: s2, label: "S'" }, { t: "pt", x: F[0], y: F[1], label: "F", dx: -10 }, { t: "pt", x: E[0], y: E[1], label: "E" }, ...extra]} />
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC4_EYE} title="Ⅲ. 조세의 효과" />

        <ContentBox accent={ACCENT} label="1. 조세의 전가와 귀착">
          <div style={E_P}>
            ① 조세의 전가(shifting)란 정부가 한 경제주체에게 조세를 부과했을 때 그 경제주체가 경제활동 과정을 통해서 자신의 조세부담을 다른 경제주체에게 이전시키는 현상을 말한다.
            <br />② 조세부담의 귀착(incidence)이란 조세부담이 특정 경제주체에게 귀속되는 것을 말한다.
            <br />③ 조세의 전가로 인해 조세의 법적인 귀착과 경제적(실질적) 귀착이 달라지게 된다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 조세부과의 효과">
          <EGRow>
            <EG
              w={290}
              h={220}
              items={[
                { t: "area", pts: [[0, 6.5], [4.5, 6.5], [4.5, 5.5], [0, 5.5]], c: E_AREA_G },
                { t: "area", pts: [[0, 5.5], [4.5, 5.5], [4.5, 4.5], [0, 4.5]], c: E_AREA_G },
                { t: "area", pts: [[4.5, 6.5], [4.5, 4.5], [5.5, 5.5]], c: E_AREA_L },
                { t: "line", pts: [[2, 9], [8.5, 2.5]], label: "D" },
                { t: "line", pts: [[3, 2], [9, 8]], c: E_DARK, label: "S" },
                { t: "line", pts: [[2.5, 4.5], [8, 10]], label: "S'" },
                { t: "pt", x: 4.5, y: 6.5, label: "F", dy: -6 },
                { t: "pt", x: 5.5, y: 5.5, label: "E" },
                { t: "yt", y: 6.5, x: 4.5, s: "P₁" },
                { t: "yt", y: 5.5, x: 5.5, s: "P₀" },
                { t: "yt", y: 4.5, x: 4.5, s: "P'₁" },
                { t: "xt", x: 4.5, y: 4.5, s: "Q₁" },
                { t: "xt", x: 5.5, y: 5.5, s: "Q₀" },
                { t: "txt", x: 2, y: 5.85, s: "A", c: "#EDE7D9" },
                { t: "txt", x: 2, y: 4.85, s: "B", c: "#EDE7D9" },
                { t: "txt", x: 4.65, y: 5.7, s: "C", c: "#EDE7D9", size: 9 },
                { t: "txt", x: 4.65, y: 4.85, s: "D", c: "#EDE7D9", size: 9 },
                { t: "arrow", from: [6.5, 8], to: [6.5, 6.6] },
                { t: "txt", x: 6.7, y: 7.4, s: "T" },
              ]}
            />
            <ESide rows={[["소비자잉여 :", "−(A + C)"], ["생산자잉여 :", "−(B + D)"], ["조세수입 :", "(A + B)"], ["사회후생변화 :", "−(C + D)"]]} />
          </EGRow>
          <div style={E_NOTE}>P₁ − P₀ : 소비자부담, P₀ − P'₁ : 생산자부담 (합계 T)</div>
          <div style={{ ...E_P, marginTop: 6 }}>
            ① 조세부담의 실질적 귀착효과는 조세를 누구에게 부과하든 동일하다.
            <br />② 조세부과로 인해 일반적으로 소비자 가격은 상승하고 생산자 가격은 하락한다.
            <br />③ 조세부과 후 정부는 (<Ei>A + B</Ei>)만큼의 조세수입을 얻고 거래량은 감소한다.
            <br />④ △(<Ei>C + D</Ei>)만큼의 경제적 비효율성(= 후생손실 = 초과부담 = 사중손실)이 발생한다.
            <br />⑤ 조세부담의 크기는 탄력성과 반비례한다.
          </div>
          <div style={{ ...E_BOX, textAlign: "center", margin: "8px 0" }}>
            <EFrac n={<>소비자부담(<Ei>A</Ei>)</>} d={<>생산자부담(<Ei>B</Ei>)</>} /> = <EFrac n={<>공급의 가격탄력성(<Ei>η</Ei>)</>} d={<>수요의 가격탄력성(<Ei>ε</Ei>)</>} />
          </div>
          <div style={{ ...E_BOX, textAlign: "center", margin: "8px 0" }}>
            소비자의 조세부담비율 = <EFrac n={<Ei>η</Ei>} d={<Ei>ε + η</Ei>} />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;생산자의 조세부담비율 = <EFrac n={<Ei>ε</Ei>} d={<Ei>ε + η</Ei>} />
          </div>
          <div style={E_P}>
            ⑥ 수요의 가격탄력성이 클수록(공급이 비탄력적일수록) 소비자의 조세부담(<Ei>A</Ei>)은 작아지고, 생산자의 조세부담(<Ei>B</Ei>)은 커진다.
            <br />⑦ 공급의 가격탄력성이 클수록(수요가 비탄력적일수록) 생산자의 조세부담(<Ei>B</Ei>)은 작아지고 소비자의 조세부담(<Ei>A</Ei>)은 커진다.
            <br />⑧ 초과부담의 크기는 탄력성에 비례하고 세율의 제곱에 비례한다.
          </div>
          <div style={{ ...E_BOX, textAlign: "center", margin: "8px 0" }}>
            초과부담 = <EFrac n="1" d="2" /> · <Ei>t</Ei>² · ( <EFrac n="1" d={<><EFrac n="1" d={<Ei>ε</Ei>} /> + <EFrac n="1" d={<Ei>η</Ei>} /></>} /> ) · <Ei>P · Q</Ei>
          </div>
          <div style={E_P}>
            ⑨ 초과부담은 대체효과로 인해 발생하고, 소득효과는 초과부담과 무관하다. 따라서 대체효과가 없다면 초과부담은 발생하지 않는다.
            <br />
            <span style={{ color: "#6FA8C7" }}>※ Leontief 효용함수의 경우 대체효과가 발생하지 않으므로 초과부담은 0이다.</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, margin: "8px 0", fontSize: 12, color: "#EDE7D9" }}>
            {["조세부과", "상대가격체계의 교란\n(대체효과)", "민간의 의사결정 왜곡", "비효율성 발생\n(초과부담)"].map((t, i, a) => (
              <React.Fragment key={i}>
                <span style={{ border: "1px solid #3E6A85", background: "rgba(111,168,199,0.12)", padding: "6px 10px", whiteSpace: "pre-line", textAlign: "center" }}>{t}</span>
                {i < a.length - 1 && <span style={{ color: "#8A8F98" }}>→</span>}
              </React.Fragment>
            ))}
          </div>
          <div style={E_P}>⑩ 정부의 조세수입은 탄력성에 반비례한다.</div>

          <div style={{ ...E_NOTE, textAlign: "center", color: "#EDE7D9", marginTop: 12 }}>〈탄력성과 조세부담의 귀착〉</div>
          <EGRow>
            {taxG("(a) 수요가 탄력적인 경우", [[2, 7.5], [9, 3]], [[3, 1.5], [9, 6.5]], [[1.5, 3.5], [7, 8.3]], [3.8, 6.2], [6.1, 4.8])}
            {taxG("(b) 수요가 비탄력적인 경우", [[3.5, 9.5], [6, 1.5]], [[3, 2.5], [9, 7.5]], [[1.5, 4], [7.5, 9]], [4.3, 6.8], [5.1, 4.3])}
          </EGRow>
          <div style={E_P}>※ 수요가 탄력적일수록 소비자부담은 감소하고 생산자부담은 증가하며 초과부담은 커진다.</div>
          <EGRow>
            {taxG("(c) 공급이 탄력적인 경우", [[2.5, 8.5], [8, 2.5]], [[3, 3.5], [9, 5.5]], [[2, 6], [8, 8]], [3.4, 6.5], [5.9, 4.5])}
            {taxG("(d) 공급이 비탄력적인 경우", [[2.5, 8], [8, 3.5]], [[3.5, 1], [6.5, 9.5]], [[2, 2.5], [5, 10]], [3.9, 6.6], [5.1, 5.6])}
          </EGRow>
          <div style={E_P}>※ 공급이 탄력적일수록 소비자부담은 커지고 생산자부담은 작아지며 초과부담은 증가한다.</div>

          <div style={{ ...E_NOTE, textAlign: "center", color: "#EDE7D9", marginTop: 12 }}>〈극단적인 경우의 조세부담의 귀착〉</div>
          <EGRow>
            <EG w={220} h={180} title="(a) 수요가 완전탄력적인 경우" items={[{ t: "line", pts: [[0, 5], [8, 5]], c: E_DARK, label: "D" }, { t: "line", pts: [[2, 1.5], [7.5, 7]], c: E_DARK, label: "S" }, { t: "line", pts: [[1, 2.5], [6, 7.5]], label: "S'" }, { t: "pt", x: 3.5, y: 5 }, { t: "yt", y: 5, s: "P₀", line: false }, { t: "yt", y: 3, x: 3.5, s: "P₀−T" }]} />
            <EG w={220} h={180} title="(b) 수요가 완전비탄력적인 경우" items={[{ t: "line", pts: [[5, 0], [5, 9.5]], c: E_DARK, label: "D", lx: 5, ly: 9.5 }, { t: "line", pts: [[2.5, 1.5], [8.5, 7.5]], c: E_DARK, label: "S" }, { t: "line", pts: [[1.5, 3], [7, 8.5]], label: "S'" }, { t: "pt", x: 5, y: 4 }, { t: "pt", x: 5, y: 6.5 }, { t: "yt", y: 6.5, x: 5, s: "P₀+T" }, { t: "yt", y: 4, x: 5, s: "P₀" }]} />
          </EGRow>
          <div style={E_P}>
            (a) 수요가 완전탄력적이면 조세는 100% 생산자부담이며 초과부담은 최대한 커진다.
            <br />(b) 수요가 완전비탄력적이면 조세는 100% 소비자부담이며 초과부담은 0이다.
          </div>
          <EGRow>
            <EG w={220} h={180} title="(c) 공급이 완전탄력적인 경우" items={[{ t: "line", pts: [[1.5, 9], [8, 1.5]], c: E_DARK, label: "D" }, { t: "line", pts: [[0, 4.5], [9, 4.5]], c: E_DARK, label: "S" }, { t: "line", pts: [[0, 6.5], [9, 6.5]], label: "S'" }, { t: "pt", x: 3.6, y: 6.5 }, { t: "pt", x: 5.3, y: 4.5 }, { t: "yt", y: 6.5, s: "P₀+T", line: false }, { t: "yt", y: 4.5, s: "P₀", line: false }]} />
            <EG w={220} h={180} title="(d) 공급이 완전비탄력적인 경우" items={[{ t: "line", pts: [[5, 0], [5, 9.5]], c: E_DARK, label: "S", lx: 5, ly: 9.5 }, { t: "line", pts: [[2, 7], [8, 4]], c: E_DARK, label: "D" }, { t: "line", pts: [[2, 5], [8, 2]], label: "D−T" }, { t: "pt", x: 5, y: 5.5 }, { t: "pt", x: 5, y: 3.5 }, { t: "yt", y: 5.5, x: 5, s: "P₀" }, { t: "yt", y: 3.5, x: 5, s: "P₀−T" }]} />
          </EGRow>
          <div style={E_P}>
            (c) 공급이 완전탄력적이면 조세는 100% 소비자부담이며 초과부담은 최대한 커진다.
            <br />(d) 공급이 완전비탄력적이면 조세는 100% 생산자부담이며 초과부담은 0이다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 초과부담에 관한 추가적인 논의">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 160 }}>완전보완재</td>
                  <td style={E_TD}>
                    두 재화가 완전보완재(Leontief 효용함수) 관계이어서 무차별곡선이 <Ei>L</Ei>자 형태이면 조세부과로 인한 가격변화 시 소득효과만 발생하고 대체효과가 발생하지 않으므로 초과부담은 발생하지 않는다.
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>다른 시장에 왜곡이 있는 경우</td>
                  <td style={E_TD}>
                    두 재화 <Ei>X</Ei>, <Ei>Y</Ei>가 대체재 관계에 있고, <Ei>Y</Ei>재 시장에 이미 조세가 부과되어 있는 상태에서 <Ei>X</Ei>재에 조세가 부과되면 오히려 경제전체의 초과부담은 줄어들 수도 있다.
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>조세부과 후 거래량이 불변인 경우</td>
                  <td style={E_TD}>
                    ① 조세부과 후 거래량이 불변인 경우에도 초과부담은 발생한다.
                    <br />② <Ei>X</Ei>재가 열등재이고 소득효과와 대체효과의 크기가 동일하다면 <Ei>X</Ei>재에 조세가 부과되더라도 거래량은 불변이다. 그러나 대체효과가 발생하므로 초과부담은 여전히 발생한다.
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>조세부과 후 시장가격에 변화가 없는 경우</td>
                  <td style={E_TD}>조세부과 후 해당 재화의 시장가격에 변화가 없는 경우에도 초과부담은 발생한다. 수평의 수요곡선을 생각해 보라.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 종량세 vs. 종가세">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={{ ...E_TH, width: 130 }}>구 분</th>
                  <th style={E_TH}>종량세</th>
                  <th style={E_TH}>종가세</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_LAB}>내 용</td>
                  <td style={E_TD}>
                    단위당 <Ei>T</Ei>원의 조세를 부과
                  </td>
                  <td style={E_TD}>
                    가격의 <Ei>t</Ei>%만큼을 조세로 부과
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>단위당 조세액</td>
                  <td style={E_TD}>가격과 무관하게 단위당 조세액 일정함</td>
                  <td style={E_TD}>가격이 높을수록 단위당 조세액 증가함</td>
                </tr>
                <tr>
                  <td style={E_LAB}>생산자에게 조세가 부과되는 경우</td>
                  <td style={E_TDC}>
                    <EG w={220} h={160} items={[{ t: "line", pts: [[0, 1], [9, 5]], c: E_DARK, label: "S" }, { t: "line", pts: [[0, 3.5], [8, 7]], label: "S+T" }, { t: "txt", x: 2.2, y: 2.8, s: "↕ T원", c: "#6FA8C7" }, { t: "txt", x: 5.8, y: 5, s: "↕ T원", c: "#6FA8C7" }]} />
                  </td>
                  <td style={E_TDC}>
                    <EG w={220} h={160} items={[{ t: "line", pts: [[0, 1], [9, 5]], c: E_DARK, label: "S" }, { t: "line", pts: [[0, 1.5], [8, 7]], label: "S(1/(1−t))" }]} />
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>소비자에게 조세가 부과되는 경우</td>
                  <td style={E_TDC}>
                    <EG w={220} h={160} items={[{ t: "line", pts: [[0, 9], [9, 0]], c: E_DARK, label: "D" }, { t: "line", pts: [[0, 6], [6, 0]], label: "D−T" }, { t: "txt", x: 1.8, y: 6.2, s: "↕ T원", c: "#6FA8C7" }, { t: "txt", x: 4.6, y: 3.3, s: "↕ T원", c: "#6FA8C7" }]} />
                  </td>
                  <td style={E_TDC}>
                    <EG w={220} h={160} items={[{ t: "line", pts: [[0, 9], [9, 0]], c: E_DARK, label: "D", lx: 8.6, ly: 1.4 }, { t: "line", pts: [[0, 5], [9, 0]], label: "D(1−t)", lx: 5.5, ly: 2.2 }, { t: "pt", x: 9, y: 0 }]} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 보조금의 효과">
          <EGRow>
            <EG
              w={290}
              h={220}
              items={[
                { t: "area", pts: [[0, 6.8], [5, 6.8], [5, 5.5], [0, 5.5]], c: E_AREA_L },
                { t: "area", pts: [[0, 5.5], [5, 5.5], [5, 4.3], [0, 4.3]], c: E_AREA_G },
                { t: "area", pts: [[4, 5.5], [5, 6.8], [5, 4.3]], c: "rgba(90,90,90,0.9)" },
                { t: "line", pts: [[0, 9.5], [8.5, 1]], c: E_DARK, label: "D" },
                { t: "line", pts: [[0, 1.5], [7.5, 9.5]], c: E_DARK, label: "S" },
                { t: "line", pts: [[1.5, 0], [8.5, 7.5]], label: "S보조금" },
                { t: "pt", x: 4, y: 5.5 },
                { t: "pt", x: 5.2, y: 4.3 },
                { t: "yt", y: 6.8, x: 5, s: "P생산자" },
                { t: "yt", y: 5.5, x: 4, s: "P₀" },
                { t: "yt", y: 4.3, x: 5.2, s: "P소비자" },
                { t: "xt", x: 4, y: 4.3, s: "Q₀" },
                { t: "xt", x: 5.2, y: 4.3, s: "Q₁" },
                { t: "txt", x: 1.8, y: 5.95, s: "B", c: "#EDE7D9" },
                { t: "txt", x: 1.8, y: 4.75, s: "A", c: "#EDE7D9" },
                { t: "txt", x: 4.4, y: 5.4, s: "C", c: "#EDE7D9", size: 9 },
                { t: "txt", x: 6.6, y: 6.2, s: "단위당 보조금", c: "#6FA8C7", size: 9.5 },
              ]}
            />
            <ESide rows={[["소비자잉여 :", "+A"], ["생산자잉여 :", "+B"], ["정부의 보조금 지출 :", "−(A + B + C)"], ["사회후생변화 :", "−C"]]} />
          </EGRow>
          <div style={E_P}>
            ① 조세와 보조금은 동일한 경제적 효과가 방향만 반대로 발생한다.
            <br />② 보조금지급의 실질적 효과는 보조금을 누구에게 지급하든 동일하다.
            <br />③ 보조금지급으로 소비자 가격은 하락하고, 생산자 가격은 상승한다.
            <br />④ 정부는 (<Ei>A + B + C</Ei>) 만큼의 보조금 지출이 발생하고 거래량은 증가한다.
            <br />⑤ 소비자잉여는 □<Ei>A</Ei>만큼 증가하고 □<Ei>A</Ei>의 크기는 수요의 가격탄력성에 반비례한다.
            <br />⑥ 생산자잉여는 □<Ei>B</Ei>만큼 증가하고 □<Ei>B</Ei>의 크기는 공급의 가격탄력성에 반비례한다.
            <br />⑦ △<Ei>C</Ei>만큼 초과부담(후생손실)이 발생하고 △<Ei>C</Ei>의 크기는 탄력성에 비례한다.
            <br />⑧ 비탄력적일수록 조세부담도 크고, 보조금의 혜택도 커진다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="6. OX 문제">
          <EOX
            items={[
              ["소비자잉여가 증가하면 소비자의 지출액이 그만큼 작아진다.", "×"],
              ["소비자 잉여란 소비자가 어떤 상품을 소비하기 위해 지불할 용의가 있는 금액과 실제로 지불한 가격의 차이를 의미한다.", "○"],
              ["시장균형가격 이외의 어떤 가격에서 소비자잉여와 생산자잉여를 측정해도 균형가격에서 측정된 사회적 잉여보다 항상 작다.", "○"],
              ["최고가격제에서 정부가 설정하는 최고가격의 크기는 균형가격보다 높아야 한다.", "×"],
              ["실효성 있는 최고가격이 설정되면 시장에서 초과수요의 문제가 발생한다.", "○"],
              ["최고가격제의 효과는 수요의 가격탄력성에 반비례한다.", "×"],
              ["최저임금제 실시 이후 총노동소득이 감소하였다면 반드시 노동수요는 탄력적이다.", "○"],
              ["수요가 비탄력적이고 공급이 탄력적일 때 조세를 부과하면 생산자가 소비자보다 더 많이 부담하게 된다.", "×"],
              ["조세를 부과할 때의 후생손실은 단기보다 장기에 더 크다.", "○"],
              ["수요와 공급이 탄력적일수록 정부의 조세수입은 증가한다.", "×"],
              ["수요와 공급이 탄력적일수록 초과부담의 크기는 감소한다.", "×"],
              ["수요의 가격탄력성이 4이며 공급의 가격탄력성이 1일 때 단위당 100원의 조세가 부과되면 소비자가격 상승의 크기는 20원이 된다.", "○"],
              ["초과부담은 세율에 비례하므로 세율이 2배가 되면 초과부담도 2배가 된다.", "×"],
              [<>수요함수가 <Ei>Q</Ei> = 100인 상품에 대하여 조세를 부과하면 이 세금은 모두 생산자가 부담한다.</>, "×"],
              ["수요의 소득탄력성이 작은 상품일수록 조세를 부과하면 소비자가 더 불리해진다.", "×"],
              ["대체재의 수가 많은 상품일수록 조세로 인한 소비자 부담이 작다.", "○"],
              ["수요가 완전탄력적이면 공급이 증가해도 가격은 상승하지 않는다.", "○"],
              ["사과에 조세를 부과한 후 사과의 거래량이 불변이면 초과부담은 발생하지 않는다.", "×"],
              ["두 재화가 완전보완재인 경우 물품세 부과로 인한 초과부담은 발생하지 않는다.", "○"],
              ["보조금 지급 시 수요가 탄력적이고 공급이 비탄력적일수록 보조금 지급에 따른 혜택은 생산자가 더 크다.", "○"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-ec4-tax" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.05 한계효용이론 (p.103~106)
=================================================== */
const EC5_EYE = "미시경제 · CH.05 한계효용이론";

function Ec5BasicsContent({ crumbItems }) {
  const ACCENT = E_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC5_EYE} title="Ⅰ. 소비자이론의 기초" />

        <ContentBox accent={ACCENT} label="1. 효용과 효용함수">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 130 }}>효 용</td>
                <td style={E_TD}>소비자가 재화나 서비스를 소비함으로써 주관적으로 느끼는 만족</td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  <Hl c={HL_GREEN}>기수적 효용</Hl>
                </td>
                <td style={E_TD}>절대적인 크기로 측정된 효용</td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  <Hl c={HL_GREEN}>서수적 효용</Hl>
                </td>
                <td style={E_TD}>순서로만 측정된 효용</td>
              </tr>
              <tr>
                <td style={E_LAB}>효용함수</td>
                <td style={E_TD}>
                  일정기간 동안 한 재화의 소비량과 그에 따른 총효용의 관계를 나타내는 함수
                  <br />
                  <Ei>U = f(X, Y)</Ei>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 소비자이론의 구분">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 520 }}>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 160 }} rowSpan={4}>
                    소비자이론
                    <br />= 최적소비조건
                    <br />= 효용극대화조건
                  </td>
                  <td style={E_TDC} rowSpan={3}>확실성하의 소비자이론</td>
                  <td style={E_TDC}>한계효용이론(기수적 효용이론)</td>
                </tr>
                <tr>
                  <td style={E_TDC}>무차별곡선이론(서수적 효용이론)</td>
                </tr>
                <tr>
                  <td style={E_TDC}>현시선호이론(객관적 효용이론)</td>
                </tr>
                <tr>
                  <td style={E_TDC}>불확실성하의 소비자이론</td>
                  <td style={E_TDC}>기대효용이론</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 총(total) vs. 평균(average) vs. 한계(marginal)">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 130 }}>총(total)</td>
                <td style={E_TD}>
                  • 한계(marginal)값의 합
                  <br />• 한계의 적분값(한계효용곡선의 하방의 면적)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>평균(average)</td>
                <td style={E_TD}>
                  • 총(total)/변수
                  <br />• 총(total)곡선의 한 점과 원점을 이은 직선의 기울기
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>한계(marginal)</td>
                <td style={E_TD}>
                  • 총(total)의 추가적인 변화 크기 = 총(total)의 변화분 = 총(total)의 미분값
                  <br />• 총(total)곡선의 한 점에서의 접선의 기울기
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-ec5-basics" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec5MarginalContent({ crumbItems }) {
  const ACCENT = E_ACC;
  // TU = -x^3/... : 변곡점 Q0=3, AU최대 Q1=4.5, TU최대 Q2=6
  const TU = (x) => (-(x ** 3) / 3 + 3 * x * x) * 0.6;
  const MU = (x) => (-(x * x) + 6 * x) * 0.6;
  const AU = (x) => (-(x * x) / 3 + 3 * x) * 0.6;
  const bx = { blue: "#2B5C86" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC5_EYE} title="Ⅱ. 한계효용이론" />

        <ContentBox accent={ACCENT} label="1. 총효용 vs. 평균효용 vs. 한계효용">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 560 }}>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 140 }}>
                    총효용(<Ei>TU</Ei>)
                  </td>
                  <td style={E_TD}>
                    ① 소비자가 일정량의 재화 소비로부터 얻을 수 있는 주관적인 만족의 총량
                    <br />② 한계효용의 합 또는 한계효용의 적분값
                    <br />③ 한계효용곡선 하방의 면적
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    평균효용(<Ei>AU</Ei>)
                  </td>
                  <td style={E_TD}>
                    ① 총효용/소비량 ( <Ei>AU</Ei> = <EFrac n={<Ei>TU</Ei>} d={<Ei>Q</Ei>} /> )
                    <br />② 총효용곡선의 한 점과 원점을 이은 직선의 기울기
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    한계효용(<Ei>MU</Ei>)
                  </td>
                  <td style={E_TD}>
                    ① 재화소비 1단위 증가에 따른 총효용의 추가적인 변화 크기
                    <br />② 총효용의 미분값 ( <Ei>MU</Ei> = <EFrac n={<Ei>ΔTU</Ei>} d={<Ei>ΔQ</Ei>} /> )
                    <br />③ 총효용곡선의 한 점에서의 접선의 기울기
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    총효용과
                    <br />
                    한계효용의 관계
                  </td>
                  <td style={E_TD}>
                    ① <Ei>MU &gt; 0</Ei> → <Ei>TU</Ei>⇧
                    <br />② <Ei>MU &lt; 0</Ei> → <Ei>TU</Ei>⇩
                    <br />③ <Ei>MU = 0</Ei> → <Ei>TU</Ei> 극대화
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    그 림
                    <br />
                    <span style={{ color: CRITICAL_COLOR, fontSize: 12 }}>암기</span>
                  </td>
                  <td style={E_TDC}>
                    <EG
                      w={300}
                      h={190}
                      xM={8}
                      yM={24}
                      yl="TU"
                      items={[
                        { t: "line", pts: [[0, 0], [4.5, TU(4.5)]], c: "#5B6470", w: 1, dash: true },
                        { t: "fn", f: TU, from: 0, to: 7.2, label: "TU", ly: TU(7.2) - 3 },
                        { t: "pt", x: 3, y: TU(3), label: "a", dx: -10 },
                        { t: "pt", x: 4.5, y: TU(4.5), label: "b", dx: -10 },
                        { t: "pt", x: 6, y: TU(6), label: "c", dy: -6 },
                        { t: "xt", x: 3, y: TU(3), s: "Q₀" },
                        { t: "xt", x: 4.5, y: TU(4.5), s: "Q₁" },
                        { t: "xt", x: 6, y: TU(6), s: "Q₂" },
                      ]}
                    />
                    <br />
                    <EG
                      w={300}
                      h={180}
                      xM={8}
                      yM={6.5}
                      yl="AU·MU"
                      items={[
                        { t: "fn", f: MU, from: 3, to: 6.15, c: "rgba(92,190,100,0.55)", w: 9 },
                        { t: "fn", f: AU, from: 0, to: 7.6, label: "AU" },
                        { t: "fn", f: MU, from: 0, to: 6.15, label: "MU", lx: 6.3, ly: 0.6 },
                        { t: "pt", x: 3, y: MU(3), label: "a'", dx: -12 },
                        { t: "pt", x: 4.5, y: MU(4.5), label: "b'" },
                        { t: "pt", x: 6, y: 0, label: "c'" },
                        { t: "xt", x: 3, y: MU(3), s: "Q₀" },
                        { t: "xt", x: 4.5, y: MU(4.5), s: "Q₁" },
                        { t: "xt", x: 6, y: 0.01, s: "Q₂", line: false },
                      ]}
                    />
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    <Hl c={HL_GREEN}>한계효용체감의 법칙</Hl>
                  </td>
                  <td style={E_TD}>
                    ① 한 상품의 소비량을 증가(감소)시킴에 따라 그 상품의 한계효용이 점차 감소(증가)하는 현상
                    <br />②{" "}
                    <Hl c={HL_GREEN}>
                      <Ei>Q</Ei>⇧ → <Ei>MU</Ei>⇩
                    </Hl>
                    ,{" "}
                    <Hl c={HL_GREEN}>
                      <Ei>Q</Ei>⇩ → <Ei>MU</Ei>⇧
                    </Hl>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 소비자 균형(효용극대화의 달성)">
          <div style={E_P}>
            ① <Hl c={HL_YELLOW}>(화폐 1원당)</Hl> 한계효용균등의 법칙
            <div style={E_IND}>
              각 상품 마지막 소비단위에서의 <Hl c={HL_YELLOW}>각 재화 1원 어치의</Hl> 한계효용이 균등화되도록 각 재화의 소비량을 결정할 때 총효용이 극대화된다는 법칙
            </div>
          </div>
          <div style={{ ...E_BOX, textAlign: "center", margin: "8px 0" }}>
            <EFrac n={<Ei>MU<sub>X</sub></Ei>} d={<Ei>P<sub>X</sub></Ei>} /> = <EFrac n={<Ei>MU<sub>Y</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> = …… ={" "}
            <EFrac n={<Ei>MU<sub>n</sub></Ei>} d={<Ei>P<sub>n</sub></Ei>} /> = <Ei>k</Ei> (화폐 1단위의 한계효용)
          </div>
          <div style={E_P}>② 소비조정과정</div>
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={{ ...E_TH, width: 150 }}>상 황</th>
                <th style={E_TH}>소비조정과정</th>
              </tr>
            </thead>
            <tbody>
              {[
                [">", "X재 소비증가 + Y재 소비감소", true],
                ["=", "효용극대화 충족 상태", false],
                ["<", "X재 소비감소 + Y재 소비증가", true],
              ].map(([op, t, b]) => (
                <tr key={op}>
                  <td style={E_TDC}>
                    <EFrac n={<Ei>MU<sub>X</sub></Ei>} d={<Ei>P<sub>X</sub></Ei>} /> {op} <EFrac n={<Ei>MU<sub>Y</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} />
                  </td>
                  <td style={E_TDC}>
                    {b ? (
                      <>
                        <span style={{ background: bx.blue, color: "#EDE7D9", padding: "3px 10px" }}>{t}</span> → 총효용 증가
                      </>
                    ) : (
                      t
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. A. Smith의 가치의 역설(paradox of value)">
          <div style={E_P}>
            ① 가치의 역설(가치의 이율배반현상)
            <div style={E_IND}>물(사용가치 &gt; 교환가치) vs. 다이아몬드(사용가치 &lt; 교환가치)</div>
            ② 한계효용학파의 견해
          </div>
          <div style={{ ...E_BOX, margin: "6px 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <span>재화의 가치</span>
            <span style={{ fontSize: 22, color: "#8A8F98" }}>&lt;</span>
            <span>
              사용가치 → 총효용(<Ei>TU</Ei>)이 결정
              <br />
              교환가치 → 한계효용(<Ei>MU</Ei>)이 결정
            </span>
          </div>
          <div style={E_P}>
            ③ 가치의 역설에 대한 해설
            <div style={E_IND}>
              물은 총효용은 높으나 한계효용은 매우 작으므로 낮은 가격에서 결정되고, 다이아몬드는 총효용은 낮으나 한계효용이 매우 높으므로 가격이 매우 높다.{" "}
              <Hl c={HL_YELLOW}>한계효용학파에 따르면 가치의 역설은 역설적인 현상이 아닌 합리적 의사결정의 결과이다.</Hl>
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. OX 문제">
          <EOX
            items={[
              ["한계효용이 영(0)이면 총효용이 극대화된다.", "○"],
              ["한계효용이 감소하면 총효용도 감소한다.", "×"],
              ["총효용이 증가하면 한계효용은 증가한다.", "×"],
              ["한계효용을 모두 합하면 총효용의 값보다 크다.", "×"],
              ["음(陰)의 한계효용은 존재할 수 없다.", "×"],
              ["모든 재화소비에 있어 재화 1단위당 한계효용이 동일할 때 총효용이 극대가 된다.", "×"],
              [<><Ei>X</Ei>재의 한계효용이 <Ei>Y</Ei>재의 한계효용보다 큰 경우, <Ei>X</Ei>재의 소비량을 증가시키고 <Ei>Y</Ei>재의 소비량을 감소시키면 총효용이 증가한다.</>, "×"],
              [<>한계효용 체감의 법칙이 성립하면 <Ei>X</Ei>재의 소비량이 감소할수록 <Ei>X</Ei>재의 한계효용이 감소한다.</>, "×"],
              ["효용이론에서 재화의 시장가치, 즉 가격은 총효용에 의해 결정된다.", "×"],
              ["물과 다이아몬드의 가치의 역설은 비합리적 의사결정의 결과이다.", "×"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-ec5-marginal" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.06 무차별곡선이론 (p.111~126)
=================================================== */
const EC6_EYE = "미시경제 · CH.06 무차별곡선이론";
const ec6Hyp = (k) => ({ t: "fn", f: (x) => k / x, from: k / 9.5, to: 9.5 });
function EBlue({ children }) {
  return <span style={{ background: "#2B5C86", color: "#EDE7D9", padding: "2px 8px", borderRadius: 3 }}>{children}</span>;
}

function Ec6OverviewContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const ov = { background: "#2B5C86", color: "#EDE7D9", borderRadius: "50%", padding: "8px 14px", textAlign: "center", fontSize: 12 };
  const bx = { background: "#2B5C86", color: "#EDE7D9", borderRadius: 4, padding: "6px 10px", textAlign: "center", fontSize: 12 };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC6_EYE} title="Ⅰ. 무차별곡선이론의 개요" />

        <ContentBox accent={ACCENT} label="1. 무차별곡선이론의 구조">
          <div style={E_SCROLL}>
            <div style={{ minWidth: 560, display: "grid", gridTemplateColumns: "1.3fr 20px 1fr 20px 1fr 20px 1.3fr", alignItems: "center", rowGap: 6, textAlign: "center" }}>
              <div />
              <div />
              <div style={ov}>
                객관적 조건
                <br />
                (소득, <Ei>P<sub>X</sub></Ei>, <Ei>P<sub>Y</sub></Ei>)
              </div>
              <div style={{ color: "#8A8F98" }}>+</div>
              <div style={ov}>
                주관적 조건
                <br />
                (기호, 선호)
              </div>
              <div />
              <div />
              <div />
              <div />
              <div style={{ color: "#8A8F98" }}>‖</div>
              <div style={{ color: "#8A8F98" }}>↓</div>
              <div style={{ color: "#8A8F98" }}>‖</div>
              <div />
              <div />
              <div style={bx}>
                예산제약식
                <br />
                (<Ei>M = P<sub>X</sub>·X + P<sub>Y</sub>·Y</Ei>)
              </div>
              <div style={{ color: "#8A8F98" }}>→</div>
              <div style={bx}>예산선</div>
              <div />
              <div style={bx}>무차별곡선</div>
              <div style={{ color: "#8A8F98" }}>←</div>
              <div style={bx}>
                효용함수
                <br />
                (<Ei>U = f(X, Y)</Ei>)
              </div>
              <div />
              <div />
              <div style={{ color: "#8A8F98" }}>└─</div>
              <div style={ov}>소비행위</div>
              <div style={{ color: "#8A8F98" }}>─┘</div>
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 무차별곡선이론의 의의">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 110 }}>의 의</td>
                <td style={E_TD}>
                  ① <Hl c={HL_YELLOW}>서수적 효용이론</Hl>
                  <br />② 기수적 효용이론인 한계효용이론의 문제점을 극복
                  <br />③ 대체효과와 소득효과의 정확한 분석
                  <br />④ 정교한 분석을 통한 현실경제에 대한 폭넓은 응용
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              {E_STAR}3. 합리적 경제주체의 조건(= 선호의 기본공리)
            </>
          }
        >
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 110 }}>완비성</td>
                <td style={E_TD}>
                  임의의 두 소비묶음 간의 선호의 순서를 판단할 수 있다.
                  <br />(<Ei>X &gt; Y</Ei> 또는 <Ei>X &lt; Y</Ei> 또는 <Ei>X = Y</Ei>의 판단이 가능해야 한다.)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>이행성</td>
                <td style={E_TD}>
                  <Ei>X &gt; Y</Ei>이고 <Ei>Y &gt; Z</Ei>이면 반드시 <Ei>X &gt; Z</Ei>이어야 한다.
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>연속성</td>
                <td style={E_TD}>단절되지 않은 연속적인 선호체계를 가져야 한다.</td>
              </tr>
              <tr>
                <td style={E_LAB}>단조성</td>
                <td style={E_TD}>
                  소비량이 증가하면 효용도 증가한다(= 다다익선 = the more, the better) (<Ei>MU ≥ 0</Ei>).
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>볼록성</td>
                <td style={E_TD}>극단적인 소비묶음보다 여러 재화를 고루 소비하는 것을 선호한다(중용의 미덕).</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-ec6-overview" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec6BudgetContent({ crumbItems }) {
  const ACCENT = E_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC6_EYE} title="Ⅱ. 예산선(소비행위의 객관적 조건)" />

        <ContentBox accent={ACCENT} label="1. 예산선">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 120 }}>개 념</td>
                <td style={E_TD}>주어진 소득 아래서 구입 가능한 재화의 구입량을 나타낸 것</td>
              </tr>
              <tr>
                <td style={E_LAB}>예산제약식</td>
                <td style={E_TD}>
                  <span style={{ border: `1px solid ${CRITICAL_COLOR}`, padding: "0 4px" }}>
                    <Ei>M = P<sub>X</sub> · X + P<sub>Y</sub> · Y</Ei>
                  </span>{" "}
                  → <Ei>Y</Ei> = − <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> · <Ei>X</Ei> + <EFrac n={<Ei>M</Ei>} d={<Ei>P<sub>Y</sub></Ei>} />
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>예산선의 기울기</td>
                <td style={E_TD}>
                  예산선의 기울기 = <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> = 시장에서 객관적으로 평가된 상대적 가치
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>예산선의 의미</td>
                <td style={E_TD}>
                  • 예산선 내부의 면적은 소비자의 소비가능영역을 의미함
                  <br />• 예산선 위의 모든 점에서는 소비지출액이 동일함
                  <div style={{ textAlign: "center" }}>
                    <EG
                      xl="X"
                      yl="Y"
                      items={[
                        { t: "area", pts: [[0, 0], [0, 8], [8, 0]], c: E_AREA_L },
                        { t: "line", pts: [[0, 8], [8, 0]], c: E_DARK },
                        { t: "yt", y: 8, s: "M/Pʏ" },
                        { t: "xt", x: 8, s: "M/Pₓ" },
                        { t: "txt", x: 1.2, y: 2.5, s: "소비가능영역" },
                        { t: "txt", x: 4.6, y: 6, s: "예산선(기울기=Pₓ/Pʏ)", c: "#6FA8C7", size: 9.5 },
                      ]}
                    />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 예산선의 이동">
          <EGRow>
            <EG w={200} h={170} xl="X" yl="Y" title="(a) 〈Pₓ의 변화〉" items={[{ t: "line", pts: [[0, 7], [6, 0]], c: E_DARK }, { t: "line", pts: [[0, 7], [3.5, 0]] }, { t: "line", pts: [[0, 7], [9, 0]] }, { t: "pt", x: 0, y: 7 }, { t: "txt", x: 2.6, y: 1, s: "Pₓ↑" }, { t: "txt", x: 6.3, y: 1, s: "Pₓ↓" }]} />
            <EG w={200} h={170} xl="X" yl="Y" title="(b) 〈Pʏ의 변화〉" items={[{ t: "line", pts: [[0, 6], [9, 0]], c: E_DARK }, { t: "line", pts: [[0, 8.5], [9, 0]] }, { t: "line", pts: [[0, 4], [9, 0]] }, { t: "pt", x: 9, y: 0 }, { t: "txt", x: 0.4, y: 7.3, s: "Pʏ↓" }, { t: "txt", x: 0.4, y: 4.8, s: "Pʏ↑" }]} />
            <EG w={200} h={170} xl="X" yl="Y" title="(c) 〈소득(M)의 변화〉" items={[{ t: "line", pts: [[0, 6.5], [7, 0]], c: E_DARK }, { t: "line", pts: [[0, 8.5], [9.2, 0]] }, { t: "line", pts: [[0, 4.5], [4.8, 0]] }, { t: "txt", x: 4.6, y: 4.6, s: "소득↑" }, { t: "txt", x: 2.8, y: 2.6, s: "소득↓" }]} />
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 예외적인 예산선">
          <EGRow>
            <EG w={200} h={170} xM={70} yM={50} xl="X" yl="Y" title="(a) X재 구입량이 제한된 경우" items={[{ t: "line", pts: [[0, 40], [30, 16], [30, 0]], c: E_DARK, w: 2.4 }, { t: "line", pts: [[30, 16], [50, 0]], c: "#5B6470", w: 1, dash: true }, { t: "pt", x: 30, y: 16, label: "a" }, { t: "yt", y: 40, s: "40" }, { t: "xt", x: 30, s: "30" }, { t: "xt", x: 50, s: "50" }]} />
            <EG w={200} h={170} xM={70} yM={50} xl="X" yl="Y" title="(b) X재 가격 할인의 경우" items={[{ t: "line", pts: [[0, 40], [40, 8], [60, 0]], c: E_DARK, w: 2.4 }, { t: "line", pts: [[40, 8], [50, 0]], c: "#5B6470", w: 1, dash: true }, { t: "pt", x: 40, y: 8, label: "b" }, { t: "yt", y: 40, s: "40" }, { t: "xt", x: 40, y: 8, s: "40" }, { t: "xt", x: 50, s: "50" }, { t: "xt", x: 60, s: "60" }]} />
            <EG w={200} h={170} xM={70} yM={50} xl="X" yl="Y" title="(c) 현물보조(X재)를 지급할 때" items={[{ t: "line", pts: [[0, 40], [10, 40], [60, 0]], c: E_DARK, w: 2.4 }, { t: "line", pts: [[0, 40], [50, 0]], c: "#5B6470", w: 1, dash: true }, { t: "pt", x: 10, y: 40, label: "c" }, { t: "yt", y: 40, s: "40", line: false }, { t: "xt", x: 10, y: 40, s: "10" }, { t: "xt", x: 50, s: "50" }, { t: "xt", x: 60, s: "60" }]} />
          </EGRow>
        </ContentBox>

        <NotesSection storageKey="notes-ec6-budget" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec6IndiffContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const I = (k, label) => ({ ...ec6Hyp(k), label });
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC6_EYE} title="Ⅲ. 무차별곡선(소비행위의 주관적 조건)" />

        <ContentBox accent={ACCENT} label="1. 무차별곡선">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 110 }}>개 념</td>
                <td style={E_TD}>
                  소비자에게 동일한 효용을 주는 <Ei>X</Ei>재와 <Ei>Y</Ei>재의 조합점을 연결한 곡선
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>특 징</td>
                <td style={E_TD}>
                  ① 원점에서 멀어질수록 높은 효용(단조성)
                  <br />② 우하향(대체가능성, 단조성)
                  <br />③ 교차하지 않음(이행성)
                  <br />④ 좌표평면상의 어느 점에서도 무차별곡선을 그릴 수 있음(완비성)
                  <br />⑤ 단절되지 않는 부드러운 무차별곡선(연속성)
                  <br />⑥ 원점에 볼록한 무차별곡선(볼록성)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>일반적인 형태</td>
                <td style={E_TD}>
                  일반적으로 원점에 대해 볼록한 형태 → 한계대체율체감의 법칙
                  <div style={{ textAlign: "center" }}>
                    <EG
                      w={300}
                      h={210}
                      xM={12}
                      yM={12}
                      xl="X(사과)"
                      yl="(배) Y"
                      items={[
                        I(14, "U=10"),
                        I(24, "U=20"),
                        I(42, "U=30"),
                        { t: "pt", x: 2.4, y: 10, label: "u=20" },
                        { t: "pt", x: 4, y: 6, label: "a" },
                        { t: "pt", x: 7, y: 6, label: "c" },
                        { t: "pt", x: 7, y: 3.43, label: "b" },
                        { t: "yt", y: 10, x: 2.4, s: "10" },
                        { t: "yt", y: 6, x: 7, s: "6" },
                        { t: "xt", x: 2.4, y: 10, s: "2" },
                        { t: "xt", x: 4, y: 6, s: "4" },
                        { t: "xt", x: 7, y: 6, s: "7" },
                        { t: "line", pts: [[2, 1], [8.5, 10]], c: CRITICAL_COLOR, w: 1 },
                        { t: "txt", x: 8.7, y: 10, s: "효용증가", c: CRITICAL_COLOR },
                      ]}
                    />
                  </div>
                  <span style={{ color: "#6FA8C7" }}>※ U = 20, U = 30과 같은 기수적인 표현은 이해를 돕기 위한 것일 뿐 실제로는 서수적인 표현으로 나타내야 함</span>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 한계대체율(MRS)">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 110 }}>개 념</td>
                <td style={E_TD}>
                  동일한 효용을 유지하면서 <Ei>X</Ei>재 1단위 소비증가를 위해 포기할 수 있는 <Ei>Y</Ei>재의 소비량의 크기 = <Ei>X</Ei>재와 <Ei>Y</Ei>재의 소비자의 주관적인 가치(교환비율)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>표 현</td>
                <td style={E_TD}>
                  <div style={{ textAlign: "center" }}>
                    <EG xl="X" yl="Y" items={[{ ...ec6Hyp(14), label: "I" }, { t: "line", pts: [[1.4, 10], [7, 2]], c: E_DARK }, { t: "pt", x: 2.6, y: 5.38 }, { t: "pt", x: 4.6, y: 3.04 }, { t: "yt", y: 5.38, x: 2.6, s: "Y₀" }, { t: "yt", y: 3.04, x: 4.6, s: "Y₁" }, { t: "xt", x: 2.6, y: 3.04, s: "X₀" }, { t: "xt", x: 4.6, y: 3.04, s: "X₁" }, { t: "txt", x: 3.2, y: 4.2, s: "ΔY" }, { t: "txt", x: 3.4, y: 2.2, s: "ΔX" }, { t: "txt", x: 6, y: 1.2, s: "MRSxy", size: 9.5 }]} />
                  </div>
                  한계대체율(<Ei>MRS<sub>XY</sub></Ei>) = 무차별곡선의(접선의) 기울기 = | <EFrac n={<Ei>ΔY</Ei>} d={<Ei>ΔX</Ei>} /> | ={" "}
                  <EFrac n={<Ei>MU<sub>X</sub></Ei>} d={<Ei>MU<sub>Y</sub></Ei>} />
                  <br />
                  &nbsp;&nbsp;&nbsp;= 소비자가 주관적으로 느끼는 “<Ei>X</Ei>재와 <Ei>Y</Ei>재의 가치비율”
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>한계대체율 체감의 법칙</td>
                <td style={E_TD}>
                  <div style={{ textAlign: "center" }}>
                    <EG
                      w={280}
                      xM={10}
                      yM={20}
                      xl="X"
                      yl="Y"
                      items={[
                        { t: "fn", f: (x) => 30 / (x + 0.5) - 1, from: 0.8, to: 8.5, label: "I" },
                        ...[
                          [1, 19, "A"],
                          [2, 11, "B"],
                          [3, 7.57, "C"],
                          [4, 5.67, "D"],
                          [5, 4.45, "E"],
                        ].map(([x, y, l]) => ({ t: "pt", x, y, label: l })),
                        { t: "txt", x: 0.4, y: 15, s: "5" },
                        { t: "txt", x: 1.6, y: 9, s: "4" },
                        { t: "txt", x: 2.6, y: 6.3, s: "3" },
                        { t: "txt", x: 3.6, y: 4.5, s: "2" },
                        { t: "arrow", from: [4.5, 18], to: [8, 11] },
                        { t: "txt", x: 7.2, y: 17, s: "MUx↓ / MUy↑", size: 9.5 },
                      ]}
                    />
                  </div>
                  ① 동일한 효용 하에서 <Ei>Y</Ei>재를 <Ei>X</Ei>재로 대체함에 따라 <Ei>MRS<sub>XY</sub></Ei>가 체감하는 것 (<Ei>X</Ei>⇧, <Ei>Y</Ei>⇩ → <Ei>MRS<sub>XY</sub></Ei>⇩)
                  <br />② <Hl c={HL_YELLOW}><Ei>MRS<sub>XY</sub></Ei>체감 = 볼록성</Hl>
                  <br />③ <Hl c={HL_YELLOW}>한계대체율이 체감한다고 하여 한계효용도 체감한다고 할 수는 없다.</Hl>
                  <div style={E_IND}>
                    → <Hl c={HL_YELLOW}><Ei>MRS<sub>XY</sub></Ei>체감과 <Ei>MU</Ei>체감은 별개의 개념임</Hl>(<Ei>MRS<sub>XY</sub></Ei>체감 ≠ <Ei>MU</Ei>체감)
                    <br />→ 단, 각 재화의 한계효용이 서로 독립적인 경우에 한계효용체감의 법칙이 성립하면 한계대체율은 체감한다.
                  </div>
                  <div style={{ ...E_BOX, textAlign: "center", marginTop: 6, border: "2px solid rgba(230,200,70,0.6)" }}>
                    <Ei>MRS<sub>XY</sub></Ei> 체감 &nbsp;
                    <span style={{ display: "inline-block", verticalAlign: "middle", fontSize: 11, lineHeight: 1.2 }}>
                      ──×──▶
                      <br />◀──○──
                    </span>
                    &nbsp; <Ei>MU</Ei> 체감
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 예외적인 무차별곡선">
          <EGRow>
            <EG w={200} h={170} xl="X" yl="Y" title="(a) 완전대체재 (U = aX + bY)" items={[{ t: "line", pts: [[0, 4], [4, 0]], label: "I₀" }, { t: "line", pts: [[0, 6.5], [6.5, 0]], label: "I₁" }, { t: "line", pts: [[0, 9], [9, 0]], label: "I₂" }, { t: "arrow", from: [2, 2], to: [6, 6] }]} />
            <EG w={200} h={170} xl="X" yl="Y" title="(b) 완전보완재 (U = min[X/a, Y/b])" items={[{ t: "line", pts: [[0, 0], [9, 9]], c: "#5B6470", w: 1, dash: true }, { t: "line", pts: [[2, 9], [2, 2], [9, 2]], label: "I₀" }, { t: "line", pts: [[4, 9], [4, 4], [9, 4]], label: "I₁" }, { t: "line", pts: [[6, 9], [6, 6], [9, 6]], label: "I₂" }, { t: "txt", x: 6.2, y: 9.3, s: "Y=(b/a)X", size: 9.5 }]} />
          </EGRow>
          <EGRow>
            <EG w={200} h={170} xl="X" yl="Y" title="(c) X재가 비재화 (U = Y − X²)" items={[2, 4, 6].map((c, i) => ({ t: "fn", f: (x) => c + 0.12 * x * x, from: 0.5, to: Math.sqrt((9.4 - c) / 0.12), label: ["I₀", "I₁", "I₂"][i] })).concat([{ t: "arrow", from: [6, 2], to: [2, 8] }])} />
            <EG w={200} h={170} xl="X" yl="Y" title="(d) Y재가 비재화 (U = X − Y²)" items={[2, 4, 6].map((c, i) => ({ t: "fn", f: (x) => Math.sqrt(Math.max(0, (x - c) * 8)), from: c, to: 9.5, label: ["I₂", "I₁", "I₀"][i] })).concat([{ t: "arrow", from: [2, 8], to: [7, 2] }])} />
          </EGRow>
          <EGRow>
            <EG w={200} h={170} xl="X" yl="Y" title="(e) X재가 중립재 (U = bY)" items={[{ t: "line", pts: [[0, 3], [8, 3]], label: "I₀" }, { t: "line", pts: [[0, 5], [8, 5]], label: "I₁" }, { t: "line", pts: [[0, 7], [8, 7]], label: "I₂" }, { t: "arrow", from: [4, 1], to: [4, 9] }]} />
            <EG w={200} h={170} xl="X" yl="Y" title="(f) Y재가 중립재 (U = aX)" items={[{ t: "line", pts: [[3, 0], [3, 8.5]], label: "I₀", lx: 2.6, ly: 9.2 }, { t: "line", pts: [[5, 0], [5, 8.5]], label: "I₁", lx: 4.6, ly: 9.2 }, { t: "line", pts: [[7, 0], [7, 8.5]], label: "I₂", lx: 6.6, ly: 9.2 }, { t: "arrow", from: [1, 4], to: [9, 4] }]} />
          </EGRow>
          <EGRow>
            <EG w={200} h={170} xl="X" yl="Y" title="(g) 두 재화 모두 비재화 (U = 1/(X²+Y²))" items={[4, 5.5, 7].map((r, i) => ({ t: "fn", f: (x) => Math.sqrt(Math.max(0, r * r - x * x)), from: r * 0.3, to: r * 0.97, label: ["I₂", "I₁", "I₀"][i] })).concat([{ t: "arrow", from: [6, 7], to: [1.5, 1.5] }])} />
            <EG w={200} h={170} xl="X" yl="Y" title={<>(h) 한계대체율이 체증 (<Hl c={HL_YELLOW}>U = X² + Y²</Hl>)</>} items={[4, 5.5, 7].map((r, i) => ({ t: "fn", f: (x) => Math.sqrt(Math.max(0, r * r - x * x)), from: r * 0.3, to: r * 0.97, label: ["I₀", "I₁", "I₂"][i] })).concat([{ t: "arrow", from: [1.5, 1.5], to: [6, 8] }])} />
          </EGRow>
        </ContentBox>

        <NotesSection storageKey="notes-ec6-indiff" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec6EquilibriumContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const m = (a) => <Ei>{a}</Ei>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC6_EYE} title="Ⅳ. 소비자균형(= 최적소비 = 효용극대화)" />

        <ContentBox accent={ACCENT} label="1. 소비자균형의 기본조건">
          <div style={E_P}>
            소비자균형은 무차별곡선과 예산선이 접하는 점(<Ei>E</Ei>점)에서 결정된다.
            <br />
            이때 무차별곡선의 기울기(<Ei>MRS<sub>XY</sub></Ei>)와 예산선의 기울기( <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> )는 같아진다.
          </div>
          <EGRow>
            <EG
              w={280}
              h={210}
              xl="X"
              yl="Y"
              items={[
                { t: "line", pts: [[0, 9], [9, 0]] },
                { t: "fn", f: (x) => 20.25 / x, from: 2.3, to: 9.5, c: E_DARK },
                { t: "pt", x: 1.5, y: 7.5, label: "a" },
                { t: "pt", x: 4.5, y: 4.5, label: "E(효용극대화)" },
                { t: "pt", x: 7, y: 2, label: "b" },
                { t: "txt", x: 2, y: 6, s: "Y⇩ X⇧", size: 9.5 },
                { t: "txt", x: 5.4, y: 2.6, s: "X⇩ Y⇧", size: 9.5 },
                { t: "txt", x: 0.2, y: 9.6, s: "MUx/MUy > Px/Py", size: 9 },
                { t: "txt", x: 6, y: 3.2, s: "MUx/MUy < Px/Py", size: 9 },
              ]}
            />
            <div style={{ display: "inline-block", verticalAlign: "middle", ...E_P, textAlign: "center", marginLeft: 10 }}>
              <div style={{ fontSize: 11, color: "#6FA8C7" }}>주관적 가치비율 &nbsp;&nbsp;&nbsp; 객관적 가치비율</div>
              <Ei>MRS<sub>XY</sub></Ei> = − <EFrac n={m("ΔY")} d={m("ΔX")} /> ={" "}
              <span style={{ border: "1px solid #C7C2B4", padding: "2px 6px" }}>
                <EFrac n={<Ei>MU<sub>X</sub></Ei>} d={<Ei>MU<sub>Y</sub></Ei>} /> = <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} />
              </span>
              <div>⇓</div>
              <span style={{ border: "1px solid #C7C2B4", padding: "4px 8px", display: "inline-block" }}>
                <EFrac n={<Ei>MU<sub>X</sub></Ei>} d={<Ei>P<sub>X</sub></Ei>} /> = <EFrac n={<Ei>MU<sub>Y</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} />
                <br />
                <span style={{ color: "#6FA8C7", fontSize: 11.5 }}>“화폐1원당 한계효용균등의 법칙”</span>
              </span>
            </div>
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 소비의 조정과정">
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={{ ...E_TH, width: 70 }}>소비점</th>
                <th style={{ ...E_TH, width: 140 }}>소비상태</th>
                <th style={E_TH}>소비의 조정</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_LAB}>E점</td>
                <td style={E_TDC}>
                  <Ei>MRS<sub>XY</sub></Ei> = <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} />
                </td>
                <td style={E_TD}>효용극대화의 상태</td>
              </tr>
              <tr>
                <td style={E_LAB}>a점</td>
                <td style={E_TDC}>
                  <Ei>MRS<sub>XY</sub></Ei> &gt; <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} />
                </td>
                <td style={E_TD}>
                  <span style={{ border: "1px solid #6FA8C7", padding: "0 4px" }}>X재 소비증가 + Y재 소비감소</span> → <Ei>E</Ei>점으로 이동
                  <br />→ (<Ei>MRS<sub>XY</sub></Ei>감소 + 효용증가) → 효용극대화
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>b점</td>
                <td style={E_TDC}>
                  <Ei>MRS<sub>XY</sub></Ei> &lt; <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} />
                </td>
                <td style={E_TD}>
                  <span style={{ border: "1px solid #6FA8C7", padding: "0 4px" }}>X재 소비감소 + Y재 소비증가</span> → <Ei>E</Ei>점으로 이동
                  <br />→ (<Ei>MRS<sub>XY</sub></Ei>증가 + 효용증가) → 효용극대화
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              {E_STAR}3. 주요 효용함수의 비교
            </>
          }
        >
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 680 }}>
              <thead>
                <tr>
                  <th style={{ ...E_TH, width: 60 }}>구 분</th>
                  <th style={E_TH}>선형(완전대체재)</th>
                  <th style={E_TH}>Leontief(완전보완재)</th>
                  <th style={E_TH}>Cobb-Douglas</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_LAB}>효용함수</td>
                  <td style={E_TDC}><Ei>U = aX + bY</Ei></td>
                  <td style={E_TDC}>
                    <Ei>U</Ei> = min[ <EFrac n={m("X")} d={m("a")} />, <EFrac n={m("Y")} d={m("b")} /> ]
                  </td>
                  <td style={E_TDC}>
                    <Ei>U = AX<sup>α</sup>Y<sup>β</sup></Ei>
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>의 미</td>
                  <td style={E_TD}><Ei>X</Ei>, <Ei>Y</Ei>재 중 어떤 재화를 소비해도 효용을 얻을 수 있음</td>
                  <td style={E_TD}><Ei>X</Ei>, <Ei>Y</Ei>를 <Ei>a : b</Ei>의 비율로 소비해야 효용극대화 달성</td>
                  <td style={E_TD}>가장 일반적인 효용함수</td>
                </tr>
                <tr>
                  <td style={E_LAB}><Ei>MRS<sub>XY</sub></Ei></td>
                  <td style={E_TD}><Ei>MRS<sub>XY</sub> = a/b</Ei> … 일정</td>
                  <td style={E_TD}><Ei>MRS<sub>XY</sub></Ei> = 0 또는 ∞</td>
                  <td style={E_TD}>
                    <Ei>MRS<sub>XY</sub></Ei> = ( <EFrac n={m("α")} d={m("β")} /> )( <EFrac n={m("Y")} d={m("X")} /> ) … 체감
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    특 징
                    <br />
                    <span style={{ color: CRITICAL_COLOR }}>★</span>
                  </td>
                  <td style={E_TD}>
                    ① 1차 동차함수
                    <br />② <Ei>X</Ei>, <Ei>Y</Ei>는 완전대체재
                    <br />③ <Ei>MRS<sub>XY</sub></Ei> &gt; <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> 인 경우
                    <div style={E_IND}>
                      → <Ei>X</Ei>재만 소비
                      <br />→ <Ei>ICC</Ei> = 가로축
                      <br />→ <Ei>X</Ei> = <EFrac n={m("M")} d={<Ei>P<sub>X</sub></Ei>} />, <Ei>Y</Ei> = 0
                    </div>
                    ④ <Ei>MRS<sub>XY</sub></Ei> &lt; <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> 인 경우
                    <div style={E_IND}>
                      → <Ei>Y</Ei>재만 소비
                      <br />→ <Ei>ICC</Ei> = 세로축
                      <br />→ <Ei>X</Ei> = 0, <Ei>Y</Ei> = <EFrac n={m("M")} d={<Ei>P<sub>Y</sub></Ei>} />
                    </div>
                    ⑤ <Ei>MRS<sub>XY</sub></Ei> = <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> 인 경우
                    <div style={E_IND}>→ <Ei>X</Ei>, <Ei>Y</Ei> 모두 소비</div>
                  </td>
                  <td style={E_TD}>
                    ① 1차 동차함수
                    <br />② <Ei>X</Ei>, <Ei>Y</Ei>는 완전보완재
                    <div style={E_IND}>
                      → 대체효과 = 0
                      <br />→ 가격효과 = 소득효과
                    </div>
                    ③ <Ei>PCC = ICC</Ei> 일치
                    <br />④ 균형조건 :{" "}
                    <span style={{ border: "1px solid #6FA8C7", padding: "0 4px" }}>
                      <Ei>U</Ei> = <EFrac n={m("X")} d={m("a")} /> = <EFrac n={m("Y")} d={m("b")} />
                    </span>
                    <br />⑤ <Ei>ICC = PCC</Ei>
                    <div style={E_IND}>= 우상향의 직선</div>
                    ⑥ <Ei>ε<sup>X</sup></Ei> &lt; 1, <Ei>ε<sup>Y</sup></Ei> &lt; 1
                    <br />⑦ <Ei>ε<sup>X</sup><sub>M</sub> = ε<sup>Y</sup><sub>M</sub></Ei> = 1
                    <br />⑧ <Ei>ε<sub>XY</sub></Ei> &lt; 0
                    <br />⑨ 수요함수 <EMe>암기 X</EMe>
                    <div style={E_IND}>
                      • <Ei>X</Ei> = <EFrac n={m("M")} d={<><Ei>P<sub>X</sub></Ei> + (<EFrac n={m("b")} d={m("a")} />)<Ei>P<sub>Y</sub></Ei></>} />
                      <br />• <Ei>Y</Ei> = <EFrac n={m("M")} d={<>(<EFrac n={m("a")} d={m("b")} />)<Ei>P<sub>X</sub></Ei> + <Ei>P<sub>Y</sub></Ei></>} />
                    </div>
                  </td>
                  <td style={E_TD}>
                    ① (<Ei>α + β</Ei>)차 동차함수
                    <br />② <Ei>α</Ei> = <Ei>X</Ei>재의 효용기여도
                    <div style={E_IND}>= <Ei>X</Ei>재의 지출비중</div>
                    ③ <Ei>β</Ei> = <Ei>Y</Ei>재의 효용기여도
                    <div style={E_IND}>= <Ei>Y</Ei>재의 지출비중</div>
                    ④ <Ei>ε<sup>X</sup> = ε<sup>Y</sup></Ei> = 1
                    <br />⑤ <Ei>ε<sup>X</sup><sub>M</sub> = ε<sup>Y</sup><sub>M</sub></Ei> = 1
                    <br />⑥ <Ei>ε<sub>XY</sub></Ei> = 0
                    <div style={E_IND}>(<Ei>X</Ei>, <Ei>Y</Ei>는 독립재)</div>
                    ⑦ <Ei>ICC</Ei> = 우상향의 직선
                    <br />⑧ <Ei>PCC</Ei> = 수평선
                    <br />⑨ 수요곡선 = 직각쌍곡선
                    <br />⑩ 특정재화에 항상 소득의 일정비율을 지출함
                    <br />⑪ 수요함수
                    <div style={E_IND}>
                      • <Ei>X</Ei> = ( <EFrac n={m("α")} d={m("α+β")} /> )( <EFrac n={m("M")} d={<Ei>P<sub>X</sub></Ei>} /> )
                      <br />• <Ei>Y</Ei> = ( <EFrac n={m("β")} d={m("α+β")} /> )( <EFrac n={m("M")} d={<Ei>P<sub>Y</sub></Ei>} /> )
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>무차별곡선</td>
                  <td style={E_TDC}>
                    <EG w={190} h={160} xl="X" yl="Y" title="〈우하향의 직선〉" items={[{ t: "line", pts: [[0, 3.5], [3.5, 0]] }, { t: "line", pts: [[0, 6], [6, 0]] }, { t: "line", pts: [[0, 8.5], [8.5, 0]] }, { t: "txt", x: 5.5, y: 3, s: "MRS=a/b", size: 9.5 }]} />
                  </td>
                  <td style={E_TDC}>
                    <EG w={190} h={160} xl="X" yl="Y" title="〈L자 형태〉" items={[{ t: "line", pts: [[0, 0], [9, 9]], c: "#5B6470", w: 1, dash: true }, { t: "line", pts: [[2, 9], [2, 2], [8, 2]] }, { t: "line", pts: [[4.5, 9], [4.5, 4.5], [8, 4.5]] }, { t: "txt", x: 5.5, y: 9.2, s: "ICC=PCC", size: 9.5 }]} />
                  </td>
                  <td style={E_TDC}>
                    <EG w={190} h={160} xl="X" yl="Y" title="〈원점에 볼록한 형태〉" items={[ec6Hyp(8), ec6Hyp(18), ec6Hyp(32)]} />
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    <EMe>수요곡선</EMe>
                  </td>
                  <td style={E_TDC}>
                    <EG w={190} h={150} xl="x" yl="Px" items={[{ t: "line", pts: [[0, 9], [0, 4.5], [5, 4.5]], c: CRITICAL_COLOR }, { t: "fn", f: (x) => 4.5 * 5 / x, from: 5, to: 9.3, c: CRITICAL_COLOR, label: "Dx" }]} />
                  </td>
                  <td style={E_TDC}>
                    <EG w={190} h={150} xl="x" yl="Px" items={[{ t: "fn", f: (x) => 12 / (x + 0.5) - 0.6, from: 0.6, to: 9, c: CRITICAL_COLOR, label: "Dx" }, { t: "txt", x: 4.5, y: 6, s: "곡선", c: CONNECTOR_COLOR }]} />
                  </td>
                  <td style={E_TDC}>
                    <EG w={190} h={150} xl="X" yl="Px" items={[{ t: "fn", f: (x) => 9 / x, from: 1, to: 9.3, c: CRITICAL_COLOR, label: "Dx" }, { t: "txt", x: 4, y: 6, s: "직각쌍곡선", c: CONNECTOR_COLOR }]} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 준선형 효용함수">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 80 }}>개 념</td>
                <td style={E_TD}>
                  ① 두 재화 중 한계효용이 그 재화의 소비량과 관계없이 일정한 효용함수
                  <br />② 효용함수가 <Ei>U = f(X) + aY</Ei>인 경우를 <Ei>Y</Ei>재에 대한 준선형 효용함수, <Ei>U = bX + f(Y)</Ei>인 경우를 <Ei>X</Ei>재에 대한 준선형 효용함수라고 부른다.
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>유 형</td>
                <td style={E_TD}>
                  <Ei>U = √X + Y</Ei>, <Ei>U = lnX + Y</Ei>, <Ei>U</Ei> = − <EFrac n="1" d={m("X")} /> + <Ei>Y</Ei> 등은 모두 준선형 효용함수이다.
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>특 징</td>
                <td style={E_TD}>
                  • <Ei>U = √X + Y</Ei>의 경우
                  <div style={E_IND}>
                    ① <Ei>MU<sub>X</sub></Ei> = <EFrac n="1" d={<>2<Ei>√X</Ei></>} />, <Ei>MU<sub>Y</sub></Ei> = 1, <Ei>MRS<sub>XY</sub></Ei> = <EFrac n={<Ei>MU<sub>X</sub></Ei>} d={<Ei>MU<sub>Y</sub></Ei>} /> ={" "}
                    <EFrac n="1" d={<>2<Ei>√X</Ei></>} />
                    <br />② <Ei>X</Ei>재의 한계효용은 <Ei>X</Ei>재의 소비량만이 결정함(<Ei>MU<sub>X</sub></Ei> 체감)
                    <br />③ <Ei>Y</Ei>재의 한계효용은 <Ei>Y</Ei>재의 소비량과 무관하게 일정함(<Ei>MU<sub>Y</sub></Ei> 일정)
                    <br />④ 한계대체율은 <Ei>Y</Ei>재와는 무관하며 오직 <Ei>X</Ei>재에 의해서만 결정됨
                    <br />⑤ <Ei>MRS<sub>XY</sub></Ei>체감(원점에 볼록한 무차별곡선)
                    <br />⑥ 소득소비곡선(<Ei>ICC</Ei>)은 그림과 같이 수평선 혹은 수직선의 형태를 가짐
                    <br />
                    <span style={{ color: "#6FA8C7" }}>※ 준선형 효용함수는 동조함수가 아니다.</span>
                    <br />⑦ 수평의 <Ei>ICC</Ei>구간(<Ei>A</Ei>, <Ei>B</Ei>점)에서는 구석해( <Ei>MRS<sub>XY</sub></Ei> ≠ <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> )가 발생하므로 소득이 증가하면 <Ei>X</Ei>재 수요량만 증가하고, 일반해( <Ei>MRS<sub>XY</sub></Ei> = <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} /> )가 성립하는 수직의 <Ei>ICC</Ei>구간(<Ei>F</Ei>, <Ei>G</Ei>, <Ei>H</Ei>점)에서는 소득이 증가하면 <Ei>Y</Ei>재 수요량만 증가함
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <EG
                      w={260}
                      h={230}
                      xl="X"
                      yl="Y"
                      items={[
                        ...[2, 3.5, 5.5, 7, 8.5, 10].map((c) => ({ t: "line", pts: [[0, c], [c * 1.1, 0]], c: "#8A8F98", w: 1 })),
                        { t: "line", pts: [[0, 0], [5.5, 0], [5.5, 9]], w: 3 },
                        ...[[2.2, 0, "A"], [3.85, 0, "B"], [5.5, 0, "E"], [5.5, 2, "F"], [5.5, 3.5, "G"], [5.5, 5, "H"], [5.5, 6.5, ""]].map(([x, y, l]) => ({ t: "pt", x, y, label: l })),
                        { t: "txt", x: 5, y: 9.4, s: "ICC", c: "#6FA8C7" },
                      ]}
                    />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-ec6-eq" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec6ShiftContent({ crumbItems }) {
  const ACCENT = E_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC6_EYE} title="Ⅴ. 소비자균형의 이동" />

        <ContentBox
          accent={ACCENT}
          label={
            <>
              1. <Hl c={HL_YELLOW}>소득소비곡선(ICC)</Hl>과 엥겔곡선(Engel curve)
            </>
          }
        >
          <div style={E_P}>(1) 개념과 도출</div>
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 120 }}>
                  소득소비곡선
                  <br />(<Ei>ICC</Ei>)
                </td>
                <td style={E_TD}>
                  소득소비곡선(<Ei>ICC</Ei>)이란 소득의 변화에 따른 소비자균형의 변화를 연결한 곡선으로서 소득과 두 재화의 소비량 사이의 관계(소득효과)를 나타낸다.
                  <div style={{ textAlign: "center" }}>
                    (<Ei>P̄<sub>X</sub></Ei>, <Ei>P̄<sub>Y</sub></Ei>, <Hl c={HL_YELLOW}><Ei>M</Ei> 증가 → 소비?</Hl>)
                  </div>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  엥겔곡선
                  <br />
                  (Engel curve)
                </td>
                <td style={E_TD}>
                  엥겔곡선(Engel curve)이란 소득의 변화와 특정 재화의 소비량 사이의 관계를 나타내는 곡선으로서 소득소비곡선(<Ei>ICC</Ei>)으로부터 도출한다.
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>도 출</td>
                <td style={E_TDC}>
                  <EG
                    w={230}
                    h={180}
                    xl="X"
                    yl="Y"
                    title="(a) 소득소비곡선"
                    items={[
                      { t: "line", pts: [[0, 6], [5, 0]], c: "#8A8F98", w: 1, label: "B₀" },
                      { t: "line", pts: [[0, 8], [6.7, 0]], c: "#8A8F98", w: 1, label: "B₁" },
                      { t: "line", pts: [[0, 10], [8.4, 0]], c: "#8A8F98", w: 1, label: "B₂" },
                      { t: "line", pts: [[1, 1.8], [2.4, 3], [3.4, 3.9], [4.4, 5], [6.5, 7.5]], label: "ICC" },
                      { t: "pt", x: 2.4, y: 3.12, label: "a" },
                      { t: "pt", x: 3.4, y: 3.95, label: "b" },
                      { t: "pt", x: 4.4, y: 4.76, label: "c" },
                      { t: "xt", x: 2.4, y: 3.12, s: "X₀" },
                      { t: "xt", x: 3.4, y: 3.95, s: "X₁" },
                      { t: "xt", x: 4.4, y: 4.76, s: "X₂" },
                    ]}
                  />
                  <EG
                    w={230}
                    h={180}
                    xl="X"
                    yl="소득"
                    title="(b) 엥겔곡선"
                    items={[
                      { t: "line", pts: [[1.5, 1.5], [6.5, 7]], label: "EC" },
                      { t: "pt", x: 2.4, y: 2.5, label: "a'" },
                      { t: "pt", x: 3.4, y: 3.6, label: "b'" },
                      { t: "pt", x: 4.4, y: 4.7, label: "c'" },
                      { t: "yt", y: 2.5, x: 2.4, s: "10만원" },
                      { t: "yt", y: 3.6, x: 3.4, s: "20만원" },
                      { t: "yt", y: 4.7, x: 4.4, s: "30만원" },
                      { t: "xt", x: 2.4, s: "X₀" },
                      { t: "xt", x: 3.4, s: "X₁" },
                      { t: "xt", x: 4.4, s: "X₂" },
                    ]}
                  />
                  <div style={{ color: "#6FA8C7" }}>
                    ※ <Hl c={HL_BLUE}>엥겔곡선의 형태는 소득소비곡선(ICC)과 유사하다.</Hl>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...E_P, marginTop: 10 }}>(2) 수요의 소득탄력성에 따른 소득소비곡선과 엥겔곡선의 형태</div>
          <EGRow>
            <EG
              w={440}
              h={300}
              yM={11.5}
              xl="X"
              yl="Y"
              title="(a) 소득소비곡선(ICC)"
              items={[
                { t: "line", pts: [[0, 0], [9.6, 0]], c: CRITICAL_COLOR, w: 2 },
                { t: "line", pts: [[0, 0], [7, 8.5]], c: E_DARK, label: "직선 ICC (εᴹˣ=1, εᴹʸ=1)" },
                { t: "line", pts: [[0, 0], [1.3, 1.5], [1.6, 3], [1.6, 8.5]], label: "수직 ICC (εᴹˣ=0, εᴹʸ>1)", lx: 0.2, ly: 11 },
                { t: "line", pts: [[0, 0], [1.3, 1.5], [2.2, 4], [3.2, 8.5]], label: "ICC (εᴹˣ<1, εᴹʸ>1)", lx: 3.3, ly: 9.6 },
                { t: "line", pts: [[0, 0], [1.3, 1.5], [1.3, 4], [0.7, 7]], c: E_DARK, label: "좌상향 ICC (X재=열등재)", lx: 0.1, ly: 7.4 },
                { t: "line", pts: [[0, 0], [1.3, 1.5], [3, 3.6], [6, 5.4], [9, 5.8]], label: "ICC (εᴹˣ>1, εᴹʸ<1)" },
                { t: "line", pts: [[0, 0], [1.3, 1.5], [3, 3], [6, 3.8], [9, 3.8]], label: "수평 ICC (εᴹˣ>1, εᴹʸ=0)" },
                { t: "line", pts: [[0, 0], [1.3, 1.5], [3, 2.6], [5, 2.8], [8.5, 1.4]], c: E_DARK, label: "우하향 ICC (Y재=열등재)" },
                { t: "txt", x: 7, y: 0.6, s: "ICC (εᴹˣ=1, εᴹʸ=0)", c: CRITICAL_COLOR, size: 9.5 },
              ]}
            />
            <EG
              w={380}
              h={240}
              xl="X"
              yl="소득"
              title="(b) 엥겔곡선(Engel Curve)"
              items={[
                { t: "line", pts: [[0, 0], [7, 8]], c: E_DARK, label: "직선 엥겔곡선(εᴹˣ=1)" },
                { t: "line", pts: [[0, 0], [2.4, 2.8], [3.3, 6], [3.3, 9]], label: "수직(εᴹˣ=0)", lx: 2.4, ly: 9.5 },
                { t: "line", pts: [[0, 0], [2.4, 2.8], [3.6, 5], [4.6, 8.5]], label: "εᴹˣ<1" },
                { t: "line", pts: [[0, 0], [2.4, 2.8], [2.6, 5], [1.8, 8]], c: E_DARK, label: "좌상향(X재=열등재, εᴹˣ<0)", lx: 0, ly: 8.6 },
                { t: "line", pts: [[0, 0], [2.4, 2.8], [5, 4.3], [8.5, 4.8]], label: "εᴹˣ>1" },
              ]}
            />
          </EGRow>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              2. <Hl c={HL_YELLOW}>가격소비곡선(PCC)</Hl>과 수요곡선(demand curve)
            </>
          }
        >
          <div style={E_P}>(1) 개념과 도출</div>
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 120 }}>
                  가격소비곡선
                  <br />(<Ei>PCC</Ei>)
                </td>
                <td style={E_TD}>
                  가격소비곡선(<Ei>PCC</Ei>)이란 특정 재화의 가격변화에 따른 소비자균형의 변화를 연결한 곡선으로서 재화가격과 두 재화의 소비량 사이의 관계(<Hl c={HL_YELLOW}>가격효과</Hl>)를 나타낸다. (<Ei>M̄</Ei>, <Ei>P̄<sub>Y</sub></Ei>,{" "}
                  <Hl c={HL_YELLOW}><Ei>P<sub>X</sub></Ei> 하락 → 소비?</Hl>)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>수요곡선 도출</td>
                <td style={E_TD}>가격소비곡선(<Ei>PCC</Ei>)으로부터 수요곡선을 도출할 수 있다.</td>
              </tr>
              <tr>
                <td style={E_LAB}>도 출</td>
                <td style={E_TDC}>
                  <EG
                    w={230}
                    h={180}
                    xl="X"
                    yl="Y"
                    title="(a) 가격소비곡선"
                    items={[
                      { t: "line", pts: [[0, 9], [3.5, 0]], c: "#8A8F98", w: 1, label: "B₀" },
                      { t: "line", pts: [[0, 9], [5.5, 0]], c: "#8A8F98", w: 1, label: "B₁" },
                      { t: "line", pts: [[0, 9], [8.5, 0]], c: "#8A8F98", w: 1, label: "B₂" },
                      { t: "fn", f: (x) => 0.8 + 0.6 * x + 0.12 * x * x, from: 1, to: 5.5, label: "PCC" },
                      { t: "pt", x: 2.3, y: 2.86, label: "a" },
                      { t: "pt", x: 2.85, y: 3.48, label: "b" },
                      { t: "pt", x: 3.4, y: 4.2, label: "c" },
                      { t: "xt", x: 2.3, y: 2.86, s: "X₀" },
                      { t: "xt", x: 2.85, y: 3.48, s: "X₁" },
                      { t: "xt", x: 3.4, y: 4.2, s: "X₂" },
                    ]}
                  />
                  <EG
                    w={230}
                    h={180}
                    xl="X"
                    yl="Px"
                    title="(b) 수요곡선"
                    items={[
                      { t: "line", pts: [[1.5, 7.5], [4.5, 2]], label: "Dx" },
                      { t: "pt", x: 2.3, y: 6, label: "a'" },
                      { t: "pt", x: 2.85, y: 5, label: "b'" },
                      { t: "pt", x: 3.4, y: 4, label: "c'" },
                      { t: "yt", y: 6, x: 2.3, s: "P₀" },
                      { t: "yt", y: 5, x: 2.85, s: "P₁" },
                      { t: "yt", y: 4, x: 3.4, s: "P₂" },
                      { t: "xt", x: 2.3, s: "X₀" },
                      { t: "xt", x: 2.85, s: "X₁" },
                      { t: "xt", x: 3.4, s: "X₂" },
                    ]}
                  />
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  <span style={{ border: `1.5px solid ${CRITICAL_COLOR}`, borderRadius: "50%", padding: "8px 6px", display: "inline-block" }}>
                    <span style={{ color: CRITICAL_COLOR }}>★</span>
                    <br />
                    출제
                    <br />
                    가능한
                    <br />
                    주요결론
                  </span>
                </td>
                <td style={E_TD}>
                  ① <Hl c={HL_YELLOW}>가격소비곡선이 우상향하든, 수평이든, 우하향하든 수요곡선은 우하향하며 수요의 법칙을 충족한다.</Hl>
                  <br />
                  {E_STAR}② <Hl c={HL_BLUE}>가격소비곡선이 수직선이면 수요곡선도 수직이며 수요의 가격탄력성은 0이다.</Hl>
                  <br />③ <Hl c={HL_PINK}><Ei>X</Ei>재가 기펜재인 경우 가격소비곡선은 좌상향의 형태이며 수요곡선은 우상향의 형태가 된다.</Hl>
                  <br />④ <Hl c={HL_PINK}>수요곡선이 우하향의 직선인 경우 가격소비곡선은 아래로 볼록한 형태가 된다.</Hl>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...E_P, marginTop: 10 }}>
            (2) 수요의 가격탄력성에 따른 가격소비곡선의 형태
            <br />
            (<Ei>PCC</Ei>가 반드시 직선일 필요는 없음)
          </div>
          <EGRow>
            <EG
              w={460}
              h={200}
              xl="X"
              yl="Y"
              items={[
                { t: "line", pts: [[0, 5], [5, 8]] },
                { t: "line", pts: [[0, 5], [5.2, 5]], c: E_DARK },
                { t: "line", pts: [[0, 5], [5, 2]] },
                { t: "yt", y: 5, s: "Y₀", line: false },
                { t: "txt", x: 5.3, y: 7.9, s: "우상향 PCC(εˣ<1) : X, Y … 보완재 (εxy<0)", c: "#6FA8C7", size: 9.5 },
                { t: "txt", x: 5.4, y: 4.9, s: "수평 PCC(εˣ=1) : X, Y … 독립재 (εxy=0)", size: 9.5 },
                { t: "txt", x: 5.3, y: 1.9, s: "우하향 PCC(εˣ>1) : X, Y … 대체재 (εxy>0)", c: "#6FA8C7", size: 9.5 },
                { t: "txt", x: 1, y: 7.2, s: "Px↓→X↑,Y↑", c: CONNECTOR_COLOR, size: 9.5 },
                { t: "txt", x: 2.2, y: 5.5, s: "Px↓→X↑,Ȳ", c: CONNECTOR_COLOR, size: 9.5 },
                { t: "txt", x: 1, y: 3, s: "Px↓→X↑,Y↓", c: CONNECTOR_COLOR, size: 9.5 },
              ]}
            />
          </EGRow>
          <div style={{ ...E_NOTE, color: CONNECTOR_COLOR }}>
            세 경우 모두 수요의 법칙 충족 / Px↓ → x↓ : x = 기펜재(열등재), y = 정상재 / 직선 수요곡선 위 εˣ&gt;1 → εˣ=1 → εˣ&lt;1 구간에 대응하는 PCC는 아래로 볼록
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-ec6-shift" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec6PriceEffectContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const pill = (t, c = "#2B5C86") => <span style={{ background: c, color: "#EDE7D9", borderRadius: 14, padding: "4px 12px", display: "inline-block" }}>{t}</span>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC6_EYE} title="Ⅵ. 가격효과의 분석" />

        <ContentBox accent={ACCENT} label="1. 가격효과 = 소득효과 + 대체효과">
          <EGRow>
            <EG
              w={300}
              h={220}
              xl="X(정상재)"
              yl="Y"
              items={[
                { t: "line", pts: [[0, 9], [5, 0]], c: E_DARK, w: 1 },
                { t: "line", pts: [[0, 9], [9, 0]], w: 1 },
                { t: "line", pts: [[0, 6.6], [6.6, 0]], c: "#5B6470", w: 1, dash: true },
                { t: "fn", f: (x) => 9 / x, from: 1.1, to: 6, c: E_DARK, label: "I₀" },
                { t: "fn", f: (x) => 20.25 / x, from: 2.4, to: 9, label: "I₁" },
                { t: "pt", x: 2, y: 4.5, label: "a" },
                { t: "pt", x: 3.3, y: 2.73, label: "c" },
                { t: "pt", x: 4.5, y: 4.5, label: "b" },
                { t: "xt", x: 2, y: 4.5, s: "X₀" },
                { t: "xt", x: 3.3, y: 2.73, s: "X₂" },
                { t: "xt", x: 4.5, y: 4.5, s: "X₁" },
              ]}
            />
            <div style={{ display: "inline-block", verticalAlign: "middle", ...E_P, textAlign: "left", maxWidth: 300, whiteSpace: "normal" }}>
              <div style={{ textAlign: "center" }}>{pill(<><Ei>P<sub>X</sub></Ei> ↓</>, "#3E6A85")}</div>
              <Ei>a → b</Ei> : 가격효과(<Ei>X₀ → X₁</Ei>)
              <br />
              <Ei>a → c</Ei> : 대체효과(<Ei>X₀ → X₂</Ei>)
              <br />
              <Ei>c → b</Ei> : 소득효과(<Ei>X₂ → X₁</Ei>)
              <br />※ <Hl c={HL_YELLOW}>가격효과를 소득효과와 대체효과로 분리하기 위해서는 바뀐 예산선에 평행하되 원래의 무차별곡선과 접하도록 새롭게 예산선</Hl>을 그려보면 된다.
            </div>
          </EGRow>
          <div style={E_P}>
            (1) <b>가격효과</b>
            <div style={E_IND}>
              ① 재화의 가격변화가 수요량에 미치는 효과
              <br />② 가격효과 = 소득효과 + 대체효과
              <br />③ 일반적으로 (−)이지만 기펜재의 (+)임
            </div>
            (2) <b>소득효과</b>
            <div style={E_IND}>
              ① 재화가격변화에 따른 실질소득의 변화가 수요를 변화시키는 효과
              <br />② 정상재(−)와 열등재(+)가 다르게 나타남
            </div>
            (3) <b>대체효과</b>
            <div style={E_IND}>
              ① 상품의 가격변화에 따른 상대가격의 변화가 수요에 미치는 효과
              <br />② 대체효과는 재화의 성격과 무관하게 항상 음(−)으로 일정함
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 재화의 가격하락의 경우 가격효과 분석">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={E_TH} colSpan={3} />
                  <th style={E_TH}>가격효과</th>
                  <th style={E_TH}>= 소득효과</th>
                  <th style={E_TH}>+ 대체효과</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 40 }} rowSpan={3}><Ei>P</Ei>↓</td>
                  <td style={E_LAB} colSpan={2}>정상재</td>
                  <td style={E_TDC}>수요증가(−−)</td>
                  <td style={E_TDC}>수요증가(−)</td>
                  <td style={E_TDC}>수요증가(−)</td>
                </tr>
                <tr>
                  <td style={E_LAB} rowSpan={2}>열등재</td>
                  <td style={E_LAB}>기펜재가 아닌 열등재</td>
                  <td style={E_TDC}>수요증가(−)</td>
                  <td style={E_TDC}>수요감소(+)</td>
                  <td style={E_TDC}>수요증가(−−)</td>
                </tr>
                <tr>
                  <td style={E_LAB}>기펜재(Giffen goods)</td>
                  <td style={E_TDC}>수요감소(+)</td>
                  <td style={E_TDC}>수요감소(++)</td>
                  <td style={E_TDC}>수요증가(−)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ ...E_P, marginTop: 6 }}>
            ※ ① 정상재는 소득효과와 대체효과가 동일한 방향으로 작용한다.
            <div style={E_IND}>
              ② 열등재는 소득효과와 대체효과가 반대 방향으로 작용한다.
              <br />③ 정상재는 결코 기펜재가 될 수 없다.
              <br />④ 기펜재는 열등재 중에서 “소득효과 &gt; 대체효과”인 재화이다.
              <br />⑤ 대체효과는 항상 음(−)이다.
              <br />⑥ 정상재는 반드시 수요의 법칙을 충족한다.
              <br />⑦ 수요의 법칙을 위배한다면 반드시 열등재이다.
              <br />⑧ 열등재가 항상 수요의 법칙을 위배하는 것은 아니다.
            </div>
          </div>
          <div style={{ ...E_BOX, margin: "10px 0" }}>
            <div style={{ display: "grid", gridTemplateColumns: "auto auto 1fr", alignItems: "center", gap: 8 }}>
              <div>
                {pill("가격효과", "#3A4048")}
                <div style={{ fontSize: 11 }}>(P⬇ → Q?)</div>
              </div>
              <div style={{ color: "#8A8F98" }}>⟨</div>
              <div>
                {pill("소득효과")} (P⬇ → 실질소득⬆) → 정상재 : Q⬆ / 열등재 : Q⬇
                <br />
                <span style={{ display: "inline-block", marginTop: 6 }}>{pill("대체효과", "#3E6A85")} (P⬇ → Q⬆) : Q⬆</span>
              </div>
            </div>
          </div>
          <div style={E_BOX}>
            <Ei>P</Ei>⬇ ─┬ 정상재 : 소득효과(Q↑) + 대체효과(Q↑) = <b>Q⬆</b> ┐
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ 열등재 ┬ 소득효과(Q↓) &lt; 대체효과(Q↑) = <b>Q⬆</b> ┘ → {pill("수요의 법칙 충족", "#3E6A85")}
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└{" "}
            <span style={{ border: "1px solid #6FA8C7", padding: "0 4px" }}>소득효과(Q↓) &gt; 대체효과(Q↑) = <b>Q⬇</b></span> ┈ {pill("수요의 법칙 위배 = 기펜재(Giffen goods)", "#3E6A85")}
            <div style={{ textAlign: "right", fontSize: 11.5 }}>(열등재 중 소득효과 &gt; 대체효과)</div>
          </div>
          <div style={{ ...E_P, marginTop: 6 }}>
            ※ ① 특정 소비자가 소비하는 모든 재화(<Ei>X</Ei>, <Ei>Y</Ei>)가 열등재일 수는 없다.
            <div style={E_IND}>
              ② 특정 소비자가 소비하는 모든 재화(<Ei>X</Ei>, <Ei>Y</Ei>)가 사치재일 수는 없다.
              <br />③ 특정 소비자가 소비하는 모든 재화(<Ei>X</Ei>, <Ei>Y</Ei>)가 필수재일 수는 없다.
              <br />④ 특정 소비자가 소비하는 모든 재화(<Ei>X</Ei>, <Ei>Y</Ei>)가 기펜재일 수는 없다.
              <br />⑤ <Hl c={HL_YELLOW}>특정 소비자가 소비하는 모든 재화(<Ei>X</Ei>, <Ei>Y</Ei>)가 정상재인 경우만 가능하다.</Hl>
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 기펜재(Giffen goods)">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 90 }}>정 의</td>
                <td style={E_TD}>열등재 중 소득효과가 대체효과보다 큰 재화</td>
              </tr>
              <tr>
                <td style={E_LAB}>특 징</td>
                <td style={E_TD}>
                  ① 기펜재의 수요곡선은 우상향함(수요법칙의 예외)
                  <br />② 기펜재의 보상수요곡선은 우하향함(소득효과를 제외하였으므로)
                  <br />③ 정상재는 절대로 기펜재가 될 수 없다.
                  <br />④ 모든 기펜재는 열등재이지만, 모든 열등재가 기펜재인 것은 아님
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 20 }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ width: 130, height: 130, borderRadius: "50%", background: "#2B5C86", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", margin: "0 auto" }}>
                        <span style={{ fontSize: 11.5, color: "#EDE7D9" }}>열등재</span>
                        <span style={{ width: 70, height: 70, borderRadius: "50%", background: "#C9DCEA", color: "#12181F", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11.5, marginTop: 4 }}>기펜재</span>
                      </div>
                      <div style={{ fontSize: 11.5, marginTop: 4 }}>
                        열등재 ──×──▶ 기펜재
                        <br />
                        열등재 ◀──○── 기펜재
                      </div>
                    </div>
                    <EG items={[{ t: "line", pts: [[0, 0], [8, 8.5]], label: "D(기펜재)" }]} />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 보통의 수요곡선(D) vs. 보상수요곡선(Dh)">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 150 }}>
                  보통의 수요곡선(<Ei>D</Ei>)
                  <br />= 통상의 수요곡선
                  <br />= 마샬의 수요곡선
                </td>
                <td style={E_TD}>
                  ① 재화의 가격변동과 수요량변동 사이의 관계를 나타내는 일반적인 수요곡선
                  <br />② 가격효과(소득효과 + 대체효과)를 나타냄
                  <br />③ 동일한 수요곡선상의 점들이라도 소득효과로 인해 소비자의 실질소득이 달라지는 문제점 발생
                  <br />④ 소비자잉여, 초과부담 등의 측정 시 과대평가 가능성
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  보상수요곡선(<Ei>D<sub>h</sub></Ei>)
                </td>
                <td style={E_TD}>
                  ① 소득효과를 제거하고 대체효과만을 나타내는 수요곡선
                  <br />② 보상수요곡선상의 모든 점에서는 실질소득(효용)이 동일함 (보상수요곡선상의 모든 점은 동일한 무차별곡선상의 점)
                  <br />③ 초과부담, 소비자잉여 등의 정확한 측정이 가능함
                  <br />④ 보상변화의 방법에는 힉스보상(효용보상)과 슬러츠키보상(구매력보상)의 두 가지 방법이 있음
                  <br />⑤ (소득효과 = 0) → (보통의 수요곡선 = 보상수요곡선)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>재화의 종류에 따른 보상수요곡선의 형태</td>
                <td style={E_TDC}>
                  <EG w={170} h={150} title="(a) 정상재" items={[{ t: "line", pts: [[1, 8.5], [6, 1.5]], label: "Dh" }, { t: "line", pts: [[0.5, 7.5], [8, 3]], c: E_DARK, label: "D" }]} />
                  <EG w={170} h={150} title="(b) 열등재(≠기펜재)" items={[{ t: "line", pts: [[1, 8], [8, 3.5]], label: "Dh" }, { t: "line", pts: [[1.8, 9], [6, 1.5]], c: E_DARK, label: "D" }]} />
                  <EG w={170} h={150} title="(c) 기펜재" items={[{ t: "line", pts: [[1, 8], [8.5, 1]], label: "Dh" }, { t: "line", pts: [[1, 1.5], [8, 8.5]], c: E_DARK, label: "D" }]} />
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 보상변화(CV) vs. 대등변화(동등변화, EV)">
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={E_TH}>보상변화(<Ei>CV</Ei>)</th>
                <th style={E_TH}>대등변화(동등변화, <Ei>EV</Ei>)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_TD}>재화의 가격변화 후의 새로운 효용수준에서 가격변화 이전의 효용수준으로 되돌리기 위한 소득의 변화크기(변화 후 가격을 기준으로 한 소비자의 후생변화 측정 방법)</td>
                <td style={E_TD}>재화의 가격변화 이전의 효용수준에서 가격변화 이후의 새로운 효용수준을 달성하기 위한 소득의 변화크기(변화 전 가격을 기준으로 한 소비자의 후생변화 측정 방법)</td>
              </tr>
              <tr>
                <td style={E_TDC}>
                  <EG
                    w={250}
                    h={190}
                    xl="X"
                    yl="Y"
                    items={[
                      { t: "line", pts: [[0, 8], [4.5, 0]], c: E_DARK },
                      { t: "line", pts: [[0, 8], [9, 0]] },
                      { t: "line", pts: [[0, 6], [6.75, 0]], c: "#5B6470", w: 1, dash: true },
                      { t: "fn", f: (x) => 8 / x, from: 1.5, to: 5.2, c: E_DARK, label: "I₀" },
                      { t: "fn", f: (x) => 16 / x, from: 3.4, to: 6.4, label: "I₁" },
                      { t: "pt", x: 2, y: 4, label: "a" },
                      { t: "pt", x: 4.5, y: 4, label: "b" },
                      { t: "pt", x: 3.5, y: 2.3, label: "c" },
                      { t: "yt", y: 8, s: "A", line: false },
                      { t: "yt", y: 6, s: "D", line: false },
                      { t: "xt", x: 4.5, s: "B" },
                      { t: "xt", x: 6.75, s: "E" },
                      { t: "xt", x: 9, s: "C" },
                      { t: "txt", x: 0.3, y: 7, s: "CV{", c: "#6FA8C7" },
                    ]}
                  />
                </td>
                <td style={E_TDC}>
                  <EG
                    w={250}
                    h={190}
                    xl="X"
                    yl="Y"
                    items={[
                      { t: "line", pts: [[0, 7], [4.5, 0]], c: E_DARK },
                      { t: "line", pts: [[0, 7], [9, 0]] },
                      { t: "line", pts: [[0, 9], [5.8, 0]], c: "#5B6470", w: 1, dash: true },
                      { t: "fn", f: (x) => 6 / x, from: 1.3, to: 5, c: E_DARK, label: "I₀" },
                      { t: "fn", f: (x) => 11.5 / x, from: 2, to: 6.6, label: "I₁" },
                      { t: "pt", x: 1.7, y: 3.5, label: "a" },
                      { t: "pt", x: 3.8, y: 4.05, label: "b" },
                      { t: "pt", x: 1.3, y: 7, label: "c" },
                      { t: "yt", y: 9, s: "F", line: false },
                      { t: "yt", y: 7, s: "A", line: false },
                      { t: "xt", x: 4.5, s: "B" },
                      { t: "xt", x: 5.8, s: "G" },
                      { t: "xt", x: 9, s: "C" },
                      { t: "txt", x: 0.3, y: 8, s: "EV{", c: "#6FA8C7" },
                    ]}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="6. 예외적인 경우">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={E_TH}>소득효과 = 0인 경우</th>
                  <th style={E_TH}>가격효과 = 0인 경우</th>
                  <th style={E_TH}>대체효과 = 0인 경우</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_TD}>
                    ① 가격효과 = 대체효과
                    <br />② 보통수요곡선 = 보상수요곡선
                    <br />③ 수요의 소득탄력성 = 0
                    <br />④ 수직의 <Ei>ICC</Ei>
                  </td>
                  <td style={E_TD}>
                    ① 소득효과 = 대체효과 (반드시 열등재임!)
                    <br />② 수직의 보통수요곡선
                    <br />③ 수요의 가격탄력성 = 0
                    <br />④ 수직의 <Ei>PCC</Ei>
                  </td>
                  <td style={E_TD}>
                    ① 가격효과 = 소득효과
                    <br />② <Ei>PCC = ICC</Ei>
                    <br />③ <Ei>X</Ei>, <Ei>Y</Ei>는 완전보완재
                    <br />④ <Ei>L</Ei>자의 무차별곡선
                    <br />⑤ <Ei>U</Ei> = min[ <EFrac n={<Ei>X</Ei>} d={<Ei>a</Ei>} />, <EFrac n={<Ei>Y</Ei>} d={<Ei>b</Ei>} /> ]
                    <br />⑥ 수직의 보상수요곡선
                    <br />⑦ 초과부담 = 0
                  </td>
                </tr>
                <tr>
                  <td style={E_TDC}>
                    <EG w={170} h={150} xl="X" yl="Y" items={[{ t: "line", pts: [[5, 0], [5, 8.5]], label: "ICC", lx: 4.5, ly: 9.3 }]} />
                  </td>
                  <td style={E_TDC}>
                    <EG w={170} h={150} xl="X" yl="Y" items={[{ t: "line", pts: [[5, 0], [5, 8.5]], label: "PCC", lx: 4.5, ly: 9.3 }]} />
                  </td>
                  <td style={E_TDC}>
                    <EG w={170} h={150} xl="X" yl="Y" items={[{ t: "line", pts: [[2.5, 9], [2.5, 2.5], [8, 2.5]], c: E_DARK }, { t: "line", pts: [[5, 9], [5, 5], [8, 5]], c: E_DARK }, { t: "line", pts: [[0, 0], [8, 8]], label: "ICC=PCC", lx: 5.8, ly: 9 }]} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="7. OX 문제">
          <EOX
            items={[
              ["한계효용이론은 서수적 효용을, 무차별곡선이론은 기수적 효용을 전제로 한다.", "×"],
              ["「같은 값이면 다홍치마」라는 경제행위는 소비자의 합리적 행동을 반영한다고 볼 수 있다.", "○"],
              [<><Ei>MRS<sup>A</sup><sub>XY</sub> &gt; MRS<sup>B</sup><sub>XY</sub></Ei>이면 <Ei>A</Ei>는 <Ei>B</Ei>보다 상대적으로 <Ei>X</Ei>재를 더 선호한다.</>, "○"],
              ["한계대체율이 체감하는 이유는 무차별곡선이 우하향하기 때문이다.", "×"],
              [<>소비자의 효용함수가 <Ei>U = X² + 2XY + Y²</Ei>이라면 한계대체율(<Ei>MRS<sub>XY</sub></Ei>)은 2이다.</>, "×"],
              ["한계대체율이 체감하면 한계효용도 체감한다.", "×"],
              ["무차별곡선이 우상향하면 두 재화 중 한 재화가 열등재임을 의미한다.", "×"],
              ["예산선은 효용함수로부터 도출되며 효용함수가 예산선의 기울기를 결정한다.", "×"],
              [<>가로축 재화(<Ei>X</Ei>재)가 중립재이면 무차별곡선은 수평선의 형태이다.</>, "○"],
              ["소득수준이 높은 소비자일수록 예산선 안쪽의 삼각형 면적이 넓다.", "○"],
              ["예산선의 기울기는 세로축(수직축)에 위치한 재화의 상대가격을 말한다.", "×"],
              [<>소득이 10% 증가하고 <Ei>P<sub>X</sub></Ei>와 <Ei>P<sub>Y</sub></Ei>가 각각 10%씩 증가하면 예산선은 아무런 변화도 없다.</>, "○"],
              [<>효용함수가 <Ei>U = X² + Y²</Ei>인 경우 효용극대화 조건은 <Ei>MRS<sub>XY</sub></Ei> = <EFrac n={<Ei>P<sub>X</sub></Ei>} d={<Ei>P<sub>Y</sub></Ei>} />이다.</>, "×"],
              [<>특정 재화의 가격이 하락할 때 소비자균형점의 이동을 연결하면 소득소비곡선(<Ei>ICC</Ei>)을 그릴 수 있고 이로부터 엥겔곡선을 그릴 수 있다.</>, "×"],
              [<>정상재인 <Ei>X</Ei>재의 가격이 하락할 때 소득효과는 <Ei>X</Ei>재의 소비를 증가시킨다.</>, "○"],
              [<>효용함수가 <Ei>U = √X + Y</Ei>인 경우 소득소비곡선은 우상향한다.</>, "×"],
              ["두 재화 중 한 재화가 열등재이면 소득소비곡선은 우상향한다.", "×"],
              ["특정 재화가 정상재이면 소득효과와 대체효과방향은 동일하다.", "○"],
              [<>효용함수가 <Ei>U = X + Y</Ei>이고 <Ei>P<sub>X</sub> &gt; P<sub>Y</sub></Ei>이면 소득소비곡선의 식은 <Ei>Y</Ei> = 0이다.</>, "×"],
              ["기펜재는 항상 소득효과와 대체효과가 반대방향으로 작용한다.", "○"],
              [<><Ei>U = √XY</Ei>이고 <Ei>M</Ei> = 100, <Ei>P<sub>X</sub></Ei> = 10, <Ei>P<sub>Y</sub></Ei> = 25이면 효용극대화 소비량은 <Ei>X</Ei> = 5, <Ei>Y</Ei> = 2다.</>, "○"],
              [<>두 재화가 완전보완재이면 소득소비곡선(<Ei>ICC</Ei>)과 가격소비곡선(<Ei>PCC</Ei>)은 일치한다.</>, "○"],
              [<>가격소비곡선(<Ei>PCC</Ei>)이 우상향하면 <Ei>X</Ei>재와 <Ei>Y</Ei>재는 서로 대체재이다.</>, "×"],
              [<>가격소비곡선(<Ei>PCC</Ei>)이 수평선이면 <Ei>X</Ei>재의 수요곡선은 직각쌍곡선이다.</>, "○"],
              [<>가격소비곡선(<Ei>PCC</Ei>)이 수직선이면 <Ei>X</Ei>재의 수요곡선도 수직선이다.</>, "○"],
              ["보상수요곡선은 가격효과 중 대체효과만을 반영한다.", "○"],
              ["정상재의 경우 통상의 수요곡선보다 보상수요곡선의 기울기가 더 완만하다.", "×"],
              ["대체효과가 0이면 통상의 수요곡선과 보상수요곡선은 일치한다.", "×"],
              ["보상변화는 변화 전 가격을 기준으로 변화 후 효용을 달성하기 위해 필요한 소득의 크기이다.", "×"],
              ["가격효과가 0인 경우 재화는 정상재이고 소득효과와 대체효과가 동일하다.", "×"],
              [<>효용함수가 <Ei>U = X<sup>0.4</sup>Y<sup>0.6</sup></Ei>의 형태인 경우 두 재화 <Ei>X</Ei>, <Ei>Y</Ei>는 서로 독립재이다.</>, "○"],
              [<>효용함수가 <Ei>U = 2X + 3Y</Ei>의 형태인 경우 <Ei>MRS<sub>XY</sub></Ei> = <EFrac n="3" d="2" />이다.</>, "×"],
              [<>효용함수가 <Ei>U</Ei> = min[ <EFrac n={<Ei>X</Ei>} d="2" />, <EFrac n={<Ei>Y</Ei>} d="3" /> ]의 형태인 경우 수요의 가격탄력성과 소득탄력성은 모두 1이다.</>, "×"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-ec6-price" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.07 현시선호이론 
=================================================== */
const EC7_EYE = "미시경제 · CH.07 현시선호이론";
function ERings({ outer, innerT }) {
  return (
    <div style={{ width: 120, height: 120, borderRadius: "50%", background: "#2B5C86", display: "inline-flex", alignItems: "center", justifyContent: "center", flexDirection: "column", verticalAlign: "middle" }}>
      <span style={{ fontSize: 11.5, color: "#EDE7D9" }}>{outer}</span>
      <span style={{ width: 66, height: 66, borderRadius: "50%", background: "#C9DCEA", color: "#12181F", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11.5, marginTop: 4 }}>{innerT}</span>
    </div>
  );
}
function EOneWay({ a, b }) {
  return (
    <span style={{ display: "inline-block", border: "1px solid #3E6A85", padding: "6px 10px", fontSize: 11.5, verticalAlign: "middle", textAlign: "center", lineHeight: 1.4 }}>
      {a} ──×──▶ {b}
      <br />
      {a} ◀──○── {b}
    </span>
  );
}

function Ec7RevealedContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const zone = (x, y) => ({ t: "txt", x, y, s: "약공리 충족구간", size: 9.5 });
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC7_EYE} title="현시선호이론" />

        <ContentBox accent={ACCENT} label="1. 현시선호이론의 개요">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 120 }}>의 의</td>
                <td style={E_TD}>
                  ① 한계효용이론(기수적효용)과 무차별곡선이론(서수적효용)이 주관적인 개념인 효용을 중심으로 접근함에 따라 객관적인 개념파악이 곤란한 반면에
                  <br />② 현시선호이론은 객관적으로 나타난(현시) 소비자의 선호를 기초로 수요의 법칙과 수요곡선을 도출함
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>특 징</td>
                <td style={E_TD}>효용, 무차별곡선, 한계효용체감 등의 개념을 사용하지 않고 시장에서 나타난 구체적인 구매행위를 바탕으로 소비자의 최적 행동원리를 설명</td>
              </tr>
              <tr>
                <td style={E_LAB}>가 정</td>
                <td style={E_TD}>① 약공리, ② 강공리</td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  약공리
                  <br />
                  (weak axiom)
                </td>
                <td style={E_TD}>
                  ① 소비조합 <Ei>Q₀</Ei>와 <Ei>Q₁</Ei> 중에서 <Ei>Q₀</Ei>가 직접현시선호 되었다면, 어떠한 경우라도 <Ei>Q₁</Ei>이 <Ei>Q₀</Ei>보다 직접현시선호 되어서는 안 된다.
                  <br />② 소비행위의 일관성을 의미
                  <br />③ 약공리는 직접현시선호로부터 도출됨
                  <br />④ 약공리만으로도 수요의법칙, 수요곡선, 가격효과, 무차별곡선 등의 도출이 가능함
                  <br />⑤ 강공리는 예산집합이 서로 다른 경우에도 선호체계를 파악하게 해주는 보완적인 역할만 담당
                  <div style={{ textAlign: "center" }}>
                    <EG xl="X" yl="Y" items={[{ t: "line", pts: [[0, 9], [4.5, 0]], c: E_DARK }, { t: "line", pts: [[0, 5.5], [8, 0]] }, { t: "pt", x: 1.4, y: 6.2, label: "Q₀" }, { t: "pt", x: 2.6, y: 3.7, label: "Q₁" }, { t: "pt", x: 5, y: 2.06, label: "Q₂" }, { t: "yt", y: 9, s: "A", line: false }, { t: "yt", y: 5.5, s: "A'", line: false }, { t: "xt", x: 4.5, s: "B" }, { t: "xt", x: 8, s: "B'" }]} />
                  </div>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  강공리
                  <br />
                  (strong axiom)
                </td>
                <td style={E_TD}>
                  ① 소비조합 <Ei>Q₀</Ei>와 <Ei>Q₂</Ei> 중에서 <Ei>Q₀</Ei>가 간접현시선호 되었다면, 어떠한 경우라도 <Ei>Q₂</Ei>가 <Ei>Q₀</Ei>보다 간접현시선호 되어서는 안 된다.
                  <br />② 이행성을 의미
                  <br />③ 강공리는 간접현시선호로부터 도출됨
                  <br />④ 약공리보다 좁은 개념 → 강공리가 성립하면 약공리는 항상 성립함
                  <div style={{ display: "flex", justifyContent: "center", gap: 30, alignItems: "center", marginTop: 6 }}>
                    <EOneWay a="약공리" b="강공리" />
                    <ERings outer="약공리" innerT="강공리" />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 약공리 충족구간(예산선 AB가 예산선 CD로 변한 경우)">
          <div style={E_P}>(최초 구입점이 <Ei>Q₀</Ei>로 주어진 경우)</div>
          <div style={{ ...E_P, marginTop: 6 }}>(1) 상품가격변화로 최초의 직접현시선호점이 구입 불가능하게 된 경우</div>
          <EGRow>
            <EG w={260} h={190} xl="X" yl="Y" items={[{ t: "line", pts: [[0, 9], [4.2, 0]], c: E_DARK }, { t: "line", pts: [[0, 6], [8.5, 0]] }, { t: "pt", x: 0.6, y: 7.7, label: "Q₀" }, { t: "pt", x: 1.2, y: 5.15, label: "Q₁", dy: 12 }, { t: "pt", x: 5, y: 2.47, label: "Q₂" }, { t: "yt", y: 9, s: "A", line: false }, { t: "yt", y: 6, s: "C", line: false }, { t: "xt", x: 4.2, s: "B" }, { t: "xt", x: 8.5, s: "D" }, zone(3.4, 5.2)]} />
          </EGRow>
          <div style={E_P}>(2) 상품가격변화 이후에도 여전히 최초의 직접현시선호점이 구입 가능한 경우</div>
          <EGRow>
            <EG w={260} h={190} xl="X" yl="Y" items={[{ t: "line", pts: [[0, 9], [4.2, 0]], c: E_DARK }, { t: "line", pts: [[0, 6], [8.5, 0]] }, { t: "pt", x: 2.25, y: 4.41, label: "Q₀" }, { t: "pt", x: 1.2, y: 5.15, label: "Q₁", dy: 12 }, { t: "pt", x: 6.5, y: 1.41, label: "Q₂" }, { t: "yt", y: 9, s: "A", line: false }, { t: "yt", y: 6, s: "C", line: false }, { t: "xt", x: 4.2, s: "B" }, { t: "xt", x: 8.5, s: "D" }, { t: "txt", x: 2.8, y: 6.4, s: "↗포함" }, zone(4.6, 4.2)]} />
            <EG w={260} h={190} xl="X" yl="Y" items={[{ t: "line", pts: [[0, 9], [4.2, 0]], c: E_DARK }, { t: "line", pts: [[0, 6], [8.5, 0]] }, { t: "pt", x: 2.25, y: 4.41, label: "Q₃" }, { t: "pt", x: 3.4, y: 1.7, label: "Q₀" }, { t: "pt", x: 1.2, y: 5.15, label: "Q₁", dy: 12 }, { t: "pt", x: 6.5, y: 1.41, label: "Q₂" }, { t: "yt", y: 9, s: "A", line: false }, { t: "yt", y: 6, s: "C", line: false }, { t: "xt", x: 4.2, s: "B" }, { t: "xt", x: 8.5, s: "D" }, { t: "txt", x: 2.8, y: 6.4, s: "↗제외" }, zone(4.6, 4.2)]} />
          </EGRow>
          <div style={E_P}>(3) 상품가격변화 뿐만 아니라 소득변화도 발생한 경우</div>
          <EGRow>
            <EG w={260} h={190} xl="X" yl="Y" items={[{ t: "line", pts: [[0, 7], [9, 0]], c: E_DARK }, { t: "line", pts: [[0, 5], [6.6, 0]] }, { t: "pt", x: 2.5, y: 5.06, label: "Q₀" }, { t: "pt", x: 2.8, y: 2.88, label: "Q₁" }, { t: "yt", y: 7, s: "A", line: false }, { t: "yt", y: 5, s: "C", line: false }, { t: "xt", x: 6.6, s: "D" }, { t: "xt", x: 9, s: "B" }, zone(0.3, 1.4)]} />
            <EG w={260} h={190} xl="X" yl="Y" items={[{ t: "line", pts: [[0, 6], [6.2, 0]], c: E_DARK }, { t: "line", pts: [[0, 8.6], [7.8, 0]] }, { t: "pt", x: 1.6, y: 4.45, label: "Q₀", dx: -16 }, { t: "pt", x: 3.6, y: 4.63, label: "Q₁", dy: 14 }, { t: "yt", y: 8.6, s: "C", line: false }, { t: "yt", y: 6, s: "A", line: false }, { t: "xt", x: 6.2, s: "B" }, { t: "xt", x: 7.8, s: "D" }, zone(4, 6.4)]} />
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. OX 문제">
          <EOX
            items={[
              ["현시선호이론에 따르면 소비자의 효용은 측정할 수 없다.", "○"],
              ["현시선호이론은 무차별곡선과 한계효용체감의 법칙을 동시에 활용하여 소비자의 선택을 분석하다는 점에서 무차별곡선이론과는 구별된다.", "×"],
              ["현시선호이론에서는 무차별곡선의 도출이 불가능하다.", "×"],
              ["약공리는 이행성의 또 다른 표현이다.", "×"],
              ["현시선호의 강공리가 충족되어야만 수요의 법칙을 도출할 수 있다.", "×"],
              ["현시선호이론에서 소비자들에게 요구하는 것은 소비행위의 상호의존성이다.", "×"],
              ["현시선호의 강공리는 간접현시선호로부터 정의된다.", "○"],
              ["강공리가 충족되면 약공리도 충족된다.", "○"],
              ["약공리를 이용하여 생활수준의 개선여부를 판단할 수 있다.", "○"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-ec7-revealed" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.08 소비자이론의 응용
=================================================== */
const EC8_EYE = "미시경제 · CH.08 소비자이론의 응용";
const E_COL = { display: "inline-block", verticalAlign: "top", textAlign: "center", margin: "0 4px" };
const EBoxM = ({ children }) => <span style={{ display: "inline-block", border: "1px solid #8A8F98", padding: "3px 10px", ...E_MATH, fontSize: 12.5 }}>{children}</span>;
const ec8G = (items, extra = {}) => <EG w={250} h={200} xl="X" yl="Y" {...extra} items={items} />;

function Ec8IndexContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const f = (n, d) => <EFrac n={<Ei>{n}</Ei>} d={<Ei>{d}</Ei>} />;
  const D = E_DARK;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC8_EYE} title="Ⅰ. 지수(index)" />

        <ContentBox accent={ACCENT} label="1. 지수의 종류">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 520 }}>
              <thead>
                <tr>
                  <th style={E_TH} rowSpan={2}>종 류</th>
                  <th style={E_TH}>라스파이레스 방식(<Ei>L</Ei>)</th>
                  <th style={E_TH}>파쉐 방식(<Ei>P</Ei>)</th>
                </tr>
                <tr>
                  <th style={E_TH}>기준연도 가중치 → 과대평가</th>
                  <th style={E_TH}>비교연도 가중치 → 과소평가</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_LAB}>수량지수(<Ei>Q</Ei>)</td>
                  <td style={E_TDC}><Ei>L<sub>Q</sub></Ei> = {f("ΣP₀ · Qₜ", "ΣP₀ · Q₀")}</td>
                  <td style={E_TDC}><Ei>P<sub>Q</sub></Ei> = {f("ΣPₜ · Qₜ", "ΣPₜ · Q₀")}</td>
                </tr>
                <tr>
                  <td style={E_LAB}>가격지수(<Ei>P</Ei>)</td>
                  <td style={E_TDC}><Ei>L<sub>P</sub></Ei> = {f("ΣPₜ · Q₀", "ΣP₀ · Q₀")}</td>
                  <td style={E_TDC}><Ei>P<sub>P</sub></Ei> = {f("ΣPₜ · Qₜ", "ΣP₀ · Qₜ")}</td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    소득지수(<Ei>N</Ei>)
                    <br />
                    (명목소득증가율)
                  </td>
                  <td style={E_TDC} colSpan={2}><Ei>N</Ei> = {f("ΣPₜ · Qₜ", "ΣP₀ · Q₀")}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 지수와 후생비교">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 150 }}>후생 증가(개선)</td>
                <td style={E_TDC}><Ei>P<sub>Q</sub></Ei> ≥ 1 &nbsp;또는&nbsp; <Ei>L<sub>P</sub></Ei> ≤ <Ei>N</Ei></td>
              </tr>
              <tr>
                <td style={E_LAB}>후생 감소(악화)</td>
                <td style={E_TDC}><Ei>L<sub>Q</sub></Ei> ≤ 1 &nbsp;또는&nbsp; <Ei>P<sub>P</sub></Ei> ≥ <Ei>N</Ei></td>
              </tr>
              <tr>
                <td style={E_LAB}>후생 판단 불가</td>
                <td style={E_TDC}><Ei>L<sub>Q</sub></Ei> &gt; 1, &nbsp;<Ei>P<sub>Q</sub></Ei> &lt; 1, &nbsp;<Ei>L<sub>P</sub></Ei> &gt; <Ei>N</Ei>, &nbsp;<Ei>P<sub>P</sub></Ei> &lt; <Ei>N</Ei></td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 그래프를 통한 설명">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 130 }}>
                  후생 증가(개선)
                  <br />
                  <EBoxM>P<sub>Q</sub> ≥ 1</EBoxM>
                </td>
                <td style={E_TD}>
                  <EGRow>
                    <div style={E_COL}>
                      <div style={{ ...E_MATH, color: "#6FA8C7" }}>(a) P<sub>Q</sub> &gt; 1</div>
                      <div><EBoxM>P₁ · Q₁ &gt; P₁ · Q₀</EBoxM></div>
                      {ec8G([
                        { t: "line", pts: [[0, 9], [4.8, 0]], c: D },
                        { t: "line", pts: [[0, 6.8], [8.8, 0]], label: "P₁Q₁", lx: 5.5, ly: 3.4 },
                        { t: "line", pts: [[0, 5.6], [7.3, 0]], c: "#6FA8C7", dash: true, w: 1.2, label: "P₁Q₀", lx: 6, ly: 1.6 },
                        { t: "pt", x: 3.1, y: 3.2, label: "Q₀", dx: -18, dy: 14 },
                        { t: "pt", x: 4.0, y: 3.7, label: "Q₁" },
                        { t: "yt", y: 9, s: "A₀" }, { t: "yt", y: 6.8, s: "A₁" }, { t: "yt", y: 5.6, s: "A₁'" },
                        { t: "xt", x: 4.8, s: "B₀" }, { t: "xt", x: 7.3, s: "B₁'" }, { t: "xt", x: 8.8, s: "B₁" },
                      ])}
                    </div>
                    <div style={E_COL}>
                      <div style={{ ...E_MATH, color: "#6FA8C7" }}>(b) P<sub>Q</sub> = 1</div>
                      <div><EBoxM>P₁ · Q₁ = P₁ · Q₀</EBoxM></div>
                      {ec8G([
                        { t: "line", pts: [[0, 9], [4.8, 0]], c: D },
                        { t: "line", pts: [[0, 6.8], [8.8, 0]], label: "P₁Q₁ = P₁Q₀", lx: 5.2, ly: 4 },
                        { t: "pt", x: 2, y: 5.26, label: "Q₀" },
                        { t: "pt", x: 3.7, y: 3.94, label: "Q₁" },
                        { t: "yt", y: 9, s: "A₀" }, { t: "yt", y: 6.8, s: "A₁" },
                        { t: "xt", x: 4.8, s: "B₀" }, { t: "xt", x: 8.8, s: "B₁" },
                      ])}
                    </div>
                  </EGRow>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  후생 감소(악화)
                  <br />
                  <EBoxM>L<sub>Q</sub> ≤ 1</EBoxM>
                </td>
                <td style={E_TD}>
                  <EGRow>
                    <div style={E_COL}>
                      <div style={{ ...E_MATH, color: "#6FA8C7" }}>(a) L<sub>Q</sub> &lt; 1</div>
                      <div><EBoxM>P₀ · Q₁ &lt; P₀ · Q₀</EBoxM></div>
                      {ec8G([
                        { t: "line", pts: [[0, 9], [5, 0]], c: D, label: "P₀Q₀", lx: 4, ly: 2.6 },
                        { t: "line", pts: [[0, 6.6], [8.6, 0]], label: "P₁Q₁", lx: 6.6, ly: 2.6 },
                        { t: "line", pts: [[0, 7.54], [4.19, 0]], c: D, dash: true, w: 1.2, label: "P₀Q₁", lx: 2.4, ly: 4.2 },
                        { t: "pt", x: 1.2, y: 6.84, label: "Q₀" },
                        { t: "pt", x: 0.911, y: 5.9, label: "Q₁", dy: 14 },
                        { t: "yt", y: 9, s: "A₀" }, { t: "yt", y: 7.54, s: "A₀'" }, { t: "yt", y: 6.6, s: "A₁" },
                        { t: "xt", x: 4.19, s: "B₀'" }, { t: "xt", x: 5, s: "B₀" }, { t: "xt", x: 8.6, s: "B₁" },
                      ])}
                    </div>
                    <div style={E_COL}>
                      <div style={{ ...E_MATH, color: "#6FA8C7" }}>(b) L<sub>Q</sub> = 1</div>
                      <div><EBoxM>P₀ · Q₁ = P₀ · Q₀</EBoxM></div>
                      {ec8G([
                        { t: "line", pts: [[0, 9], [5, 0]], c: D, label: "P₀Q₀ = P₀Q₁", lx: 4.2, ly: 2.2 },
                        { t: "line", pts: [[0, 6.6], [8.6, 0]], label: "P₁Q₁", lx: 5.2, ly: 3.6 },
                        { t: "pt", x: 1.2, y: 6.84, label: "Q₀" },
                        { t: "pt", x: 2.32, y: 4.82, label: "Q₁" },
                        { t: "yt", y: 9, s: "A₀" }, { t: "yt", y: 6.6, s: "A₁" },
                        { t: "xt", x: 5, s: "B₀" }, { t: "xt", x: 8.6, s: "B₁" },
                      ])}
                    </div>
                  </EGRow>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  후생 판단 불가
                  <br />
                  <EBoxM>L<sub>Q</sub> &gt; 1</EBoxM>
                  <br />
                  또는
                  <br />
                  <EBoxM>P<sub>Q</sub> &lt; 1</EBoxM>
                </td>
                <td style={E_TD}>
                  <EGRow>
                    {ec8G([
                      { t: "line", pts: [[0, 7.2], [3.6, 0]], c: D },
                      { t: "line", pts: [[0, 4.6], [6.2, 0]] },
                      { t: "line", pts: [[0, 9.76], [4.88, 0]], c: D, dash: true, w: 1.2 },
                      { t: "line", pts: [[0, 5.69], [7.67, 0]], c: "#6FA8C7", dash: true, w: 1.2 },
                      { t: "pt", x: 1.2, y: 4.8, label: "Q₀", dx: -18, dy: 4 },
                      { t: "pt", x: 4.1, y: 1.56, label: "Q₁", dx: -18 },
                      { t: "txt", x: 2.4, y: 8.6, s: "P₀Q₁ (점선)", c: "#C7C2B4", size: 9.5 },
                      { t: "txt", x: 0.8, y: 6.6, s: "P₀Q₀", c: "#C7C2B4", size: 9.5 },
                      { t: "txt", x: 5.6, y: 2.4, s: "P₁Q₀ (점선)", c: "#6FA8C7", size: 9.5 },
                      { t: "txt", x: 2.6, y: 3.6, s: "P₁Q₁", c: "#6FA8C7", size: 9.5 },
                      { t: "yt", y: 9.76, s: "A₀'" }, { t: "yt", y: 7.2, s: "A₀" }, { t: "yt", y: 5.69, s: "A₁'" }, { t: "yt", y: 4.6, s: "A₁" },
                      { t: "xt", x: 3.6, s: "B₀" }, { t: "xt", x: 4.88, s: "B₀'" }, { t: "xt", x: 6.2, s: "B₁" }, { t: "xt", x: 7.67, s: "B₁'" },
                    ])}
                    <div style={{ display: "inline-flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 8, minWidth: 180, verticalAlign: "middle" }}>
                      <EBoxM>P₀ · Q₁ &gt; P₀ · Q₀</EBoxM>
                      <span>또는</span>
                      <EBoxM>P₁ · Q₁ &lt; P₁ · Q₀</EBoxM>
                    </div>
                  </EGRow>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-ec8-index" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec8SubsidyContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const D = E_DARK;
  const sub = { t: "txt", s: "보조액(S원)", size: 9.5, c: "#C7C2B4" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC8_EYE} title="Ⅱ. 보조금과 조세" />

        <ContentBox accent={ACCENT} label="1. 보조의 유형">
          <EGRow>
            <div style={E_COL}>
              <div style={{ color: "#6FA8C7" }}>(a) 현금보조</div>
              {ec8G([
                { t: "line", pts: [[0, 6], [5.4, 0]], c: D },
                { t: "line", pts: [[0, 8], [8, 0]] },
                { t: "arrow", from: [2.6, 3.5], to: [1.6, 3.5] },
                { t: "arrow", from: [2.6, 3.5], to: [4.4, 3.5] },
                { ...sub, x: 2.4, y: 2.5 },
                { t: "yt", y: 8, s: "F" }, { t: "yt", y: 6, s: "A" },
                { t: "xt", x: 5.4, s: "B" }, { t: "xt", x: 8, s: "G" },
              ])}
            </div>
            <div style={E_COL}>
              <div style={{ color: "#6FA8C7" }}>(b) 현물보조(<Ei>X</Ei>재)</div>
              {ec8G([
                { t: "line", pts: [[0, 6], [5.4, 0]], c: D },
                { t: "line", pts: [[0, 6], [2.6, 6], [8, 0]] },
                { t: "line", pts: [[0, 8.9], [2.6, 6]], c: "#8A8F98", dash: true, w: 1 },
                { t: "pt", x: 2.6, y: 6, label: "D", open: false, c: "#6FA8C7" },
                { t: "txt", x: 1.2, y: 8.6, s: "구입할 수 없는 부분", size: 9.5 },
                { t: "arrow", from: [3, 3.5], to: [2.2, 3.5] },
                { t: "arrow", from: [3, 3.5], to: [4.6, 3.5] },
                { ...sub, x: 3, y: 2.5 },
                { t: "yt", y: 8.9, s: "F" }, { t: "yt", y: 6, s: "A" },
                { t: "xt", x: 5.4, s: "B" }, { t: "xt", x: 8, s: "G" },
              ])}
            </div>
            <div style={E_COL}>
              <div style={{ color: "#6FA8C7" }}>(c) 가격보조(<Ei>P<sub>X</sub></Ei>↓)</div>
              {ec8G([
                { t: "line", pts: [[0, 6], [5, 0]], c: D },
                { t: "line", pts: [[0, 6], [8.2, 0]] },
                { t: "pt", x: 2.8, y: 2.64, label: "I", dy: -6, open: false },
                { t: "pt", x: 4.6, y: 2.64, label: "H", open: false, c: "#6FA8C7" },
                { t: "arrow", from: [3.7, 2.2], to: [2.9, 2.2] },
                { t: "arrow", from: [3.7, 2.2], to: [4.5, 2.2] },
                { ...sub, x: 3.2, y: 1.2 },
                { t: "txt", x: 2.6, y: 7.4, s: "가격하락과 같은 효과", size: 9.5 },
                { t: "yt", y: 6, s: "A" }, { t: "yt", y: 2.64, s: "Y₀", x: 2.8 },
                { t: "xt", x: 2.8, s: "X₀", y: 2.64 }, { t: "xt", x: 5, s: "B" }, { t: "xt", x: 8.2, s: "G" },
              ])}
            </div>
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 보조의 효과 비교(원점에 볼록한 일반적인 무차별곡선의 경우)">
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={E_TH}>구 분</th>
                <th style={E_TH}>내 용</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={E_TD}>동일 보조 지급 시 효용(증가) 크기</td><td style={E_TDC}>현금보조 ≥ 현물보조 &gt; 가격보조</td></tr>
              <tr><td style={E_TD}>동일 보조 지급 시 특정재화의 소비증가 크기</td><td style={E_TDC}>가격보조 &gt; 현물보조 ≥ 현금보조</td></tr>
              <tr><td style={E_TD}>동일 효용 증가 시 필요 보조 크기</td><td style={E_TDC}>가격보조 &gt; 현물보조 ≥ 현금보조</td></tr>
            </tbody>
          </table>
          <div style={{ ...E_NOTE, color: "#6FA8C7" }}>※ 현금보조(소득효과)와 가격보조(소득효과+대체효과)의 차이는 대체효과 때문이다.</div>
          <div style={{ ...E_NOTE, color: "#6FA8C7" }}>※ 만약 두 재화(<Ei>X</Ei>, <Ei>Y</Ei>)가 완전보완재인 경우 대체효과=0이므로 현금보조와 가격보조의 효과는 동일하다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 조세의 효과 비교(원점에 볼록한 일반적인 무차별곡선의 경우)">
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={E_TH}>구 분</th>
                <th style={E_TH}>내 용</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={E_TD}>동일 크기의 조세 부과 시 효용감소 크기</td><td style={E_TDC}>물품세 &gt; 소득세</td></tr>
              <tr><td style={E_TD}>동일 크기의 조세 부과 시 효용의 크기</td><td style={E_TDC}>소득세 &gt; 물품세</td></tr>
              <tr><td style={E_TD}>동일 크기의 조세 부과 시 특정재화의 소비감소 크기</td><td style={E_TDC}>물품세 &gt; 소득세</td></tr>
              <tr><td style={E_TD}>동일 효용 달성 시 조세수입의 크기</td><td style={E_TDC}>소득세 &gt; 물품세</td></tr>
            </tbody>
          </table>
          <div style={{ ...E_NOTE, color: "#6FA8C7" }}>※ 소득세(소득효과)와 물품세(소득효과+대체효과)의 차이는 대체효과 때문이다.</div>
          <div style={{ ...E_NOTE, color: "#6FA8C7" }}>※ 만약 두 재화(<Ei>X</Ei>, <Ei>Y</Ei>)가 완전보완재인 경우 소득세와 물품세의 효과는 동일하다.</div>
        </ContentBox>

        <NotesSection storageKey="notes-ec8-subsidy" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec8SavingContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const D = E_DARK;
  const ic = (k, a, b) => ({ t: "fn", f: (x) => k / x, from: a, to: b });
  const Pc = (
    <span style={{ whiteSpace: "nowrap" }}>
      ( <EFrac n={<Ei>P<sub>C₁</sub></Ei>} d={<Ei>P<sub>C₂</sub></Ei>} /> ) ↑
    </span>
  );
  const gl = { xl: "제1기", yl: "제2기" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC8_EYE} title="Ⅲ. 저축(소비)결정과 이자율 변화의 효과" />

        <ContentBox accent={ACCENT} label="1. 2기간 모형">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 600 }}>
              <tbody>
                <tr>
                  <td style={{ ...E_LAB, width: 110 }}>예산제약식</td>
                  <td style={E_TDC} colSpan={4}>
                    2기간 모형(Fisher) → <EBoxM>Y₁ + <EFrac n="Y₂" d="(1+r)" /> = C₁ + <EFrac n="C₂" d="(1+r)" /></EBoxM> &nbsp;(<Ei>r</Ei>은 실질이자율)
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB}>
                    효용극대화
                    <br />
                    소비결정
                  </td>
                  <td style={E_TDC} colSpan={4}>
                    <EG
                      w={300}
                      h={200}
                      xl="C₁"
                      yl="C₂"
                      items={[
                        { t: "line", pts: [[0, 6.6], [8, 0]] },
                        ic(13.2, 2.3, 6.5),
                        { t: "pt", x: 4, y: 3.3, label: "E", dx: 2, dy: 16 },
                        { t: "yt", y: 3.3, s: "C₂", x: 4 },
                        { t: "xt", x: 4, y: 3.3, s: "C₁" },
                        { t: "xt", x: 8, s: "C₁" },
                        { t: "txt", x: 5.4, y: 8.4, s: "MRS(C₁,C₂) = MU(C₁) / MU(C₂) = (1+r)", size: 10 },
                        { t: "arrow", from: [6.2, 7.8], to: [4.3, 3.7] },
                        { t: "txt", x: 6, y: 0.5, s: "(1+r)", size: 10 },
                      ]}
                    />
                  </td>
                </tr>
                <tr>
                  <td style={E_LAB} rowSpan={3}>
                    이자율 상승의
                    <br />
                    가격효과
                    <br />
                    (저축자)
                  </td>
                  <td style={E_TDC} rowSpan={3}>
                    이자율
                    <br />
                    상승
                  </td>
                  <td style={E_TDC} rowSpan={2}>
                    소득효과
                    <br />
                    (실질소득증가)
                  </td>
                  <td style={E_TDC}>소비=정상재</td>
                  <td style={E_TD}><Ei>C₁</Ei>증가(=저축감소), <Ei>C₂</Ei>증가</td>
                </tr>
                <tr>
                  <td style={E_TDC}>소비=열등재</td>
                  <td style={E_TD}><Ei>C₁</Ei>감소(=저축증가), <Ei>C₂</Ei>감소</td>
                </tr>
                <tr>
                  <td style={E_TDC}>
                    대체효과
                    <br />(<Ei>C₁</Ei>의 기회비용 상승)
                  </td>
                  <td style={E_TDC}>{Pc}</td>
                  <td style={E_TD}><Ei>C₁</Ei>감소(=저축증가), <Ei>C₂</Ei>증가</td>
                </tr>
                <tr>
                  <td style={E_LAB} rowSpan={3}>
                    이자율 상승의
                    <br />
                    가격효과
                    <br />
                    (차입자)
                  </td>
                  <td style={E_TDC} rowSpan={3}>
                    이자율
                    <br />
                    상승
                  </td>
                  <td style={E_TDC} rowSpan={2}>
                    소득효과
                    <br />
                    (실질소득감소)
                  </td>
                  <td style={E_TDC}>소비=정상재</td>
                  <td style={E_TD}><Ei>C₁</Ei>감소(=저축증가), <Ei>C₂</Ei>감소</td>
                </tr>
                <tr>
                  <td style={E_TDC}>소비=열등재</td>
                  <td style={E_TD}><Ei>C₁</Ei>증가(=저축감소), <Ei>C₂</Ei>증가</td>
                </tr>
                <tr>
                  <td style={E_TDC}>
                    대체효과
                    <br />(<Ei>C₁</Ei>의 기회비용 상승)
                  </td>
                  <td style={E_TDC}>{Pc}</td>
                  <td style={E_TD}><Ei>C₁</Ei>감소(=저축증가), <Ei>C₂</Ei>증가</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 저축 · 차입 여부">
          <EGRow>
            <div style={E_COL}>
              <div style={{ color: "#6FA8C7" }}>(a) 저축을 하는 경우</div>
              <EG
                {...gl}
                items={[
                  { t: "line", pts: [[0, 8], [8, 0]], c: D },
                  { t: "fn", f: (x) => 5.2 + 1.44 / (x - 0.4), from: 0.92, to: 6 },
                  { t: "pt", x: 1.6, y: 6.4, open: false, c: "#EDE7D9" },
                  { t: "pt", x: 3.6, y: 4.4, label: "w(초기부존점)", open: false, c: "#EDE7D9" },
                  { t: "txt", x: 6.1, y: 5.3, s: "I₀", c: "#6FA8C7" },
                  { t: "yt", y: 6.4, s: "C₂*", x: 1.6 }, { t: "yt", y: 4.4, s: "Y₂", x: 3.6 },
                  { t: "xt", x: 1.6, y: 6.4, s: "C₁*" }, { t: "xt", x: 3.6, y: 4.4, s: "Y₁" },
                ]}
              />
              <div style={{ fontSize: 11.5, color: "#C7C2B4" }}>C₁* ~ Y₁ : 저축</div>
            </div>
            <div style={E_COL}>
              <div style={{ color: "#6FA8C7" }}>(b) 저축 · 차입을 하지 않는 경우</div>
              <EG
                {...gl}
                items={[
                  { t: "line", pts: [[0, 8], [8, 0]], c: D },
                  ic(16, 2.6, 7.5),
                  { t: "pt", x: 4, y: 4, label: "w", open: false, c: "#EDE7D9" },
                  { t: "txt", x: 7, y: 2.9, s: "I₀", c: "#6FA8C7" },
                  { t: "yt", y: 4, s: "Y₂ = C₂*", x: 4 },
                  { t: "xt", x: 4, y: 4, s: "Y₁ = C₁*" },
                ]}
              />
            </div>
            <div style={E_COL}>
              <div style={{ color: "#6FA8C7" }}>(c) 차입을 하는 경우</div>
              <EG
                {...gl}
                items={[
                  { t: "line", pts: [[0, 8], [8, 0]], c: D },
                  { t: "fn", f: (x) => 0.4 + 1.44 / (x - 5.2), from: 5.45, to: 9.2 },
                  { t: "pt", x: 3.6, y: 4.4, label: "w", open: false, c: "#EDE7D9" },
                  { t: "pt", x: 6.4, y: 1.6, open: false, c: "#EDE7D9" },
                  { t: "txt", x: 9.2, y: 0.4, s: "I₀", c: "#6FA8C7" },
                  { t: "yt", y: 4.4, s: "Y₂", x: 3.6 }, { t: "yt", y: 1.6, s: "C₂*", x: 6.4 },
                  { t: "xt", x: 3.6, y: 4.4, s: "Y₁" }, { t: "xt", x: 6.4, y: 1.6, s: "C₁*" },
                ]}
              />
              <div style={{ fontSize: 11.5, color: "#C7C2B4" }}>Y₁ ~ C₁* : 차입</div>
            </div>
          </EGRow>
          <table style={{ ...E_TBL, marginTop: 8 }}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 110 }}>저축자</td>
                <td style={E_TD}>
                  ① (소비가 정상재일 때) 저축자의 경우에는 대체효과와 소득효과의 상대적인 크기에 따라 저축이 결정되므로 이자율 상승 또는 하락의 경우에 저축의 증감여부가 불분명하다.
                  <br />② 이자율이 상승해도 저축자는 여전히 저축자의 신분을 유지하며 효용은 반드시 증가한다.
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>차입자</td>
                <td style={E_TD}>
                  ① (소비가 정상재일 때) 차입자의 경우에는 이자율이 상승하면 저축이 증가하고, 이자율이 하락하면 저축이 감소한다.
                  <br />② 이자율이 상승 시 차입자는 여전히 차입자의 신분을 유지(효용감소)할 수도 있고, 저축자로 신분을 바꿀(효용변화 불분명) 수도 있다.
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. OX 문제">
          <EOX
            items={[
              [<><Ei>P<sub>Q</sub></Ei>가 1보다 크면 비교연도의 후생이 기준연도의 후생에 비해 개선되었음을 의미한다. 따라서 <Ei>P<sub>Q</sub></Ei>가 1보다 작으면 비교연도의 후생은 악화된 것으로 판단할 수 있다.</>, "×"],
              [<>가격지수의 측정에서 <Ei>L<sub>P</sub></Ei>는 기준연도의 구입량을 고정시킨 상태에서 물가의 변화를 측정하는 것이므로 실제 물가보다 과대평가될 가능성이 크다.</>, "○"],
              [<>명목소득의 증가율(소득지수)이 <Ei>P<sub>P</sub></Ei>보다 작으면 후생상태의 개선을 의미하며, 명목소득 증가율이 <Ei>P<sub>P</sub></Ei>보다 크면 비교연도의 후생이 악화되었음을 의미한다.</>, "×"],
              ["현금보조가 가격보조에 비해 소비자에게 높은 효용을 제공하는 이유는 가격보조는 상대가격체계를 교란시키는 대체효과가 존재하기 때문이다.", "○"],
              ["현물보조는 동액의 현금보조에 비해 우월하다.", "×"],
              ["결식아동에게 점심을 보조할 경우 현금보조보다 현물보조가 효용증가에 더 효과적이다.", "×"],
              ["현물보조 또는 현금보조를 지급하면 보조대상 재화의 소비량은 언제나 증가한다.", "×"],
              ["똑같은 세금을 걷더라도 소득세가 물품세보다 소비자에게 낫다.", "○"],
              ["동일한 크기의 조세를 부과할 때 소비자의 효용은 소득세보다 물품세가 더 크다.", "×"],
              ["이자율이 오르면 미래소득의 현재가치가 감소한다.", "○"],
              ["소비가 정상재일 때 차입자의 경우에는 이자율이 상승하면 저축이 증가하고, 이자율이 하락하면 저축을 감소한다.", "○"],
              ["현재 철수가 차입제약에 직면해 있다면 철수의 소비는 반드시 현재의 소득과 동일하다.", "○"],
              [<>효용함수가 <Ei>U</Ei> = min[2<Ei>C₁</Ei>, 3<Ei>C₂</Ei>]인 소비자의 현재소득과 미래소득이 각각 100이라면 이 소비자는 반드시 저축을 하며 결코 차입은 하지 않을 것이다.</>, "×"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-ec8-saving" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.09 불확실성하의 소비자선택(기대효용이론)
=================================================== */
const EC9_EYE = "미시경제 · CH.09 불확실성하의 소비자선택(기대효용이론)";
const EC9_AV = (w) => 8.383 - 4.383 * Math.pow(0.5437, (w - 100) / 50); // U(100)=4, U(150)=6, U(300)=8 (오목)
const EC9_LV = (w) => 12 - EC9_AV(400 - w); // U(100)=4, U(250)=6, U(300)=8 (볼록)

function Ec9BasicContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const g = { w: 250, h: 210, xM: 360, yM: 10, xl: "w", yl: "U" };
  const chord = { t: "line", pts: [[100, 4], [300, 8]], c: E_DARK, w: 1.5 };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC9_EYE} title="기대효용이론" />

        <ContentBox accent={ACCENT} label="1. 기대효용이론과 기대효용함수">
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={{ ...E_TH, width: 90 }}>구 분</th>
                <th style={E_TH}>내 용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_LAB}>학 자</td>
                <td style={E_TD}>
                  폰 노이만(J. von Neumann), 모겐스턴(O. Morgenstern)
                  <div style={{ ...E_NOTE, color: "#6FA8C7" }}>※ 폰 노이만과 모겐스턴은 기대효용이론뿐 아니라 게임이론의 주창자이다.</div>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>결 론</td>
                <td style={E_TD}>
                  ① 확실성하의 소비자이론과 마찬가지로 불확실성하에서도 효용함수가 존재하고, 이러한 불확실성하의 소비자 선호를 나타낸 것이 기대효용함수이다.
                  <br />② 합리적인 소비자는 기대효용을 극대화하고자 한다.
                  <br />③ 경제주체들이 불확실한 상황에서 의사결정을 할 때 선택의 기준은 확률적인 기대소득(expected value)이 아니고 기대효용(expected utility)이다.
                  <div style={{ ...E_NOTE, color: "#6FA8C7" }}>※ 세인트 피터스버그의 역설(St. Petersburg's Paradox)은 불확실성하의 선택이 기대소득이 아닌 기대효용에 의해 결정됨을 시사한다.</div>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 기대효용함수">
          <div style={E_P}>
            어떤 복권에서 <Ei>X₁</Ei>의 상금을 탈 수 있는 확률은 <Ei>P</Ei>이고, <Ei>X₂</Ei>의 상금을 탈 수 있는 확률은 (1 − <Ei>P</Ei>)라 하자. 그리고 <Ei>X₁</Ei>과 <Ei>X₂</Ei>의 상금은 각각 <Ei>U</Ei>(<Ei>X₁</Ei>), <Ei>U</Ei>(<Ei>X₂</Ei>)의 효용수준을 갖는다면, 기대소득(<Ei>E</Ei>(<Ei>w</Ei>))과 기대효용(<Ei>E</Ei>(<Ei>U</Ei>))은 다음과 같이 구할 수 있다.
          </div>
          <table style={{ ...E_TBL, marginTop: 8 }}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 130 }}>
                  기대소득
                  <br />(<Ei>E</Ei>(<Ei>w</Ei>))
                </td>
                <td style={E_TD}><Ei>E</Ei>(<Ei>w</Ei>) = <Ei>P</Ei> · <Ei>X₁</Ei> + (1 − <Ei>P</Ei>) · <Ei>X₂</Ei> → 예상평균소득</td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  기대소득의 효용
                  <br />(<Ei>U</Ei>[<Ei>E</Ei>(<Ei>w</Ei>)])
                </td>
                <td style={E_TD}><Ei>U</Ei>[<Ei>E</Ei>(<Ei>w</Ei>)] = <Ei>U</Ei>[<Ei>P</Ei> · <Ei>X₁</Ei> + (1 − <Ei>P</Ei>) · <Ei>X₂</Ei>] → 예상평균소득에서의 효용</td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  기대효용
                  <br />(<Ei>E</Ei>(<Ei>U</Ei>))
                </td>
                <td style={E_TD}><Ei>E</Ei>(<Ei>U</Ei>) = <Ei>P</Ei> · <Ei>U</Ei>(<Ei>X₁</Ei>) + (1 − <Ei>P</Ei>) · <Ei>U</Ei>(<Ei>X₂</Ei>) → 상금의 예상효용의 평균치</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 위험에 대한 태도">
          <EGRow>
            <div style={E_COL}>
              <div style={{ color: "#6FA8C7" }}>
                (a) 위험기피자
                <br />(<Ei>MU</Ei> 체감)
              </div>
              <EG
                {...g}
                items={[
                  { t: "fn", f: EC9_AV, from: 88, to: 330, label: "U(w)" },
                  chord,
                  { t: "pt", x: 100, y: 4, label: "B", dx: -12 },
                  { t: "pt", x: 150, y: 6, label: "F", dx: -10, dy: -7 },
                  { t: "pt", x: 200, y: 6, label: "C", dy: 12 },
                  { t: "pt", x: 300, y: 8, label: "A", dy: -8 },
                  { t: "yt", y: 6, s: "E(U)", x: 200 },
                  { t: "xt", x: 100, y: 4, s: "100" }, { t: "xt", x: 150, y: 6, s: "150" }, { t: "xt", x: 200, y: 6, s: "200" }, { t: "xt", x: 300, y: 8, s: "300" },
                  { t: "txt", x: 175, y: 2.6, s: "π", a: "middle" },
                  { t: "arrow", from: [175, 1.9], to: [152, 1.9] }, { t: "arrow", from: [175, 1.9], to: [198, 1.9] },
                ]}
              />
              <div style={{ fontSize: 11.5, color: "#8A8F98", ...E_MATH }}>150 = CE, &nbsp;200 = E(w)</div>
            </div>
            <div style={E_COL}>
              <div style={{ color: "#6FA8C7" }}>
                (b) 위험중립자
                <br />(<Ei>MU</Ei> 불변)
              </div>
              <EG
                {...g}
                items={[
                  { t: "line", pts: [[85, 3.7], [320, 8.4]], label: "U(w)" },
                  { t: "pt", x: 100, y: 4, label: "B", dx: -12 },
                  { t: "pt", x: 200, y: 6, label: "C", dx: -4, dy: -8 },
                  { t: "pt", x: 300, y: 8, label: "A", dx: -14 },
                  { t: "yt", y: 6, s: "E(U)", x: 200 },
                  { t: "xt", x: 100, y: 4, s: "100" }, { t: "xt", x: 200, y: 6, s: "200" }, { t: "xt", x: 300, y: 8, s: "300" },
                ]}
              />
              <div style={{ fontSize: 11.5, color: "#8A8F98", ...E_MATH }}>200 : CE = E(w)</div>
            </div>
            <div style={E_COL}>
              <div style={{ color: "#6FA8C7" }}>
                (c) 위험선호자
                <br />(<Ei>MU</Ei> 체증)
              </div>
              <EG
                {...g}
                items={[
                  { t: "fn", f: EC9_LV, from: 70, to: 312, label: "U(w)" },
                  chord,
                  { t: "pt", x: 100, y: 4, label: "B", dx: -4, dy: -8 },
                  { t: "pt", x: 200, y: 6, label: "C", dx: -10, dy: -7 },
                  { t: "pt", x: 250, y: 6, label: "G", dy: 12 },
                  { t: "pt", x: 300, y: 8, label: "A", dx: -14 },
                  { t: "yt", y: 6, s: "E(U)", x: 250 },
                  { t: "xt", x: 100, y: 4, s: "100" }, { t: "xt", x: 200, y: 6, s: "200" }, { t: "xt", x: 250, y: 6, s: "250" }, { t: "xt", x: 300, y: 8, s: "300" },
                  { t: "txt", x: 225, y: 2.6, s: "π", a: "middle" },
                  { t: "arrow", from: [225, 1.9], to: [202, 1.9] }, { t: "arrow", from: [225, 1.9], to: [248, 1.9] },
                ]}
              />
              <div style={{ fontSize: 11.5, color: "#8A8F98", ...E_MATH }}>200 = E(w), &nbsp;250 = CE</div>
            </div>
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 공정한 보험과 공정한 도박">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 140 }}>공정한 보험</td>
                <td style={E_TD}>기대보험금(=사고발생확률×보험금) = 보험료</td>
              </tr>
              <tr>
                <td style={E_LAB}>공정한 복권(도박)</td>
                <td style={E_TD}>기대당첨금(=당첨확률×당첨금) = 복권가격(도박참가비)</td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...E_NOTE, color: "#6FA8C7" }}>※ 복권(위험구입)과 보험(위험제거)은 서로 상반된 효과를 발생시킨다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 위험프리미엄(risk-premium)">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 140 }}>위험프리미엄(<Ei>π</Ei>)</td>
                <td style={E_TD}>
                  ① 불확실한 소득을 확실한 소득으로 바꾸기 위해 포기할 용의 있는 금액
                  <br />② 위험프리미엄=기대소득(<Ei>E</Ei>(<Ei>w</Ei>))−확실성등가(<Ei>CE</Ei>)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>확실성등가(<Ei>CE</Ei>)</td>
                <td style={E_TD}>불확실한 상황에서 기대되는 효용의 크기(=기대효용)와 동일한 효용을 얻을 수 있는 확실한 금액의 크기</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="6. 보험료">
          <table style={E_TBL}>
            <tbody>
              <tr>
                <td style={{ ...E_LAB, width: 140 }}>공정보험료</td>
                <td style={E_TD}>
                  ① 기대손실액과 동일한 크기의 보험료
                  <br />② 공정보험료=최고소득(<Ei>W<sub>g</sub></Ei>)−기대소득(<Ei>E</Ei>(<Ei>w</Ei>))
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>최대보험료</td>
                <td style={E_TD}>최대보험료=공정보험료+위험프리미엄=최고소득(<Ei>W<sub>g</sub></Ei>)−확실성등가(<Ei>CE</Ei>)</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-ec9-basic" accent={ACCENT} />
      </div>
    </div>
  );
}

function Ec9AttitudeContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const g = { w: 240, h: 220, xM: 360, yM: 10, xl: "W", yl: "U" };
  const chord = { t: "line", pts: [[100, 4], [300, 8]], c: E_DARK, w: 1.5 };
  const dbl = (y, a, b, s) => [
    { t: "arrow", from: [(a + b) / 2, y], to: [a + 2, y] },
    { t: "arrow", from: [(a + b) / 2, y], to: [b - 2, y] },
    { t: "txt", x: (a + b) / 2, y: y + 0.35, s, a: "middle", size: 9 },
  ];
  const col = (arr) => arr.map((s, i) => <div key={i}>{"①②③④⑤⑥⑦"[i]} {s}</div>);
  const s = (v) => <td style={E_TDC}>{v}</td>;
  const grp = { ...E_TDC, background: "rgba(199,194,180,0.08)" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EC9_EYE} title="위험에 대한 태도와 의사결정" />

        <ContentBox accent={ACCENT} label="7. 위험에 대한 태도">
          <div style={E_SCROLL}>
            <table style={{ ...E_TBL, minWidth: 720 }}>
              <thead>
                <tr>
                  <th style={E_TH}>위험기피자</th>
                  <th style={E_TH}>위험중립자</th>
                  <th style={E_TH}>위험선호자</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={E_TD}>{col(["한계효용체감", "기대소득의 효용 > 기대효용", "기대소득 > 확실성등가", "양(+)의 위험프리미엄", "유리한 복권(도박)만 구입", "불리한 보험이라도 가입", "최대보험료 > 공정보험료"])}</td>
                  <td style={E_TD}>{col(["한계효용일정", "기대소득의 효용=기대효용", "기대소득=확실성등가", "위험프리미엄=0", "유리한 복권은 반드시 구입", "불리한 보험은 가입하지 않음", "최대보험료=공정보험료"])}</td>
                  <td style={E_TD}>{col(["한계효용체증", "기대소득의 효용 < 기대효용", "기대소득 < 확실성등가", "음(−)의 위험프리미엄", "불리한 복권(도박)이라도 구입", "유리한 보험에만 가입", "최대보험료 < 공정보험료"])}</td>
                </tr>
                <tr>
                  <td style={E_TDC}>
                    <EG
                      {...g}
                      items={[
                        { t: "fn", f: EC9_AV, from: 62, to: 340, label: "U=√W", lx: 300, ly: 9.4 },
                        chord,
                        { t: "pt", x: 100, y: 4 }, { t: "pt", x: 150, y: 6 }, { t: "pt", x: 200, y: 6 }, { t: "pt", x: 300, y: 8 },
                        { t: "yt", y: EC9_AV(200), s: "U[E(w)]", x: 200 },
                        { t: "yt", y: 6, s: "E(U)", x: 150 },
                        { t: "xt", x: 100, y: 4, s: "Wb" }, { t: "xt", x: 150, y: 6, s: "CE" }, { t: "xt", x: 200, y: 6, s: "E(w)" }, { t: "xt", x: 300, y: 8, s: "Wg" },
                        ...dbl(3.3, 150, 200, "risk-premium"),
                        ...dbl(2.2, 200, 300, "⊕ 공정보험료"),
                        ...dbl(1.0, 150, 300, "최대보험료"),
                      ]}
                    />
                  </td>
                  <td style={E_TDC}>
                    <EG
                      {...g}
                      items={[
                        { t: "line", pts: [[0, 2], [320, 8.4]], label: "U=W" },
                        { t: "pt", x: 100, y: 4 }, { t: "pt", x: 200, y: 6 }, { t: "pt", x: 300, y: 8 },
                        { t: "yt", y: 6, s: "U[E(w)] = E(U)", x: 200 },
                        { t: "xt", x: 100, y: 4, s: "Wb" }, { t: "xt", x: 200, y: 6, s: "E(w) = CE" }, { t: "xt", x: 300, y: 8, s: "Wg" },
                        { t: "txt", x: 60, y: 9.3, s: "risk-premium=0", size: 9.5 },
                        ...dbl(2.6, 200, 300, "공정보험료"),
                        ...dbl(1.3, 200, 300, "최대보험료"),
                      ]}
                    />
                  </td>
                  <td style={E_TDC}>
                    <EG
                      {...g}
                      items={[
                        { t: "fn", f: EC9_LV, from: 40, to: 312, label: "U=W²" },
                        chord,
                        { t: "pt", x: 100, y: 4 }, { t: "pt", x: 200, y: 6 }, { t: "pt", x: 250, y: 6 }, { t: "pt", x: 300, y: 8 },
                        { t: "pt", x: 200, y: EC9_LV(200) },
                        { t: "yt", y: 6, s: "E(U)", x: 200 },
                        { t: "yt", y: EC9_LV(200), s: "U[E(w)]", x: 200 },
                        { t: "xt", x: 100, y: 4, s: "Wb" }, { t: "xt", x: 200, y: 6, s: "E(w)" }, { t: "xt", x: 250, y: 6, s: "CE" }, { t: "xt", x: 300, y: 8, s: "Wg" },
                        ...dbl(3.3, 200, 250, "⊖ risk-premium"),
                        ...dbl(2.2, 200, 300, "공정보험료"),
                        ...dbl(1.0, 250, 300, "최대보험료"),
                      ]}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="8. 위험에 대한 태도에 따른 의사결정">
          <div style={E_P}>(○ : 구입(가입)함, × : 구입(가입) 안함, △ : 불분명함)</div>
          <table style={{ ...E_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={E_TH} colSpan={2}>구 분</th>
                <th style={E_TH}>위험기피자</th>
                <th style={E_TH}>위험중립자</th>
                <th style={E_TH}>위험선호자</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_LAB} rowSpan={3}>
                  복권(도박)
                  <br />(risk ↑)
                </td>
                <td style={E_TDC}>유리한 복권</td>{s("△")}{s("○")}{s("○")}
              </tr>
              <tr><td style={E_TDC}>공정한 복권</td>{s("×")}{s("△")}{s("○")}</tr>
              <tr><td style={E_TDC}>불리한 복권</td>{s("×")}{s("×")}{s("△")}</tr>
              <tr>
                <td style={{ ...E_LAB, background: "rgba(199,194,180,0.14)" }} rowSpan={3}>
                  보험
                  <br />(risk ↓)
                </td>
                <td style={grp}>유리한 보험</td><td style={grp}>○</td><td style={grp}>○</td><td style={grp}>△</td>
              </tr>
              <tr><td style={grp}>공정한 보험</td><td style={grp}>○</td><td style={grp}>△</td><td style={grp}>×</td></tr>
              <tr><td style={grp}>불리한 보험</td><td style={grp}>△</td><td style={grp}>×</td><td style={grp}>×</td></tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="9. OX 문제">
          <EOX
            items={[
              [<>세인트 피터스버그의 역설은 불확실한 상황하의 판단기준이 기대소득(<Ei>E</Ei>(<Ei>w</Ei>))이라는 사실을 시사한다.</>, "×"],
              ["보험회사는 위험기피자가 아니다.", "○"],
              ["위험선호자는 확실한 소득 100만원이 주는 효용보다 100만원의 기대소득으로부터 얻는 기대효용이 크고, 위험중립자라면 양자는 일치한다.", "○"],
              ["위험기피자는 유리한 복권만 구입하고 유리한 보험에만 가입한다.", "×"],
              ["화재확률이 1/2이며 화재 시 재산손실액이 1,200만원이라면 공정한 보험료는 600만원이다.", "○"],
              ["위험선호자라도 복권당첨확률이 매우 낮으면 복권을 구입하지 않는다.", "×"],
              ["위험기피자의 기대효용함수는 아래로 볼록한 형태이다.", "×"],
              [<>위험프리미엄(risk-premium)은 기대소득(<Ei>E</Ei>(<Ei>w</Ei>))에서 확실성등가(<Ei>CE</Ei>)를 뺀 값이다.</>, "○"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-ec9-attitude" accent={ACCENT} />
      </div>
    </div>
  );
}


/* ===================================================
   거시경제 CH.01 거시경제의 순환과 국민소득 (거시편 p.3~7) — 2026-11-18
=================================================== */
const EM1_EYE = "거시경제 · CH.01 거시경제의 순환과 국민소득";
const EM_RED = CRITICAL_COLOR;
const E_BSTAR = <span style={{ color: "#6FA8C7", marginRight: 4 }}>★</span>;
function EmFormula({ children }) {
  return <div style={{ ...E_BOX, textAlign: "center", fontSize: 13.5, margin: "6px 0" }}>{children}</div>;
}
function EmFlow() {
  const mk = { border: "1px solid #4A78B0", background: "#1D2E44", borderRadius: 4, margin: "5px 0", padding: "6px 8px", textAlign: "center", color: "#EDE7D9", fontSize: 12, lineHeight: 1.5 };
  const ag = { border: "1px solid #5B6470", background: "#2A3038", borderRadius: 4, padding: "8px 8px", textAlign: "center", color: "#EDE7D9", fontSize: 12, lineHeight: 1.5 };
  const lab = { fontSize: 11.5, color: "#C7C2B4", lineHeight: 1.9, textAlign: "center" };
  const LN = "1px solid #8A8F98";
  const connTop = (top, right) => (
    <div style={{ alignSelf: "stretch", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, [right ? "borderRight" : "borderLeft"]: top ? "none" : LN, borderBottom: LN }} />
      <div style={{ flex: 1, [right ? "borderRight" : "borderLeft"]: top ? LN : "none" }} />
    </div>
  );
  return (
    <div style={E_SCROLL}>
      <div style={{ minWidth: 600, display: "grid", gridTemplateColumns: "92px 20px 1fr 150px 1fr 20px 92px", rowGap: 0, alignItems: "center" }}>
        <span />
        {connTop(true, false)}
        <div style={lab}>
          ← 생산물 수요
          <br />
          가계 지출 →
        </div>
        <div style={mk}>
          생산물 시장
          <br />
          (자동차, 식료품 등)
        </div>
        <div style={lab}>
          ← 생산물 공급
          <br />
          판매수입 →
        </div>
        {connTop(true, true)}
        <span />

        <div style={ag}>
          가 계
          <br />
          (소비의 주체)
        </div>
        <div style={{ alignSelf: "stretch", display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, borderLeft: LN, borderBottom: LN }} />
          <div style={{ flex: 1, borderLeft: LN }} />
        </div>
        <div style={lab}>저축 →</div>
        <div style={mk}>금 융 시 장</div>
        <div style={lab}>투자자금 →</div>
        <div style={{ alignSelf: "stretch", display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, borderRight: LN, borderBottom: LN }} />
          <div style={{ flex: 1, borderRight: LN }} />
        </div>
        <div style={ag}>
          기 업
          <br />
          (생산의 주체)
        </div>

        <span />
        {connTop(false, false)}
        <div style={lab}>
          ← 요소소득
          <br />
          생산 요소 공급 →
        </div>
        <div style={mk}>
          생산 요소 시장
          <br />
          (노동, 자본, 토지 등)
        </div>
        <div style={lab}>
          ← 요소비용
          <br />
          생산 요소 수요 →
        </div>
        {connTop(false, true)}
        <span />
      </div>
    </div>
  );
}

function Em1CircularContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const y = (t) => <Hl c={HL_YELLOW}>{t}</Hl>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EM1_EYE} title="Ⅰ. 거시경제의 순환과 국민소득" />

        <ContentBox accent={ACCENT} label="1. 거시경제의 순환과정">
          <EmFlow />
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>{E_BSTAR}2. {y("주입 vs. 누출")}</>}>
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={{ ...E_TH, width: "50%" }}>
                  주입(injection) <EMe>Y(국민소득) ↑</EMe>
                </th>
                <th style={E_TH}>
                  누출(leakage) <EMe>Y ↓</EMe>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_TD}>
                  • 총지출의 증가요인
                  <br />• {y(<>투자(<Ei>I</Ei>), 정부지출(<Ei>G</Ei>), 수출(<Ei>X</Ei>)</>)}
                </td>
                <td style={E_TD}>
                  • 총지출의 감소요인
                  <br />• {y(<>저축(<Ei>S</Ei>), 조세(<Ei>T</Ei>), 수입(<Ei>M</Ei>)</>)}
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              {E_STAR}3. (개방경제하의) 생산물시장의 균형식 <EMe>(GDP 계정 항등식)</EMe>
            </>
          }
        >
          <EmFormula>
            <Ei>
              I + G + X = S<sub>P</sub> + T + M
            </Ei>
          </EmFormula>
          <EmFormula>
            <Ei>(X − M)</Ei> = <span style={{ borderBottom: `1px solid ${CONNECTOR_COLOR}` }}><Ei>(S<sub>P</sub> − I) + (T − G)</Ei></span>
            <div style={{ fontSize: 11.5, color: CONNECTOR_COLOR, marginTop: -2, paddingLeft: 90 }}>
              └ <Ei>S<sub>N</sub></Ei> ┘
            </div>
          </EmFormula>
          <EmFormula>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 30px 1fr 20px 1fr", alignItems: "center" }}>
              <span>
                총저축(국민저축, <Ei>S<sub>N</sub></Ei>)
              </span>
              <span>=</span>
              <span>
                민간저축(<Ei>S<sub>P</sub></Ei>)
              </span>
              <span>+</span>
              <span>
                정부저축(<Ei>S<sub>G</sub></Ei>)
              </span>
              <Ei>(Y − C − G)</Ei>
              <span>=</span>
              <Ei>(Y − T − C)</Ei>
              <span>+</span>
              <Ei>(T − G)</Ei>
            </div>
          </EmFormula>
          <EmFormula>
            <Ei>
              S<sub>N</sub> = I + (X − M)
            </Ei>
          </EmFormula>
        </ContentBox>

        <NotesSection storageKey="notes-em1-circular" accent={ACCENT} />
      </div>
    </div>
  );
}

function Em1IncomeContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const y = (t) => <Hl c={HL_YELLOW}>{t}</Hl>;
  const rc = (t) => <ECirc c={EM_RED}>{t}</ECirc>;
  const bc = (t) => <ECirc>{t}</ECirc>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EM1_EYE} title="Ⅱ. 국민소득" />

        <ContentBox accent={ACCENT} label={<>1. 국내총생산({rc(<Ei>GDP</Ei>)})</>}>
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={{ ...E_TH, width: 130 }}>구 분</th>
                <th style={E_TH}>내 용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_LAB}>개 념</td>
                <td style={E_TD}>일정기간동안 한 나라 영토 안에서 생산된 모든 최종생산물의 시장가치의 합계</td>
              </tr>
              <tr>
                <td style={E_LAB}>내 용</td>
                <td style={E_TD}>
                  • 유량(flow)개념
                  <br />• 속지주의 개념 → <Ei>GNP</Ei>(속인주의)와 구별됨!
                  <br />• "생산"되지 않은 것은 제외됨
                  <br />• 최종생산물이 아닌 중간재는 제외됨
                  <br />• {rc("원칙적으로")} 시장에서 거래되는 것만 포함
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>주요 {bc("포함")} 항목</td>
                <td style={E_TD}>
                  {y("귀속임대료")}, 회사채이자, {y(<>{bc("농가")}의 자가소비농산물</>)}, {y("국방, 치안서비스")}, 피고용자의 현물소득(자가용제공, 사택제공), 재고
                  <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
                  <div style={{ color: CONNECTOR_COLOR, fontSize: 11.5 }}>＊1 재고 : 투자항목</div>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>포함되지 {rc("않는")} 항목</td>
                <td style={E_TD}>
                  국공채이자, 기존생산물의 매매차익(중고품거래, 기존주택거래), 상속, 증여, 복권, 주식거래, 불법소득(도박, 밀수), 주부의 가사노동, 취미, 물물교환, 여가, 환경오염, <U c={UL_RED}>이전지출(보조금, 실업급여, 연금지급 등)</U>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  <Ei>GNP</Ei>와의 관계
                </td>
                <td style={E_TD}>
                  • 국민총생산(<Ei>GNP</Ei>)
                  <br />
                  &nbsp;&nbsp;일정기간동안 {y("한 나라 국민")}이 생산한 최종생산물의 시장가치의 합계
                  <br />• {y(<><Ei>GNP</Ei> = <Ei>GDP</Ei> + 해외순수취요소소득</>)}
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 국민소득 3면 등가의 법칙">
          <div style={E_P}>
            이론적, 원칙적으로 <Ei>GDP = GDE = GDI</Ei>가 성립함
          </div>
          <table style={{ ...E_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={{ ...E_TH, width: 150 }}>구 분</th>
                <th style={E_TH}>내 용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_LAB}>
                  생산국민소득(<Ei>GDP</Ei>)
                </td>
                <td style={E_TD}>
                  <Ei>GDP</Ei> = 최종생산물의 시장가치의 합계
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 부가가치 + 고정자본의 소모분
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  지출국민소득(<Ei>GDE</Ei>)
                </td>
                <td style={E_TD}>
                  <Ei>GDE</Ei> = 소비 + 투자 + 정부지출 + 수출 − 수입
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  분배국민소득(<Ei>GDI</Ei>)
                </td>
                <td style={E_TD}>
                  <Ei>GDI</Ei> = 임금 + 지대 + 이자 + 이윤 + 순간접세 + 감가상각
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...E_P, marginTop: 8, lineHeight: 2 }}>
            ※ 실질<Ei>GDI</Ei> = 실질<Ei>GDP</Ei> + {y("교역조건변화에 따른 실질무역손익")} <EMe>: 교역조건 ↑ → 실질소득 ↑</EMe>
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;실질<Ei>GNI</Ei> = 실질<Ei>GDI</Ei> + 해외순수취요소소득
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;실질<Ei>GNI</Ei> = 실질<Ei>GNP</Ei> + 교역조건변화에 따른 실질무역손익
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;{y(<>실질<Ei>GNI</Ei> = 실질<Ei>GDP</Ei> + 해외순수취요소소득 + 교역조건변화에 따른 실질무역손익</>)}
            <br />※ {y(<>명목<Ei>GNI</Ei> = 명목<Ei>GNP</Ei></>)}
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{y(<>= 명목<Ei>GDP</Ei> + (명목)해외순수취요소소득</>)}
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>3. 다양한 <Ei>GDP</Ei> 개념의 비교</>}>
          <div style={{ ...E_BOX, color: CONNECTOR_COLOR, fontSize: 12, marginBottom: 8, lineHeight: 1.8 }}>
            사과 ┬ 기준연도 〈 <Ei>P₀</Ei> = 100, <Ei>Q₀</Ei> = 100 〉 → <Ei>GDP</Ei>₂₀₂₅ = <Ei>P₀ × Q₀</Ei> = 10,000
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ 비교연도 〈 <Ei>P<sub>t</sub></Ei> = 150, <Ei>Q<sub>t</sub></Ei> = 200 〉 → <Ei>GDP</Ei>₂₀₂₆ = <Ei>P<sub>t</sub> × Q<sub>t</sub></Ei> = 30,000
            <br />
            <span style={{ color: EM_RED }}>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <Ei>P₀ × Q<sub>t</sub></Ei> = 20,000 &nbsp;&nbsp;→&nbsp; <Ei>GDP</Ei> deflator <EFrac n="3" d="2" />
            </span>
          </div>
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={{ ...E_TH, width: 130 }}>구 분</th>
                <th style={E_TH}>내 용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_LAB}>
                  명목<Ei>GDP</Ei>
                </td>
                <td style={E_TD}>
                  • 물가변화를 고려하지 않고 단순히 화폐액으로 계산된 국민소득
                  <br />• {y(<>명목<Ei>GDP</Ei> = <Ei>P<sub>t</sub> × Q<sub>t</sub></Ei></>)}
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  실질<Ei>GDP</Ei>
                </td>
                <td style={E_TD}>
                  • 물가변화를 고려하여 구체적인 재화의 수량으로 계산된 국민소득
                  <br />• {y(<>실질<Ei>GDP</Ei> = <Ei>P<sub>0</sub> × Q<sub>t</sub></Ei></>)}
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  <span style={{ color: EM_RED }}>★</span> {rc(<><Ei>GDP</Ei> deflator</>)}
                </td>
                <td style={E_TD}>
                  • <Ei>GDP</Ei> deflator = <EFrac n={<>명목<Ei>GDP</Ei></>} d={<>실질<Ei>GDP</Ei></>} /> × 100
                  <br />• <U c={UL_RED}>파세가격지수 방식으로</U> 계산된 일종의 {rc("물가지수")}
                  <br />• {<Hl c={HL_BLUE}>기준연도의 경우 명목<Ei>GDP</Ei>와 실질<Ei>GDP</Ei>가 동일하므로 <Ei>GDP</Ei> deflator는 항상 100이다</Hl>}.
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>{bc(<>잠재<Ei>GDP</Ei></>)}</td>
                <td style={E_TD}>
                  • 경제내의 자원을 정상적으로 고용했을 때 달성할 수 있는 바람직한 최대의 국민소득(<Ei>Y<sub>N</sub></Ei> 또는 <Ei>Y̅</Ei> 또는 <Ei>Y<sub>F</sub></Ei>)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  실제<Ei>GDP</Ei>
                </td>
                <td style={E_TD}>
                  • 실제로 달성된 국민소득(<Ei>Y*</Ei> 또는 <Ei>Y</Ei>)
                  <br />• 실제<Ei>GDP</Ei>가 잠재<Ei>GDP</Ei>를 초과하는 경우 → 경기과열(<Ei>Y {">"} Y<sub>N</sub></Ei>)
                  <br />• 실제<Ei>GDP</Ei>가 잠재<Ei>GDP</Ei>에 미달하는 경우 → 경기침체(<Ei>Y {"<"} Y<sub>N</sub></Ei>)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  <Ei>GDP</Ei> 갭
                </td>
                <td style={E_TD}>
                  • <Ei>GDP</Ei> 갭 = 잠재<Ei>GDP</Ei> − 실제<Ei>GDP</Ei>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. OX 문제">
          <EOX
            items={[
              [<>국내총생산(<Ei>GDP</Ei>)은 일정기간동안 한 나라 국민이 생산한 최종생산물의 시장가치의 합이다.</>, "×"],
              [<>국민총생산(<Ei>GNP</Ei>)은 한 경제가 일정기간 동안에 생산해 낸 모든 생산물의 시장가치이다.</>, "×"],
              [<><Ei>GNP</Ei>는 속인주의고 <Ei>GDP</Ei>는 속지주의다.</>, "○"],
              [<>귀속임대료, 자가소비농산물, 재고의 가치, 국방 · 치안 등의 공공재 등은 시장에서 거래되지 않으므로 <Ei>GDP</Ei>에 포함되지 않는다.</>, "×"],
              [<>기준연도의 <Ei>GDP</Ei> deflator는 항상 100이다.</>, "○"],
              [<>잠재<Ei>GDP</Ei>란 한 나라의 모든 생산요소를 빠짐없이 고용했을 경우 달성할 수 있는 최대한의 국민소득이다.</>, "×"],
              [<><Ei>GDP</Ei>갭이 영(0)보다 크면 재정지출과 통화량을 늘려야 한다.</>, "○"],
              ["국민소득 3면등가의 법칙이란 생산측면, 지출측면, 분배측면의 국민소득이 언제나 같다는 의미이다.", "×"],
              [<>교역조건이 개선되면 실질<Ei>GDI</Ei>는 실질<Ei>GDP</Ei>보다 커진다.</>, "○"],
              [<>1인당 <Ei>GDP</Ei>가 큰 나라의 사회후생이 작은 나라의 사회후생보다 반드시 더 크다.</>, "×"],
              [<>주식 매매차익이나 부동산 거래차익으로 인한 소득증가는 그 나라의 <Ei>GDP</Ei>를 증가시킨다.</>, "×"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-em1-income" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   거시경제 CH.02 고전학파의 국민소득결정이론 (거시편 p.23~27)
=================================================== */
const EM2_EYE = "거시경제 · CH.02 고전학파의 국민소득결정이론";
function Em2ClassicalContent({ crumbItems }) {
  const ACCENT = E_ACC;
  const y = (t) => <Hl c={HL_YELLOW}>{t}</Hl>;
  const ub = (t) => <U c={UL_BLACK}>{t}</U>;
  const rc = (t) => <ECirc c={EM_RED}>{t}</ECirc>;
  const bc = (t) => <ECirc>{t}</ECirc>;
  const BL = "#4A90D9";
  const node = (head, body, w) => (
    <div style={{ border: "1px solid #4A78B0", borderRadius: 4, overflow: "hidden", width: w }}>
      <div style={{ background: "#1D2E44", textAlign: "center", padding: "3px 6px", color: "#EDE7D9", fontSize: 12 }}>{head}</div>
      {body && <div style={{ padding: "6px 8px", fontSize: 12, color: "#C7C2B4", lineHeight: 1.7 }}>{body}</div>}
    </div>
  );
  const pill = (t) => <div style={{ border: "1px solid #4A78B0", borderRadius: 6, background: "#1D2E44", padding: "6px 10px", textAlign: "center", color: "#EDE7D9", fontSize: 12, lineHeight: 1.5 }}>{t}</div>;
  // 4. 재정정책 그래프 좌표
  const S0 = (x) => 1.154 * (x - 2);
  const S1 = (x) => 1.143 * x;
  const I0 = (x) => 9 - x;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={EM2_EYE} title="고전학파의 국민소득결정이론" />

        <ContentBox accent={ACCENT} label="1. 고전학파 국민소득이론의 가정 및 특징">
          <table style={E_TBL}>
            <thead>
              <tr>
                <th style={{ ...E_TH, width: 130 }}>구 분</th>
                <th style={E_TH}>내 용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={E_LAB}>대표학자</td>
                <td style={E_TD}>A. Smith(18C, '국부론(1776)')</td>
              </tr>
              <tr>
                <td style={E_LAB}>시장에 대한 시각</td>
                <td style={E_TD}>
                  ① 시장가격기구의 기능을 신뢰(낙관주의)
                  <br />② "보이지 않는 손" 강조
                  <br />③ 실제<Ei>GDP</Ei>(<Ei>Y*</Ei>) = 잠재<Ei>GDP</Ei>(<Ei>Y<sub>N</sub></Ei>)
                  <br />④ 장기적 관점
                  <br />⑤ {y("호황기를 가정(공급 < 수요)")}{" "}
                  <EMe>
                    ex) <Ei>AS</Ei>(80 ↑) {"<"} <Ei>AD</Ei>(100) → <Ei>Y</Ei> = 80 ↑
                  </EMe>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  가격체계의
                  <br />
                  신축성 여부
                </td>
                <td style={E_TD}>{y("가격체계의 완전신축성")}</td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  <Ei>AS</Ei>곡선의 형태
                </td>
                <td style={E_TD}>{rc(<>수직의 <Ei>AS</Ei>곡선</>)}</td>
              </tr>
              <tr>
                <td style={E_LAB}>시장에 대한 가정</td>
                <td style={E_TD}>{bc("완전경쟁시장")}(완전정보, 완전예견, 시장청산)</td>
              </tr>
              <tr>
                <td style={E_LAB}>노동시장</td>
                <td style={E_TD}>
                  ① 노동수요(<Ei>D<sub>L</sub></Ei>)와 노동공급(<Ei>S<sub>L</sub></Ei>)은 모두 {bc(<>실질임금(<EFrac n={<Ei>W</Ei>} d={<Ei>P</Ei>} />)</>)}의 함수임
                  <br />② {ub("명목임금의 완전신축성")}
                  <br />③ {ub("완전고용(비자발적 실업 없음)")}
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>
                  정부개입에 대한
                  <br />
                  시각
                </td>
                <td style={E_TD}>
                  ① 정부의 시장개입의 불필요성, 정부개입의 무용성
                  <br />② 작은 정부(최소한의 정부)와 균형재정이 바람직함
                  <br />③ 자유방임주의
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>국민소득결정</td>
                <td style={E_TD}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
                    <div>
                      {y("공급이 국민소득을 결정(공급측 모형)")}
                      <br />→ {y("Say의 법칙")}(공급은 스스로 수요를 창출한다)
                      <br />→ (<Ei>Y<sup>s</sup> ⇒ Y<sub>N</sub></Ei>)
                    </div>
                    <EG
                      w={170}
                      h={120}
                      xl="S · I"
                      yl="r"
                      items={[
                        { t: "line", pts: [[1, 2], [9, 9]], c: BL, label: "S" },
                        { t: "line", pts: [[1, 9], [9, 2]], c: BL, label: "I" },
                        { t: "pt", x: 5, y: 5.5 },
                        { t: "yt", y: 5.5, x: 5, s: "r₀" },
                        { t: "xt", x: 5, y: 5.5, s: "S=I" },
                      ]}
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>이자율 결정</td>
                <td style={E_TD}>
                  ① {ub("실물이자율 이론(대부자금설)")}
                  <br />② {ub("저축과 투자의 일치를 통해 이자율이 결정")}
                  <br />③ {y("실질이자율의 신축적인 조정에 의해 생산물시장의 균형이 달성됨")}
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;(가격조정)
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>소비 · 저축</td>
                <td style={E_TD}>
                  ① 소비는 이자율의 감소함수 <Ei>C = f(r)</Ei>
                  <br />② 저축은 이자율의 증가함수 <Ei>S = f(r)</Ei>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>화폐에 대한 시각</td>
                <td style={E_TD}>
                  ① 화폐수량설(<Ei>MV = PY</Ei>)
                  <br />② 고전적 이분성 → 화폐중립성 → 화폐베일관
                  <br />③ 통화량 ⇧ → 명목변수 ⇧, <span style={{ textDecoration: "overline" }}>실질변수</span>(불변)
                  <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
                  <br />④ 화폐와 실물의 분리를 강조
                  <br />⑤ 화폐의 교환의 매개기능 강조
                  <br />⑥ 화폐수요의 이자율 탄력성 = 0 → 수직의 <Ei>LM</Ei>곡선
                  <div style={{ color: CONNECTOR_COLOR, fontSize: 11.5 }}>＊1 실질변수 : 알맹이</div>
                </td>
              </tr>
              <tr>
                <td style={E_LAB}>정책의 의미</td>
                <td style={E_TD}>① 공급능력 증대를 통한 국민소득의 증가 &nbsp;&nbsp;② 저축이 미덕</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 고전학파 국민소득이론의 개요">
          <div style={E_SCROLL}>
            <div style={{ minWidth: 600, display: "grid", gridTemplateColumns: "250px 60px 1fr", alignItems: "center", columnGap: 6 }}>
              <div>
                {node(
                  "노동시장",
                  <>
                    1. 노동공급(<Ei>S<sub>L</sub></Ei>)과 노동수요(<Ei>D<sub>L</sub></Ei>)는 모두 실질임금(<EFrac n={<Ei>W</Ei>} d={<Ei>P</Ei>} />)의 함수
                    <br />2. 명목임금의 완전신축성
                    <br />3. 완전고용(자연실업률 상태)
                  </>
                )}
                <div style={{ textAlign: "center", color: "#EDE7D9", fontSize: 18, lineHeight: 1.4 }}>+</div>
                {node("생산함수", <div style={{ textAlign: "center" }}><Ei>Y = F(L, K)</Ei></div>)}
              </div>
              <div style={{ textAlign: "center", color: "#8A8F98" }}>────→</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 90px 1fr", alignItems: "center", rowGap: 2 }}>
                {pill(
                  <>
                    총공급(<Ei>Y<sub>N</sub></Ei>)
                    <br />
                    (수직의 <Ei>AS</Ei>)
                  </>
                )}
                <div style={{ textAlign: "center", fontSize: 11.5, color: "#C7C2B4" }}>
                  Say의 법칙
                  <br />
                  ───→
                </div>
                {pill("총수요")}
                <span />
                <div style={{ textAlign: "center", color: "#EDE7D9", fontSize: 16 }}>↑</div>
                <span />
                <div style={{ gridColumn: "1 / span 3", textAlign: "center" }}>
                  <div style={{ display: "inline-block", minWidth: 180 }}>{pill(<>저축(<Ei>S</Ei>) = 투자(<Ei>I</Ei>)</>)}</div>
                  <div style={{ fontSize: 11.5, color: "#C7C2B4", marginTop: 4 }}>(실질이자율의 신축적 조정을 통해)</div>
                </div>
              </div>
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>3. {bc("고전학파")} 국민소득결정과정(Say의 법칙)</>}>
          <div style={{ color: CONNECTOR_COLOR, fontSize: 12, marginBottom: 4 }}>
            <Ei>W</Ei> = <Ei>VMP<sub>L</sub></Ei> = <Ei>MP<sub>L</sub> × P</Ei> → <EFrac n={<Ei>W</Ei>} d={<Ei>P</Ei>} /> = <Ei>MP<sub>L</sub></Ei>
          </div>
          <EGRow>
            <EG
              w={260}
              h={190}
              xl="L"
              yl="Y"
              items={[
                { t: "fn", f: (x) => 9 * (1 - Math.exp(-x / 3)), from: 0, to: 8.6, c: BL },
                { t: "txt", x: 5.2, y: 9.3, s: "Y = F(L, K̄)", c: BL },
                { t: "pt", x: 4, y: 6.63 },
                { t: "xt", x: 4, y: 6.63, s: "L₀ = Lₙ" },
                { t: "yt", y: 6.63, x: 4, s: "Yₙ" },
              ]}
            />
            <EG
              w={230}
              h={190}
              xl="Y"
              yl="Y"
              items={[
                { t: "line", pts: [[0, 0], [8.5, 8.5]], c: "#EDE7D9" },
                { t: "pt", x: 6, y: 6 },
                { t: "xt", x: 6, y: 6, s: "Yₙ" },
                { t: "yt", y: 6, x: 6, s: "Yₙ" },
                { t: "txt", x: 1.2, y: 0.5, s: "45°", size: 10 },
              ]}
            />
          </EGRow>
          <EGRow>
            <div style={{ display: "inline-block", verticalAlign: "middle", color: CONNECTOR_COLOR, fontSize: 11.5, marginRight: 4, textAlign: "center" }}>
              즉시
              <br />
              돌아옴
              <br />
              <Ei>W₀/P₁</Ei> ↑ <Ei>W₁/P₁</Ei>
            </div>
            <EG
              w={270}
              h={200}
              xl="L"
              yl="W/P"
              items={[
                { t: "line", pts: [[1.5, 1.5], [8.5, 8.5]], c: BL, label: "Sₗ" },
                { t: "line", pts: [[1.5, 8.5], [8.5, 1.5]], c: BL, label: "Dₗ=MPₗ" },
                { t: "pt", x: 5, y: 5, label: "E", dy: -7 },
                { t: "yt", y: 5, x: 5, s: "W₁/P₁=W₀/P₀" },
                { t: "line", pts: [[0, 3], [7, 3]], c: "#5B6470", w: 1, dash: true },
                { t: "yt", y: 3, s: "W₀/P₁", line: false },
                { t: "txt", x: 5, y: 2.3, s: "초과수요", a: "middle", size: 10 },
                { t: "xt", x: 5, y: 5, s: "L₀ = Lₙ" },
              ]}
            />
            <EG
              w={230}
              h={200}
              xl="Y"
              yl="P"
              items={[
                { t: "line", pts: [[6, 0], [6, 9.3]], c: BL },
                { t: "txt", x: 6.3, y: 9.2, s: "AS", c: BL },
                { t: "pt", x: 6, y: 7 },
                { t: "pt", x: 6, y: 3 },
                { t: "yt", y: 7, x: 6, s: "P₁" },
                { t: "yt", y: 3, x: 6, s: "P₀" },
                { t: "xt", x: 6, s: "Yₙ" },
              ]}
            />
          </EGRow>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              {E_STAR}4. 재정정책의 효과(100% 구축효과 발생)
            </>
          }
        >
          <div style={{ ...E_BOX, color: CONNECTOR_COLOR, fontSize: 12, marginBottom: 8 }}>
            고전 ┬ 재정 정책 효과 X ∵ 100% 구축효과 (<Ei>G</Ei>, <Ei>T</Ei>)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└ 금융 정책 효과 X ∵ 껍데기가 알맹이 변경 X (<Ei>M</Ei>, <Ei>N</Ei>)
          </div>
          <EGRow>
            <EG
              w={330}
              h={230}
              xl="S · I"
              yl="r"
              items={[
                { t: "line", pts: [[0, 0], [7.2, S1(7.2)]], c: BL, label: "S₁" },
                { t: "line", pts: [[2, 0], [8.6, S0(8.6)]], c: "#EDE7D9", label: "S₀" },
                { t: "line", pts: [[0.5, I0(0.5)], [7.6, I0(7.6)]], c: "#EDE7D9", label: "I₀" },
                { t: "pt", x: 5.25, y: 3.75, label: "A", dx: 6, dy: 4 },
                { t: "pt", x: 4.2, y: 4.8, label: "B", dx: -4, dy: -7 },
                { t: "pt", x: 3.28, y: 3.75, label: "C", dx: -12, dy: -5 },
                { t: "pt", x: 4.2, y: 3.75, label: "D", dx: -3, dy: -6 },
                { t: "yt", y: 4.8, x: 4.2, s: "r₁" },
                { t: "yt", y: 3.75, x: 5.25, s: "r₀" },
                { t: "xt", x: 4.2, y: 3.75, s: "S₁=I₁" },
                { t: "xt", x: 5.25, y: 3.75, s: "S₀=I₀" },
                { t: "arrow", from: [6.6, 6.6], to: [5.9, 6.6] },
                { t: "arrow", from: [6.9, 6.6], to: [7.6, 6.6] },
                { t: "txt", x: 6.75, y: 7.1, s: "ΔG", a: "middle", size: 10 },
              ]}
            />
          </EGRow>
          <div style={{ ...E_NOTE, textAlign: "center" }}>
            C ~ D : 민간소비 감소분 <EMe>(C)</EMe> &nbsp;&nbsp;|&nbsp;&nbsp; D ~ A : 민간투자 감소분 <EMe>(I)</EMe>
          </div>
          <div style={{ ...E_P, marginTop: 8 }}>
            ① <Ei>G</Ei> ↑ ⇨ <Ei>S<sub>N</sub></Ei> ↓ ⇨ <Ei>r</Ei> ↑ ⇨ <Ei>C</Ei> ↓, <Ei>I</Ei> ↓ ⇨ <Ei>Y̅</Ei>
            <br />② {bc("고전학파의 모형에서")}는{" "}
            <U c={UL_BLUE}>확대재정정책을 실시해도 이자율 상승으로 소비와 투자가 감소하고, 소비와 투자의 감소분의 합이 정부지출의 증가분과 정확히 일치하므로(100% 구축효과) 총지출 및 국민소득은 불변임!</U>
            <br />③ <U c={UL_RED}>이 경우 총저축(<Ei>S<sub>N</sub></Ei>)의 감소분은 정부저축(<Ei>S<sub>G</sub></Ei>)의 감소분보다는 작다.</U>
          </div>
          <div style={{ color: EM_RED, fontSize: 12, marginTop: 4, paddingLeft: 20 }}>
            <Ei>S<sub>N</sub></Ei> = <Ei>S<sub>P</sub></Ei> + <Ei>S<sub>G</sub></Ei> &nbsp;&nbsp;(<Ei>Y − C − G</Ei> = <Ei>Y − T − C</Ei> + <Ei>T − G</Ei>)
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 고전학파의 재정 · 금융정책의 효과">
          <EGRow>
            <EG
              title="(a) 재정정책"
              w={240}
              h={190}
              xl="Y"
              yl="r"
              items={[
                { t: "line", pts: [[5, 0], [5, 9.4]], c: "#EDE7D9" },
                { t: "txt", x: 5, y: 9.6, s: "LM", a: "middle" },
                { t: "fn", f: (x) => 2 + 12 / (x + 1), from: 1.5, to: 8.3, c: "#EDE7D9" },
                { t: "txt", x: 8.4, y: 3.3, s: "IS" },
                { t: "fn", f: (x) => 4 + 12 / (x + 1), from: 2.2, to: 8.3, c: BL },
                { t: "txt", x: 8.4, y: 5.4, s: "IS'", c: BL },
                { t: "pt", x: 5, y: 4 },
                { t: "pt", x: 5, y: 6 },
                { t: "yt", y: 6, x: 5, s: "r₁" },
                { t: "yt", y: 4, x: 5, s: "r₀" },
                { t: "xt", x: 5, s: "Yₙ" },
              ]}
            />
            <EG
              title="(b) 금융정책"
              w={240}
              h={190}
              xl="Y"
              yl="r"
              items={[
                { t: "line", pts: [[4, 0], [4, 9.4]], c: "#EDE7D9" },
                { t: "txt", x: 4, y: 9.6, s: "LM", a: "middle" },
                { t: "line", pts: [[7, 0], [7, 9.4]], c: BL },
                { t: "txt", x: 7, y: 9.6, s: "LM'", a: "middle", c: BL },
                { t: "fn", f: (x) => 1 + 16 / (x + 1), from: 1.3, to: 8.3, c: "#EDE7D9" },
                { t: "txt", x: 8.4, y: 2.6, s: "IS" },
                { t: "pt", x: 4, y: 4.2 },
                { t: "pt", x: 7, y: 3 },
                { t: "txt", x: 5.5, y: 7, s: "↺", a: "middle", size: 16 },
                { t: "xt", x: 4, s: "Yₙ" },
                { t: "xt", x: 7, s: "Y₀" },
              ]}
            />
          </EGRow>
          <EGRow>
            <EG
              w={240}
              h={190}
              xl="Y"
              yl="P"
              items={[
                { t: "line", pts: [[5, 0], [5, 9.2]], c: "#EDE7D9" },
                { t: "txt", x: 5, y: 9.4, s: "AS", a: "middle" },
                { t: "fn", f: (x) => 1 + 12 / (x + 0.5), from: 1.2, to: 8, c: BL },
                { t: "txt", x: 7.1, y: 1.9, s: "AD(M₀)" },
                { t: "pt", x: 5, y: 3.18 },
                { t: "yt", y: 3.18, x: 5, s: "P₀" },
                { t: "xt", x: 5, s: "Yₙ" },
              ]}
            />
            <EG
              w={240}
              h={190}
              xl="Y"
              yl="P"
              items={[
                { t: "line", pts: [[4, 0], [4, 9.2]], c: "#EDE7D9" },
                { t: "txt", x: 4, y: 9.4, s: "AS", a: "middle" },
                { t: "fn", f: (x) => 1 + 12 / (x + 0.5), from: 1, to: 7.6, c: "#EDE7D9" },
                { t: "txt", x: 7.2, y: 1.6, s: "AD(M₀)" },
                { t: "fn", f: (x) => 2.5 + 16 / (x + 0.5), from: 2, to: 7.6, c: BL },
                { t: "txt", x: 7.2, y: 5.3, s: "AD(M₁)", c: BL },
                { t: "pt", x: 4, y: 3.67 },
                { t: "pt", x: 4, y: 6.06 },
                { t: "yt", y: 6.06, x: 4, s: "P₁" },
                { t: "yt", y: 3.67, x: 4, s: "P₀" },
                { t: "xt", x: 4, s: "Yₙ" },
              ]}
            />
          </EGRow>
        </ContentBox>

        <ContentBox accent={ACCENT} label="6. OX 문제">
          <EOX
            items={[
              ["고전학파는 작은 정부와 균형재정의 원칙을 강조하며 '보이지 않는 손'에 의한 경제전체의 일반균형을 신뢰한다.", "○"],
              ["세이(Say)의 법칙은 '수요가 스스로 공급을 창출한다'는 것으로 세이의 법칙에 따르면 국민소득의 결정에서 수요가 가장 중요한 역할을 한다.", "×"],
              ["고전학파에 따르면 총수요가 2배 증가해도 국민소득은 2배보다 작게 증가한다.", "×"],
              ["고전학파에 따르면 노동시장에서 노동공급과 노동수요가 모두 실질임금의 함수이므로 화폐환상은 결코 존재하지 않으며 물가가 상승하면 가격체계의 신축성에 따라 즉각 실질임금이 하락하므로 노동수요는 증가하고 노동공급은 감소하게 된다.", "×"],
              ["고전학파에 따르면 노동시장에서 완전고용을 유지하는 것은 완전고용국민소득 달성의 필수조건이므로 노동시장에 대한 정부의 정책개입이 매우 중요하다.", "×"],
              ["고전학파에 따르면 소비, 저축 그리고 투자는 모두 이자율의 함수이다.", "○"],
              ["고전학파는 실물과 화폐의 상호연관성을 강조하고, 케인즈는 실물과 화폐의 분리를 강조한다.", "×"],
              ["고전학파 모형은 개발도상국 경제의 장기분석에 적합하고, 케인즈 모형은 선진국 경제의 단기분석에 적합하다.", "○"],
              ["고전학파 모형에서는 확대적인 재정정책을 실시하면 이자율 상승에 따른 소비감소와 투자감소가 발생하여 국민소득은 전혀 변하지 않고 총수요의 구성만 변할 뿐이다.", "○"],
              ["통화량을 지속적으로 증가시키면 국민소득의 증가에 효과적이라는 점에 대해 대부분의 고전학파 경제학자들이 동의한다.", "×"],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-em2-classical" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   경제학 소분류 구조
=================================================== */
export const ECON_SUBSECTIONS = {
  "미시경제-1": [
    { key: "기초", label: "경제학의 기초", frame: "ec1-basics", frameBox: false },
  ],
  "미시경제-2": [
    { key: "수요", label: "Ⅰ. 수요", frame: "ec2-demand", frameBox: false },
    { key: "공급", label: "Ⅱ. 공급", frame: "ec2-supply", frameBox: false },
    { key: "균형", label: "Ⅲ. 시장의 균형", frame: "ec2-equilibrium", frameBox: false },
  ],
  "미시경제-3": [
    { key: "개념", label: "Ⅰ. 탄력성의 개념", frame: "ec3-concept", frameBox: false },
    { key: "가격탄력성", label: "Ⅱ. 수요의 가격탄력성", frame: "ec3-price", frameBox: false },
    { key: "소득교차", label: "Ⅲ. 소득탄력성과 교차탄력성", frame: "ec3-income", frameBox: false },
    { key: "공급탄력성", label: "Ⅳ. 공급의 가격탄력성", frame: "ec3-supply", frameBox: false },
  ],
  "미시경제-4": [
    { key: "잉여", label: "Ⅰ. 소비자잉여와 생산자잉여", frame: "ec4-surplus", frameBox: false },
    { key: "가격통제", label: "Ⅱ. 가격통제", frame: "ec4-control", frameBox: false },
    { key: "조세", label: "Ⅲ. 조세의 효과", frame: "ec4-tax", frameBox: false },
  ],
  "미시경제-5": [
    { key: "기초", label: "Ⅰ. 소비자이론의 기초", frame: "ec5-basics", frameBox: false },
    { key: "한계효용", label: "Ⅱ. 한계효용이론", frame: "ec5-marginal", frameBox: false },
  ],
  "미시경제-6": [
    { key: "개요", label: "Ⅰ. 무차별곡선이론의 개요", frame: "ec6-overview", frameBox: false },
    { key: "예산선", label: "Ⅱ. 예산선(소비행위의 객관적 조건)", frame: "ec6-budget", frameBox: false },
    { key: "무차별곡선", label: "Ⅲ. 무차별곡선(소비행위의 주관적 조건)", frame: "ec6-indiff", frameBox: false },
    { key: "소비자균형", label: "Ⅳ. 소비자균형(= 최적소비 = 효용극대화)", frame: "ec6-eq", frameBox: false },
    { key: "이동", label: "Ⅴ. 소비자균형의 이동", frame: "ec6-shift", frameBox: false },
    { key: "가격효과", label: "Ⅵ. 가격효과의 분석", frame: "ec6-price", frameBox: false },
  ],
  "미시경제-7": [
    { key: "현시선호", label: "현시선호이론", frame: "ec7-revealed", frameBox: false },
  ],
  "미시경제-8": [
    { key: "지수", label: "Ⅰ. 지수(index)", frame: "ec8-index", frameBox: false },
    { key: "보조조세", label: "Ⅱ. 보조금과 조세", frame: "ec8-subsidy", frameBox: false },
    { key: "저축", label: "Ⅲ. 저축(소비)결정과 이자율 변화의 효과", frame: "ec8-saving", frameBox: false },
  ],
  "미시경제-9": [
    { key: "기대효용", label: "기대효용이론 (1~6)", frame: "ec9-basic", frameBox: false },
    { key: "위험태도", label: "위험에 대한 태도와 의사결정 (7~8)", frame: "ec9-attitude", frameBox: false },
  ],
  "거시경제-1": [
    { key: "순환", label: "Ⅰ. 거시경제의 순환과 국민소득", frame: "em1-circular", frameBox: false },
    { key: "국민소득", label: "Ⅱ. 국민소득", frame: "em1-income", frameBox: false },
  ],
  "거시경제-2": [
    { key: "고전학파", label: "고전학파의 국민소득결정이론", frame: "em2-classical", frameBox: false },
  ],
};

export const ECON_SUBS_INTRO = {};

/* frame 키 → 컴포넌트
   아직 내용을 만들지 않은 화면은 여기에 등록하지 않으면
   자동으로 "준비 중" 화면이 열린다. */
export const ECON_FRAMES = {
  "ec1-basics": EcBasicsContent,
  "ec2-demand": Ec2DemandContent,
  "ec2-supply": Ec2SupplyContent,
  "ec2-equilibrium": Ec2EquilibriumContent,
  "ec3-concept": Ec3ConceptContent,
  "ec3-price": Ec3PriceElasticityContent,
  "ec3-income": Ec3IncomeCrossContent,
  "ec3-supply": Ec3SupplyElasticityContent,
  "ec4-surplus": Ec4SurplusContent,
  "ec4-control": Ec4PriceControlContent,
  "ec4-tax": Ec4TaxContent,
  "ec5-basics": Ec5BasicsContent,
  "ec5-marginal": Ec5MarginalContent,
  "ec6-overview": Ec6OverviewContent,
  "ec6-budget": Ec6BudgetContent,
  "ec6-indiff": Ec6IndiffContent,
  "ec6-eq": Ec6EquilibriumContent,
  "ec6-shift": Ec6ShiftContent,
  "ec6-price": Ec6PriceEffectContent,
  "ec7-revealed": Ec7RevealedContent,
  "ec8-index": Ec8IndexContent,
  "ec8-subsidy": Ec8SubsidyContent,
  "ec8-saving": Ec8SavingContent,
  "ec9-basic": Ec9BasicContent,
  "ec9-attitude": Ec9AttitudeContent,
  "em1-circular": Em1CircularContent,
  "em1-income": Em1IncomeContent,
  "em2-classical": Em2ClassicalContent,
};

/* ===================================================
   미리보기 시작 위치 (이 파일에서만 정한다)
   - 지금 작업 중인 화면을 적어두면 미리보기가 거기서 열림
   - 작업이 끝나면 null 로 되돌릴 것
   예) { chapter: "미시경제-3", subKeys: ["균형"] }
       { chapter: "미시경제-1", subKeys: [] }   → 소분류 목록 화면
       { chapter: "미시경제-2", subKeys: [] }   → 소분류 없는 챕터
=================================================== */
export const ECON_START_AT = null;

export { EconomicsChapterScreen, ECONOMICS_CATEGORIES, ECON_PLAN, EconPlan };
