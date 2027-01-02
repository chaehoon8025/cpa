import React, { useState } from "react";
import {
  SUBJECT_COLOR,
  CHAPTER_WORKSHEETS,
  pageWrap,
  inner,
  divider,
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
  FrameBox,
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
  hasFrameBox,
} from "./common.jsx";

/* ===================================================
   재무관리 - 챕터 목록 (CPA 재무관리 강의노트 기준)
   새 챕터 내용이 들어올 때마다 여기에 추가한다 (2026-11-20 사용자 지시)
=================================================== */
export const FIN_CATEGORIES = {
  재무관리: [
    "재무관리의 의의",
    "화폐의 시간가치",
    "피셔의 분리정리",
    "확실성하 자산의 가치평가",
    "자본예산기법",
    "위험과 평균-분산 기준",
    "포트폴리오 선택이론",
    "자본자산가격결정모형(CAPM)",
    "차익거래가격결정모형(APT)",
    "효율적 자본시장과 자본조달",
    "자본구조이론의 기초",
    "MM의 자본구조이론",
    "자본조달을 고려한 투자의사결정과 경영성과 분석",
    "배당정책",
    "합병",
  ],
};

/* ===================================================
   재무관리 - 큰 챕터(객관식 교재 Part · Chapter) → 작은 챕터(강의노트 챕터)
   - nums : 위 FIN_CATEGORIES 의 번호(재무관리-N). 강의노트 챕터가 새로 생기면 해당 교재 Chapter 의 nums 에 추가
   (2026-12-01 사용자 지시 : 객관식 책 챕터와 강의노트 챕터를 큰 챕터 · 작은 챕터로)
=================================================== */
export const FIN_PARTS = [
  {
    part: 1,
    title: "재무관리의 기초",
    color: "#C4574A",
    chapters: [
      { no: 1, title: "화폐의 시간가치와 피셔의 분리정리", nums: [1, 2, 3] },
      { no: 2, title: "확실성하 자산의 가치평가와 자본예산기법", nums: [4, 5] },
    ],
  },
  {
    part: 2,
    title: "위험과 수익률",
    color: "#8DB255",
    chapters: [
      { no: 3, title: "포트폴리오 선택이론", nums: [6, 7] },
      { no: 4, title: "자본자산가격결정모형 (CAPM)", nums: [8] },
      { no: 5, title: "차익거래가격결정모형 (APT)", nums: [9] },
    ],
  },
  {
    part: 3,
    title: "자본구조와 기업가치평가",
    color: "#4F7FB0",
    chapters: [
      { no: 6, title: "효율적 자본시장과 자본조달", nums: [10] },
      { no: 7, title: "자본구조이론", nums: [11, 12] },
      { no: 8, title: "자본조달을 고려한 투자의사결정과 경영성과 분석", nums: [13] },
      { no: 9, title: "배당정책", nums: [14] },
      { no: 10, title: "합병", nums: [15] },
    ],
  },
  {
    part: 4,
    title: "옵션과 선물",
    color: "#B85C7A",
    chapters: [
      { no: 11, title: "옵션계약", nums: [] },
      { no: 12, title: "선물계약", nums: [] },
    ],
  },
  {
    part: 5,
    title: "채권과 이자율",
    color: "#D98A3D",
    chapters: [
      { no: 13, title: "채권과 채권파생상품", nums: [] },
      { no: 14, title: "국제재무관리와 기타주제", nums: [] },
    ],
  },
];

/* ===================================================
   화면: 재무관리 챕터 목록 (Part → 큰 챕터 → 작은 챕터)
=================================================== */
export function FinanceChapterScreen({ onHome, onOpen, search, quiz = {}, onQuiz, QuizButton }) {
  const ACCENT = SUBJECT_COLOR["재무관리"];
  const titles = FIN_CATEGORIES["재무관리"];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={[{ label: "홈", onClick: onHome }, { label: "재무관리" }]} />
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 8 }}>ACCT 201 · 재무관리</div>
          <h1 style={{ fontFamily: serif, fontSize: 30, fontWeight: 700, margin: 0 }}>챕터를 선택하세요</h1>
          <div style={divider} />
        </div>
        {search}
        <div style={{ display: "flex", alignItems: "stretch", marginBottom: 26, background: "#171D24", border: "1px solid #2A3038", borderLeft: `4px solid ${ACCENT}`, borderRadius: 4, overflow: "hidden" }}>
        <button
          onClick={() => onOpen({ category: "재무관리", num: 0, title: "공식 모음" })}
          style={{
            flex: 1,
            minWidth: 0,
            border: "none",
            textAlign: "left",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 18px",
            background: "#171D24",
          }}
        >
          <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, border: `1px solid ${ACCENT}`, borderRadius: 3, padding: "1px 7px", flexShrink: 0 }}>Chapter 0</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#EDE7D9", flex: 1, whiteSpace: "nowrap" }}>공식 모음</span>
          <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, flexShrink: 0 }}>챕터별 공식 · 의미 · 기호</span>
        </button>
        {quiz["재무관리-0"] && QuizButton && <QuizButton accent={ACCENT} count={quiz["재무관리-0"].Q.length} onClick={() => onQuiz({ category: "재무관리", num: 0, title: "공식 모음" })} />}
        </div>
        {FIN_PARTS.map((p) => (
          <div key={p.part} style={{ marginBottom: 26 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 10 }}>
              <span style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: p.color, flexShrink: 0 }}>Part {p.part}</span>
              <span style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, color: "#EDE7D9" }}>{p.title}</span>
            </div>
            <div style={{ border: "1px solid #2A3038", borderRadius: 4, overflow: "hidden" }}>
              {p.chapters.map((c, ci) => {
                const any = c.nums.length > 0;
                return (
                  <div key={c.no} style={{ borderTop: ci === 0 ? "none" : "1px solid #2A3038", background: "#151B22" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", borderLeft: `4px solid ${any ? p.color : "transparent"}` }}>
                      <span
                        style={{
                          fontFamily: mono,
                          fontSize: 11,
                          color: any ? p.color : "#5B6470",
                          border: `1px solid ${any ? p.color : "#3A4048"}`,
                          borderRadius: 3,
                          padding: "1px 7px",
                          flexShrink: 0,
                        }}
                      >
                        Chapter {c.no}
                      </span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: any ? "#EDE7D9" : "#8A8F98", flex: 1 }}>{c.title}</span>
                      {!any && <span style={{ fontFamily: mono, fontSize: 11, color: "#5B6470", flexShrink: 0 }}>준비 중</span>}
                    </div>
                    {c.nums.map((num) => {
                      const title = titles[num - 1];
                      const key = `재무관리-${num}`;
                      const has = !!CHAPTER_WORKSHEETS[key];
                      const fb = hasFrameBox(FIN_SUBSECTIONS[key]);
                      return (
                        <div key={num} style={{ display: "flex", alignItems: "stretch", background: "#171D24" }}>
                        <button
                                                    onClick={() => onOpen({ category: "재무관리", num, title })}
                          style={{
                            flex: 1,
                          minWidth: 0,
                            textAlign: "left",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 14,
                            padding: "11px 18px 11px 40px",
                            background: "#171D24",
                            border: "none",
                            borderTop: "1px solid #22282F",
                            borderLeft: `4px solid ${has ? ACCENT : "transparent"}`,
                          }}
                        >
                          <span style={{ color: "#5B6470", flexShrink: 0 }}>└</span>
                          <span style={{ fontFamily: mono, fontSize: 12, color: has ? ACCENT : "#5B6470", width: 22, flexShrink: 0 }}>
                            {String(num).padStart(2, "0")}
                          </span>
                          <span style={{ fontSize: 14, color: "#C7C2B4", flex: 1 }}>{title}</span>
                          {has && <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, flexShrink: 0 }}>{fb ? "틀 있음" : "내용 있음"}</span>}
                        </button>
                        {quiz[key] && QuizButton && <QuizButton accent={ACCENT} count={quiz[key].Q.length} onClick={() => onQuiz({ category: "재무관리", num, title })} />}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===================================================
   재무관리 (CPA 재무관리 강의노트) — 공통 도우미 (2026-11-20)
=================================================== */
const F_ACC = "#6B4A8A";
const F_P = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.85, wordBreak: "keep-all" };
const F_NOTE = { fontSize: 12, color: "#8A8F98", lineHeight: 1.8, wordBreak: "keep-all" };
const F_TD = { ...frameTd, fontSize: 12.5, verticalAlign: "top", wordBreak: "keep-all", lineHeight: 1.8 };
const F_TDC = { ...F_TD, textAlign: "center", verticalAlign: "middle" };
const F_TH = { ...frameTh, fontSize: 11.5, textAlign: "center", wordBreak: "keep-all" };
const F_LAB = { ...frameTdLabel, fontSize: 12.5, textAlign: "center", verticalAlign: "middle", wordBreak: "keep-all" };
const F_TBL = { width: "100%", borderCollapse: "collapse" };
const F_SCROLL = { overflowX: "auto" };
const F_IND = { paddingLeft: 14 };
const F_BOX = {
  background: "#12181F",
  border: "1px solid #2A3038",
  borderRadius: 4,
  padding: "10px 14px",
  fontSize: 12.5,
  color: "#C7C2B4",
  lineHeight: 1.9,
  wordBreak: "keep-all",
};
const F_STAR = <span style={{ color: CRITICAL_COLOR, marginRight: 4 }}>★</span>;
const F_MATH = { fontFamily: "'Times New Roman', serif", fontStyle: "italic" };

/* 손글씨 메모 (보라) */
function FMe({ children }) {
  return <span style={{ color: CONNECTOR_COLOR, fontSize: 11.5 }}>{children}</span>;
}
/* 손글씨 동그라미 */
function FCirc({ children, c = "#6FA8C7" }) {
  return <span style={{ border: `1px solid ${c}`, borderRadius: 10, padding: "0 4px" }}>{children}</span>;
}
/* 이탤릭 수식 글자 */
function Fi({ children }) {
  return <span style={F_MATH}>{children}</span>;
}
/* 분수 */
function FFrac({ n, d }) {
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
let F_GID = 0;
function FG({ w = 250, h = 190, xM = 10, yM = 10, xl = "Q", yl = "P", items = [], title, ox = true, axisNeg, xMin = 0 }) {
  const ytl = Math.max(0, ...items.filter((it) => it.t === "yt").map((it) => String(it.s).length));
  const L = Math.max(30, ytl * 6.6 + 10), R = 18, T = 16, B = 26;
  const sx = (x) => L + ((x - xMin) / (xM - xMin)) * (w - L - R);
  const sy = (y) => h - B - (y / yM) * (h - B - T);
  const id = `fg${++F_GID}`;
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
        <line x1={sx(0)} y1={T - 6} x2={sx(0)} y2={h - B} stroke="#8A8F98" strokeWidth="1.1" />
        <line x1={L} y1={h - B} x2={w - 6} y2={h - B} stroke="#8A8F98" strokeWidth="1.1" />
        <text x={sx(0) - 12} y={T} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif">{yl}</text>
        <text x={w - 3} y={h - 6} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif" textAnchor="end">{xl}</text>
        {ox && <text x={L - 12} y={h - 8} fill="#8A8F98" fontSize="10" fontStyle="italic" fontFamily="serif">O</text>}
        {out}
      </svg>
    </div>
  );
}
function FGRow({ children }) {
  return <div style={{ overflowX: "auto", textAlign: "center", whiteSpace: "nowrap", margin: "6px 0" }}>{children}</div>;
}

/* OX 문제 — 답은 빈칸 버튼을 누르면 가려진다 (2026-10-31) */
function FOX({ items }) {
  return (
    <div>
      {items.map(([q, a], i) => (
        <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", padding: "6px 0", borderBottom: "1px solid #22282F" }}>
          <b style={{ color: F_ACC, fontFamily: mono, fontSize: 12, flexShrink: 0, width: 22, paddingTop: 2 }}>{String(i + 1).padStart(2, "0")}</b>
          <div style={{ ...F_P, flex: 1 }}>{q}</div>
          <div style={{ flexShrink: 0, fontSize: 13, color: "#8A8F98", whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 4 }}>
            [ <OX>{a}</OX> ]
          </div>
        </div>
      ))}
    </div>
  );
}


/* ===================================================
   CH.01 재무관리의 의의 (강의노트 1-1 ~ 1-2)
=================================================== */
const F1_EYE = "재무관리 · CH.01 재무관리의 의의";
const F_NODE = { border: "1px solid #2A3038", borderRadius: 4, padding: "5px 10px", background: "#1A2027", textAlign: "center", color: "#EDE7D9", fontSize: 12, lineHeight: 1.5 };
const F_PILL = { ...F_NODE, borderRadius: 14 };
const F_BL = "#6FA8C7";
const F_RD = "#D9785F";
const F_GR = "#7DBB6A";
const F_OR = "#E0A050";
function FFig({ title, children, minWidth = 560 }) {
  return (
    <div style={{ border: "1px solid #2A3038", borderRadius: 6, marginTop: 10, overflow: "hidden" }}>
      <div style={{ background: "#211B2A", padding: "5px 12px", fontSize: 12, color: "#C9B6E4" }}>{title}</div>
      <div style={{ overflowX: "auto", padding: "12px 10px" }}>
        <div style={{ minWidth }}>{children}</div>
      </div>
    </div>
  );
}

function Fin1MeaningContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const c = (col, t) => <span style={{ color: col }}>{t}</span>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F1_EYE} title="재무관리의 의의" />

        <ContentBox accent={ACCENT} label="1. 재무관리의 정의 (제1절)">
          <div style={F_P}>
            ① 재무관리란 넓은 의미에서는 금융과 관련된 투자론, 금융기관론, 기업재무론을 포함한 재무학(finance)을 말한다.
            <br />② 좁은 의미에서의 재무관리는 기업재무론(corporate finance)을 말하며, 기업 입장에서 자금의 투자와 조달에 관한 최적의사결정을 다루는 재무의사결정(financial decision)을 다룬다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 재무관리의 기능 (제2절)">
          <div style={F_P}>
            ① 투자결정기능 : 재무상태표의 차변과 관련된 기능으로 기업을 효율적으로 운영하기 위하여 어떤 자산에 얼마의 금액을 배분하여 투자할 것인가를 결정하는 기능(자금의 운용)
            <br />
            &nbsp;&nbsp;• 운전자본관리(working capital management) : 유동자산에 대한 투자결정(단기운영자금)
            <br />
            &nbsp;&nbsp;• 자본예산(capital budgeting) : 고정자산의 투자결정(장기운영자금)
            <br />② 자본조달결정기능 : 재무상태표의 대변과 관련된 기능으로 기업에 필요한 자금을 조달함에 있어 어떠한 방식으로 자금을 조달할 것인가를 결정하는 기능(자금의 조달)
            <br />
            &nbsp;&nbsp;• 자본비용(cost of capital) : 자금 조달에 따른 대가 (= 투자자의 요구수익률)
            <br />③ 배당결정기능 : 경영활동의 성과인 이익을 주주에게 지급하는 방식을 결정하는 기능
          </div>
          <FFig title="• 그림 01  재무상태표와 재무관리의 기능" minWidth={620}>
            <div style={{ display: "grid", gridTemplateColumns: "1.3fr 0.15fr 1.3fr 0.4fr 0.8fr", rowGap: 8, alignItems: "center", fontSize: 12.5, color: "#C7C2B4" }}>
              <div style={{ textAlign: "center", color: F_BL }}>운용</div>
              <span />
              <div style={{ textAlign: "center" }}>재무상태표</div>
              <span />
              <div style={{ textAlign: "center", color: F_RD }}>조달</div>
              <div style={{ gridColumn: "1 / span 5", borderTop: "1px solid #8A8F98" }} />
              <div>
                {c(F_BL, "↓")} 영업자산(<Fi>OA</Fi>) <span style={{ color: F_BL }}>←────</span>
                <div style={{ paddingLeft: 22 }}>
                  순운전자본(<Fi>NWC</Fi>)
                  <br />
                  고정자산(<Fi>FA</Fi>)
                </div>
              </div>
              <div style={{ borderLeft: "1px solid #8A8F98", alignSelf: "stretch" }} />
              <div style={{ lineHeight: 2.6 }}>
                타인자본(<Fi>B</Fi>) {c(F_RD, "←──")}
                <br />
                자기자본(<Fi>S</Fi>) {c(F_RD, "←──")}
              </div>
              <span />
              <div style={{ lineHeight: 2.6 }}>
                채권자 {c(F_OR, "↖")}
                <br />
                주주 {c(F_OR, "↖")}
              </div>
              <div style={{ paddingLeft: 22 }}>비영업자산(<Fi>NOA</Fi>)</div>
              <div style={{ borderLeft: "1px solid #8A8F98", alignSelf: "stretch" }} />
              <div style={{ color: F_GR }}>① 재투자(유지 + 성장) {c(F_GR, "⇢ 영업자산으로")}</div>
              <span />
              <span />
              <div style={{ textAlign: "center" }}>
                {c(F_BL, "↓")} 영업현금흐름 {c(F_GR, "────→")}
                <div style={{ color: F_BL, fontStyle: "italic" }}>
                  OCF
                  <br />
                  Operating Cash Flow
                </div>
              </div>
              <span />
              <div style={{ textAlign: "center", color: F_GR }}>
                ② 잉여현금흐름 ──→
                <div style={{ fontStyle: "italic" }}>
                  FCF
                  <br />
                  Free Cash Flow
                </div>
              </div>
              <span />
              <div style={{ lineHeight: 2 }}>
                {c(F_GR, "→")} 이자 {c(F_OR, "→ 채권자")}
                <br />
                {c(F_GR, "→")} 나머지 {c(F_OR, "→ 주주")}
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 재무관리의 목표 (제3절)">
          <div style={F_P}>
            ① 기업가치 극대화
            <br />② 기업가치란 기업에서 발생하는 미래의 현금흐름의 발생시점과 위험(불확실성)을 고려하여 구한 미래현금흐름의 현재가치를 의미한다.
            <br />③ 기업의 가치(<Fi>V</Fi>) = 타인자본가치(<Fi>B</Fi>) + 자기자본가치(<Fi>S</Fi>)
            <br />④ 채권자는 기업의 성과와 관계없이 확정적인 이자와 원금을 받으므로 기업의 성과에 따라 타인자본가치는 변하지 않는다.
            <br />⑤ 기업가치가 증가하면 그만큼 자기자본가치가 증가하므로 기업가치 극대화와 자기자본가치 극대화는 동일하다.
            <br />⑥ 소유와 경영의 분리에 따라 대리문제(agency problem)가 발생하여 대리비용(agency cost)이 발생하면 기업가치 극대화와 자기자본가치 극대화가 일치하지 않을 수 있다.
            <br />⑦ 기업가치 극대화의 대안으로 이윤극대화를 목표로 할 수 있으나 이익개념의 불분명성, 화폐의 시간가치 무시, 미래의 불확실성 미반영 등의 이유로 재무관리 목표로 인정받지 못한다.
          </div>
          <FFig title="• 그림 02  기업가치와 자기자본가치" minWidth={540}>
            <FGRow>
              <FG
                title="(a) 자기자본가치"
                w={260}
                h={200}
                xl="기업가치"
                yl=""
                items={[
                  { t: "line", pts: [[0, 0], [6, 9]], c: "#C7C2B4", label: "V" },
                  { t: "line", pts: [[0, 0], [4, 0], [9.5, 8.2]], c: F_BL, label: "S" },
                  { t: "line", pts: [[4, 0], [4, 6]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[0, 6], [4, 6]], c: "#5B6470", w: 1, dash: true },
                  { t: "txt", x: 2, y: 1.2, s: "주주의 유한책임", c: F_BL, a: "middle", size: 10 },
                  { t: "xt", x: 4, s: "부채상환액" },
                ]}
              />
              <FG
                title="(b) 부채가치"
                w={260}
                h={200}
                xl="기업가치"
                yl=""
                items={[
                  { t: "line", pts: [[0, 0], [6, 9]], c: "#C7C2B4", label: "V" },
                  { t: "line", pts: [[0, 0], [4, 6], [9.5, 6]], c: F_RD, label: "B" },
                  { t: "line", pts: [[4, 0], [4, 6]], c: "#5B6470", w: 1, dash: true },
                  { t: "txt", x: 0.3, y: 7.6, s: "재무불이행", c: F_RD, size: 10 },
                  { t: "xt", x: 4, s: "부채상환액" },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin1-meaning" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.02 화폐의 시간가치 (강의노트 2-1 ~ )
=================================================== */
const F2_EYE = "재무관리 · CH.02 화폐의 시간가치";
/* 시간선(타임라인) — ticks : 시점 라벨, rows : [{ name, c, cells: {시점index: 내용}, note }] */
function FTime({ ticks, rows = [], below, lead = 120, col = 92 }) {
  const n = ticks.length;
  const grid = { display: "grid", gridTemplateColumns: `${lead}px repeat(${n}, ${col}px)`, alignItems: "center" };
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ minWidth: lead + n * col, fontSize: 12.5, color: "#C7C2B4" }}>
        <div style={grid}>
          <span />
          {ticks.map((t, i) => (
            <div key={i} style={{ textAlign: "center", ...F_MATH }}>
              {t}
            </div>
          ))}
        </div>
        <div style={grid}>
          <span />
          {ticks.map((t, i) => (
            <div key={i} style={{ borderTop: "1px solid #8A8F98", position: "relative", height: 10 }}>
              <span style={{ position: "absolute", left: "50%", top: -5, height: 10, borderLeft: "1px solid #8A8F98" }} />
            </div>
          ))}
        </div>
        {rows.map((r, k) => (
          <div key={k} style={{ ...grid, marginTop: 6 }}>
            <div style={{ color: r.c || "#C7C2B4", fontSize: 12 }}>{r.name}</div>
            {ticks.map((t, i) => (
              <div key={i} style={{ textAlign: "center", color: r.c || "#C7C2B4", ...F_MATH, fontSize: 12 }}>
                {r.cells[i] ?? ""}
              </div>
            ))}
          </div>
        ))}
        {below && <div style={{ marginTop: 8 }}>{below}</div>}
      </div>
    </div>
  );
}
const FSum = ({ top = "n", bot = "t=1" }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", margin: "0 2px", lineHeight: 1 }}>
    <span style={{ fontSize: 9 }}>{top}</span>
    <span style={{ fontSize: 18 }}>Σ</span>
    <span style={{ fontSize: 9 }}>{bot}</span>
  </span>
);
const F_EQ = { ...F_BOX, ...F_MATH, fontStyle: "normal", fontSize: 13, lineHeight: 2.4, overflowX: "auto", whiteSpace: "nowrap", margin: "6px 0" };

function Fin2BasicContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const R = (p) => (
    <>
      (1 + <Fi>R</Fi>)<sup>{p}</sup>
    </>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F2_EYE} title="제1절 · 제2절 시간가치의 기초 · 한 시점의 현금흐름" />

        <ContentBox accent={ACCENT} label="1. 시간가치의 기초개념 (제1절)">
          <div style={F_P}>
            ① 화폐의 시간가치(time value of money) : 동일한 금액이라 하더라도 발생시점에 따라 서로 다른 가치를 갖는 것을 말한다.
            <br />② 유동성 선호현상(liquidity preference) : 미래의 1원보다는 현재의 1원을 더 선호하는 것을 말한다.
            <br />
            &nbsp;&nbsp;• 시차선호 : 미래의 소비보다는 현재의 소비를 선호
            <br />
            &nbsp;&nbsp;• 투자기회 : 자본의 생산성. 현재의 1원을 생산활동에 투자하여 추가적인 수익창출 가능
            <br />
            &nbsp;&nbsp;• 인플레이션 : 화폐 가치하락으로 인한 화폐의 실질적인 구매력 감소
            <br />
            &nbsp;&nbsp;• 미래의 불확실성 : 미래 현금의 변동성 및 못 받을 가능성의 존재
          </div>
          <FFig title="• 그림 01  유동성 선호의 이유" minWidth={640}>
            <div style={{ display: "grid", gridTemplateColumns: "80px 20px 170px 26px 110px 26px 140px 26px 100px", alignItems: "center", rowGap: 6 }}>
              <div style={{ ...F_NODE, gridRow: "1 / span 4" }}>
                유동성
                <br />
                선호의
                <br />
                이유
              </div>
              <div style={{ color: F_OR, gridRow: "1 / span 4", textAlign: "center" }}>┤</div>
              <div style={F_PILL}>현재소비선호</div>
              <div style={{ color: F_OR, gridRow: "1 / span 2", textAlign: "center" }}>⟩→</div>
              <div style={{ ...F_PILL, gridRow: "1 / span 2" }}>실질이자율</div>
              <div style={{ color: F_OR, gridRow: "1 / span 3", textAlign: "center" }}>⟩→</div>
              <div style={{ ...F_PILL, gridRow: "1 / span 3" }}>
                명목이자율
                <br />
                (무위험이자율)
              </div>
              <div style={{ color: F_OR, gridRow: "1 / span 4", textAlign: "center" }}>⟩→</div>
              <div style={{ ...F_PILL, gridRow: "1 / span 4" }}>기대수익률</div>
              <div style={F_PILL}>자본의 생산성(투자기회)</div>
              <div style={F_PILL}>인플레이션</div>
              <div style={{ color: F_OR, textAlign: "center" }}>→</div>
              <div style={F_PILL}>인플레이션</div>
              <div style={F_PILL}>불확실성</div>
              <div style={{ color: F_OR, textAlign: "center", gridColumn: "4 / span 3" }}>──────────→ 위험프리미엄</div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 미래가치(future value : FV) (제2절)">
          <div style={F_P}>
            ① 현재의 일정금액을 미래 특정시점의 가치로 환산하는 것
            <br />② 원금 및 그동안 발생한 이자에 대해서도 이자가 계산되는 복리계산방법을 사용한다.
            <br />③ 현재의 일정금액(<Fi>CF₀</Fi>)과 동일한 가치를 가지는 <Fi>n</Fi>기간 후의 가치(<Fi>V<sub>n</sub></Fi>)인 미래가치는 1기간 동안의 이자율 <Fi>R</Fi>을 이용하여 계산한다.
          </div>
          <div style={F_EQ}>
            • <Fi>V<sub>n</sub></Fi> = <Fi>CF₀</Fi> × {R(<Fi>n</Fi>)} = <Fi>CF₀ × FVIF(R, n)</Fi>
            <br />• <Fi>FVIF(R, n)</Fi> = {R(<Fi>n</Fi>)} : 미래가치이자요소(future-value interest factor)
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 현재가치(present value : PV)">
          <div style={F_P}>
            ① 미래의 일정금액과 동일한 가치를 가지는 현재의 금액
            <br />② 할인(Discounting) : 할인율(Discount rate)을 이용하여 현재가치를 구하는 과정
            <br />③ <Fi>n</Fi>기간 후에 발생하는 금액(<Fi>CF<sub>n</sub></Fi>)과 동일한 가치를 갖는 현재가치(<Fi>V₀</Fi>)는 1기간 동안의 할인율(이자율) <Fi>R</Fi>을 이용하여 계산한다.
          </div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} /> = <Fi>CF<sub>n</sub></Fi> × {R(<Fi>−n</Fi>)} = <Fi>CF<sub>n</sub> × PVIF(R, n)</Fi>
            <br />• <Fi>PVIF(R, n)</Fi> = <FFrac n="1" d={R(<Fi>n</Fi>)} /> : 현재가치이자요소(present-value interest factor)
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin2-basic" accent={ACCENT} />
      </div>
    </div>
  );
}

function Fin2MultiContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const R = (p) => (
    <>
      (1 + <Fi>R</Fi>)<sup>{p}</sup>
    </>
  );
  const G = (p) => (
    <>
      (1 + <Fi>g</Fi>)<sup>{p}</sup>
    </>
  );
  const box = (c, items) => (
    <div style={{ border: `1px solid ${c}`, borderRadius: 4, background: "rgba(111,168,199,0.08)", padding: "4px 8px", display: "inline-block", lineHeight: 2.2, textAlign: "center" }}>{items}</div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F2_EYE} title="제3절 여러시점의 현금흐름의 가치계산" />

        <ContentBox accent={ACCENT} label="1. 미래가치와 현재가치">
          <div style={F_P}>① 여러 시점에 현금흐름이 발생하는 경우 미래가치 계산은 각 시점에서 발생하는 현금흐름의 미래가치를 각각 구하여 합산하는 방식으로 계산한다.</div>
          <div style={F_EQ}>
            • <Fi>V<sub>n</sub></Fi> = <Fi>CF₁</Fi>{R(<Fi>n−1</Fi>)} + <Fi>CF₂</Fi>{R(<Fi>n−2</Fi>)} + ⋯ + <Fi>CF<sub>n−1</sub></Fi>(1 + <Fi>R</Fi>) + <Fi>CF<sub>n</sub></Fi>
            <br />
            &nbsp;&nbsp;&nbsp;= <FSum /> <Fi>CF<sub>t</sub></Fi>
            {R(<Fi>n−t</Fi>)} = <FSum /> <Fi>CF<sub>t</sub> × FVIF(R, n−t)</Fi>
          </div>
          <FFig title="• 그림 02  여러시점의 현금흐름의 미래가치 계산">
            <FTime
              lead={20}
              ticks={["0", "1", "2", "⋯", "n−1", "n"]}
              rows={[{ c: "#C7C2B4", cells: { 1: "CF₁", 2: "CF₂", 3: "⋯", 4: "CF_{n−1}".replace("_{n−1}", "ₙ₋₁"), 5: "CFₙ" } }]}
              below={
                <div style={{ textAlign: "right", paddingRight: 10 }}>
                  {box(
                    F_GR,
                    <>
                      <Fi>CF<sub>n</sub></Fi>
                      <br />
                      <Fi>CF<sub>n−1</sub></Fi>(1 + <Fi>R</Fi>)
                      <br />⋮<br />
                      <Fi>CF₂</Fi>
                      {R(<Fi>n−2</Fi>)}
                      <br />
                      <Fi>CF₁</Fi>
                      {R(<Fi>n−1</Fi>)}
                    </>
                  )}
                  <div style={{ color: F_GR }}>
                    ⬇ <Fi>V<sub>n</sub></Fi> &nbsp;(각 <Fi>CF</Fi>를 <Fi>n</Fi>시점으로 →)
                  </div>
                </div>
              }
            />
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>② 여러 시점에 현금흐름이 발생하는 경우 현재가치 계산은 각 시점에서 발생하는 현금흐름의 현재가치를 각각 구하여 합산하는 방식으로 계산한다.</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={R(1)} /> + <FFrac n={<Fi>CF₂</Fi>} d={R(2)} /> + ⋯ + <FFrac n={<Fi>CF<sub>n−1</sub></Fi>} d={R(<Fi>n−1</Fi>)} /> + <FFrac n={<Fi>CF<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} />
            <br />
            &nbsp;&nbsp;&nbsp;= <FSum /> <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={R(<Fi>t</Fi>)} /> = <FSum /> <Fi>CF<sub>t</sub></Fi>
            {R(<Fi>−t</Fi>)} = <FSum /> <Fi>CF<sub>t</sub> × PVIF(R, t)</Fi>
          </div>
          <FFig title="• 그림 03  여러시점의 현금흐름의 현재가치 계산">
            <FTime
              lead={20}
              ticks={["0", "1", "2", "⋯", "n−1", "n"]}
              rows={[{ cells: { 1: "CF₁", 2: "CF₂", 3: "⋯", 4: "CFₙ₋₁", 5: "CFₙ" } }]}
              below={
                <div>
                  {box(
                    F_BL,
                    <>
                      <FFrac n={<Fi>CF₁</Fi>} d={R("")} />
                      <br />
                      <FFrac n={<Fi>CF₂</Fi>} d={R(2)} />
                      <br />⋮<br />
                      <FFrac n={<Fi>CF<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} />
                    </>
                  )}
                  <span style={{ color: F_BL, marginLeft: 8 }}>← 각 <Fi>CF</Fi>를 0시점으로 할인</span>
                  <div style={{ marginTop: 8, lineHeight: 1.9 }}>
                    <span style={{ color: F_BL }}>
                      ⬇ <Fi>V₀</Fi>
                    </span>
                    &nbsp;&nbsp;
                    <span style={{ color: F_GR }}>
                      ── × {R(<Fi>n</Fi>)} <i>or</i> × <Fi>FVIF(R, n)</Fi> ──→ <Fi>V<sub>n</sub></Fi>
                    </span>
                    <br />
                    <span style={{ color: F_BL, paddingLeft: 46 }}>
                      ←── ÷ {R(<Fi>n</Fi>)} <i>or</i> × <Fi>PVIF(R, n)</Fi> ──
                    </span>
                  </div>
                </div>
              }
            />
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>③ 동일한 현금흐름의 전체 미래가치와 현재가치는 다음과 같은 관계가 존재한다.</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>V<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 영구연금과 고정성장형 영구연금의 현재가치">
          <div style={F_P}>① 영구연금(perpetuity) : 매 기간말 동일한 금액이 영구히 지급되는 현금흐름</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={R(1)} /> + <FFrac n={<Fi>CF</Fi>} d={R(2)} /> + <FFrac n={<Fi>CF</Fi>} d={R(3)} /> + ⋯ = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} />
          </div>
          <FFig title="• 그림 04  영구연금 현금흐름의 현재가치 계산">
            <FTime
              lead={20}
              ticks={["0", "1", "2", "3", "⋯"]}
              rows={[{ cells: { 1: "CF", 2: "CF", 3: "CF", 4: "⋯" } }]}
              below={
                <div>
                  {box(
                    F_BL,
                    <>
                      <FFrac n={<Fi>CF</Fi>} d={R(1)} /> + <FFrac n={<Fi>CF</Fi>} d={R(2)} /> + <FFrac n={<Fi>CF</Fi>} d={R(3)} /> + ⋯
                    </>
                  )}
                  <span style={{ color: F_BL, marginLeft: 8 }}>
                    ⟹ <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} />
                  </span>
                </div>
              }
            />
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>② 고정성장형 영구연금(growing perpetuity) : 매 기간말 고정된 성장률(<Fi>g</Fi>)로 증가하는 금액이 영구히 지급되는 현금흐름</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={R(1)} /> + <FFrac n={<><Fi>CF₁</Fi>{G(1)}</>} d={R(2)} /> + <FFrac n={<><Fi>CF₁</Fi>{G(2)}</>} d={R(3)} /> + ⋯ = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} />
          </div>
          <div style={F_P}>
            • 위 공식을 사용할 때 성장률이 할인율보다 큰 경우(<Fi>R</Fi> &lt; <Fi>g</Fi>)에는 분모가 0보다 작아 현재가치는 음수(−)가 되므로 적용이 불가능하며, 성장률이 할인율과 같은 경우(<Fi>R</Fi> = <Fi>g</Fi>)에는 분모가 0이 되어 수학적으로 정의되지 않아 적용이 불가능하다.
          </div>
          <FFig title="• 그림 05  고정성장 영구연금 현금흐름의 현재가치 계산">
            <FTime
              lead={20}
              col={110}
              ticks={["0", "1", "2", "3", "⋯"]}
              rows={[
                { c: F_OR, cells: { 1: "", 2: "← +g% ", 3: "← +g%", 4: "← +g%" } },
                { cells: { 1: "CF₁", 2: "CF₁(1+g)¹", 3: "CF₁(1+g)²", 4: "⋯" } },
              ]}
              below={
                <div>
                  {box(
                    F_BL,
                    <>
                      <FFrac n={<Fi>CF₁</Fi>} d={R(1)} /> + <FFrac n={<><Fi>CF₁</Fi>{G(1)}</>} d={R(2)} /> + <FFrac n={<><Fi>CF₁</Fi>{G(2)}</>} d={R(3)} /> + ⋯
                    </>
                  )}
                  <span style={{ color: F_BL, marginLeft: 8 }}>
                    ⟹ <Fi>V₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} />
                  </span>
                </div>
              }
            />
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 연금의 현재가치와 미래가치">
          <div style={F_P}>① 연금(annuity) : 매 기간말 동일한 금액이 일정기간 동안만 지급되는 현금흐름</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={R(1)} /> + <FFrac n={<Fi>CF</Fi>} d={R(2)} /> + ⋯ + <FFrac n={<Fi>CF</Fi>} d={R(<Fi>n−1</Fi>)} /> + <FFrac n={<Fi>CF</Fi>} d={R(<Fi>n</Fi>)} />
          </div>
          <div style={F_P}>② 연금의 현재가치</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} /> − <FFrac n={<Fi>CF</Fi>} d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} /> = <Fi>CF</Fi> × {"{"}
            <FFrac n="1" d={<Fi>R</Fi>} /> − <FFrac n="1" d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
            {"}"} = <Fi>CF × PVIFA(R, n)</Fi>
            <br />• <Fi>PVIFA(R, n)</Fi> : 연금의 현재가치이자요소(present value interest factor of annuity)
          </div>
          <div style={F_P}>③ 연금의 미래가치</div>
          <div style={F_EQ}>
            • <Fi>V<sub>n</sub></Fi> = <Fi>V₀</Fi>
            {R(<Fi>n</Fi>)} = <Fi>CF</Fi> × {"{"}
            <FFrac n="1" d={<Fi>R</Fi>} /> − <FFrac n="1" d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
            {"}"}
            {R(<Fi>n</Fi>)}
            <br />
            &nbsp;&nbsp;&nbsp;= <Fi>CF</Fi> × {"{"}
            <FFrac n={R(<Fi>n</Fi>)} d={<Fi>R</Fi>} /> − <FFrac n="1" d={<Fi>R</Fi>} />
            {"}"} = <Fi>CF</Fi> × {"{"}
            <FFrac n={<>{R(<Fi>n</Fi>)} − 1</>} d={<Fi>R</Fi>} />
            {"}"} = <Fi>CF × FVIFA(R, n)</Fi>
            <br />• <Fi>FVIFA(R, n)</Fi> : 연금의 미래가치이자요소(future value interest factor of annuity)
          </div>
          <div style={F_P}>④ 성장연금의 현재가치</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <Fi>CF₁</Fi> × <FFrac n={<>1 − (<FFrac n={<>1 + <Fi>g</Fi></>} d={<>1 + <Fi>R</Fi></>} />)<sup><Fi>n</Fi></sup></>} d={<Fi>R − g</Fi>} />
          </div>
          <FFig title="• 그림 06  무성장연금의 현재가치" minWidth={640}>
            <FTime
              lead={110}
              col={80}
              ticks={["0", "1", "2", "⋯", "n", "n+1", "⋯"]}
              rows={[
                { name: "영구연금A", c: F_OR, cells: { 0: "A₀ ←", 1: "CF", 2: "CF", 3: "⋯", 4: "CF", 5: "CF", 6: "⋯" } },
                { name: "영구연금B", c: F_BL, cells: { 0: "B₀ ←", 4: "Bₙ ←", 5: "CF", 6: "⋯" } },
                { name: "무성장연금", c: F_GR, cells: { 0: "V₀ ←", 1: "CF", 2: "CF", 3: "⋯", 4: "CF" } },
              ]}
              below={
                <div style={{ ...F_P, lineHeight: 2.6 }}>
                  영구연금 <Fi>A₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} />
                  <br />
                  영구연금 <Fi>B<sub>n</sub></Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} /> ➡ <Fi>B₀</Fi> = <FFrac n={<Fi>B<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} /> = <FFrac n={<Fi>CF</Fi>} d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
                  <br />
                  무성장연금 <Fi>V₀</Fi> = <Fi>A₀</Fi> − <Fi>B₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} /> − <FFrac n={<Fi>CF</Fi>} d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} /> = <Fi>CF</Fi> × {"{"}
                  <FFrac n="1" d={<Fi>R</Fi>} /> − <FFrac n="1" d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
                  {"}"}
                </div>
              }
            />
          </FFig>
          <FFig title="• 그림 07  고정성장연금의 현재가치" minWidth={700}>
            <FTime
              lead={110}
              col={88}
              ticks={["0", "1", "2", "⋯", "n", "n+1", "⋯"]}
              rows={[
                { name: "영구연금A", c: F_OR, cells: { 0: "A₀ ←", 1: "CF₁", 2: "CF₁(1+g)¹", 3: "⋯", 4: "CF₁(1+g)ⁿ⁻¹", 5: "⋯" } },
                { name: "영구연금B", c: F_BL, cells: { 0: "B₀ ←", 4: "Bₙ ←", 5: "CF₁(1+g)ⁿ" } },
                { name: "고정성장연금", c: F_GR, cells: { 0: "V₀ ←", 1: "CF₁", 2: "CF₁(1+g)¹", 3: "⋯", 4: "CF₁(1+g)ⁿ⁻¹" } },
              ]}
              below={
                <div style={{ ...F_P, lineHeight: 2.8 }}>
                  영구연금 <Fi>A₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} />
                  <br />
                  영구연금 <Fi>B<sub>n</sub></Fi> = <FFrac n={<><Fi>CF₁</Fi>{G(<Fi>n</Fi>)}</>} d={<Fi>R − g</Fi>} /> ➡ <Fi>B₀</Fi> = <FFrac n={<Fi>B<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} /> = <FFrac n={<><Fi>CF₁</Fi>{G(<Fi>n</Fi>)}</>} d={<>(<Fi>R − g</Fi>){R(<Fi>n</Fi>)}</>} />
                  <br />
                  고정성장연금 <Fi>V₀</Fi> = <Fi>A₀</Fi> − <Fi>B₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} /> × {"{"}1 − <FFrac n={G(<Fi>n</Fi>)} d={R(<Fi>n</Fi>)} />
                  {"}"} = <Fi>CF₁</Fi> × <FFrac n={<>1 − (<FFrac n={<>1 + <Fi>g</Fi></>} d={<>1 + <Fi>R</Fi></>} />)<sup><Fi>n</Fi></sup></>} d={<Fi>R − g</Fi>} />
                </div>
              }
            />
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 현재가치 · 미래가치 공식 정리">
          <div style={F_SCROLL}>
            <table style={{ ...F_TBL, minWidth: 640 }}>
              <thead>
                <tr>
                  <th style={{ ...F_TH, width: 80 }} />
                  <th style={F_TH}>현재가치</th>
                  <th style={F_TH}>미래가치</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_LAB}>일시불</td>
                  <td style={{ ...F_TD, lineHeight: 2.6 }}>
                    <Fi>V₀</Fi> = <FFrac n={<Fi>CF<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} /> = <Fi>CF<sub>n</sub> × PVIF(R, n)</Fi>
                  </td>
                  <td style={F_TD}>
                    <Fi>V<sub>n</sub></Fi> = <Fi>CF₀</Fi> × {R(<Fi>n</Fi>)} = <Fi>CF₀ × FVIF(R, n)</Fi>
                  </td>
                </tr>
                <tr>
                  <td style={F_LAB}>유한연금</td>
                  <td style={{ ...F_TD, lineHeight: 2.6 }}>
                    ① 무성장 : <Fi>V₀</Fi> = <Fi>CF</Fi> × {"{"}
                    <FFrac n="1" d={<Fi>R</Fi>} /> − <FFrac n="1" d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
                    {"}"} = <Fi>CF × PVIFA(R, n)</Fi>
                    <br />② 고정성장 : <Fi>V₀</Fi> = <Fi>CF₁</Fi> × <FFrac n={<>1 − (<FFrac n={<>1 + <Fi>g</Fi></>} d={<>1 + <Fi>R</Fi></>} />)<sup><Fi>n</Fi></sup></>} d={<Fi>R − g</Fi>} />
                  </td>
                  <td style={{ ...F_TD, lineHeight: 2.6 }}>
                    <Fi>V<sub>n</sub></Fi> = <Fi>CF</Fi> × {"{"}
                    <FFrac n={<>{R(<Fi>n</Fi>)} − 1</>} d={<Fi>R</Fi>} />
                    {"}"} = <Fi>CF × FVIFA(R, n)</Fi>
                  </td>
                </tr>
                <tr>
                  <td style={F_LAB}>영구연금</td>
                  <td style={{ ...F_TD, lineHeight: 2.6 }}>
                    ① 무성장 : <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} />
                    <br />② 고정성장 : <Fi>V₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} />
                  </td>
                  <td style={F_TD} />
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin2-multi" accent={ACCENT} />
      </div>
    </div>
  );
}

/* 이자지급 구간 한 줄 (그림 08 · 09) */
function FPay({ head, c, ticks, vals, seg, ear }) {
  const n = ticks.length;
  const grid = { display: "grid", gridTemplateColumns: `repeat(${n}, 1fr)` };
  return (
    <div style={{ margin: "6px 0 14px" }}>
      <div style={{ fontSize: 12.5, color: "#C7C2B4", marginBottom: 4 }}>{head}</div>
      <div style={{ ...grid, fontSize: 12, ...F_MATH }}>
        {ticks.map((t, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            {t}
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `0.5fr repeat(${n - 1}, 1fr) 0.5fr`, color: c, fontSize: 11, textAlign: "center" }}>
        <span />
        {ticks.slice(1).map((_, i) => (
          <div key={i} style={{ borderBottom: `1.5px solid ${c}` }}>
            ↔ {seg}
          </div>
        ))}
        <span />
      </div>
      <div style={{ ...grid, fontSize: 12, marginTop: 3 }}>
        {vals.map((v, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            {v}
          </div>
        ))}
      </div>
      <div style={{ textAlign: "right", color: F_RD, fontSize: 11.5, ...F_MATH }}>{ear}</div>
    </div>
  );
}

function Fin2RateContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const t4 = ["1/1", "3/31", "6/30", "9/30", "12/31"];
  const curve = (pts, c) => ({ t: "fn", f: (x) => pts(x), from: 0, to: 4, c });
  const y = (v) => ((v - 10000) / 1300) * 9;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F2_EYE} title="제4절 · 제5절 연표시이자율 · 연실효이자율 · 평균수익률" />

        <ContentBox accent={ACCENT} label="1. 이자지급기간 (제4절)">
          <div style={F_P}>
            ① 이자지급기간을 1기간으로 하며 1기간이 1년 미만인 경우에는 일반적으로 1년을 기준으로 연환산하여 이자율을 표시한다.
            <br />② 연표시이자율(<Fi>APR</Fi> ; annual percentage rate) : 재투자를 고려하지 않은 단순 연환산 방식 ➡ 시장이자율
            <br />③ 연실효이자율(<Fi>EAR</Fi> ; effective annual rate) : 재투자를 고려한 연환산 방식 ➡ 비교이자율
            <br />④ 일반적으로 시장에서 통용되는 이자율은 연표시이자율(<Fi>APR</Fi>)
          </div>
          <table style={{ ...F_TBL, marginTop: 8 }}>
            <thead>
              <tr>
                <th style={F_TH}>이자지급기간</th>
                <th style={F_TH}>
                  연표시이자율(<Fi>APR</Fi>)
                </th>
                <th style={F_TH}>
                  연실효이자율(<Fi>EAR</Fi>)
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["12개월", "12개월 = 1기간", "12개월 = 1기간"],
                ["6개월", "6개월 = 1기간", "6개월 = 0.5기간"],
                ["3개월", "3개월 = 1기간", "3개월 = 0.25기간"],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i} style={F_TDC}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <FFig title="• 그림 08  연표시이자율(APR 12%)" minWidth={600}>
            <FPay head={<>12개월마다 이자지급 ➡ <span style={{ color: F_OR }}>1년 = 1기간 ➡ 12% × 12/12 = 12%</span></>} c={F_OR} ticks={["1/1", "12/31"]} vals={["10,000", "11,200"]} seg="1기간 12%" ear="EAR = 12%" />
            <FPay head={<>6개월마다 이자지급 ➡ <span style={{ color: F_GR }}>1년 = 2기간 ➡ 12% × 6/12 = 6% ➡ <Fi>APR</Fi> = 6% × 12/6 = 12%</span></>} c={F_GR} ticks={["1/1", "6/30", "12/31"]} vals={["10,000", "10,600", "11,236"]} seg="1기간 6%" ear="EAR = 12.36%" />
            <FPay head={<>3개월마다 이자지급 ➡ <span style={{ color: F_BL }}>1년 = 4기간 ➡ 12% × 3/12 = 3% ➡ <Fi>APR</Fi> = 3% × 12/3 = 12%</span></>} c={F_BL} ticks={t4} vals={["10,000", "10,300", "10,609", "10,927", "11,255"]} seg="1기간 3%" ear="EAR = 12.55%" />
            <FGRow>
              <FG
                w={420}
                h={220}
                xM={4.6}
                yM={10}
                xl=""
                yl=""
                ox={false}
                items={[
                  curve((x) => y(10000 * Math.pow(1.03, x)), F_BL),
                  curve((x) => y(10000 * Math.pow(1.06, x / 2)), F_GR),
                  curve((x) => y(10000 * Math.pow(1.12, x / 4)), F_OR),
                  { t: "pt", x: 0, y: 0, label: "10,000", dx: 4, dy: 14 },
                  { t: "pt", x: 1, y: y(10300), label: "10,300", c: F_BL, dx: -40, dy: -6 },
                  { t: "pt", x: 2, y: y(10609), label: "10,609", c: F_BL, dx: -42, dy: -6 },
                  { t: "pt", x: 2, y: y(10600), label: "10,600", c: F_GR, dx: 5, dy: 13 },
                  { t: "pt", x: 3, y: y(10927), label: "10,927", c: F_BL, dx: -42, dy: -6 },
                  { t: "pt", x: 4, y: y(11255), label: "11,255", c: F_BL },
                  { t: "pt", x: 4, y: y(11236), label: "11,236", c: F_GR, dy: 4 },
                  { t: "pt", x: 4, y: y(11200), label: "11,200", c: F_OR, dy: 12 },
                  { t: "xt", x: 1, y: y(10300), s: "3/31" },
                  { t: "xt", x: 2, y: y(10609), s: "6/30" },
                  { t: "xt", x: 3, y: y(10927), s: "9/30" },
                  { t: "xt", x: 4, y: y(11255), s: "12/31" },
                ]}
              />
            </FGRow>
          </FFig>
          <FFig title="• 그림 09  연실효이자율(EAR 12%)" minWidth={600}>
            <FPay head={<>12개월마다 이자지급 ➡ <span style={{ color: F_OR }}>12개월 = 1기간 ➡ (1 + 12%)¹ − 1 = 12%</span></>} c={F_OR} ticks={["1/1", "12/31"]} vals={["10,000", "11,200"]} seg="1기간 12%" ear="EAR = 12%" />
            <FPay head={<>6개월마다 이자지급 ➡ <span style={{ color: F_GR }}>6개월 = 0.5기간 ➡ (1 + 12%)^0.5 − 1 = 5.83% ➡ <Fi>APR</Fi> = 5.83% × 12/6 = 11.66%</span></>} c={F_GR} ticks={["1/1", "6/30", "12/31"]} vals={["10,000", "10,583", "11,200"]} seg="0.5기간 5.83%" ear="EAR = 12%" />
            <FPay head={<>3개월마다 이자지급 ➡ <span style={{ color: F_BL }}>3개월 = 0.25기간 ➡ (1 + 12%)^0.25 − 1 = 2.87% ➡ <Fi>APR</Fi> = 2.87% × 12/3 = 11.48%</span></>} c={F_BL} ticks={t4} vals={["10,000", "10,287", "10,583", "10,886", "11,200"]} seg="0.25기간 2.87%" ear="EAR = 12%" />
            <FGRow>
              <FG
                w={420}
                h={220}
                xM={4.6}
                yM={10}
                xl=""
                yl=""
                ox={false}
                items={[
                  curve((x) => y(10000 * Math.pow(1.12, x / 4)), "#C7C2B4"),
                  { t: "pt", x: 0, y: 0, label: "10,000", dx: 4, dy: 14 },
                  { t: "pt", x: 1, y: y(10287), label: "10,287", c: F_BL, dx: -42, dy: -6 },
                  { t: "pt", x: 2, y: y(10583), label: "10,583", c: F_GR, dx: -42, dy: -6 },
                  { t: "pt", x: 3, y: y(10886), label: "10,886", c: F_BL, dx: -42, dy: -6 },
                  { t: "pt", x: 4, y: y(11200), label: "11,200", c: F_OR },
                  { t: "xt", x: 1, y: y(10287), s: "3/31" },
                  { t: "xt", x: 2, y: y(10583), s: "6/30" },
                  { t: "xt", x: 3, y: y(10886), s: "9/30" },
                  { t: "xt", x: 4, y: y(11200), s: "12/31" },
                ]}
              />
            </FGRow>
          </FFig>
          <FFig title="• 그림 10  연표시이자율(APR)과 연실효이자율(EAR)의 비교" minWidth={560}>
            <FGRow>
              <FG
                title="(a) 연평균이자율(APR)이 일정할때"
                w={270}
                h={200}
                xM={6}
                yM={10}
                xl="m"
                yl="R"
                items={[
                  { t: "fn", f: (x) => 3 + 6.5 * (1 - Math.exp(-(x - 1) / 1.6)), from: 1, to: 5.7, c: F_GR, label: "EAR" },
                  { t: "line", pts: [[1, 3], [5.7, 3]], c: F_BL, label: "APR" },
                  { t: "pt", x: 1, y: 3 },
                  { t: "pt", x: 2, y: 3 + 6.5 * (1 - Math.exp(-1 / 1.6)), label: "12.36%" },
                  { t: "pt", x: 4, y: 3 + 6.5 * (1 - Math.exp(-3 / 1.6)), label: "12.55%", dy: 14 },
                  { t: "yt", y: 3, s: "12%" },
                  { t: "xt", x: 1, s: "1" },
                  { t: "xt", x: 2, y: 3 + 6.5 * (1 - Math.exp(-1 / 1.6)), s: "2" },
                  { t: "xt", x: 4, y: 3 + 6.5 * (1 - Math.exp(-3 / 1.6)), s: "4" },
                ]}
              />
              <FG
                title="(b) 연실효이자율(EAR)이 일정할때"
                w={270}
                h={200}
                xM={6}
                yM={10}
                xl="m"
                yl="R"
                items={[
                  { t: "line", pts: [[1, 8], [5.7, 8]], c: F_GR, label: "EAR" },
                  { t: "fn", f: (x) => 1.5 + 6.5 * Math.exp(-(x - 1) / 1.6), from: 1, to: 5.7, c: F_BL, label: "APR" },
                  { t: "pt", x: 1, y: 8 },
                  { t: "pt", x: 2, y: 1.5 + 6.5 * Math.exp(-1 / 1.6), label: "11.66%" },
                  { t: "pt", x: 4, y: 1.5 + 6.5 * Math.exp(-3 / 1.6), label: "11.48%" },
                  { t: "yt", y: 8, s: "12%" },
                  { t: "xt", x: 1, s: "1" },
                  { t: "xt", x: 2, y: 8, s: "2" },
                  { t: "xt", x: 4, y: 8, s: "4" },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 이산복리">
          <div style={F_P}>① 1년간 복리계산횟수 <Fi>m</Fi>이 유한한 경우의 이자계산</div>
          <div style={F_EQ}>
            • <Fi>APR</Fi> = <Fi>R × m</Fi>
            <br />• (1 + <Fi>EAR</Fi>) = (1 + <Fi>R</Fi>)<sup><Fi>m</Fi></sup> = (1 + <FFrac n={<Fi>APR</Fi>} d={<Fi>m</Fi>} />)<sup><Fi>m</Fi></sup>
          </div>
          <div style={F_P}>
            ② 다기간 이자계산에 있어 기하평균을 적용한다.
            <br />
            &nbsp;&nbsp;• 2기간 이자율 : (1 + <Fi>R</Fi>)² − 1
            <br />
            &nbsp;&nbsp;• <Fi>n</Fi>기간 이자율 : (1 + <Fi>R</Fi>)<sup><Fi>n</Fi></sup> − 1
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 연속복리">
          <div style={F_P}>① 1년간 복리계산횟수 <Fi>m</Fi>이 무한대(∞)인 경우의 이자계산</div>
          <div style={F_EQ}>
            • (1 + <Fi>EAR</Fi>) = <Fi>e</Fi>
            <sup>
              <Fi>APR<sub>c</sub></Fi>
            </sup>{" "}
            = (1 + <FFrac n={<Fi>APR<sub>d</sub></Fi>} d="∞" />)<sup>∞</sup> &nbsp;&nbsp;(<Fi>APR<sub>c</sub></Fi> : 연속복리이자율, <Fi>APR<sub>d</sub></Fi> : 이산복리이자율)
          </div>
          <div style={F_P}>
            ② 다기간 이자계산에 있어 산술평균을 적용한다.
            <br />
            &nbsp;&nbsp;• 2기간 이자율 : <Fi>e</Fi>
            <sup>
              <Fi>R</Fi>×2
            </sup>
            <br />
            &nbsp;&nbsp;• <Fi>n</Fi>기간 이자율 : <Fi>e</Fi>
            <sup>
              <Fi>R×n</Fi>
            </sup>
          </div>
          <FFig title="• 그림 11  다기간에서의 연속복리와 이산복리" minWidth={560}>
            <FGRow>
              <FG
                title="(a) 다기간 연속복리이자율"
                w={260}
                h={200}
                xM={3.5}
                yM={1.5}
                xl=""
                yl=""
                items={[
                  { t: "fn", f: (x) => Math.exp(0.1 * x) * 1 - 0, from: 0, to: 3.2, c: F_GR },
                  { t: "line", pts: [[0, 1], [0.8, 1.08]], c: F_OR },
                  { t: "pt", x: 0, y: 1, label: "1", dx: -12, dy: 4 },
                  { t: "pt", x: 1, y: Math.exp(0.1), label: "e^10%", dx: -20, dy: -8 },
                  { t: "pt", x: 2, y: Math.exp(0.2), label: "e^20%", dx: -20, dy: -8 },
                  { t: "pt", x: 3, y: Math.exp(0.3), label: "e^30%", dx: -20, dy: -8 },
                  { t: "txt", x: 0.1, y: 0.88, s: "기울기 = 0.1", c: F_OR, size: 10 },
                  { t: "xt", x: 1, y: Math.exp(0.1), s: "1" },
                  { t: "xt", x: 2, y: Math.exp(0.2), s: "2" },
                  { t: "xt", x: 3, y: Math.exp(0.3), s: "3" },
                ]}
              />
              <FG
                title="(b) 다기간 이산복리이자율"
                w={260}
                h={200}
                xM={3.5}
                yM={1.5}
                xl=""
                yl=""
                items={[
                  { t: "fn", f: (x) => Math.pow(1.1, x), from: 0, to: 3.1, c: F_BL },
                  { t: "line", pts: [[0, 1], [1, 1.1]], c: F_OR },
                  { t: "pt", x: 0, y: 1, label: "1", dx: -12, dy: 4 },
                  { t: "pt", x: 1, y: 1.1, label: "1.1", dx: -14, dy: -8 },
                  { t: "pt", x: 2, y: 1.21, label: "1.21", dx: -18, dy: -8 },
                  { t: "pt", x: 3, y: 1.331, label: "1.331", dx: -22, dy: -8 },
                  { t: "txt", x: 0.1, y: 0.88, s: "기울기 = 0.1", c: F_OR, size: 10 },
                  { t: "xt", x: 1, y: 1.1, s: "1" },
                  { t: "xt", x: 2, y: 1.21, s: "2" },
                  { t: "xt", x: 3, y: 1.331, s: "3" },
                ]}
              />
            </FGRow>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", fontSize: 12, color: "#C7C2B4", lineHeight: 1.9, padding: "0 30px" }}>
              <div>
                1년 연속복리 <Fi>R</Fi> = 10% →
                <br />
                2년 연속복리 <Fi>R</Fi> = 20% ──→
                <br />
                3년 연속복리 <Fi>R</Fi> = 30% ────→
              </div>
              <div>
                1년 이산복리 <Fi>R</Fi> = 10% →
                <br />
                2년 이산복리 <Fi>R</Fi> = 21% ──→
                <br />
                3년 이산복리 <Fi>R</Fi> = 33.1% ────→
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              4. 기간별 이자율의 변화와 평균수익률 (제5절) <span style={{ border: `1px solid ${F_BL}`, color: F_BL, borderRadius: 4, padding: "0 4px", fontSize: 10.5 }}>심화</span>
            </>
          }
        >
          <div style={F_P}>① 이산복리 산술평균 : 주어진 수의 합을 수의 개수로 나눈 값</div>
          <div style={F_EQ}>
            • <Fi>R<sub>ave</sub></Fi> = <FFrac n={<>(<sub>0</sub><Fi>R</Fi>₁ + <sub>1</sub><Fi>R</Fi>₂ + <sub>2</sub><Fi>R</Fi>₃)</>} d="3" />
          </div>
          <div style={F_P}>② 이산복리 기하평균 : <Fi>n</Fi>개의 양수 값을 모두 곱한 것의 <Fi>n</Fi>제곱근</div>
          <div style={F_EQ}>
            • (1 + <Fi>R<sub>ave</sub></Fi>)³ = (1 + <sub>0</sub><Fi>R</Fi>₁) × (1 + <sub>1</sub><Fi>R</Fi>₂) × (1 + <sub>2</sub><Fi>R</Fi>₃)
          </div>
          <div style={F_P}>③ 연속복리 기하평균</div>
          <div style={F_EQ}>
            • <Fi>e</Fi>
            <sup>
              <sub>0</sub>R₁
            </sup>{" "}
            × <Fi>e</Fi>
            <sup>
              <sub>1</sub>R₂
            </sup>{" "}
            × <Fi>e</Fi>
            <sup>
              <sub>2</sub>R₃
            </sup>{" "}
            = <Fi>e</Fi>
            <sup>((₀R₁ + ₁R₂ + ₂R₃)/3)×3</sup> = <Fi>e</Fi>
            <sup>
              R<sub>ave</sub>×3
            </sup>
          </div>
          <div style={F_P}>
            ④ 산술평균수익률은 매 기간별 수익률이 상호 독립적임을 가정하고 계산된 평균수익률이므로 미래의 단기 수익률을 예측하는데 유용하다. 그러나 산술평균수익률은 기하평균수익률보다 미래에 대한 좀 더 낙관적인 가정을 하고 있으므로 산술평균수익률은 기하평균수익률보다 크게 나타난다.
            <br />⑤ 기하평균수익률은 투자기간 동안 실제 투자성과에 부응하는 수익률을 가져오는 일정한 연간 수익률이고, 투자수익의 재투자를 가정하므로 과거 성과를 측정하는데 있어서 매우 우월하다.
            <br />⑥ 내부수익률은 내부수익률로 재투자된다는 가정하에 구한 수익률이다.
          </div>
          <FFig title="• 그림 12  기간별 이자율">
            <FTime
              lead={20}
              col={150}
              ticks={["0", "1", "2", "3"]}
              rows={[{ cells: { 0: "", 1: <span style={{ color: F_OR }}>← ₀R₁</span>, 2: <span style={{ color: F_GR }}>← ₁R₂</span>, 3: <span style={{ color: F_BL }}>← ₂R₃</span> } }]}
              below={
                <div style={{ ...F_P, lineHeight: 2.1, paddingLeft: 40 }}>
                  <span style={{ color: F_OR }}>──→</span> (1 + ₀<Fi>R</Fi>₁)
                  <br />
                  <span style={{ color: F_OR }}>──→</span>
                  <span style={{ color: F_GR }}>──→</span> (1 + ₀<Fi>R</Fi>₁) × (1 + ₁<Fi>R</Fi>₂) = (1 + <Fi>R<sub>ave</sub></Fi>)²
                  <br />
                  <span style={{ color: F_OR }}>──→</span>
                  <span style={{ color: F_GR }}>──→</span>
                  <span style={{ color: F_BL }}>──→</span> (1 + ₀<Fi>R</Fi>₁) × (1 + ₁<Fi>R</Fi>₂) × (1 + ₂<Fi>R</Fi>₃) = (1 + <Fi>R<sub>ave</sub></Fi>)³
                </div>
              }
            />
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin2-rate" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.03 피셔의 분리정리 (강의노트 3-1 ~ 3-4)
=================================================== */
const F3_EYE = "재무관리 · CH.03 피셔의 분리정리";
const F_WAVY = { textDecoration: "underline wavy #8A8F98", textUnderlineOffset: 4 };
function FUnder({ children, cap }) {
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}>
      <span style={F_WAVY}>{children}</span>
      <span style={{ fontSize: 10.5, color: "#8A8F98", fontStyle: "normal", lineHeight: 1.4 }}>{cap}</span>
    </span>
  );
}

function Fin3FisherContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const R1 = (
    <>
      (1 + <Fi>R</Fi>)
    </>
  );
  // 시장기회선 : y = 8 − 0.8x , 무차별곡선 접점
  const ml = (x) => 8 - 0.8 * x;
  const ic = (x0, y0) => (x) => y0 + 0.8 * x0 * (x0 / x - 1) * 1 + 0 * x; // 접선 기울기 −0.8 인 쌍곡선 근사
  const ppc = (x) => Math.sqrt(Math.max(0, 36 - x * x)) * 0.9;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F3_EYE} title="피셔의 분리정리" />

        <ContentBox accent={ACCENT} label="1. 효용함수 (제1절 효용함수와 무차별곡선)">
          <div style={F_P}>
            ① 효용 : 사람들이 느끼는 주관적인 만족도
            <br />② 효용함수(utility function) : 효용의 크기를 결정하여 주는 함수
            <br />③ 한계효용(<Fi>MU</Fi> ; Marginal Utility) : 효용함수의 접선의 기울기. 소비금액을 1원 증가시켰을 때 늘어나는 효용의 수치
            <br />④ 한계효용체감의 법칙 : 소비수준이 높을수록 소비를 증가시켰을 때 늘어나는 효용의 감소
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 무차별곡선(등효용곡선)">
          <div style={F_P}>
            ① 동일한 효용을 주는 현재소비와 미래소비의 조합을 연결한 곡선
            <br />② 한계대체율(<Fi>MRS</Fi> ; Marginal Rate of Substitution) : 무차별곡선의 접선의 기울기로 동일한 효용을 유지하기 위한 재화의 주관적 교환비율을 의미
          </div>
          <div style={F_EQ}>
            • <Fi>MRS</Fi> = | <FFrac n={<Fi>dC₁</Fi>} d={<Fi>dC₀</Fi>} /> | = <FFrac n={<Fi>∂U/∂C₀</Fi>} d={<Fi>∂U/∂C₁</Fi>} /> = <FFrac n={<Fi>MU₀</Fi>} d={<Fi>MU₁</Fi>} />
          </div>
          <div style={F_P}>
            ③ 현재소비선호 : 현재금액을 선호 ➡ 높은 이자율 요구 ➡ <Fi>MRS</Fi> 大
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;미래소비선호 : 미래금액을 선호 ➡ 낮은 이자율 요구 ➡ <Fi>MRS</Fi> 小
          </div>
          <FFig title="• 그림 01  효용함수와 무차별곡선">
            <FGRow>
              <FG
                title="(a) 효용함수"
                w={270}
                h={200}
                xl="C₀ 또는 C₁"
                yl="U"
                items={[
                  { t: "fn", f: (x) => 9 * (1 - Math.exp(-x / 3)), from: 0, to: 9.5, c: "#C7C2B4" },
                  { t: "pt", x: 1.5, y: 9 * (1 - Math.exp(-0.5)), label: "MU(大)", c: F_OR },
                  { t: "pt", x: 4.5, y: 9 * (1 - Math.exp(-1.5)), label: "MU(中)", c: F_OR },
                  { t: "pt", x: 8, y: 9 * (1 - Math.exp(-8 / 3)), label: "MU(小)", c: F_OR, dy: 14 },
                ]}
              />
              <FG
                title="(b) 무차별곡선"
                w={270}
                h={200}
                xl="C₀"
                yl="C₁"
                items={[
                  { t: "fn", f: (x) => 9 / x, from: 1, to: 8, c: "#C7C2B4" },
                  { t: "fn", f: (x) => 18 / x, from: 2, to: 9, c: "#C7C2B4" },
                  { t: "fn", f: (x) => 30 / x, from: 3.3, to: 9.5, c: "#C7C2B4" },
                  { t: "line", pts: [[1.5, 9], [4.5, 1]], c: F_GR },
                  { t: "pt", x: 3, y: 3 },
                  { t: "arrow", from: [4.5, 4.5], to: [7.5, 7.8], c: F_RD },
                  { t: "txt", x: 6.3, y: 8.6, s: "효용증가", c: F_RD },
                  { t: "txt", x: 3.3, y: 1.6, s: "MRS = (1 + 주관적이자율)", c: F_OR, size: 10 },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 자본시장이 존재하는 경우의 소비형태 (제2절 시장기회선)">
          <div style={F_P}>
            ① 자본시장 : 현재와 미래의 자금을 교환할 수 있는 시장
            <br />② 시장기회선 : 개인들이 자본시장을 이용할 때 가능한 현재소비와 미래소비의 조합들을 연결한 궤적
          </div>
          <div style={F_EQ}>
            •{" "}
            <FUnder cap="총 소비액">
              <Fi>C₀</Fi> + <FFrac n={<Fi>C₁</Fi>} d={R1} />
            </FUnder>{" "}
            ={" "}
            <FUnder cap="총 소득액">
              <Fi>y₀</Fi> + <FFrac n={<Fi>y₁</Fi>} d={R1} />
            </FUnder>
            &nbsp;&nbsp;&nbsp;&nbsp;단, <Fi>y₀</Fi> + <FFrac n={<Fi>y₁</Fi>} d={R1} /> = <Fi>W₀</Fi>(현재부)
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 최적소비의 결정">
          <div style={F_P}>① 최적소비점 : 시장기회선과 개인의 무차별곡선이 접하는 점에서 결정된다.</div>
          <div style={F_EQ}>
            • 시장기회선상에 존재 : <Fi>C₀</Fi> + <FFrac n={<Fi>C₁</Fi>} d={R1} /> = <Fi>y₀</Fi> + <FFrac n={<Fi>y₁</Fi>} d={R1} /> = <Fi>W₀</Fi>
            <br />• 동일한 기울기 : <Fi>MRS</Fi> = {R1}
          </div>
          <FFig title="• 그림 02  시장기회선과 최적소비결정">
            <FGRow>
              <FG
                w={460}
                h={240}
                xl="C₀"
                yl="C₁"
                items={[
                  { t: "line", pts: [[0, 8], [10, 0]], c: "#C7C2B4" },
                  { t: "fn", f: (x) => 6.4 + 1.6 * Math.pow(2.0 / x, 1.6) - 1.6, from: 1.2, to: 3.6, c: F_BL },
                  { t: "txt", x: 3.7, y: 6.0, s: "미래소비선호", c: F_BL },
                  { t: "pt", x: 2, y: 6.4, label: "MRS = (1 + R)", c: F_BL, dx: 8, dy: -10 },
                  { t: "pt", x: 5, y: 4, label: "Y", dy: -8 },
                  { t: "line", pts: [[2, 4], [5, 4]], c: F_RD, w: 1.4 },
                  { t: "line", pts: [[2, 4], [2, 6.4]], c: F_RD, w: 1.4 },
                  { t: "txt", x: 3, y: 3.3, s: "대출", c: F_RD },
                  { t: "txt", x: 1.0, y: 5.0, s: "회수", c: F_RD },
                  { t: "line", pts: [[5, 4], [7.5, 4], [7.5, 2]], c: F_OR, w: 1.4 },
                  { t: "txt", x: 5.6, y: 4.4, s: "차입", c: F_OR },
                  { t: "txt", x: 7.7, y: 3.0, s: "상환", c: F_OR },
                  { t: "fn", f: (x) => 2 + 1.6 * Math.pow(7.5 / x, 6) - 1.6 + 0 * x, from: 6.6, to: 9, c: F_GR },
                  { t: "pt", x: 7.5, y: 2, label: "MRS = (1 + R)", c: F_GR, dx: 8, dy: -4 },
                  { t: "txt", x: 7.6, y: 1.0, s: "현재소비선호", c: F_GR },
                  { t: "yt", y: 4, x: 5, s: "y₁" },
                  { t: "xt", x: 5, y: 4, s: "y₀" },
                  { t: "xt", x: 10, s: "W₀" },
                  { t: "txt", x: 3.6, y: 0.5, s: "시장기회선의 기울기 : (1 + R)", c: "#B09ACD", size: 10 },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 실물투자기회가 존재하는 경우의 소비형태 (제3절 생산기회선)">
          <div style={F_P}>
            ① 실물투자기회가 있는 경우 현재 소득을 투자안에 투자하여 미래 추가적인 투자수익을 얻을 수 있는 기회가 존재한다면 현재소득은 투자금액만큼 감소하나 투자수익만큼 미래소득이 증가한다.
            <br />
            &nbsp;&nbsp;• <Fi>f(P₀, P₁)</Fi> = 0
            <br />② 생산기회선 : 실물투자에 다른 현재소득과 미래소득의 조합들을 연결한 궤적
            <br />③ 한계전환율(<Fi>MRT</Fi> ; Marginal Rate of Transformation) : 현재소득(<Fi>P₀</Fi>) 변화에 따른 미래소득(<Fi>P₁</Fi>)의 변화로 생산기회선의 접선의 기울기를 말하며, 투자의 한계수익률을 의미한다.
          </div>
          <div style={F_EQ}>
            • <Fi>MRT</Fi> = | <FFrac n={<Fi>dP₁</Fi>} d={<Fi>dP₀</Fi>} /> | = <FFrac n={<Fi>∂f/∂P₀</Fi>} d={<Fi>∂f/∂P₁</Fi>} /> = <FFrac n={<Fi>MP₀</Fi>} d={<Fi>MP₁</Fi>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="6. 최적 투자 · 소비의 결정">
          <div style={F_P}>
            ① 최적소비점 : 생산기회선과 개인의 무차별곡선이 접하는 점에서 결정된다.
            <br />
            &nbsp;&nbsp;• 생산기회선상에 존재 : <Fi>f(P₀, P₁)</Fi> = 0
            <br />
            &nbsp;&nbsp;• 동일한 기울기 : <Fi>MRT</Fi> = <Fi>MRS</Fi>
          </div>
          <FFig title="• 그림 03  생산기회선과 최적소비결정">
            <FGRow>
              <FG
                w={360}
                h={230}
                xl="C₀"
                yl="C₁"
                items={[
                  { t: "fn", f: (x) => ppc(x) + 3, from: 0, to: 6, c: "#C7C2B4" },
                  { t: "line", pts: [[6, 0], [6, 3]], c: "#C7C2B4" },
                  { t: "fn", f: (x) => ppc(2.5) + 3 + 0.9 * Math.pow(2.5 / x, 3) - 0.9, from: 2.0, to: 3.6, c: F_GR },
                  { t: "pt", x: 2.5, y: ppc(2.5) + 3, label: "MRT = MRS", c: F_GR, dx: 8, dy: -10 },
                  { t: "line", pts: [[2.5, 0], [6, 0]], c: "#B09ACD", w: 1.4 },
                  { t: "txt", x: 3.2, y: 0.5, s: "총투자액", c: "#B09ACD" },
                  { t: "txt", x: 5.2, y: 1.5, s: "투자 → 수익 ↑", c: F_OR, size: 10 },
                  { t: "txt", x: 6.2, y: 0.4, s: "Y" },
                  { t: "xt", x: 2.5, y: ppc(2.5) + 3, s: "" },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="7. 피셔의 분리정리 (제4절)">
          <div style={F_P}>
            ① 피셔의 분리정리 : 자본시장과 실물투자시장이 동시에 존재하는 경우 부를 극대화시키는 최적투자결정과 효용을 극대화시키는 최적소비결정의 분리현상
            <br />② 1단계 : 시장기회선을 최대한 우측으로 이동시키는 최적투자점이 효용함수와 관계없이 결정(시장이자율 <Fi>R</Fi>보다 투자수익률이 큰 투자안에 모두 투자하는 것이 최적 실물투자금액) ➡ 객관적
            <br />
            &nbsp;&nbsp;• 생산기회선과 시장기회선의 접점
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;❶ 생산기회선상 : <Fi>f(P₀, P₁)</Fi> = 0
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;❷ 동일 기울기 : <Fi>MRT</Fi> = {R1} (한계투자수익률 = 시장이자율)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;➡ 최초 소득 <Fi>Y(y₀, y₁)</Fi>
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;➡ 최적 실물투자로 인해 극대화된 투자 후 소득 <Fi>P(P₀, P₁)</Fi>
            <br />③ 2단계 : 이동한 시장기회선 상에서 효용을 극대화시키는 최적소비점이 결정 ➡ 주관적
            <br />
            &nbsp;&nbsp;• 무차별곡선과 시장기회선의 접점
          </div>
          <div style={F_EQ}>
            &nbsp;&nbsp;❶{" "}
            <FUnder cap="총 소비액">
              <Fi>C₀</Fi> + <FFrac n={<Fi>C₁</Fi>} d={R1} />
            </FUnder>{" "}
            ={" "}
            <FUnder cap="투자 후 총소득액">
              <Fi>P₀</Fi> + <FFrac n={<Fi>P₁</Fi>} d={R1} />
            </FUnder>{" "}
            ={" "}
            <FUnder cap="최초소득액 + NPV">
              <Fi>y₀</Fi> + <FFrac n={<Fi>y₁</Fi>} d={R1} /> + <Fi>NPV</Fi>
            </FUnder>
            <br />
            &nbsp;&nbsp;❷ 동일 기울기 : <Fi>MRS</Fi> = {R1}
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;➡ 효용을 극대화시키는 최적 소비 <Fi>C(C₀, C₁)</Fi>
          </div>
          <FFig title="• 그림 04  피셔분리정리에 따른 최적투자결정과 최적소비결정">
            <FGRow>
              <FG
                title="(a) 최적투자결정"
                w={270}
                h={210}
                xl="W"
                yl="C₁"
                items={[
                  { t: "fn", f: (x) => Math.sqrt(Math.max(0, 25 - x * x)) * 1.2, from: 0, to: 5, c: "#C7C2B4" },
                  { t: "line", pts: [[0, 9], [7, 0]], c: "#B09ACD" },
                  { t: "line", pts: [[0, 6], [5, 0]], c: "#B09ACD", dash: true, w: 1.3 },
                  { t: "pt", x: 3.3, y: 4.75, label: "P", dx: 6, dy: -4 },
                  { t: "xt", x: 3.3, y: 4.75, s: "" },
                  { t: "yt", y: 4.75, x: 3.3, s: "" },
                  { t: "txt", x: 4.7, y: 0.4, s: "Y", size: 10 },
                  { t: "xt", x: 5, s: "W₀" },
                  { t: "xt", x: 7, s: "W투자후" },
                  { t: "line", pts: [[5, 0.2], [7, 0.2]], c: F_RD, w: 2 },
                  { t: "txt", x: 5.5, y: 1.0, s: "NPV", c: F_RD },
                ]}
              />
              <FG
                title="(b) 최적소비결정"
                w={270}
                h={210}
                xl="W"
                yl="C₁"
                items={[
                  { t: "fn", f: (x) => Math.sqrt(Math.max(0, 25 - x * x)) * 1.2, from: 0, to: 5, c: "#C7C2B4" },
                  { t: "line", pts: [[0, 9], [7, 0]], c: "#B09ACD" },
                  { t: "pt", x: 3.3, y: 4.75 },
                  { t: "pt", x: 1.6, y: 6.94 },
                  { t: "fn", f: (x) => 6.94 + 2.2 * (Math.pow(1.6 / x, 1.5) - 1), from: 1.0, to: 2.8, c: F_BL },
                  { t: "txt", x: 1.3, y: 9.4, s: "미래소비선호", c: F_BL },
                  { t: "pt", x: 4.6, y: 3.09 },
                  { t: "fn", f: (x) => 3.09 + 2.6 * (Math.pow(4.6 / x, 5) - 1), from: 4.1, to: 6.4, c: F_GR },
                  { t: "txt", x: 5.2, y: 3.0, s: "현재소비선호", c: F_GR },
                  { t: "txt", x: 0.4, y: 5.6, s: "회수·대출", c: F_RD, size: 10 },
                  { t: "txt", x: 3.6, y: 5.4, s: "차입·상환", c: F_OR, size: 10 },
                  { t: "xt", x: 5, s: "W₀" },
                  { t: "xt", x: 7, s: "W투자후" },
                ]}
              />
            </FGRow>
          </FFig>
          <div style={{ ...F_P, marginTop: 8 }}>④ 소유와 경영의 분리 : 경영자는 주주의 효용함수와 관계없이 객관적인 시장이자율에 의해 현재 부가 극대화되는 투자의사결정을 할 수 있다. ➡ 효용함수가 다른 모든 주주들은 극대화된 부의 수준에서 효용을 극대화시키는 최적소비가 가능해진다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="8. 분리정리의 현실적 적용 (제5절)">
          <div style={F_P}>
            <b>1) 시장이자율의 변화</b>
          </div>
          <table style={{ ...F_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={{ ...F_TH, width: 90 }} />
                <th style={F_TH}>이자율 상승</th>
                <th style={F_TH}>이자율 하락</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={F_LAB}>투자금액</td>
                <td style={F_TDC}>감소</td>
                <td style={F_TDC}>증가</td>
              </tr>
              <tr>
                <td style={F_LAB}>대출자</td>
                <td style={F_TDC}>효용증가</td>
                <td style={F_TDC}>
                  효용감소
                  <br />
                  대출자에서 차입자로 전환하는 경우 효용증가 가능
                </td>
              </tr>
              <tr>
                <td style={F_LAB}>차입자</td>
                <td style={F_TDC}>
                  효용감소
                  <br />
                  차입자에서 대출자로 전환하는 경우 효용증가 가능
                </td>
                <td style={F_TDC}>효용증가</td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>2) 차입이자율과 대출이자율이 상이한 경우</b>
            <br />
            개인들의 효용함수에 따라 최적투자금액이 달라지므로 최적소비의사결정과 최적투자의사결정은 분리되지 않아 피셔분리정리는 성립하지 않는다.
          </div>
          <FFig title="• 그림 05  분리정리의 현실적용">
            <FGRow>
              <FG
                title="(a) 시장이자율 상승과 투자소비의 변화"
                w={280}
                h={220}
                xl="C₀"
                yl="C₁"
                items={[
                  { t: "fn", f: (x) => Math.sqrt(Math.max(0, 36 - x * x)) * 1.1, from: 0, to: 6, c: "#C7C2B4" },
                  { t: "line", pts: [[0, 7.4], [9, 3.2]], c: "#B09ACD" },
                  { t: "line", pts: [[2.6, 9.6], [6.6, 0]], c: "#B09ACD" },
                  { t: "pt", x: 1.9, y: 6.3, open: false },
                  { t: "pt", x: 5.3, y: 3.1, open: false },
                  { t: "pt", x: 1.2, y: 6.85, c: F_BL },
                  { t: "pt", x: 2.8, y: 9.1, label: "대출자", c: F_BL },
                  { t: "pt", x: 6.5, y: 4.4, label: "차입자", c: F_GR },
                  { t: "pt", x: 5.8, y: 1.9, c: F_GR },
                  { t: "arrow", from: [1.3, 7.0], to: [2.7, 8.9], c: F_RD },
                  { t: "arrow", from: [6.4, 4.3], to: [5.9, 2.1], c: F_RD },
                  { t: "txt", x: 3.3, y: 0.5, s: "투자액감소", c: F_RD },
                ]}
              />
              <FG
                title="(b) 차입이자율과 대출이자율이 다른 경우"
                w={280}
                h={220}
                xl="C₀"
                yl="C₁"
                items={[
                  { t: "fn", f: (x) => Math.sqrt(Math.max(0, 36 - x * x)) * 1.1, from: 0, to: 6, c: "#C7C2B4" },
                  { t: "line", pts: [[0, 7.0], [9, 3.4]], c: F_BL, dash: true },
                  { t: "txt", x: 6.5, y: 2.6, s: "대출이자율", c: F_BL },
                  { t: "line", pts: [[2.0, 9.8], [6.4, 0]], c: F_GR, dash: true },
                  { t: "txt", x: 2.4, y: 9.4, s: "차입이자율", c: F_GR },
                  { t: "pt", x: 1.9, y: 6.3, open: false },
                  { t: "pt", x: 5.2, y: 3.3, open: false },
                  { t: "pt", x: 1.0, y: 6.6, label: "甲", c: F_BL, dy: -8 },
                  { t: "pt", x: 5.6, y: 2.3, label: "乙", c: F_GR },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin3-fisher" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.04 확실성하 자산의 가치평가 (강의노트 4-1 ~ ) — 손글씨 빨간 ★★
=================================================== */
const F4_EYE = "재무관리 · CH.04 확실성하 자산의 가치평가";
const F4_TITLE = (t) => (
  <>
    {t} <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★★</span>
  </>
);
const fy = (t) => <Hl c={HL_YELLOW}>{t}</Hl>;
const fg = (t) => <Hl c={HL_GREEN}>{t}</Hl>;
const fp = (t) => <Hl c={HL_PINK}>{t}</Hl>;
const fb = (t) => <Hl c={HL_BLUE}>{t}</Hl>;
const fu = (t, c = UL_RED) => <U c={c}>{t}</U>;
function FCase({ title, children }) {
  return (
    <div style={{ border: "1px solid #2E4A36", borderRadius: 6, marginTop: 10, overflow: "hidden" }}>
      <div style={{ background: "#1B2A20", padding: "5px 12px", fontSize: 12, color: "#9BD08A" }}>{title}</div>
      <div style={{ overflowX: "auto", padding: "10px 10px" }}>{children}</div>
    </div>
  );
}

function Fin4MarketContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F4_EYE} title={F4_TITLE("제1절 가치의 개념과 시장균형")} />

        <ContentBox accent={ACCENT} label="1. 시장가격과 내재가치">
          <div style={F_P}>
            ① 시장가격(market price) : 시장의 수요와 공급에 따라 어떤 자산이 시장에서 거래되는 가격
            <br />② {fy("내재가격(intrinsic value) : 어떤 자산의 진정한 값어치")}{" "}
            <FMe>
              <Fi>V<sub>L</sub></Fi> = <FFrac n={<Fi>FCFF</Fi>} d={<Fi>ρ<sup>L</sup></Fi>} />
            </FMe>
            <br />③ 시장가격 &gt; 내재가치 : 수요의 감소로 시장가격의 하락
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;시장가격 = 내재가치 : 시장균형상태
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;시장가격 &lt; 내재가치 : 수요의 증가로 시장가격의 상승
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 시장균형의 과정">
          <div style={F_P}>
            ① 효율적인 시장에서는 항상 시장가격과 내재가치가 동일하다.
            <br />② {fy("새로운 정보가 형성되는 경우 내재가치가 변하고, 시장가격이 내재가치를 따라 변하게 된다")}.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 일물일가의 법칙과 차익거래">
          <div style={F_P}>
            ① {fy("일물일가의 법칙")} : 동일자산은 그 내재가치도 같으므로 동일한 시장가격에 거래되어야 하는 것을 말하며, 시장이 균형상태를 유지할 때 일물일가의 법칙이 성립한다.
            <br />② {fy("불균형으로 인해 내재가치와 시장가치가 다르게 형성되는 경우 차익거래(arbitrage)를 통해 이득을 얻을 수 있다.")}
            <br />③ 지속적인 차익거래로 인해서 내재가치와 시장가격이 수렴하면 시장균형상태에 도달한다.
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(1) 내재가치 기준</b>
            <br />
            자산의 내재가치를 구할 수 있는 경우
          </div>
          <table style={{ ...F_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={{ ...F_TH, width: 150 }}>시장상황</th>
                <th style={F_TH}>차익거래 전략</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={F_TDC}>시장가격 &lt; 내재가치</td>
                <td style={F_TD}>과소평가된 자산을 매입 ➡ 시장가격이 향후 내재가치까지 상승 ➡ 가격 상승 후에 자산을 매도하여 이득을 얻음</td>
              </tr>
              <tr>
                <td style={F_TDC}>시장가격 &gt; 내재가치</td>
                <td style={F_TD}>과대평가된 자산을 공매 ➡ 시장가격이 향후 내재가치까지 하락 ➡ 가격 하락 후에 자산을 매입 및 상환하여 이득을 얻음</td>
              </tr>
            </tbody>
          </table>
          <FCase title="• 사례 01  공매">
            <table style={{ ...F_TBL, minWidth: 560 }}>
              <tbody>
                <tr>
                  <td style={F_TDC} />
                  <td style={F_TDC}>0</td>
                  <td style={F_TDC}>1</td>
                  <td style={F_TDC} />
                </tr>
                {[
                  ["주가", "10,000", "11,000", ""],
                  ["주가상승 예상시", "매입", "매도", ""],
                  [<Fi>CF</Fi>, "− 10,000", "+ 11,000", "이익 : + 1,000"],
                  ["주가", "10,000", "8,000", ""],
                  ["주가하락 예상시", <>1주 차입 + 매도 = <span style={{ color: F_RD }}>공매</span></>, "매입 + 1주 상환", ""],
                  [<Fi>CF</Fi>, "+ 10,000", "− 8,000", "이익 : + 2,000"],
                ].map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} style={j === 0 ? { ...F_TD, textAlign: "right" } : F_TDC}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </FCase>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(2) 동일자산의 시장가격 기준</b>
            <br />
            동일한 자산의 시장가격과 비교하여 자산의 상대적 과소 또는 과대평가를 확인할 수 있는 경우
          </div>
          <table style={{ ...F_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={{ ...F_TH, width: 220 }}>시장상황</th>
                <th style={F_TH}>차익거래 전략</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={F_TDC}>동일자산의 {fy("가격이")} 다른 경우</td>
                <td style={F_TDC}>
                  상대적 저평가 자산 ➡ 매입
                  <br />
                  상대적 고평가 자산 ➡ 매도
                </td>
              </tr>
              <tr>
                <td style={F_TDC}>동일자산의 {fy("수익률이")} 다른 경우</td>
                <td style={F_TDC}>
                  상대적 고수익률 자산 ➡ 매입
                  <br />
                  상대적 저수익률 자산 ➡ 매도
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...F_P, marginTop: 6 }}>
            • 가격에 대한 시장균형 조건 : 미래 현금유입액 동일 + 위험 동일 ➡ 현재 시장가격 동일
            <br />• 수익률에 대한 시장균형 조건 : 최초 투자액 동일 + 위험 동일 ➡ 투자수익률 동일
          </div>
          <div style={{ ...F_P, marginTop: 12 }}>
            <b>(3) 가치평가 방법</b>
            <br />① {fy("소득접근법 : 자산을 보유할 때 발생하는 미래 현금흐름의 현재가치의 합계액")}
          </div>
          <div style={F_EQ}>
            <Fi>V</Fi>
            <sub>0</sub> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<><Fi>E</Fi>(<Fi>R</Fi>)</>} /> = <span style={{ fontStyle: "normal" }}><FFrac n="투자로 인해 발생하는 미래 현금흐름" d="투자로 인해 포기하는 정상수익률(자본비용)" /></span>
            <span style={{ marginLeft: 28 }}>
              <FMe>
                <Fi>V</Fi>
                <sub>0</sub> = <FFrac n={<Fi>CEQ</Fi>} d={<Fi>R<sub>f</sub></Fi>} /> &nbsp;=&nbsp; <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<Fi>R</Fi>} />
              </FMe>
            </span>
          </div>
          <div style={{ ...F_EQ, border: `1.5px solid ${F_RD}` }}>
            무위험자산가치 = <FFrac n="확실한 CF" d={<Fi>R<sub>f</sub></Fi>} />
            <span style={{ marginLeft: 26 }} />
            위험자산가치 = <FFrac n="기대 CF" d={<><Fi>E</Fi>(<Fi>R</Fi>)</>} />
            <br />
            채권가치 = <FFrac n="이자 + 원금" d={<>만기수익률(<Fi>YTM</Fi>)</>} />
            <span style={{ marginLeft: 14 }}>
              <FMe>
                ← <Fi>k<sub>d</sub></Fi> = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>B</sub></Fi>
              </FMe>
            </span>
            <br />
            주식가치 = <FFrac n="배당 + 처분가" d={<>자기자본비용(<Fi>k<sub>e</sub></Fi>)</>} />
            <span style={{ marginLeft: 14 }}>
              <FMe>
                ← <Fi>k<sub>e</sub><sup>L</sup></Fi> = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>S</sub><sup>L</sup></Fi>
              </FMe>
            </span>
            <br />
            기업가치 = <FFrac n={<Fi>FCFF</Fi>} d={<>가중평균자본비용(<Fi>k<sub>0</sub></Fi>)</>} />
            <span style={{ marginLeft: 14 }}>
              <FMe>
                ← <Fi>k<sub>0</sub><sup>L</sup></Fi> = <Fi>k<sub>e</sub><sup>L</sup></Fi> × <FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + <Fi>k<sub>d</sub></Fi>(1 − <Fi>t</Fi>) × <FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} />
              </FMe>
            </span>
          </div>
          <div style={F_P}>
            ② {fy("시장접근법 : 시장에서 거래되는 동일 또는 유사한 자산의 시장가격을 이용(일물일가의 법칙)")}
            <br />
            <span style={{ paddingLeft: 18 }}>
              <FMe>
                + <Fi>C</Fi><sub>0</sub> = + <Fi>S</Fi><sub>0</sub> + <Fi>P</Fi><sub>0</sub> − <Fi>PV</Fi>(<Fi>X</Fi>) &nbsp;&nbsp;/&nbsp;&nbsp; + <Fi>C</Fi><sub>0</sub> = Δ<sub>c</sub> × <Fi>S</Fi><sub>0</sub> − Δ<sub>c</sub> × <Fi>H</Fi><sub>0</sub>
              </FMe>
            </span>
            <br />
            <span style={{ textDecoration: `line-through ${CRITICAL_COLOR} 2px` }}>③ 자산접근법 : 자산 취득원가 기준</span>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin4-market" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 소득접근법 · 제3절 시장접근법 (4-3 ~ 4-4) ---------- */
function Fin4IncomeContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const pv = (cf, n) => (
    <>
      + <FFrac n={cf} d={<>(1 + 10%)<sup>{n}</sup></>} />
    </>
  );
  const fv = (cf, n) => (
    <span style={{ color: F_GR }}>
      +{cf}(1 + 10%)<sup>{n}</sup>
    </span>
  );
  const rows = [
    ["V₀ = 482", [pv(100, 1), pv(200, 2), pv(300, 3)], "W₀ = 482"],
    ["V₁ = 430", [<span style={{ color: F_GR }}>+100</span>, pv(200, 1), pv(300, 2)], "W₁ = 530"],
    ["V₂ = 273", [fv(100, 1), <span style={{ color: F_GR }}>+200</span>, pv(300, 1)], "W₂ = 583"],
    ["V₃ = 0", [fv(100, 2), fv(200, 1), <span style={{ color: F_GR }}>+300</span>], "W₃ = 641"],
  ];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F4_EYE} title={F4_TITLE("제2절 소득접근법 · 제3절 시장접근법")} />

        <ContentBox accent={ACCENT} label="제2절 소득접근법에 의한 가치평가">
          <div style={F_P}>
            <FMe>Part Ⅰ ~ Ⅲ</FMe>
            <br />
            <b>1. 내재가치와 순현재가치</b>
            <br />① 자산의 투자수익률이 시장이자율과 같아지는 수준에서 균형가격이 형성되며, 이 가격이 자산의 내재가치가 된다.
            <br />② {fy("자산의 내재가치는 미래 현금유입액을 시장이자율로 할인하여 구한다.")}
          </div>
          <div style={F_EQ}>
            자산의 내재가치(균형가치) = <FSum /> <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} />
            <span style={{ marginLeft: 16, fontSize: 12 }}>(<Fi>R</Fi> : 시장이자율)</span>
          </div>
          <div style={F_P}>
            ③ {fy("시장이자율은 투자에 대한 기회비용의 성격을 갖는다")}
            <br />④ 순현재가치(<Fi>NPV</Fi> ; net present value) : 투자로 인한 현재부의 증가분
          </div>
          <div style={F_EQ}>
            <Fi>NPV</Fi> = 내재가치 − 투자액 = <FSum /> <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} /> − 투자액 = 현금유입액의 현가 − 현금유출액의 현가
          </div>
          <div style={{ border: `2px solid ${HL_YELLOW}`, borderRadius: 4, overflowX: "auto", marginTop: 6 }}>
            <table style={{ ...F_TBL, minWidth: 480 }}>
              <tbody>
                {[
                  ["투자수익률 > 시장이자율", "NPV > 0", "투자금액 < 내재가치"],
                  ["투자수익률 = 시장이자율", "NPV = 0", "투자금액 = 내재가치"],
                  ["투자수익률 < 시장이자율", "NPV < 0", "투자금액 > 내재가치"],
                ].map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} style={F_TDC}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ ...F_P, marginTop: 6, color: CRITICAL_COLOR }}>투자수익률 : 미래 현금유입액의 현재가치를 투자액과 일치시키는 수익률 → 내부수익률</div>

          <div style={{ ...F_P, marginTop: 12 }}>
            <b>2. 현금흐름과 내재가치 그리고 부(wealth)</b>
            <br />① 각 시점별 가치는 평가시점 이후부터 발생하는 현금흐름의 현재가치이다.
            <br />② 투자자의 부(wealth) : 가치평가시점 이전에 발생한 현금흐름의 재투자까지 고려한 것
          </div>
          <FFig title="• 그림 01  내재가치와 부(wealth)" minWidth={640}>
            <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 1fr 1fr 90px", alignItems: "center", rowGap: 8, fontSize: 12.5, color: F_BL, ...F_MATH, fontStyle: "normal" }}>
              <span />
              {["1", "2", "3"].map((t) => (
                <div key={t} style={{ textAlign: "center", color: "#C7C2B4" }}>
                  {t}
                </div>
              ))}
              <span />
              <div style={{ color: "#C7C2B4" }}>0</div>
              <div style={{ gridColumn: "2 / span 3", borderTop: "1px solid #8A8F98", display: "flex", justifyContent: "space-around", color: "#C7C2B4", paddingTop: 2 }}>
                <span>100</span>
                <span>200</span>
                <span>300</span>
              </div>
              <span />
              <div>
                <FMe>내재가치</FMe>
              </div>
              <span />
              <span />
              <span />
              <div>
                <span style={{ color: CRITICAL_COLOR, fontSize: 12 }}>부</span>
              </div>
              {rows.map(([v, cells, w], i) => (
                <React.Fragment key={i}>
                  <div>{v}</div>
                  <div style={{ gridColumn: "2 / span 3", border: `1px solid ${F_OR}`, borderRadius: 8, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", alignItems: "center", padding: "4px 0", textAlign: "center" }}>
                    {cells.map((c, j) => (
                      <span key={j}>{c}</span>
                    ))}
                  </div>
                  <div style={{ color: F_OR }}>→ {w}</div>
                </React.Fragment>
              ))}
            </div>
          </FFig>

          <div style={{ ...F_P, marginTop: 12 }}>
            <b>3. 주식과 채권의 가치평가</b>
            <br />① 주식 : 미래에 유입되는 배당금과 처분가액의 현재가치 <FMe>cf) 10-7</FMe>
            <br />② 채권 : 미래에 유입되는 이자와 원금의 현재가치 <FMe>cf) 20-2</FMe>
          </div>
          <div style={{ ...F_P, marginTop: 12 }}>
            <b>4. 기업과 투자안의 가치평가</b>
            <br />① 기업 가치 : 기업이 영업활동을 통해 발생시키는 미래 현금흐름의 현재가치
            <br />② 투자안 가치 : 투자안으로 인해 추가적으로 유입되는 미래 현금흐름의 현재가치
            <br />
            &nbsp;&nbsp;• 투자안 가치 = 투자 후 기업가치 − 투자 전 기업가치
            <br />③ 투자안의 가치평가시 투자로 인한 증분 현금흐름만을 이용하여 가치평가를 수행해야 함에 주의해야 한다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제3절 시장접근법에 의한 가치평가">
          <div style={F_P}>
            <FMe>Part Ⅳ ~ Ⅴ</FMe>
            <br />
            어떤 자산과 동일한 자산이 시장에서 거래된다면 그 자산의 균형가격은 동일자산의 시장가격이 된다. 완벽히 동일한 자산이 없는 경우 유사한 자산 이용하여 구할 수 있다.
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin4-income" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 기업의 현금흐름 측정 (4-5 ~ 4-8) ---------- */
function FTaxTree({ withStock }) {
  const W = 620,
    H = 190;
  const T = (x, y, s, c = "#C7C2B4", a = "middle", sz = 12) => (
    <text x={x} y={y} fill={c} fontSize={sz} textAnchor={a} fontFamily="'Times New Roman', serif">
      {s}
    </text>
  );
  const box = (x, y, w, h, lines) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="none" stroke="#C7C2B4" />
      {lines.map((l, i) => T(x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * 16 + 4, l, "#EDE7D9"))}
    </g>
  );
  const down = (x, y1, y2) => <path d={`M${x} ${y1} L${x} ${y2}`} stroke="#C7C2B4" markerEnd="url(#fArr)" />;
  return (
    <svg width={W} height={H} style={{ display: "block" }}>
      <defs>
        <marker id="fArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill="#C7C2B4" />
        </marker>
      </defs>
      {box(10, 62, 110, 50, ["EBIT", "(세전이익)"])}
      <path d="M120 87 L150 87 L190 30 L520 30" fill="none" stroke="#C7C2B4" markerEnd="url(#fArr)" />
      <path d="M150 87 L190 135 L520 135" fill="none" stroke="#C7C2B4" markerEnd="url(#fArr)" />
      {box(525, 12, 80, 36, ["채권자"])}
      {box(525, 117, 80, 36, ["주주"])}
      {T(160, 55, "I")}
      {T(130, 130, "EBIT − I")}
      {T(450, 22, "I(1 − t_b)".replace("t_b", "tᵦ"))}
      {!withStock && T(450, 50, "= I − I × tᵦ", F_OR)}
      {down(390, 30, 52)}
      {T(390, 68, "이자소득세(tᵦ)", F_OR)}
      {withStock ? T(255, 127, "(EBIT − I)(1 − t)") : null}
      {withStock ? T(410, 127, "(EBIT − I)(1 − t)(1 − tₛ)") : T(430, 127, "(EBIT − I)(1 − t)")}
      {!withStock && T(430, 154, "= EBIT(1 − t) − I + I × t", F_OR)}
      {down(250, 135, 160)}
      {T(250, 176, "법인세(t)", F_RD)}
      {withStock && down(380, 135, 160)}
      {withStock && T(380, 176, "주식소득세(tₛ)", F_GR)}
      {withStock && T(440, 168, "[ 배당소득세", F_GR, "start", 11)}
      {withStock && T(440, 184, "  자본이득세", F_GR, "start", 11)}
    </svg>
  );
}

function Fin4FirmCFContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const gr = (t) => <span style={{ color: F_GR }}>{t}</span>;
  const bl = (t) => <span style={{ color: F_BL }}>{t}</span>;
  const or = (t) => <span style={{ color: F_OR }}>{t}</span>;
  const rd = (t) => <span style={{ color: F_RD }}>{t}</span>;
  const rs = <span style={{ color: CRITICAL_COLOR }}>★</span>;
  const BS = (title, rows) => (
    <div style={{ flex: 1, minWidth: 300 }}>
      <div style={{ textAlign: "center", borderBottom: "1px solid #8A8F98", paddingBottom: 4 }}>{title}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        {rows.map((col, i) => (
          <div key={i} style={{ borderLeft: i ? "1px solid #8A8F98" : "none", padding: "4px 8px", lineHeight: 1.75 }}>
            {col.map(([d, t], k) => (
              <div key={k} style={{ paddingLeft: d * 12 }}>
                {t}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F4_EYE} title={F4_TITLE("제4절 기업의 현금흐름 측정")} />

        <ContentBox accent={ACCENT} label="1. 재무상태표의 재구성">
          <div style={F_P}>
            ① 차변 : 자산. 자금의 운용상태
            <br />② 대변 : 부채와 자본. 자금의 조달상태
            <br />③ 채권자로부터 조달된 자금은 부채(타인자본)로 분류하고 주주로부터 조달된 자금은 자기자본으로 분류한다.
            <br />④ 매입채무나 미지급금과 같이 영업활동 중에 발생한 부채는 채권자로부터 조달한 자금이 아니므로 순운전자본에서 차감하여 나타낸다.
            <br />⑤ 영업자산은 기업의 영업활동에 필요한 기본적 자산으로 순운전자본과 고정자산으로 분류한다.
            <br />⑥ {fy("순운전자본(NWC ; net working capital)이란 유동자산에서 유동부채를 차감한 것으로 기업의 운영에 필요한 영업자산 중 단기간 내에 현금화되는 것을 의미한다")}.
            <br />⑦ {fy("영업고정자산(FA ; fixed asset)은 기업이 영업활동을 위해 사용중인 토지나 건물, 기계장치 등을 말한다")}.
            <br />⑧ 비영업자산은 유동자산인지 비유동자산인지 구분하지 않고 기업의 영업과 무관한 자산을 말한다.
          </div>
          <FFig title="• 그림 02  재무상태표의 재구성 사례" minWidth={640}>
            <div style={{ display: "flex", gap: 24, fontSize: 12.5, color: "#C7C2B4" }}>
              {BS("재무상태표(회계)", [
                [[0, "자산"], [1, "유동자산"], [2, "현금및현금성자산"], [2, "매출채권"], [2, "재고자산"], [0, " "], [1, "비유동자산"], [2, "장기매출채권"], [2, "유형자산"], [2, "무형자산"], [2, "투자부동산"], [2, <Fi>FVPL & FVOCI</Fi>]],
                [[0, "부채"], [1, "유동부채"], [2, "매입채무"], [2, "미지급비용"], [2, "단기차입금"], [2, "유동성장기차입금"], [1, "비유동부채"], [2, "장기매입채무"], [2, "장기차입금"], [2, "사채"], [0, " "], [0, "자본"], [1, "자본금"], [1, "이익잉여금"]],
              ])}
              {BS("재무상태표(재무관리)", [
                [[0, "자산"], [1, bl("영업자산(OA)")], [2, bl("순운전자본(NWC)")], [3, "장단기매출채권"], [3, "재고자산"], [3, <>{or("(−)")}장단기매입채무</>], [3, <>{or("(−)")}미지급비용</>], [2, bl("고정자산(FA)")], [3, "유형자산"], [3, "무형자산"], [0, " "], [0, "비영업자산(NOA)"], [1, "나머지"]],
                [[0, "부채"], [1, rd("타인자본(이자부부채)")], [2, "단기차입금"], [2, "유동성장기차입금"], [2, "장기차입금"], [2, "사채"], [0, " "], [0, " "], [0, " "], [0, " "], [0, " "], [0, rd("자본")], [1, "자본금"], [1, "이익잉여금"]],
              ])}
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 손익계산서의 수정과 영업현금흐름의 추정">
          <div style={F_P}>
            ① 수익 : 영업활동에 따른 현금수입 가산(현금유입)
            <br />② 비용 : 영업활동에 따른 현금비용 차감(현금유출)
            <br />③ {fy("감가상각비 : 감가상각비는 현금유출이 없는 비용이지만 비용계상에 따른 법인세 절세효과를 현금유입으로 고려")}
            <br />④ {fy("금융비용 제외 : 이자비용과 배당은 영업활동과 무관한 비용이므로 제외(자본비용으로 반영)")}
            <br />⑤ {fy("세후 기준 : 영업현금흐름을 측정할 때 영업활동과 관련된 법인세만 현금유출로 고려")}
            <br />⑥ {fy("영업현금흐름(OCF ; operating cash flow) : 자금조달활동에 영향을 받지 않고, 기업의 정상적인 영업활동에서 발생하는 현금흐름")}
          </div>
          <div style={{ ...F_EQ, border: `1.5px solid ${F_RD}`, color: F_RD }}>
            {rs} <Fi>OCF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi>
            <span style={{ marginLeft: 18 }}>
              <FMe>→ 감가상각비를 포함해서 세금계산 → 비현금비용 순금액 가산</FMe>
            </span>
            <br />
            <span style={{ paddingLeft: 52 }}>
              = <Fi>EBITDA</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> × <Fi>t</Fi>
            </span>
            <span style={{ marginLeft: 18 }}>
              <FMe>→ 감가상각비를 제외하고 세금계산 → 비현금비용 순금액 가산</FMe>
            </span>
          </div>
          <div style={F_P}>
            ⑦ <Fi>EBITDA</Fi> ; earnings before interest, taxes, and depreciation and amortization
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<Fi>EBIT</Fi>(영업이익) ; earnings before interest and taxes
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<Fi>NOPAT</Fi>(세후영업이익) ; net operating profit after tax
          </div>
          <FFig title="• 그림 03  손익계산서의 재구성" minWidth={620}>
            <table style={{ ...F_TBL, fontSize: 12.5 }}>
              <thead>
                <tr>
                  <th style={F_TH}>포괄손익계산서</th>
                  <th style={F_TH}>영업현금흐름 손익계산서</th>
                  <th style={F_TH} colSpan={2}>
                    영업현금흐름(<Fi>OCF</Fi>)
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  [["매출액", "(−)매출원가"], ["영업활동 관련 현금수익", "(−)영업활동 관련 현금비용"], [], [or(<Fi>R</Fi>), or(<>(−)<Fi>C</Fi></>)]],
                  [["매출총이익", "(−)판매관리비"], ["감가상각비 차감전 영업이익", "(−)감가상각비(비현금비용)"], [], [rd(<Fi>EBITDA</Fi>), or(<>(−)<Fi>Dep</Fi></>)]],
                  [["영업이익", "(±)기타수익비용", "(±)금융수익비용"], ["영업이익", "(±)유형자산처분손익", "(−)이자비용"], [" ", " ", <>(−)<Fi>I</Fi></>], [rd(<Fi>EBIT</Fi>)]],
                  [["법인세비용차감전손익", "(−)법인세비용"], ["법인세비용차감전손익", "법인세비용"], [<Fi>EBT</Fi>, <>(−)<Fi>T</Fi></>], [" ", or(<>(−)<Fi>T</Fi></>)]],
                  [["당기순이익", "(±)기타포괄손익"], ["당기순이익"], [<Fi>NI</Fi>], [rd(<Fi>NOPAT</Fi>), or(<>(+)<Fi>Dep</Fi></>)]],
                  [["총포괄손익"], [], [], [rd(<Fi>OCF</Fi>)]],
                ].map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} style={F_TDC}>
                        {c.map((l, k) => (
                          <div key={k}>{l}</div>
                        ))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 과세체계">
          <FFig title="• 그림 04  영업이익에 대한 과세" minWidth={630}>
            <FTaxTree withStock />
            <div style={{ textAlign: "center", fontSize: 12, color: "#C7C2B4", margin: "4px 0 14px" }}>(a) 주식소득세가 있는 경우</div>
            <FTaxTree />
            <div style={{ textAlign: "center", fontSize: 12, color: "#C7C2B4", marginTop: 4 }}>(b) 주식소득세가 없는 경우</div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 잉여현금흐름">
          <div style={F_P}>
            ① 현금유입 : 영업활동으로 인한 영업현금흐름
            <br />② 현금유출 : 성장이나 유지를 위한 영업자산에 대한 지속적인 재투자
            <br />
            &nbsp;&nbsp;• 기말 장부가액과 기초 장부가액의 차이를 이용하여 재투자액을 측정
            <br />
            &nbsp;&nbsp;• 자본적 지출(<Fi>CAPEX</Fi> ; capital expenditure) : 영업고정자산에 대한 추가 투자액
            <br />
            &nbsp;&nbsp;• 고정자산 총투자 = 기말 장부가액 − 기초 장부가액 + 감가상각비
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;고정자산 순투자 = 기말 장부가액 − 기초 장부가액
            <br />③ {fy("잉여현금흐름(FCF ; free cash flow) 또는 기업잉여현금흐름(FCFF ; free cash flow of the firm) : 영업활동으로 인한 영업현금흐름에서 성장이나 유지를 위한 영업자산에 대한 투자를 차감하여 구한 현금흐름")}
          </div>
          <div style={{ ...F_EQ, border: `1.5px solid ${F_RD}`, color: F_RD, lineHeight: 2.9 }}>
            <span style={{ color: CRITICAL_COLOR }}>★★★</span> <Fi>FCFF</Fi> = <Fi>OCF</Fi> − <FUnder cap={<FMe>현금유출</FMe>}>영업자산 재투자</FUnder>
            <br />
            <span style={{ paddingLeft: 66 }}>
              = <Fi>OCF</Fi> − (<Fi>Dep</Fi> + <FUnder cap={<FMe>영업자산의 증감</FMe>}><Fi>ΔOA</Fi></FUnder>)
            </span>
            <br />
            <span style={{ paddingLeft: 66 }}>
              = <Fi>OCF</Fi> − (<Fi>Dep</Fi> + <FUnder cap={<FMe>고정자산</FMe>}><Fi>ΔFA</Fi></FUnder> + <FUnder cap={<FMe>순운전자본</FMe>}><Fi>ΔNWC</Fi></FUnder>)
            </span>
            <br />
            <span style={{ paddingLeft: 66 }}>= <Fi>OCF</Fi> − (자본적지출 + 추가순운전자본)</span>
          </div>
          <div style={F_P}>
            • <Fi>ΔOA</Fi> = 기말영업자산 − 기초영업자산
            <br />
            &nbsp;&nbsp;<Fi>ΔFA</Fi> = 기말고정자산 − 기초고정자산
            <br />
            &nbsp;&nbsp;<Fi>ΔNWC</Fi> = 기말순운전자본 − 기초순운전자본
            <br />
            {rs} 유한 <Fi>FCFF</Fi> : {gr("유지")}를 위한 재투자 없음. {bl("성장")}을 위한 재투자 없음
          </div>
          <div style={F_EQ}>
            <Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<Fi>ΔFA</Fi>)} + {bl(<Fi>ΔNWC</Fi>)})
            <br />
            <span style={{ paddingLeft: 48 }}>
              = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<>(−<Fi>Dep</Fi>)</>)} + {bl("0")}) = {rd(<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi></>)}
            </span>
          </div>
          <div style={F_P}>
            {rs} 무성장영구 <Fi>FCFF</Fi> : {gr("유지")}를 위한 재투자 {or("있음")}. {bl("성장")}을 위한 재투자 없음
          </div>
          <div style={F_EQ}>
            <Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<Fi>ΔFA</Fi>)} + {bl(<Fi>ΔNWC</Fi>)})
            <br />
            <span style={{ paddingLeft: 48 }}>
              = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl("0")} + {bl("0")}) = {rd(<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</>)}
            </span>
          </div>
          <div style={F_P}>
            ⑥ 성장영구 <Fi>FCFF</Fi> : {gr("유지")}를 위한 재투자 {or("있음")}. {bl("성장")}을 위한 재투자 {or("있음")}
          </div>
          <div style={F_EQ}>
            <Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<Fi>ΔFA</Fi>)} + {bl(<Fi>ΔNWC</Fi>)})
            <br />
            <span style={{ paddingLeft: 48 }}>
              = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>) × <Fi>R</Fi></>)}) = {rd(<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)(1 − <Fi>R</Fi>)</>)}
            </span>
          </div>
          <div style={{ ...F_P, textAlign: "right" }}>
            <FMe>cf) 11-4</FMe>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin4-firmcf" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제5절 투자안의 현금흐름 측정 (4-9 ~ 4-10) ---------- */
function Fin4ProjectContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sb = (t) => <sub style={{ fontStyle: "normal", fontSize: 10 }}>{t}</sub>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F4_EYE} title={F4_TITLE("제5절 투자안의 현금흐름 측정")} />

        <ContentBox accent={ACCENT} label="1. 증분현금흐름의 측정">
          <div style={F_P}>
            ① 투자로 인한 가치증가분을 파악하기 위해 투자후의 현금흐름과 투자전의 현금흐름의 차액인 증분 기준으로 투자안의 현금흐름을 측정한다.
            <br />
            &nbsp;&nbsp;• {fy("투자안의 증분현금흐름(ΔCF) = 투자 후 현금흐름 − 투자 전 현금흐름")}
            <br />
            &nbsp;&nbsp;• 투자안의 가치 = 투자 후 기업가치 − 투자 전 기업가치
          </div>
          <div style={F_EQ}>
            투자안의 가치 = <FSum /> <FFrac n={<>투자 후 현금흐름{sb("t")}</>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} /> − <FSum /> <FFrac n={<>투자 전 현금흐름{sb("t")}</>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} />
            <br />
            <span style={{ paddingLeft: 92 }}>
              = <FSum /> <FFrac n={<>증분현금흐름{sb("t")}</>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} />
            </span>
          </div>
          <div style={F_P}>
            ② {fy("증분기준 적용시 주의사항")}
            <br />
            &nbsp;&nbsp;❶ 신규투자로 인해 포기하는 기회비용 또는 기회현금흐름은 차감하되 이중계산 오류 주의해야 한다. 기회비용 또는 기회현금흐름은 어떤 투자안을 선택할 때 포기해야 하는 대안 중 가장 좋은 대안을 말한다.
            <br />
            &nbsp;&nbsp;❷ 신규투자로 인한 부수적인 효과나 잠식비용을 고려해야 한다. 잠식비용은 현금흐름에서 차감하고, 부수적인 효과는 현금흐름에 가산한다.
            <br />
            &nbsp;&nbsp;❸ 매몰비용은 현재의 의사결정과 관계없으므로 투자안의 현금흐름에 포함하지 않는다. <FMe>cf) 예제3</FMe>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 대체투자안의 현금흐름">
          <div style={F_P}>
            <b>(1) 투자 시작시점의 현금흐름</b>
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            <Fi>CF</Fi>
            {sb("최초")} = − 구입액{sb("신")} + 세액공제{sb("신")} + 처분액{sb("구")} − (처분액{sb("구")} − 장부가{sb("구")}) × <Fi>t</Fi> − <Fi>ΔNWC</Fi>
          </div>
          <div style={F_P}>
            • − 구입액{sb("신")} + 세액공제{sb("신")} : 새로운 기계장치의 구입에 따른 현금유출 및 투자세액공제 현금유입
            <br />• {fy(<>+ 처분액{sb("구")} − (처분액{sb("구")} − 장부가{sb("구")}) × t : 구기계장치 처분에 따른 현금유입 및 처분손익에 따른 법인세효과</>)}
            <br />• − <Fi>ΔNWC</Fi> : 순운전자본 추가투자로 인한 현금유출 차감
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(2) 투자 중의 현금흐름</b>
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            <Fi>CF</Fi>
            {sb("내용연수 중")} = (<Fi>ΔR</Fi> − <Fi>ΔC</Fi>)(1 − <Fi>t</Fi>) + <Fi>ΔDep</Fi> × <Fi>t</Fi>
          </div>
          <div style={F_P}>
            • (<Fi>ΔR</Fi> − <Fi>ΔC</Fi>)(1 − <Fi>t</Fi>) : 현금수익의 증가 또는 비용의 절감 등 현금유출입의 변화
            <br />• + <Fi>ΔDep</Fi> × <Fi>t</Fi> : 감가상각비 변화의 절세효과를 고려
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(3) 투자 종료시점의 현금흐름</b>
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            <Fi>CF</Fi>
            {sb("종료")} = (<Fi>ΔR</Fi> − <Fi>ΔC</Fi>)(1 − <Fi>t</Fi>) + <Fi>ΔDep</Fi> × <Fi>t</Fi> + 잔존가치{sb("신")} − 잔존가치{sb("구")} + <Fi>ΔNWC</Fi>
          </div>
          <div style={F_P}>
            • {fy(<>+ 잔존가치{sb("신")} − 잔존가치{sb("구")} : 신기계 잔존가치는 투자종료시점에 처분으로 처리. 처분손익이 있는 경우 처분손익에 따른 법인세효과 고려. 구기계 잔존가치는 처분 기회현금흐름으로 차감</>)}
            <br />• + <Fi>ΔNWC</Fi> : 순운전자본은 감가상각하지 않고 투자종료시 전액 회수되는 것으로 처리
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(4) 순운전자본의 현금흐름</b>
            <br />
            순운전자본이 매기 증감이 있다면 증가는 현금유출로, 감소는 현금유입으로 처리
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin4-project" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.05 자본예산기법 (강의노트 5-1 ~ 5-16) — 손글씨 빨간 ★
=================================================== */
const F5_EYE = "재무관리 · CH.05 자본예산기법";
const F5_TITLE = (t) => (
  <>
    {t} <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★</span>
  </>
);
const F5_RED = { color: CRITICAL_COLOR, fontSize: 12 };

/* 음수 영역이 있는 그래프 (데이터 좌표: x[x0,x1], y[y0,y1]) — x축은 y=0
   items: {t:"fn", f, from, to, c, w} / {t:"pt", x, y, c} / {t:"txt", x, y, s, c, a, size, it}
          {t:"vl", x, y0, y1, c, dash} / {t:"hl", y, x0, x1, c, dash} / {t:"yt", y, s} / {t:"xt", x, s, dy} */
function FPlot({ w = 300, h = 200, x = [0, 10], y = [-5, 10], xl = "k", yl = "NPV", items = [] }) {
  const L = 36, R = 16, T = 14, B = 10;
  const sx = (v) => L + ((v - x[0]) / (x[1] - x[0])) * (w - L - R);
  const sy = (v) => T + ((y[1] - v) / (y[1] - y[0])) * (h - T - B);
  const out = items.map((it, i) => {
    const c = it.c || "#6FA8C7";
    if (it.t === "fn") {
      const pts = [];
      for (let k = 0; k <= 80; k++) {
        const xv = it.from + ((it.to - it.from) * k) / 80;
        pts.push(`${sx(xv)},${sy(it.f(xv))}`);
      }
      return <polyline key={i} points={pts.join(" ")} fill="none" stroke={c} strokeWidth={it.w || 2} />;
    }
    if (it.t === "pt") return <circle key={i} cx={sx(it.x)} cy={sy(it.y)} r="3.4" fill="#12181F" stroke={it.c || "#EDE7D9"} strokeWidth="1.4" />;
    if (it.t === "vl")
      return <line key={i} x1={sx(it.x)} y1={sy(it.y0 ?? y[0])} x2={sx(it.x)} y2={sy(it.y1 ?? y[1])} stroke={it.c || "#5B6470"} strokeDasharray={it.dash === false ? undefined : it.dash || "2 3"} strokeWidth={it.sw || 1} />;
    if (it.t === "hl") return <line key={i} x1={sx(it.x0 ?? x[0])} y1={sy(it.y)} x2={sx(it.x1)} y2={sy(it.y)} stroke={it.c || "#5B6470"} strokeDasharray="2 3" />;
    if (it.t === "yt")
      return (
        <text key={i} x={L - 4} y={sy(it.y) + 3.5} fill="#8A8F98" fontSize="10" textAnchor="end" fontFamily="serif">
          {it.s}
        </text>
      );
    if (it.t === "xt")
      return (
        <text key={i} x={sx(it.x)} y={sy(0) + (it.dy ?? 13)} fill="#8A8F98" fontSize="10" textAnchor="middle" fontFamily="serif">
          {it.s}
        </text>
      );
    if (it.t === "ar")
      return <line key={i} x1={sx(it.from[0])} y1={sy(it.from[1])} x2={sx(it.to[0])} y2={sy(it.to[1])} stroke={it.c || CONNECTOR_COLOR} strokeWidth="1.1" markerEnd="url(#fpAr)" />;
    if (it.t === "txt" && it.bg) {
      const tw = String(it.s).length * (it.size || 10.5) * 0.62 + 6;
      const x0 = it.a === "end" ? sx(it.x) - tw + 3 : it.a === "middle" ? sx(it.x) - tw / 2 : sx(it.x) - 3;
      return (
        <g key={i}>
          <rect x={x0} y={sy(it.y) - (it.size || 10.5)} width={tw} height={(it.size || 10.5) + 4} fill={it.bg} />
          <text x={sx(it.x)} y={sy(it.y)} fill={it.c || "#C7C2B4"} fontSize={it.size || 10.5} textAnchor={it.a || "start"} fontStyle={it.it ? "italic" : undefined} fontFamily={it.it ? "serif" : undefined}>
            {it.s}
          </text>
        </g>
      );
    }
    if (it.t === "txt")
      return (
        <text key={i} x={sx(it.x)} y={sy(it.y)} fill={it.c || "#C7C2B4"} fontSize={it.size || 10.5} textAnchor={it.a || "start"} fontStyle={it.it ? "italic" : undefined} fontFamily={it.it ? "serif" : undefined}>
          {it.s}
        </text>
      );
    return null;
  });
  return (
    <svg width={w} height={h} style={{ display: "inline-block", verticalAlign: "top", margin: "4px 6px" }}>
      <defs>
        <marker id="fpAr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill={CONNECTOR_COLOR} />
        </marker>
      </defs>
      <line x1={L} y1={T - 6} x2={L} y2={h - B} stroke="#8A8F98" strokeWidth="1.1" />
      <line x1={L} y1={sy(0)} x2={w - 6} y2={sy(0)} stroke="#8A8F98" strokeWidth="1.1" />
      <text x={L - 4} y={T - 2} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif" textAnchor="end">
        {yl}
      </text>
      <text x={w - 4} y={sy(0) + 14} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif" textAnchor="end">
        {xl}
      </text>
      {out}
    </svg>
  );
}
/* 근 찾기 (이분법) */
const fRoot = (f, a, b) => {
  for (let i = 0; i < 60; i++) {
    const m = (a + b) / 2;
    if (f(a) * f(m) <= 0) b = m;
    else a = m;
  }
  return (a + b) / 2;
};
const fdis = (cf0, cfs) => (k) => cf0 + cfs.reduce((s, c, i) => s + c / Math.pow(1 + k / 100, i + 1), 0);
const F_YTH = { ...F_TH, background: "rgba(232,208,90,0.16)" };

/* ---------- 제1절 자본비용 · 제2절 순현재가치법 (5-1 ~ 5-3) ---------- */
function Fin5NpvContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const npv = fdis(-200, [100, 100, 100]);
  const irr = fRoot(npv, 10, 40);
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제1절 자본비용 · 제2절 순현재가치법")} />
        <div style={{ ...F5_RED, margin: "-6px 0 10px" }}>영업용 고정자산 투자의사결정 방법</div>

        <ContentBox accent={ACCENT} label="제1절 자본비용">
          <div style={F_P}>
            ① {fy("자본비용(k ; cost of capital) : 기업이 채권자나 주주로부터 조달된 자금을 사용하는 대가로 지급하는 비용")}
            <br />② 투자자의 요구수익률 = 투자자의 기회비용 = 시장이자율
            <br />③ 타인자본비용(<Fi>k<sub>d</sub></Fi> ; cost of debt) : 채권자로부터 자금을 차입할 때 지불하는 대가
            <br />④ 자기자본비용(<Fi>k<sub>e</sub></Fi> ; cost of equity) : 주주로부터 자금을 투자받을 때 지불하는 대가
            <br />⑤ 가중평균자본비용(<Fi>k</Fi>
            <sub>0</sub>, <Fi>WACC</Fi> ; weighted average cost of capital) : 조달한 전체 자금인 타인자본비용과 자기자본비용의 가중평균
          </div>
          <div style={F_EQ}>
            <Fi>k</Fi>
            <sub>0</sub> = <Fi>k<sub>e</sub></Fi> × <FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + <Fi>k<sub>d</sub></Fi> × <FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} />
            <span style={{ marginLeft: 30 }}>
              단, <Fi>V<sub>L</sub></Fi> = <Fi>S<sub>L</sub></Fi> + <Fi>B</Fi>
            </span>
            <br />
            <Fi>V<sub>L</sub></Fi> = <Fi>S<sub>L</sub></Fi> + <Fi>B</Fi> = <FFrac n="주식현금유입액" d={<Fi>k<sub>e</sub></Fi>} /> + <FFrac n="채권현금유입액" d={<Fi>k<sub>d</sub></Fi>} /> = <FFrac n="주식 + 채권현금유입액" d={<><Fi>k<sub>e</sub></Fi> × <FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + <Fi>k<sub>d</sub></Fi> × <FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} /></>} /> = <FFrac n="기업현금유입액" d={<><Fi>k</Fi><sub>0</sub></>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2절 순현재가치법">
          <div style={F_P}>
            ① 순현재가치(<Fi>NPV</Fi>)란 투자로 인해 증가되는 미래현금유입액(<Fi>ΔCIF</Fi> ; cash in flow)의 현재가치에서 현금유출액의 현재가치(<Fi>ΔCOF</Fi> ; cash out flow) 또는 투자금액(<Fi>ΔIC</Fi> ; invested capital)을 차감한 값이다.
            <br />② {fy("투자로 인한 기업의 순수한 부의 창출금액 또는 현재부의 증가로 인한 기업가치의 순증가분을 말한다")}.
          </div>
          <div style={F_EQ}>
            <Fi>NPV</Fi> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCIF</Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /> − <FSum bot="t=0" /> <FFrac n={<Fi>ΔCOF</Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} />
            <span style={{ marginLeft: 26 }}>
              단, <Fi>ΔCF</Fi> = <Fi>ΔCIF</Fi> − <Fi>ΔCOF</Fi>
            </span>
          </div>
          <div style={{ ...F_EQ, border: `2px solid ${HL_YELLOW}` }}>
            <Fi>NPV</Fi> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /> − <Fi>ΔIC</Fi>
            <span style={{ marginLeft: 26 }}>
              단, <Fi>ΔCF</Fi>
              <sub>0</sub> = − <Fi>ΔIC</Fi>
            </span>
          </div>
          <div style={F5_RED}>채권자와 주주로부터 조달받은 투자금액 전체</div>

          <div style={{ ...F_P, marginTop: 12 }}>
            <b>1. 투자안의 평가기준</b>
            <br />
            <b>(1) 용어의 정의</b>
            <br />① 독립적 투자안 : 다른 투자안의 채택여부와 관계없이 투자의사결정이 가능한 투자안 (투자안<Fi>A</Fi>를 선택하더라도 투자안<Fi>B</Fi> 선택가능)
            <br />② 상호배타적 투자안 : 어느 한 투자안이 채택되면 나머지 투자안은 자동 기각되는 투자안 (투자안<Fi>A</Fi>를 선택하는 경우 투자안<Fi>B</Fi> 선택불가)
            <br />③ 투자규모 : 투자안 선택시 최초투자시점에 지출되는 금액
            <br />④ 중복투자 : 투자시점에 단일 투자안에 대해서 추가로 투자할 수 있는 경우
            <br />⑤ 부분투자 : 투자시점에 단일 투자안에 대해서 일부만 투자할 수 있는 경우
            <br />⑥ 반복투자 : 투자종료시점에 단일 투자안에 대해서 재투자할 수 있는 경우
            <br />
            <b>(2) 투자안의 채택</b>
            <br />① {fy(<>독립적 투자안 : <Fi>NPV</Fi> &gt; 0인 투자안 채택</>)}
            <br />② {fy(<>상호 배타적 투자안 : <Fi>NPV</Fi>가 가장 큰 투자안 채택</>)}
            <br />
            <b>(3) 순현가곡선</b>
            <br />
            {fy(<>자본비용의 변화에 따른 <Fi>NPV</Fi>의 변화를 나타낸 곡선</>)} ➡ 기울기가 큰 투자안은 약간의 자본비용의 변화에도 <Fi>NPV</Fi>가 크게 변함
          </div>
          <FFig title="• 그림 01  순현가곡선과 의사결정기준" minWidth={680}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <FPlot
                w={330}
                h={230}
                x={[0, 50]}
                y={[-60, 110]}
                items={[
                  { t: "fn", f: npv, from: 0, to: irr, c: F_BL },
                  { t: "fn", f: npv, from: irr, to: 46, c: F_RD },
                  ...[10, 20, 30, 40].map((k) => ({ t: "pt", x: k, y: npv(k) })),
                  { t: "pt", x: irr, y: 0 },
                  { t: "vl", x: 10, y0: 0, y1: npv(10) },
                  { t: "vl", x: 20, y0: 0, y1: npv(20) },
                  { t: "vl", x: 30, y0: 0, y1: npv(30) },
                  { t: "vl", x: 40, y0: 0, y1: npv(40) },
                  { t: "hl", y: npv(10), x1: 10 },
                  { t: "hl", y: npv(20), x1: 20 },
                  { t: "hl", y: npv(30), x1: 30 },
                  { t: "hl", y: npv(40), x1: 40 },
                  { t: "yt", y: npv(10), s: "+48.7" },
                  { t: "yt", y: npv(20), s: "+10.6" },
                  { t: "yt", y: npv(30), s: "−18.4" },
                  { t: "yt", y: npv(40), s: "−41.1" },
                  { t: "xt", x: 10, s: "10%" },
                  { t: "xt", x: 20, s: "20%" },
                  { t: "xt", x: 30, s: "30%", dy: -5 },
                  { t: "xt", x: 40, s: "40%", dy: -5 },
                  { t: "txt", x: 14, y: 75, s: "NPV > 0 (채택)", c: F_BL, it: true },
                  { t: "txt", x: 30, y: -42, s: "NPV < 0 (기각)", c: F_RD, it: true },
                ]}
              />
              <div style={{ ...F_MATH, fontStyle: "normal", fontSize: 12, color: "#C7C2B4", lineHeight: 2.6 }}>
                {[10, 20, 30, 40].map((k) => (
                  <div key={k}>
                    <Fi>NPV</Fi> = −200 + {[1, 2, 3].map((n) => (
                      <React.Fragment key={n}>
                        {n > 1 && " + "}
                        <FFrac n="100" d={<>(1 + {k}%)<sup>{n}</sup></>} />
                      </React.Fragment>
                    ))}{" "}
                    = {npv(k) >= 0 ? "+" : "−"}
                    {Math.abs(npv(k)).toFixed(1)}
                  </div>
                ))}
              </div>
            </div>
          </FFig>

          <div style={{ ...F_P, marginTop: 12 }}>
            <b>2. 인플레이션하의 순현재가치법</b>
            <br />① 인플레이션(inflation) : 화폐의 가치 또는 구매력 하락으로 인해 물가가 상승하는 현상
            <br />② 실질이자율 : 실질적인 구매력의 증가율(구매력 기준)
            <br />③ 명목이자율 : 화폐량의 증가율(화폐기준)
            <br />④ 현금흐름 : 명목<Fi>CF<sub>t</sub></Fi> = 실질<Fi>CF<sub>t</sub></Fi> × (1 + <Fi>inf</Fi>)<sup><Fi>t</Fi></sup>
            <br />⑤ 이자율 : (1 + 명목<Fi>R</Fi>) = (1 + 실질<Fi>R</Fi>)(1 + <Fi>inf</Fi>) 또는 명목<Fi>R</Fi> ≈ 실질<Fi>R</Fi> + <Fi>inf</Fi> ⬅ 피셔 효과
          </div>
          <div style={F_EQ}>
            ⑥ {fy(<>명목기준<Fi>NPV</Fi></>)} = <FSum /> <FFrac n={<>명목<Fi>CF<sub>t</sub></Fi></>} d={<>(1 + 명목<Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} /> − 투자액 {fy("=")} {fy(<>실질기준<Fi>NPV</Fi></>)} = <FSum /> <FFrac n={<>실질<Fi>CF<sub>t</sub></Fi></>} d={<>(1 + 실질<Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} /> − 투자액
          </div>
          <div style={F_P}>
            ⑦ 감가상각비 절세효과나 운용리스료는 인플레이션율과 무관하게 명목현금흐름의 변화가 없는 것으로 처리해야 함에 주의해야 한다. <span style={F5_RED}>→ 0시점에 결정되어서 변화 없음</span>
            <br />⑧ 실질기준의 잔존가치가 주어진 경우 투자안의 종료시점에서 처분손익이 발생할 수 있으므로 처분손익에 따른 법인세효과를 고려해야 한다.
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-npv" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 내부수익률법 (5-4 ~ 5-7) ---------- */
function FCFLine({ cells, marks = {}, below = {} }) {
  return (
    <div style={{ minWidth: 300 }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cells.length}, 1fr)`, borderTop: "1px solid #8A8F98", marginTop: 8 }}>
        {cells.map((c, i) => (
          <div key={i} style={{ position: "relative", textAlign: "left", paddingTop: 4, ...F_MATH, fontStyle: "normal", fontSize: 12.5 }}>
            <span style={{ position: "absolute", left: 0, top: -6, height: 10, borderLeft: "1px solid #8A8F98" }} />
            <span style={{ marginLeft: -8 }}>{c}</span>
            {marks[i] && <span style={{ color: F_OR, marginLeft: 18 }}>{marks[i]}</span>}
            {below[i] && <div style={{ color: F_OR, fontSize: 12 }}>{below[i]}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Fin5IrrContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const box = (t) => <span style={{ border: `1px solid ${F_BL}`, borderRadius: 8, padding: "2px 10px", display: "inline-block", minWidth: 220 }}>{t}</span>;
  const inv = (k) => 40 * Math.exp(-0.07 * k) - 12;
  const bor = (k) => -(40 * Math.exp(-0.07 * k) - 12);
  const mix = (k) => -0.13 * (k - 6) * (k - 26);
  const indA = (k) => 70 * Math.exp(-0.05 * k) - 30;
  const xA = fRoot(indA, 0, 40);
  const mA = (k) => 90 * Math.exp(-0.085 * k) - 30;
  const mB = (k) => 60 * Math.exp(-0.05 * k) - 20;
  const fis = fRoot((k) => mA(k) - mB(k), 0, 20);
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제3절 내부수익률법")} />

        <ContentBox accent={ACCENT} label="제3절 내부수익률법">
          <div style={F_P}>
            ① 내부수익률(<Fi>IRR</Fi> ; internal rate of return)이란 투자안의 현금흐름을 제외한 나머지 변수(시장이자율 등)와 관계없이 내생적으로 결정되는 수익률을 말하며, {fy("일반적으로 투자안 자체의 연평균 투자수익률을 의미한다.")}
            <br />② {fy(<>현금유입(<Fi>ΔCIF</Fi>)의 현가와 현금유출(<Fi>ΔCOF</Fi>)의 현가를 일치시키는 할인율</>)}
          </div>
          <div style={F_EQ}>
            <FSum bot="t=0" /> <FFrac n={<Fi>ΔCIF</Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup><Fi>t</Fi></sup></>} /> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCOF</Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup><Fi>t</Fi></sup></>} />
          </div>
          <div style={F_P}>③ {fy(<>순현가(<Fi>NPV</Fi>)를 0으로 만드는 할인율</>)}</div>
          <div style={{ ...F_EQ, color: F_RD }}>
            <Fi>NPV</Fi> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCIF</Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup><Fi>t</Fi></sup></>} /> − <FSum bot="t=0" /> <FFrac n={<Fi>ΔCOF</Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup><Fi>t</Fi></sup></>} /> = 0
          </div>
          <FFig title="• 그림 02  내부수익률(IRR)의 계산 사례" minWidth={720}>
            <div style={{ display: "flex", gap: 20, alignItems: "flex-start", fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <div style={{ lineHeight: 2.3 }}>
                {box(<>−100 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +120</>)}
                <div>
                  <span style={{ color: F_BL }}>↳</span> <FFrac n="120" d="100" /> − 1 = 20% ➡ <FFrac n="120" d={<>(1 + <span style={{ color: F_OR }}>20%</span>)</>} /> = 100 ➡ <span style={{ color: F_OR }}><Fi>IRR</Fi> = 20%</span>
                </div>
                {box(<>−100 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +20 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +20 &nbsp;&nbsp;&nbsp;&nbsp; ⋯</>)}
                <div>
                  <span style={{ color: F_BL }}>↳</span> <FFrac n="20" d="100" /> = 20% ➡ <FFrac n="20" d={<span style={{ color: F_OR }}>20%</span>} /> = 100 ➡ <span style={{ color: F_OR }}><Fi>IRR</Fi> = 20%</span>
                </div>
                {box(<>−458 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +300 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +300</>)}
                <div>
                  <span style={{ color: F_BL }}>↳</span> <FFrac n="300" d={<>(1 + <Fi>R</Fi>)<sup>1</sup></>} /> + <FFrac n="300" d={<>(1 + <Fi>R</Fi>)<sup>2</sup></>} /> = 458 ➡ <FFrac n="300" d={<>(1 + <span style={{ color: F_OR }}><Fi>R</Fi></span>)<sup>1</sup></>} /> + <FFrac n="300" d={<>(1 + <span style={{ color: F_OR }}><Fi>R</Fi></span>)<sup>2</sup></>} /> − 458 = 0 <span style={{ color: F_OR }}>(<Fi>NPV</Fi> = 0)</span>
                </div>
              </div>
              <div>
                <div style={{ border: `1px solid ${F_GR}`, borderRadius: 8, padding: "6px 12px", lineHeight: 2.6, whiteSpace: "nowrap" }}>
                  {[
                    ["10%", "1.1", "521 > 458"],
                    ["20%", "1.2", "458 = 458"],
                    ["30%", "1.3", "408 < 458"],
                  ].map(([r, d, v], i) => (
                    <div key={i}>
                      <Fi>R</Fi> = {r} ➡ <FFrac n="300" d={d} /> + <FFrac n="300" d={<>{d}<sup>2</sup></>} /> = {v} {i === 1 && <span style={{ color: F_OR }}><Fi>IRR</Fi></span>}
                    </div>
                  ))}
                </div>
                <div style={{ color: F_GR, textAlign: "center", marginTop: 4 }}>↑ 시행착오법으로 <Fi>IRR</Fi> 계산</div>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 투자안의 평가기준">
          <div style={F_P}>
            <b>(1) 순현가법과의 차이</b>
            <br />① 순현가(<Fi>NPV</Fi>)법은 투자안을 절대적 수준의 화폐금액기준으로 평가하는 반면 내부수익률(<Fi>IRR</Fi>)법은 투자안을 상대적 수준의 수익률 기준으로 평가한다.
            <br />② {fy("순현가(NPV)법은 절대적 투자액을 고려하여 투자규모의 차이를 반영하는 반면 내부수익률(IRR)법은 투자규모의 차이를 무시하고 투자금액 1원당의 수익성을 측정하는 방법이다.")}
            <br />③ {fy("투자수익률의 의미를 갖는 내부수익률이 투자안에 적용될 할인율인 자본비용보다 크다는 것은 NPV가 0보다 큼을 의미한다")}.
            <br />
            <b>(2) 투자안의 채택</b>
            <br />① 독립적 투자안 : <Fi>IRR</Fi> &gt; <Fi>k</Fi>인 투자안 채택
            <br />② 상호 배타적 투자안 : <Fi>IRR</Fi>이 가장 큰 투자안 채택
            <br />
            <b>(3) 순현가곡선</b>
            <br />① 순현가곡선에서 <Fi>NPV</Fi>가 0이 되는 할인율은 곡선의 <Fi>x</Fi>절편이므로, {fy("순현가곡선의 x절편값이 내부수익률이다")}.
          </div>
          <FFig title="• 그림 03  내부수익률법의 투자안 평가" minWidth={640}>
            <FGRow>
              <div style={{ display: "inline-block", textAlign: "center" }}>
                <FPlot
                  w={290}
                  h={210}
                  x={[0, 40]}
                  y={[-30, 45]}
                  items={[
                    { t: "fn", f: indA, from: 3, to: 36, c: F_BL },
                    { t: "pt", x: xA, y: 0 },
                    { t: "vl", x: xA, y0: -30, y1: 45 },
                    { t: "txt", x: xA + 1, y: 4, s: "IRR", it: true },
                    { t: "txt", x: xA - 9, y: -14, s: "IRR > k", it: true, a: "middle" },
                    { t: "txt", x: xA - 9, y: -21, s: "NPV > 0", it: true, a: "middle" },
                    { t: "txt", x: xA - 9, y: -28, s: "(채택)", a: "middle" },
                    { t: "txt", x: xA + 9, y: -14, s: "IRR < k", it: true, a: "middle" },
                    { t: "txt", x: xA + 9, y: -21, s: "NPV < 0", it: true, a: "middle" },
                    { t: "txt", x: xA + 9, y: -28, s: "(기각)", a: "middle" },
                  ]}
                />
                <div style={{ fontSize: 12, color: "#C7C2B4" }}>(a) 독립적 투자안</div>
              </div>
              <div style={{ display: "inline-block", textAlign: "center" }}>
                <FPlot
                  w={320}
                  h={210}
                  x={[0, 40]}
                  y={[-30, 65]}
                  items={[
                    { t: "fn", f: mA, from: 0, to: 30, c: F_BL },
                    { t: "fn", f: mB, from: 0, to: 40, c: F_GR },
                    { t: "pt", x: fis, y: mA(fis) },
                    { t: "pt", x: fRoot(mA, 0, 40), y: 0 },
                    { t: "pt", x: fRoot(mB, 0, 40), y: 0 },
                    { t: "vl", x: fis, y0: -30, y1: 65 },
                    { t: "vl", x: fis - 3, y0: 0, y1: 62, c: CRITICAL_COLOR, dash: "4 3" },
                    { t: "vl", x: fis + 3.5, y0: 0, y1: 62, c: CRITICAL_COLOR, dash: "4 3" },
                    { t: "txt", x: 21, y: 22, s: "IRRA < IRRB", it: true, a: "middle" },
                    { t: "txt", x: 21, y: 14, s: "(B채택)", a: "middle" },
                    { t: "txt", x: 30.5, y: -14, s: "A", c: F_BL, it: true },
                    { t: "txt", x: 38, y: -9, s: "B", c: F_GR, it: true },
                    { t: "txt", x: fis - 1, y: -16, s: "NPVA > NPVB", it: true, a: "end", size: 10 },
                    { t: "txt", x: fis - 1, y: -24, s: "(A채택)", a: "end", size: 10 },
                    { t: "txt", x: fis + 1, y: -16, s: "NPVA < NPVB", it: true, size: 10 },
                    { t: "txt", x: fis + 1, y: -24, s: "(B채택)", size: 10 },
                  ]}
                />
                <div style={{ fontSize: 12, color: "#C7C2B4" }}>(b) 상호배타적 투자안</div>
              </div>
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 현금흐름의 유형과 내부수익률의 의미">
          <table style={F_TBL}>
            <thead>
              <tr>
                <th style={F_YTH} />
                <th style={F_YTH}>투자안 채택(<Fi>NPV</Fi> &gt; 0)</th>
                <th style={F_YTH}>투자안 기각(<Fi>NPV</Fi> &lt; 0)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["투자형 현금흐름", "IRR > k", "IRR < k"],
                ["차입형 현금흐름", "IRR < k", "IRR > k"],
                ["혼합형 현금흐름", "진정한 IRR > k", "진정한 IRR < k"],
              ].map((r, i) => (
                <tr key={i}>
                  <td style={F_TDC}>{r[0]}</td>
                  <td style={{ ...F_TDC, ...F_MATH }}>{r[1]}</td>
                  <td style={{ ...F_TDC, ...F_MATH }}>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <FFig title="• 그림 04  현금흐름의 유형과 순현가곡선" minWidth={640}>
            {[
              ["(a) 투자형 현금흐름", ["−CF", "+CF", "+CF", "+CF"], { 0: "①" }, { 1: <><Fi>IRR</Fi> 1개</> }, inv, [{ t: "txt", x: 8, y: 22, s: "(투자수익률)", c: F_OR }, { t: "txt", x: 1, y: -8, s: "IRR > k", it: true, size: 10 }, { t: "txt", x: 1, y: -14, s: "NPV > 0 (채택)", size: 10 }]],
              ["(b) 차입형 현금흐름", ["+CF", "−CF", "−CF", "−CF"], { 0: "①" }, { 1: <><Fi>IRR</Fi> 1개</> }, bor, [{ t: "txt", x: 2, y: 22, s: "(차입이자율)", c: F_OR }, { t: "txt", x: 19, y: -8, s: "IRR < k", it: true, size: 10 }, { t: "txt", x: 19, y: -14, s: "NPV > 0 (채택)", size: 10 }]],
              ["(c) 혼합형 현금흐름", ["−CF", "+CF", "+CF", "−CF"], { 0: "①", 2: "②" }, { 3: <><Fi>IRR</Fi> 2개</> }, mix, [{ t: "txt", x: 16, y: -6, s: "(경제적의미없음)", c: F_OR, a: "middle" }, { t: "txt", x: 7, y: 3, s: "IRR₁", it: true, size: 10 }, { t: "txt", x: 27, y: 3, s: "IRR₂", it: true, size: 10 }]],
            ].map(([t, cells, marks, below, f, extra], i) => {
              const r = i < 2 ? [{ t: "pt", x: fRoot(f, 0, 30), y: 0 }, { t: "vl", x: fRoot(f, 0, 30), y0: -25, y1: 0 }] : [{ t: "pt", x: 6, y: 0 }, { t: "pt", x: 26, y: 0 }];
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 6 }}>
                  <div style={{ flex: 1, fontSize: 12.5, color: "#C7C2B4" }}>
                    {t}
                    {i === 2 && <div style={F5_RED}>↳ 진정한 IRR을 통해서 해결 가능</div>}
                    <div style={{ paddingLeft: 14, paddingTop: 10 }}>
                      <FCFLine cells={cells} marks={marks} below={below} />
                    </div>
                  </div>
                  <FPlot w={250} h={150} x={[0, 32]} y={[-25, 28]} items={[{ t: "fn", f, from: i === 2 ? 4 : 1, to: i === 2 ? 28 : 30, c: F_BL }, ...r, ...extra]} />
                </div>
              );
            })}
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 내부수익률의 암묵적 가정과 가정의 수정">
          <div style={F_P}>① {fy("순현재가치(NPV)법은 내용연수 종료전에 발생하는 현금유입에 대해 자본비용(시장이자율)로 재투자함을 가정한다")}.</div>
          <div style={F_EQ}>
            <Fi>NPV</Fi> = − <Fi>IC</Fi> + <FFrac n={<Fi>CF₁</Fi>} d="(1 + k)¹" /> + <FFrac n={<Fi>CF₂</Fi>} d="(1 + k)²" /> + ⋯ + <FFrac n={<Fi>CFₙ</Fi>} d="(1 + k)ⁿ" />
            <br />➡ <Fi>IC</Fi> + <Fi>NPV</Fi> = <FFrac n={<Fi>CF₁</Fi>} d="(1 + k)¹" /> + <FFrac n={<Fi>CF₂</Fi>} d="(1 + k)²" /> + ⋯ + <FFrac n={<Fi>CFₙ</Fi>} d="(1 + k)ⁿ" /> ➡ 양변에 × (1 + <Fi>k</Fi>)<sup><Fi>n</Fi></sup>
            <br />➡ (<Fi>IC</Fi> + <Fi>NPV</Fi>) × (1 + <Fi>k</Fi>)<sup><Fi>n</Fi></sup> = <Fi>CF₁</Fi>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi>−1</sup> + <Fi>CF₂</Fi>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi>−2</sup> + ⋯ + <Fi>CFₙ</Fi>
          </div>
          <div style={F_P}>② {fy("내부수익률(IRR)법은 내용연수 종료전에 발생하는 현금유입에 대해 내부수익률로 재투자함을 가정한다")}.</div>
          <div style={F_EQ}>
            <Fi>IC</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<>(1 + <Fi>IRR</Fi>)¹</>} /> + <FFrac n={<Fi>CF₂</Fi>} d={<>(1 + <Fi>IRR</Fi>)²</>} /> + ⋯ + <FFrac n={<Fi>CFₙ</Fi>} d={<>(1 + <Fi>IRR</Fi>)ⁿ</>} /> ➡ 양변에 × (1 + <Fi>IRR</Fi>)<sup><Fi>n</Fi></sup>
            <br />➡ <Fi>IC</Fi>(1 + <Fi>IRR</Fi>)<sup><Fi>n</Fi></sup> = <Fi>CF₁</Fi>(1 + <Fi>IRR</Fi>)<sup><Fi>n</Fi>−1</sup> + <Fi>CF₂</Fi>(1 + <Fi>IRR</Fi>)<sup><Fi>n</Fi>−2</sup> + ⋯ + <Fi>CFₙ</Fi>
          </div>
          <div style={F_P}>
            ③ 내부수익률법은 투자로 인해 유입되는 현금흐름을 내부수익률로 재투자한다는 가정을 하는데 이는 자본비용으로 재투자한다고 가정하는 순현재가치법에 비해 낙관적인 가정이라는 비판을 받는다.
            <br />④ {fy("수정내부수익률법(MIRR ; modified IRR) : 재투자수익률을 자본비용으로 가정하고 구한 내부수익률")}
          </div>
          <div style={F_EQ}>
            <Fi>IC</Fi>(1 + <Fi>MIRR</Fi>)<sup><Fi>n</Fi></sup> = <Fi>CF₁</Fi>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi>−1</sup> + <Fi>CF₂</Fi>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi>−2</sup> + ⋯ + <Fi>CFₙ</Fi>
            <br />➡ 이때 <Fi>k</Fi> &lt; <Fi>IRR</Fi> 이면 <Fi>MIRR</Fi> &lt; <Fi>IRR</Fi>
          </div>
          <div style={F_P}>⑤ 투자규모가 동일하다면 수정내부수익률(<Fi>MIRR</Fi>)법과 순현재가치(<Fi>NPV</Fi>)법의 의사결정이 동일하다. 반면 내부수익률(<Fi>IRR</Fi>)법과 순현재가치(<Fi>NPV</Fi>)법은 투자규모가 동일하더라도 재투자 가정의 차이로 인해 의사결정이 다를 수 있다.</div>
          <table style={{ ...F_TBL, marginTop: 8, color: CONNECTOR_COLOR }}>
            <thead>
              <tr>
                {["", "규모차이", "재투자 가정", "결과", "판단"].map((h, i) => (
                  <th key={i} style={{ ...F_TH, color: CONNECTOR_COLOR }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["NPV", "고려", "k", "절대적", "NPV > 0"],
                ["IRR", "무시", "IRR", "상대적", "IRR > k"],
                ["MIRR", "무시", "k", "상대적", "MIRR > k"],
              ].map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} style={{ ...F_TDC, color: CONNECTOR_COLOR, ...(j === 0 || j === 2 || j === 4 ? F_MATH : {}) }}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-irr" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 순현재가치법과 내부수익률법의 비교 (5-8 ~ 5-9) ---------- */
function Fin5CompareContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const A = (k) => 95 * Math.exp(-0.075 * k) - 32;
  const B = (k) => 70 * Math.exp(-0.045 * k) - 28;
  const irrB = fRoot(B, 0, 40);
  const C = (k) => 200 * (Math.exp(-0.1 * k) - Math.exp(-0.1 * irrB));
  const fis = fRoot((k) => A(k) - B(k), 0, 20);
  const sb = (t) => <sub style={{ fontStyle: "normal" }}>{t}</sub>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow={F5_EYE}
          title={
            <>
              <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★</span> 제4절 순현재가치법과 내부수익률법의 비교 <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★</span>
            </>
          }
        />

        <ContentBox accent={ACCENT} label="제4절 순현재가치법과 내부수익률법의 비교">
          <div style={F_P}>
            ① 순현재가치법과 내부수익률법은 독립적인 투자안의 경우 의사결정이 일치한다.
            <br />② 순현재가치법과 내부수익률법은 투자규모의 차이를 무시하는 점과 재투자수익률에 대한 가정차이로 인해 상호배타적 투자안의 선택에 있어 서로 다른 의사결정을 할 수 있다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 상호배타적 투자안의 의사결정">
          <div style={F_P}>
            ① 순현재가치법은 자본비용을 재투자수익률로 가정하며, 결과를 절대적인 수준(금액기준)으로 측정한다.
            <br />② 내부수익률법은 내부수익률을 재투자수익률로 가정하며, 결과를 상대적인 수준(비율기준)으로 측정한다.
            <br />③ {fy(<>피셔수익률(Fisher's rate) : 두 투자안의 <Fi>NPV</Fi>가 같게 나오는 자본비용의 수준</>)}
            <br />④ 상호 배타적 투자안 {"{"} 자본비용 &gt; 피셔수익률 ➡ 의사결정 일치 / 자본비용 &lt; 피셔수익률 ➡ 의사결정 불일치 {"}"}
            <br />⑤ 증분내부수익률(<Fi>IIRR</Fi> ; incremental IRR) : {fy("상호 배타적인 두 투자안의 경우 어느 하나를 선택하면 다른 투자안을 자동적으로 포기하는 차액현금흐름을 이용한 내부수익률로 피셔수익률과 일치한다")}.
          </div>
          <div style={F_EQ}>
            <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("At")} − <Fi>CF</Fi>{sb("Bt")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> = <Fi>ΔIC</Fi>{sb("A")} − <Fi>ΔIC</Fi>{sb("B")}
            <br />➡ <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("At")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> − <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("Bt")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> = <Fi>ΔIC</Fi>{sb("A")} − <Fi>ΔIC</Fi>{sb("B")}
            <br />➡ <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("At")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> − <Fi>ΔIC</Fi>{sb("A")} = <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("Bt")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> − <Fi>ΔIC</Fi>{sb("B")}
            <br />➡ <Fi>NPV</Fi>{sb("A")} = <Fi>NPV</Fi>{sb("B")}
          </div>
          <div style={F_P}>⑥ 증분내부수익률법에 의한 의사결정은 순현재가치법의 의사결정과 일치한다.</div>
          <div style={{ ...F_EQ, lineHeight: 2 }}>
            <Fi>IIRR</Fi>{sb("A−B")} &gt; <Fi>k</Fi> ➡ <Fi>NPV</Fi>{sb("A−B")} &gt; 0 ➡ <Fi>NPV</Fi>{sb("A")} − <Fi>NPV</Fi>{sb("B")} &gt; 0 ➡ <Fi>A</Fi>선택
            <br />
            <Fi>IIRR</Fi>{sb("A−B")} = <Fi>k</Fi> ➡ <Fi>NPV</Fi>{sb("A−B")} = 0 ➡ <Fi>NPV</Fi>{sb("A")} − <Fi>NPV</Fi>{sb("B")} = 0 ➡ 무차별
            <br />
            <Fi>IIRR</Fi>{sb("A−B")} &lt; <Fi>k</Fi> ➡ <Fi>NPV</Fi>{sb("A−B")} &lt; 0 ➡ <Fi>NPV</Fi>{sb("A")} − <Fi>NPV</Fi>{sb("B")} &lt; 0 ➡ <Fi>B</Fi>선택
          </div>
          <FFig title="• 그림 05  상호배타적 투자안과 순현가곡선의 기울기" minWidth={700}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div>
                <FPlot
                  w={380}
                  h={240}
                  x={[0, 40]}
                  y={[-30, 70]}
                  items={[
                    { t: "fn", f: A, from: 0, to: 34, c: F_BL },
                    { t: "fn", f: B, from: 0, to: 40, c: F_GR },
                    { t: "fn", f: C, from: 9, to: 36, c: F_RD },
                    { t: "vl", x: fis, y0: -30, y1: 70 },
                    { t: "pt", x: fis, y: A(fis) },
                    { t: "pt", x: fis, y: 0 },
                    { t: "pt", x: fRoot(A, 0, 40), y: 0 },
                    { t: "pt", x: irrB, y: 0 },
                    { t: "txt", x: fis + 0.9, y: A(fis) + 5, s: "NPVA = NPVB", it: true, c: "#EDE7D9", bg: HL_BLUE },
                    { t: "txt", x: fis - 0.6, y: -7, s: "피셔R", a: "end", c: "#EDE7D9", bg: HL_BLUE },
                    { t: "ar", from: [fis + 6, A(fis) + 1], to: [fis + 0.6, 3], c: CONNECTOR_COLOR },
                    { t: "txt", x: fRoot(A, 0, 40), y: -7, s: "IRRA", it: true, a: "middle" },
                    { t: "txt", x: irrB, y: 5, s: "IRRB = IRRC", it: true },
                    { t: "txt", x: 34.5, y: -24, s: "A", c: F_BL, it: true },
                    { t: "txt", x: 38, y: -10, s: "B", c: F_GR, it: true },
                    { t: "txt", x: 36.5, y: -17, s: "C", c: F_RD, it: true },
                  ]}
                />
                <table style={{ ...F_TBL, width: 330, marginLeft: 36, fontSize: 12 }}>
                  <tbody>
                    <tr>
                      <td style={F_TDC}>의사결정 불일치</td>
                      <td style={F_TDC}>의사결정 일치</td>
                    </tr>
                    <tr>
                      <td style={F_TDC}>
                        <Fi>NPV</Fi>법 : <span style={{ color: F_BL }}>A</span>채택
                        <br />
                        <Fi>IRR</Fi>법 : <span style={{ color: F_GR }}>B</span>채택
                      </td>
                      <td style={F_TDC}>
                        <Fi>NPV</Fi>법 : <span style={{ color: F_GR }}>B</span>채택
                        <br />
                        <Fi>IRR</Fi>법 : <span style={{ color: F_GR }}>B</span>채택
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={{ flex: 1 }}>
                <table style={{ ...F_TBL, fontSize: 12 }}>
                  <thead>
                    <tr>
                      <th style={F_TH} />
                      <th style={F_TH}>기울기大 (<Fi>A</Fi>)</th>
                      <th style={F_TH}>기울기小 (<Fi>B</Fi>)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["현금흐름", "후기 집중CF", "초기 집중CF"],
                      ["투자규모", "큰 투자규모", "작은 투자규모"],
                      ["내용연수", "긴 내용연수", "짧은 내용연수"],
                    ].map((r, i) => (
                      <tr key={i}>
                        {r.map((c, j) => (
                          <td key={j} style={F_TDC}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ marginTop: 14 }}>
                  <FMe>
* 배타적인 투자안이라고 해서 항상 피셔수익률이 존재하는 것은 아니다.
                  </FMe>
                </div>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 순현재가치법의 비교우위">
          <div style={F_P}>
            상호 배타적인 투자안의 의사결정에 있어 두 방법의 의사결정이 다르다면 순현재가치법에 따라 의사결정하는 것이 타당하다.
            <br />① 자본비용 또는 시장이자율로 재투자하는 재투자수익률 가정의 합리성
            <br />② 현금흐름 양상에 따라 내부수익률이 존재하지 않을 가능성 ➡ 내부수익률법 적용 불가능
            <br />③ 순현재가치가 0보다 클 때 투자안을 채택하는 평가기준의 일관성
            <br />④ 각 투자안의 순현재가치를 합산하여 계산할 수 있는 가치가산성
            <br />⑤ 순현재가치 계산시 상이한 기간별 이자율을 적용가능
            <br />⑥ 기업가치 극대화 목표와 일치
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-compare" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제5절 회수기간법 · 제6절 회계적이익률법 · 제7절 수익성지수법 (5-10 ~ 5-12) ---------- */
function Fin5OtherContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제5절 ~ 제7절 회수기간법 · 회계적이익률법 · 수익성지수법")} />

        <ContentBox accent={ACCENT} label="제5절 회수기간법">
          <div style={F_P}>
            ① 회수기간법(Payback period method) : 최초의 투자액을 회수하는 데에 소요되는 기간을 계산하고 회수기간을 중심으로 투자안을 평가하는 방법
            <br />② 회수기간 : 투자안의 연간 순현금유입액으로 순투자액을 회수하는 데 소요되는 기간
            <br />③ 독립적 투자안 : 투자안의 회수기간 &lt; 목표 회수기간 ➡ 채택
            <br />④ 상호 배타적 투자안 : 회수기간이 가장 짧은 투자안 선택
            <br />
            <b>1. 회수기간법의 장점</b>
            <br />① 계산이 간편하고 이해하기 쉽다.
            <br />② 기업의 유동성을 고려하여 투자안의 위험을 확인할 수 있다.
            <br />③ 현금흐름의 불확실성 고려시 회수기간이 긴 투자안이 더 위험할 수 있다.
            <br />
            <b>2. 회수기간법의 단점</b>
            <br />① 회수기간 내의 현금흐름만 고려할 뿐 회수기간 이후의 현금흐름 무시한다.
            <br />② 수익성 있는 장기적 투자안이 기각될 가능성이 높다.
            <br />③ 화폐의 시간가치 무시 ➡ 할인회수기간법으로 보완
            <br />④ 목표회수기간 선정이 자의적이다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제6절 회계적이익률법">
          <div style={F_P}>
            ① 회계적이익률법(Accounting rate of return method) : 회계적 이익률을 기준으로 투자안을 평가하는 기법
            <br />② 독립적 투자안 : 투자안의 회계적이익률 &gt; 목표 회계적이익률 ➡ 채택
            <br />③ 상호 배타적 투자안 : 회계적이익률이 가장 큰 투자안 채택
          </div>
          <div style={F_EQ}>
            ④ 회계적이익률 = <FFrac n="연평균순이익" d="평균투자액" />
            <br />• 연평균순이익 = <FFrac n={<><FSum top="내용연수" bot="t=1" />순이익<sub>t</sub></>} d="내용연수" /> = <FFrac n="내용연수 동안의 순이익의 합계" d="내용연수" />
            <br />• 평균투자액 = <FFrac n={<><FSum top="내용연수" bot="t=0" />장부가액<sub>t</sub></>} d="내용연수 + 1" /> = <FFrac n="각 시점 장부가액의 합계" d="내용연수 + 1" /> = <FFrac n="최초투자액 + 추정잔존가치" d="2" /> (정액법 감가상각시)
          </div>
          <div style={F_P}>
            <b>1. 회계적이익률법의 장점</b>
            <br />① 계산이 간단하여 쉽다.
            <br />② 회계적이익에 따른 수익성 고려한다.
            <br />③ 회계자료를 사용하므로 정보의 이용가능성이 높다.
            <br />
            <b>2. 회계적이익률법의 단점</b>
            <br />① 화폐의 시간가치를 무시한다.
            <br />② 목표회계적이익률 선정이 자의적이다.
            <br />③ 현금흐름을 이용하지 않아 진정한 수익률과 차이가 발생할 수 있다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제7절 수익성지수법">
          <div style={F_P}>
            ① {fy("수익성지수(PI ; profitability index)는 현금유입액의 현재가치를 현금유출액의 현재가치로 나눈 값이다. 투자금액 1원당 수익성을 나타내는 상대적 지표로 자금조달에 제한이 있는 경우 자금의 효율적인 사용을 가능하게 하는 방법이다")}.
          </div>
          <div style={F_EQ}>
            ② <Fi>PI</Fi> = <FFrac n={<><FSum bot="t=0" /><FFrac n={<Fi>ΔCIF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /></>} d={<><FSum bot="t=0" /><FFrac n={<Fi>ΔCOF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /></>} /> = <FFrac n={<Fi>NPV</Fi>} d={<><FSum bot="t=0" /><FFrac n={<Fi>ΔCOF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /></>} /> + 1
            <br />
            <span style={{ paddingLeft: 26 }}>
              = <FFrac n={<><Fi>PV</Fi>(현금유입)</>} d={<><Fi>PV</Fi>(현금유출)</>} /> = <FFrac n={<Fi>NPV</Fi>} d={<><Fi>PV</Fi>(현금유출)</>} /> + 1
            </span>
          </div>
          <div style={F_P}>
            ③ 독립적 투자안 : <Fi>PI</Fi> &gt; 1인 투자안 채택
            <br />
            &nbsp;&nbsp;• 다수의 독립적인 투자안이 존재하는 경우 자금 제약하에 우선순위 결정에 사용
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;➡ 부분투자 가능 : 수익성지수가 큰 것부터 선택
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;➡ 부분투자 불가능 : 투자가능 조합 중 가중평균수익성지수(<Fi>WAPI</Fi>)가 큰 조합을 선택
            <br />④ 상호 배타적 투자안 : <Fi>PI</Fi>가 가장 큰 투자안 채택
            <br />
            &nbsp;&nbsp;• 동일한 투자규모 : <Fi>NPV</Fi>법과 같은 결과
            <br />
            &nbsp;&nbsp;• 상이한 투자규모 : <Fi>NPV</Fi>법과 다른 결과 가능(절대적 지표와 상대적 지표의 차이)
            <br />
            &nbsp;&nbsp;• 중복투자 가능(규모차이 무시가능) : <Fi>NPV</Fi>법과 같은 결과
            <br />
            &nbsp;&nbsp;• 자금 전부를 사용하지 못하는 경우 남은 여유자금은 자본비용으로 재투자함을 가정. 자본비용으로 재투자를 하는 경우 <Fi>NPV</Fi> = 0
          </div>
          <table style={{ ...F_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={F_YTH}>의사결정</th>
                <th style={F_YTH}>
                  <Fi>NPV</Fi> = <Fi>PV</Fi>(현금유입) − <Fi>PV</Fi>(현금유출)
                </th>
                <th style={F_YTH}>
                  <Fi>PI</Fi> = <FFrac n={<><Fi>PV</Fi>(현금유입)</>} d={<><Fi>PV</Fi>(현금유출)</>} />
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["채택", "NPV > 0", "PI > 1"],
                ["무차별", "NPV = 0", "PI = 1"],
                ["기각", "NPV < 0", "PI < 1"],
              ].map((r, i) => (
                <tr key={i}>
                  <td style={F_TDC}>{r[0]}</td>
                  <td style={{ ...F_TDC, ...F_MATH }}>{r[1]}</td>
                  <td style={{ ...F_TDC, ...F_MATH }}>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ ...F_P, marginTop: 8 }}>
            <b>1. 수익성지수법의 장점</b>
            <br />① 투자안의 수익성 및 효율성에 관한 자료를 제공한다.
            <br />
            <b>2. 수익성지수법의 단점</b>
            <br />① 투자규모를 무시한다.
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-other" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제8절 반복투자안의 평가 (5-12 ~ 5-14) ---------- */
function Fin5RepeatContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sb = (t) => <sub style={{ fontStyle: "normal" }}>{t}</sub>;
  const orArrow = (n, t) => (
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
      <span style={{ width: 196 }} />
      <span style={{ color: F_OR }}>{n}</span>
      <span style={{ color: F_OR, letterSpacing: -1 }}>┈┈┈┈┈┈┈┈┈┈▶</span>
      <span>{t}</span>
    </div>
  );
  const tblStyle = { ...F_TBL, width: "auto", minWidth: 420, fontSize: 12.5 };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제8절 반복투자안의 평가")} />

        <ContentBox accent={ACCENT} label="제8절 반복투자안의 평가">
          <FFig title="• 그림 06  반복투자안의 평가" minWidth={620}>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <div style={{ width: 400, marginLeft: 20 }}>
                <FCFLine cells={["0", "2", "4"]} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
                <Fi>A</Fi> <span style={{ letterSpacing: -1 }}>──────────────────────────────▶</span>
              </div>
              <div style={{ paddingLeft: 170 }}>
                <Fi>NPV</Fi>
                {sb("A")} = 50
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                <Fi>B</Fi> <span style={{ letterSpacing: -1 }}>──────────────▶</span>
                <span style={{ color: F_OR }}>①</span>
                <span style={{ color: F_OR, letterSpacing: -1 }}>┈┈┈┈┈┈┈┈┈┈▶</span>
                <span>
                  <Fi>k</Fi>로 재투자 또는 반복투자 불가능
                </span>
              </div>
              <div style={{ paddingLeft: 60 }}>
                <Fi>NPV</Fi>
                {sb("B")} = 26
              </div>
              {orArrow("②", <><Fi>C</Fi> 후속투자 &nbsp;&nbsp;&nbsp; <Fi>NPV</Fi>{sb("C")} = 25</>)}
              {orArrow("③", <><Fi>B</Fi> 반복투자 &nbsp;&nbsp;&nbsp; <Fi>NPV</Fi>{sb("B")} = 26</>)}
              <div style={{ marginLeft: 420, marginTop: 6, color: F_GR, borderLeft: `1px solid ${F_GR}`, paddingLeft: 8, lineHeight: 1.7 }}>
                최소공배수법
                <br />
                무한반복<Fi>NPV</Fi>법
                <br />
                연간균등가치법(<Fi>AEV</Fi>)
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 반복투자가 불가능한 경우">
          <div style={F_P}>
            상호 배타적인 투자안의 내용연수 종료 후 동일한 투자안을 반복하는 것이 불가능한 경우이거나, 자본비용으로 재투자가 가능한 경우에는 두 투자안의 <Fi>NPV</Fi>가 큰 투자안을 채택한다.
          </div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 후속투자기회의 존재">
          <div style={F_P}>상호 배타적인 투자안의 내용연수 종료 후 후속투자안이 존재하는 경우 후속투자안의 순현재가치도 고려하여 <Fi>NPV</Fi>가 큰 투자안을 채택한다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 반복투자가능한 경우">
          <div style={F_P}>
            <b>(1) 최소공배수법</b>
            <br />
            투자안의 최소공배수 기간까지 반복투자한 경우의 <Fi>NPV</Fi>를 비교하는 방법
            <br />
            <b>(2) 무한반복(NPV)법</b>
            <br />
            투자안을 무한히 반복투자한 경우의 <Fi>NPV</Fi>를 비교하는 방법
          </div>
          <div style={F_EQ}>
            <Fi>NPV</Fi>
            {sb("(∞)")} = <FUnder cap={<FMe>↑ 0시점</FMe>}><Fi>NPV</Fi></FUnder> + <FFrac n={<Fi>NPV</Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi></sup> − 1</>} />
          </div>
          <div style={F_P}>
            <b>(3) 연간균등가치(AEV)법</b>
            <br />
            투자안에서 발생하는 현금흐름을 일정한 현금흐름이 유입되는 형태로 바꿔 투자안을 비교하는 방법
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
            <div style={{ ...F_EQ, flex: "1 1 300px" }}>
              <Fi>AEV</Fi> = <FFrac n={<Fi>NPV</Fi>} d={<><Fi>PVIFA</Fi>(<Fi>k</Fi>, <Fi>n</Fi>)</>} /> ➡ <Fi>AEV</Fi> × <Fi>PVIFA</Fi>(<Fi>k</Fi>, <Fi>n</Fi>) = <Fi>NPV</Fi>
              <br />
              <FFrac n={<Fi>AEV</Fi>} d={<Fi>k</Fi>} /> = <Fi>NPV</Fi>
              {sb("(∞)")}
            </div>
            <div style={{ color: CONNECTOR_COLOR, fontSize: 12, ...F_MATH, fontStyle: "normal", width: 300 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", textAlign: "center" }}>
                <span>0</span>
                <span>1</span>
                <span>2</span>
                <span>− IC</span>
                <span>+ CF</span>
                <span>+ CF</span>
              </div>
              <div style={{ borderTop: `1px solid ${CONNECTOR_COLOR}`, margin: "4px 0" }} />
              <div style={{ paddingLeft: 30 }}>↓</div>
              <div style={{ paddingLeft: 22 }}>NPV</div>
              <div style={{ paddingLeft: 30 }}>
                └──────▶ <span style={{ marginLeft: 6 }}>+ AEV</span> <span style={{ marginLeft: 40 }}>+ AEV ⋯</span>
              </div>
              <div style={{ color: CRITICAL_COLOR, paddingLeft: 14 }}>NPV∞ &nbsp;◀────────────────</div>
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 원리금균등분할상환과 원금균등분할상환">
          <FFig title="• 그림 07  원리금균등분할상환" minWidth={600}>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <i>ex)</i> 3년 만기, 이자율 10%, 3억원 차입, 원리금균등분할상환 조건
              <FTime ticks={["0", "1", "2", "3"]} lead={20} col={110} rows={[{ name: "", cells: ["+300", "−x", "−x", "−x"] }]} />
              <div style={{ lineHeight: 2.6 }}>
                +300 = <FFrac n="x" d="(1 + 10%)¹" /> + <FFrac n="x" d="(1 + 10%)²" /> + <FFrac n="x" d="(1 + 10%)³" />
                <br />➡ +300 = <Fi>x</Fi> × <Fi>PVIFA</Fi>(10%, 3) = <Fi>x</Fi> × 2.4869
                <br />➡ <Fi>x</Fi> = 120.63
              </div>
              <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                <table style={tblStyle}>
                  <thead>
                    <tr>
                      {["시점", "원리금균등상환액", "액면상환액", "이자상환액", "잔액"].map((h) => (
                        <th key={h} style={F_YTH}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["0", "", "", "", "300"],
                      ["1", "120.63", "90.63", "30", "209.37"],
                      ["2", "120.63", "99.7", "20.93", "109.67"],
                      ["3", "120.63", "109.67", "10.96", "0"],
                    ].map((r, i) => (
                      <tr key={i}>
                        {r.map((c, j) => (
                          <td key={j} style={F_TDC}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <svg width="120" height="80">
                  {[0, 1, 2].map((i) => (
                    <rect key={i} x="2" y={2 + i * 25} width="116" height="25" fill="none" stroke={F_OR} />
                  ))}
                  <line x1="45" y1="2" x2="100" y2="77" stroke={F_OR} />
                </svg>
              </div>
            </div>
          </FFig>
          <FFig title="• 그림 08  원금균등분할상환" minWidth={600}>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <i>ex)</i> 3년 만기, 이자율 10%, 3억원 차입, 원금균등분할상환 조건
              <FTime
                ticks={["0", "1", "2", "3"]}
                lead={20}
                col={110}
                rows={[
                  { name: "", cells: ["+300", "−100", "−100", "−100"] },
                  { name: "", cells: ["", "−30", "−20", "−10"] },
                ]}
                below={<span style={{ color: F_OR, marginLeft: 380 }}>➡ 연속상환사채</span>}
              />
              <div style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 6 }}>
                <table style={tblStyle}>
                  <thead>
                    <tr>
                      {["시점", "원금균등상환액", "이자상환액", "잔액"].map((h) => (
                        <th key={h} style={F_YTH}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["0", "", "", "300"],
                      ["1", "100", "30", "200"],
                      ["2", "100", "20", "100"],
                      ["3", "100", "10", "0"],
                    ].map((r, i) => (
                      <tr key={i}>
                        {r.map((c, j) => (
                          <td key={j} style={F_TDC}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <svg width="180" height="80">
                  {[0, 1, 2].map((i) => (
                    <g key={i}>
                      <rect x="2" y={2 + i * 25} width="100" height="25" fill="none" stroke={F_OR} />
                      <rect x="102" y={2 + i * 25} width={66 - i * 15} height="25" fill="none" stroke={F_OR} />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-repeat" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제9절 손익분기점 (5-15 ~ 5-16) ---------- */
function Fin5BepContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const rd = (t) => <span style={{ color: F_RD }}>{t}</span>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제9절 손익분기점")} />

        <ContentBox accent={ACCENT} label="제9절 손익분기점">
          <div style={{ ...F_BOX, border: `1px solid ${F_RD}`, display: "grid", gridTemplateColumns: "1fr 1fr", maxWidth: 520 }}>
            <span>• 매출량 : <Fi>Q</Fi></span>
            <span>• 단위당 판매가격 : <Fi>p</Fi></span>
            <span>• 현금지출 고정비 : <Fi>CFC</Fi></span>
            <span>• 단위당 변동비 : <Fi>v</Fi></span>
            <span>• 감가상각비 : <Fi>Dep</Fi></span>
            <span>• 투자금액 : <Fi>IC</Fi></span>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 회계손익분기점">
          <div style={F_P}>① {fy(<>영업이익(<Fi>EBIT</Fi>)이 0이 되는 매출액 또는 매출량</>)}</div>
          <div style={F_EQ}>
            ② <Fi>EBIT</Fi> = (<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi> − <Fi>CFC</Fi> − <Fi>Dep</Fi> = 0
            <br />➡ <Fi>Q</Fi> = <FFrac n={<><Fi>CFC</Fi> + <Fi>Dep</Fi></>} d={<><Fi>p</Fi> − <Fi>v</Fi></>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 현금손익분기점">
          <div style={F_P}>① {fy(<>영업현금흐름(<Fi>OCF</Fi>)이 0이 되는 매출액 또는 매출량</>)}</div>
          <div style={{ ...F_EQ, lineHeight: 2.9 }}>
            ② <Fi>OCF</Fi> = {"{"}<FUnder cap={<FMe>EBIT</FMe>}>(<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi> − <Fi>CFC</Fi> − <Fi>Dep</Fi></FUnder>{"}"}(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> = 0
            <br />➡ <FUnder cap={<FMe>EBITDA</FMe>}>(<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi>(1 − <Fi>t</Fi>) − <Fi>CFC</Fi>(1 − <Fi>t</Fi>)</FUnder> + <Fi>Dep</Fi> × <Fi>t</Fi> = 0
            <br />➡ <Fi>Q</Fi> = <FFrac n={<><Fi>CFC</Fi>(1 − <Fi>t</Fi>) − <Fi>Dep</Fi> × <Fi>t</Fi></>} d={<>(<Fi>p</Fi> − <Fi>v</Fi>)(1 − <Fi>t</Fi>)</>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 재무손익분기점">
          <div style={F_P}>① {fy(<>투자안의 순현가(<Fi>NPV</Fi>)가 0이 되는 매출액 또는 매출량</>)}</div>
          <div style={F_EQ}>
            ② <Fi>NPV</Fi> = [{"{"}(<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi> − <Fi>CFC</Fi> − <Fi>Dep</Fi>{"}"}(1 − <Fi>t</Fi>) + <Fi>Dep</Fi>] × <Fi>PVIFA</Fi> − <Fi>IC</Fi> = 0
            <br />➡ (<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi>(1 − <Fi>t</Fi>) − <Fi>CFC</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> × <Fi>t</Fi> = <FFrac n={<Fi>IC</Fi>} d={<Fi>PVIFA</Fi>} />
            <br />➡ <Fi>Q</Fi> = <FFrac n={<><Fi>CFC</Fi>(1 − <Fi>t</Fi>) − <Fi>Dep</Fi> × <Fi>t</Fi> + <FFrac n={<Fi>IC</Fi>} d={<Fi>PVIFA</Fi>} /></>} d={<>(<Fi>p</Fi> − <Fi>v</Fi>)(1 − <Fi>t</Fi>)</>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 손익분기점의 비교">
          <div style={F_P}>
            ① 손익분기점의 크기 : 현금손익분기점 &lt; 회계손익분기점 &lt; 재무손익분기점
            <br />② 손익분기점의 특성
          </div>
          <div style={F_SCROLL}>
            <table style={{ ...F_TBL, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={F_YTH} />
                  <th style={F_YTH}>현금손익분기점</th>
                  <th style={F_YTH}>회계손익분기점</th>
                  <th style={F_YTH}>재무손익분기점</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["영업이익", <Fi>EBIT &lt; 0</Fi>, rd(<Fi>EBIT = 0</Fi>), <Fi>EBIT &gt; 0</Fi>],
                  [<Fi>NPV</Fi>, <Fi>NPV &lt; 0</Fi>, <Fi>NPV &lt; 0</Fi>, rd(<Fi>NPV = 0</Fi>)],
                  ["영업현금흐름", rd(<Fi>OCF = 0</Fi>), <Fi>OCF = Dep</Fi>, <Fi>OCF &gt; Dep</Fi>],
                  ["회수기간", "전혀 회수 안됨", "회수기간 = 투자안수명", "회수기간 < 투자안수명"],
                  ["내부수익률", <Fi>IRR = −100%</Fi>, <Fi>IRR = 0</Fi>, <><Fi>IRR = k</Fi>(자본비용)</>],
                ].map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} style={F_TDC}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <FFig title="• 그림 09  손익분기점별 현금흐름" minWidth={640}>
            <div style={{ display: "grid", gridTemplateColumns: "80px 80px 90px 1fr 1fr 40px 110px", rowGap: 4, alignItems: "center", fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <span />
              <span />
              <span>0</span>
              <span>1</span>
              <span>2</span>
              <span />
              <span />
              <span />
              <span />
              <div style={{ gridColumn: "3 / span 4", borderTop: "1px solid #8A8F98" }} />
              <span />
              {[
                ["현금", "OCF = 0", ["0", "0"], "IRR = −100%"],
                ["회계", "EBIT = 0", [<Fi>Dep</Fi>, <Fi>Dep</Fi>], "IRR = 0"],
                ["재무", "NPV = 0", [<><Fi>Dep</Fi><div style={{ fontSize: 10.5 }}>+정상수익</div></>, <><Fi>Dep</Fi><div style={{ fontSize: 10.5 }}>+정상수익</div></>], <><Fi>IRR</Fi> = <Fi>k</Fi></>],
              ].map(([n, c, v, irr], i) => (
                <React.Fragment key={i}>
                  {i > 0 && (
                    <>
                      <div style={{ color: F_RD, paddingLeft: 24 }}>∧</div>
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </>
                  )}
                  <div>
                    {n}
                    <Fi>BEP</Fi>
                  </div>
                  <div style={{ color: F_BL }}>
                    <Fi>{c}</Fi>
                  </div>
                  <div>−투자</div>
                  <div>{v[0]}</div>
                  <div>{v[1]}</div>
                  <div>⋯</div>
                  <div style={{ color: F_OR }}>{typeof irr === "string" ? <Fi>{irr}</Fi> : irr}</div>
                </React.Fragment>
              ))}
            </div>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-bep" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.06 위험과 평균-분산 기준 (강의노트 6-1 ~ 6-8) — 손글씨 빨간 ★
=================================================== */
const F6_EYE = "재무관리 · CH.06 위험과 평균-분산 기준";
const F6_TITLE = (t) => (
  <>
    <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★</span> {t}
  </>
);
function FBadge({ children }) {
  return <span style={{ border: `1px solid ${F_OR}`, color: F_OR, borderRadius: 4, fontSize: 11, padding: "0 4px", marginLeft: 6 }}>{children}</span>;
}
/* 박스-화살표 도식 (SVG) */
function F6Flow() {
  const box = (x, y, l1, l2) => (
    <g>
      <rect x={x} y={y} width={100} height={52} rx={8} fill="none" stroke="#C7C2B4" />
      <text x={x + 50} y={y + 22} fill="#EDE7D9" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic">
        {l1}
      </text>
      {l2 && (
        <text x={x + 50} y={y + 40} fill="#EDE7D9" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic">
          {l2}
        </text>
      )}
    </g>
  );
  const ar = (x1, y1, x2, y2, c = "#C7C2B4", both) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth="1.3" markerEnd="url(#f6a)" markerStart={both ? "url(#f6s)" : undefined} />;
  const lab = (x, y, s, rot) => (
    <text x={x} y={y} fill="#C7C2B4" fontSize="12" textAnchor="middle" transform={`rotate(${rot} ${x} ${y})`}>
      {s}
    </text>
  );
  return (
    <svg width="620" height="250" style={{ display: "block" }}>
      <defs>
        <marker id="f6a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill="context-stroke" />
        </marker>
        <marker id="f6s" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
          <path d="M8 0 L0 4 L8 8 z" fill="context-stroke" />
        </marker>
      </defs>
      {box(20, 100, "W₀")}
      {box(260, 10, "E(W̄)", "(E(U))")}
      {box(260, 188, "CEQ", "(E(U))")}
      {box(500, 100, "E(W̄)", "U(E(W̄))")}
      {ar(120, 120, 258, 40)}
      {ar(120, 132, 258, 210)}
      {ar(360, 40, 498, 120)}
      {ar(360, 210, 498, 132)}
      {ar(310, 70, 310, 184, F_RD, true)}
      <text x={318} y={132} fill={F_RD} fontSize="12" fontStyle="italic" fontFamily="serif">
        RP
      </text>
      {lab(180, 66, "게임참가", -30)}
      {lab(180, 186, "겜블의 비용", 30)}
      {lab(440, 66, "보험 가입", 30)}
      {lab(440, 186, "최대보험료", -30)}
    </svg>
  );
}

/* ---------- 제1절 · 제2절 (6-1 ~ 6-4) ---------- */
function Fin6RiskContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sq = (x) => 9 * Math.sqrt(x / 10);
  const cv = (x) => (9 * x * x) / 100;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F6_EYE} title={F6_TITLE("제1절 기대현금흐름과 위험 · 제2절 기대효용극대화와 위험프리미엄")} />
        <div style={{ margin: "-6px 0 10px" }}>
          <FMe>위험과 평균(E(R)) - 분산(σ) 기준</FMe>
        </div>

        <ContentBox accent={ACCENT} label="제1절 기대현금흐름과 위험">
          <div style={F_P}>
            <b>1. 위험의 의미</b>
            <br />① 위험(Risk) : 미래에 어떤 일들이 얼마의 확률로 발생하는지 알고 있는 경우
            <br />② 불확실성(uncertainty) : 어떤 일이 일어날지조차 알 수 없는 경우
            <br />③ {fy("위험 + 불확실성 : 미래수익이나 현금흐름이 예상과 달리 변동할 가능성")}
            <br />④ 위험자산 : 현금흐름 또는 수익이 예상과 달리 실제결과에 차이가 발생할 수 있는 자산
            <br />⑤ 위험의 크기는 자산의 변동가능성으로 판단한다.
          </div>
          <FFig title="• 그림 01  무위험자산과 위험자산" minWidth={520}>
            <svg width="500" height="190">
              <defs>
                <marker id="f61" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0 0 L8 4 L0 8 z" fill="context-stroke" />
                </marker>
              </defs>
              {[
                [150, F_BL],
                [130, F_GR],
                [110, "#C7C2B4"],
                [90, F_GR],
                [70, F_BL],
              ].map(([v, c], i) => {
                const y = 20 + i * 33;
                return (
                  <g key={i}>
                    <line x1="70" y1="86" x2="300" y2={y} stroke={c} strokeWidth="1.3" markerEnd="url(#f61)" />
                    <circle cx="306" cy={y} r="3.5" fill="#12181F" stroke="#C7C2B4" />
                    <text x="314" y={y + 4} fill={c} fontSize="12" fontFamily="serif">
                      {v}
                    </text>
                  </g>
                );
              })}
              <circle cx="66" cy="86" r="3.5" fill="#12181F" stroke="#C7C2B4" />
              <text x="56" y="90" fill="#C7C2B4" fontSize="12" textAnchor="end" fontFamily="serif">
                100
              </text>
              <line x1="306" y1="10" x2="306" y2="168" stroke="#C7C2B4" />
              <path d="M66 90 L66 160 L306 160" fill="none" stroke="#8A8F98" />
              <text x="66" y="180" fill="#C7C2B4" fontSize="12" textAnchor="middle">
                현재
              </text>
              <text x="306" y="180" fill="#C7C2B4" fontSize="12" textAnchor="middle">
                1년 후
              </text>
              <line x1="370" y1="20" x2="370" y2="152" stroke={F_BL} markerEnd="url(#f61)" />
              <line x1="352" y1="53" x2="352" y2="119" stroke={F_GR} markerEnd="url(#f61)" />
              <text x="384" y="90" fill="#C7C2B4" fontSize="12">(무위험)</text>
              <text x="384" y="120" fill={F_GR} fontSize="12">(위험小) ±20</text>
              <text x="384" y="150" fill={F_BL} fontSize="12">(위험大) ±40</text>
            </svg>
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>2. 투자자의 위험에 대한 태도</b>
            <br />① 위험회피자 : 위험을 기피하는 투자자로 위험부담에 대한 보상을 요구한다.
            <br />② 위험중립자 : 위험에 대해 중립적인 투자자로 위험부담에 대해 보상을 요구하지 않는다.
            <br />③ 위험선호자 : 위험을 선호하는 투자자로 위험부담에 대해 대가를 지불한다.
            <br />④ 재{fy("무관리의 합리적 투자자는 위험회피자를 의미")}하며, 위{fy("험자산에 투자함에 따라 위험을 부담하는 것에 대해서 적절한 보상을 요구한다")}.
            <br />⑤ 합리적인 투자자는 기대수익 뿐만 아니라 위험까지 고려하여 투자의사결정을 하게 되며, 이에 따라 자산의 가격도 기대수익과 위험이 반영되어 결정된다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2절 기대효용극대화와 위험프리미엄">
          <div style={F_P}>
            <b>1. 기대효용극대화 기준</b>
            <br />① 기대효용 : 위험과 수익을 동시에 고려하는 척도
            <br />
            &nbsp;&nbsp;• 기대효용 = Σ(상황별 효용의 수준 × 확률)
            <br />② 합리적인 투자자는 위험회피자이므로 기대수익이 클수록, 위험이 작을수록 효용이 증가한다.
            <br />
            <b>2. 확실성등가(CEQ)와 위험프리미엄</b>
            <br />① 확실성등가(<Fi>CEQ</Fi> ; certainty equivalent) : 불확실한 기대부와 동일한 효용을 주는 확실한 금액
            <br />② 위{fy("험프리미엄(RP ; risk premium)")} : 기{fy("대부(expected wealth)와 확실성등가의 차이값으로 위험회피자가 요구하는 위험에 대한 보상액을 의미")}
            <br />
            &nbsp;&nbsp;• 기대부 = Σ(상황별 부의 수준 × 확률)
            <br />
            &nbsp;&nbsp;• 위험프리미엄(<Fi>RP</Fi>) = 기대부(<Fi>E</Fi>(<Fi>W</Fi>)) − 확실성등가(<Fi>CEQ</Fi>)
            <br />③ 겜블의 비용(gamble cost) : 게임참가에 따른 부의 감소분
            <br />
            &nbsp;&nbsp;• 겜블의 비용 = 현재부(<Fi>W</Fi>
            <sub>0</sub>) − 확실성등가(<Fi>CEQ</Fi>)
            <br />④ {fy("공정한게임(fair game)")} : {fy(<>불확실한 게임에 참가한 자가 손실이나 이득을 보지 못할 것으로 예상되는 게임 ➡ 현재부(<Fi>W</Fi><sub>0</sub>) = 기대부(<Fi>E</Fi>(<Fi>W</Fi>))</>)}
            <br />⑤ {fy("위험제거 보험")} : 위험을 제거하는 보험으로 불확실한 기대부가 확실한 기대부로 바뀐다.
            <br />
            &nbsp;&nbsp;• (위험제거)최대보험료 = 보험보장액 − 확실성등가<Fi>CEQ</Fi>
            <br />⑥ {fy("손실제거 보험")} : 손실을 보장해주는 보험으로 상황과 관계없이 일정금액을 보장받게 된다.
            <br />
            &nbsp;&nbsp;• (손실제거)최대보험료 = 보험보장액 − 확실성등가<Fi>CEQ</Fi>
          </div>
          <FFig title="• 그림 02  위험에 대한 태도와 위험프리미엄" minWidth={660}>
            <FGRow>
              <FG
                title="(a) 위험회피자"
                w={210}
                h={180}
                xl="부"
                yl="효용"
                ox={false}
                items={[
                  { t: "line", pts: [[1, 1], [9, 9]], c: "#C7C2B4" },
                  { t: "fn", f: (x) => 1 + 8 * Math.sqrt((x - 1) / 8), from: 1, to: 9, c: F_GR },
                  { t: "yt", y: 1 + 8 * Math.sqrt(4 / 8), s: "U(E(W))", x: 5 },
                  { t: "yt", y: 5, s: "E(U)", x: 5 },
                  { t: "xt", x: 3, s: "CEQ", y: 5 },
                  { t: "xt", x: 5, s: "E(W)", y: 1 + 8 * Math.sqrt(4 / 8) },
                  { t: "txt", x: 3.2, y: 6, s: "RP > 0", c: F_RD },
                ]}
              />
              <FG
                title="(b) 위험중립자"
                w={210}
                h={180}
                xl="부"
                yl="효용"
                ox={false}
                items={[{ t: "line", pts: [[1, 1], [9, 9]], c: "#C7C2B4" }, { t: "yt", y: 5, s: "E(U)=U(E(W))", x: 5 }, { t: "xt", x: 5, s: "E(W)=CEQ", y: 5 }, { t: "txt", x: 3.5, y: 6.3, s: "RP = 0", c: F_RD }]}
              />
              <FG
                title="(c) 위험선호자"
                w={210}
                h={180}
                xl="부"
                yl="효용"
                ox={false}
                items={[
                  { t: "line", pts: [[1, 1], [9, 9]], c: "#C7C2B4" },
                  { t: "fn", f: (x) => 1 + ((x - 1) * (x - 1)) / 8, from: 1, to: 9, c: F_BL },
                  { t: "yt", y: 5, s: "E(U)", x: 7 },
                  { t: "yt", y: 3, s: "U(E(W))", x: 5 },
                  { t: "xt", x: 5, s: "E(W)", y: 5 },
                  { t: "xt", x: 7, s: "CEQ", y: 5 },
                  { t: "txt", x: 5.2, y: 6, s: "RP < 0", c: F_RD },
                ]}
              />
            </FGRow>
          </FFig>
          <FFig title="• 그림 03  기대부와 확실성등가" minWidth={640}>
            <F6Flow />
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>3. 위험회피도 측정</b>
            <FBadge>유예</FBadge>
            <br />
            위험회피도가 큰 투자자일수록 동일한 위험에 대해 더 큰 위험프리미엄을 요구
            <br />
            <b>(1) 절대적 위험회피도</b>
            <br />
            투자자의 부가 증가할수록 위험자산의 투자금액의 변화분으로 위험회피도를 측정
          </div>
          <div style={F_EQ}>
            <Fi>ARA</Fi> = − <FFrac n={<><Fi>U″</Fi>(<Fi>W</Fi>)</>} d={<><Fi>U′</Fi>(<Fi>W</Fi>)</>} />
          </div>
          <F6AraTable k="ARA" rows={[["증가 절대적위험회피도", "(Increasing ARA)", "부가 증가할수록 위험자산 투자액 감소", "> 0", "U = aW − bW²"], ["일정 절대적위험회피도", "(Constant ARA)", "부의 증가와 관계없이 위험자산 투자액 일정", "= 0", <>U = −e<sup>−aW</sup></>], ["감소 절대적위험회피도", "(Decreasing ARA)", "부가 증가할수록 위험자산 투자액 증가", "< 0", "U = lnW 또는 U = √W"]]} />
          <div style={{ ...F_P, marginTop: 8 }}>
            <b>(2) 상대적 위험회피도</b>
            <br />
            투자자의 부가 증가할수록 위험자산의 투자비율의 변화분으로 위험회피도를 측정
          </div>
          <div style={F_EQ}>
            <Fi>RRA</Fi> = − <Fi>W</Fi>
            <FFrac n={<><Fi>U″</Fi>(<Fi>W</Fi>)</>} d={<><Fi>U′</Fi>(<Fi>W</Fi>)</>} /> = <Fi>W</Fi> × <Fi>ARA</Fi>
          </div>
          <F6AraTable k="RRA" rows={[["증가 상대적위험회피도", "(Increasing RRA)", "부가 증가할수록 위험자산 투자비율 감소", "> 0", "U = aW − bW²"], ["일정 상대적위험회피도", "(Constant RRA)", "부의 증가와 관계없이 위험자산 투자비율 일정", "= 0", "U = lnW 또는 U = √W"], ["감소 상대적위험회피도", "(Decreasing RRA)", "부가 증가할수록 위험자산 투자비율 증가", "< 0", <>U = −e<sup>−aW−1/2</sup></>]]} />
        </ContentBox>

        <NotesSection storageKey="notes-fin6-risk" accent={ACCENT} />
      </div>
    </div>
  );
}
function F6AraTable({ k, rows }) {
  const YTH = { ...F_TH, background: "rgba(232,208,90,0.16)" };
  return (
    <div style={F_SCROLL}>
      <table style={{ ...F_TBL, minWidth: 560 }}>
        <thead>
          <tr>
            {["구분", "정의", "성질", "효용함수의 사례"].map((h) => (
              <th key={h} style={YTH}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td style={F_TDC}>
                {r[0]}
                <br />
                <span style={{ fontSize: 11.5 }}>{r[1]}</span>
              </td>
              <td style={F_TDC}>{r[2]}</td>
              <td style={{ ...F_TDC, ...F_MATH }}>
                {k}′ {r[3]}
              </td>
              <td style={{ ...F_TDC, ...F_MATH }}>{r[4]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- 제3절 수익률과 현금흐름, 그리고 위험 (6-4 ~ 6-6) ---------- */
function Fin6ValueContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const ov = (t) => <span style={{ textDecoration: "overline" }}>{t}</span>;
  const or = (t) => <span style={{ color: F_OR }}>{t}</span>;
  const sb = (t) => <sub style={{ fontStyle: "normal", fontSize: 10 }}>{t}</sub>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F6_EYE} title={F6_TITLE("제3절 수익률과 현금흐름, 그리고 위험")} />

        <ContentBox accent={ACCENT} label="1. 효용함수를 이용한 위험자산 가치평가">
          <div style={{ textAlign: "right" }}>
            <FMe>
              <Fi>V</Fi>
              <sub>0</sub> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<>(1 + <Fi>E</Fi>(<Fi>R</Fi>))</>} /> = <FFrac n={<Fi>CEQ</Fi>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} />
            </FMe>
          </div>
          <div style={F_P}>
            ① 무위험자산과 위험자산이 동일한 효용을 제공하는 경우에 가치가 같다.
            <br />② 확실성등가 : 위험자산에서 발생하는 기대현금흐름과 동일한 효용을 주는 무위험자산의 현금흐름을 말하며, 미래의 확실한 현금흐름이다.
            <br />③ 위험프리미엄(<Fi>RP</Fi>
            {sb("₩")}) : 기대현금흐름과 확실성등가의 차이
            <br />
            &nbsp;&nbsp;• <Fi>CEQ</Fi> = <Fi>E</Fi>(<Fi>CF</Fi>) − <Fi>RP</Fi>
            {sb("₩")}
            <br />④ 무위험수익률(<Fi>R<sub>f</sub></Fi> ; Risk-free rate) : 무위험자산에서 얻을 수 있는 수익률
            <br />⑤ {fy("확실성등가(CEQ)법 : 확실성등가를 무위험이자율로 할인하여 무위험자산의 가치를 계산하는 방법")}
          </div>
          <div style={F_EQ}>
            <Fi>V</Fi> = <FFrac n={<Fi>CEQ</Fi>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>) − <Fi>RP</Fi>{sb("₩")}</>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} />
          </div>
          <div style={F_P}>⑥ 투자자의 효용함수를 모르는 경우 적용이 어렵다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 기대수익률을 이용한 위험자산 가치평가">
          <div style={F_P}>
            ① 위험자산의 기대수익률(expected return) : 미래 상황별 수익률의 기대값
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = Σ(상황별 수익률 × 확률)
            <br />② 위험프리미엄(<Fi>RP</Fi>
            {sb("%")}) : 위험자산의 기대수익률과 무위험수익률의 차이
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = <Fi>R<sub>f</sub></Fi> + <Fi>RP</Fi>
            {sb("%")}
            <br />③ {fy("위험조정할인율법(RAR ; Risk-Adjusted Rate method)")} : {fy("기대현금흐름을 기대수익률로 할인하여 위험자산의 가치를 계산하는 방법")}
          </div>
          <FFig title="• 그림 04  확실성등가법과 위험조정할인율법" minWidth={720}>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal", lineHeight: 2.7 }}>
              <div style={{ display: "grid", gridTemplateColumns: "270px 1fr", alignItems: "center" }}>
                <div>
                  <Fi>A</Fi> &nbsp;100 ──<span style={{ fontSize: 11 }}>(<Fi>R<sub>f</sub></Fi> = 10%)</span>──▶ {ov("100")}
                </div>
                <div>
                  <Fi>V<sub>A</sub></Fi> = <FFrac n={ov("110")} d="(1 + 10%)" /> = 100 &nbsp;&nbsp;{or("➡ 무위험자산")}
                </div>
                <div>
                  <Fi>B</Fi> &nbsp;<span style={{ color: F_RD }}>80</span> ──<span style={{ fontSize: 11 }}>(<Fi>E</Fi>(<Fi>R</Fi>) = 37.5%)</span>──▶ {ov("110")}
                </div>
                <div>
                  <Fi>V<sub>B</sub></Fi> = <FFrac n={<><span style={{ border: `1px solid ${F_GR}`, padding: "0 2px" }}>{ov("110")}</span><span style={{ color: F_GR, fontSize: 10 }}>①</span><span style={{ color: F_RD }}>↓</span></>} d={<>(1 + <span style={{ border: `1px solid ${F_BL}`, padding: "0 2px" }}>10%)</span><span style={{ color: F_RD }}>↑</span><span style={{ color: F_BL, fontSize: 10 }}>②</span></>} /> = 100<span style={{ color: F_RD }}>↓</span> &nbsp;&nbsp;{or("➡ 위험자산")}
                </div>
                <div>
                  <span style={{ color: F_GR }}>①</span> <Fi>V<sub>B</sub></Fi> = <FFrac n={<>110 <span style={{ color: F_GR }}>− 22</span></>} d="(1 + 10%)" /> = <span style={{ color: F_RD }}>80</span>
                </div>
                <div>
                  ➡ <Fi>V<sub>B</sub></Fi> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>) <span style={{ color: F_GR }}>− <Fi>RP</Fi>{sb("₩")}</span></>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} /> = <FFrac n={<Fi>CEQ</Fi>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} />
                  <br />
                  {or("➡ 확실성등가법(CEQ) ➡ 현금흐름에서 위험을 차감")} <span style={{ color: CRITICAL_COLOR, fontSize: 11 }}>(투자자 개개인의 효용함수를 알 수 없어서 사용불가)</span>
                </div>
                <div>
                  <span style={{ color: F_BL }}>②</span> <Fi>V<sub>B</sub></Fi> = <FFrac n={ov("110")} d={<>(1 + <span style={{ color: F_BL }}>(10% + 27.5%)</span>)</>} /> = <span style={{ color: F_RD }}>80</span>
                </div>
                <div>
                  ➡ <Fi>V<sub>B</sub></Fi> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<>(1 + <span style={{ color: F_BL }}>(<Fi>R<sub>f</sub></Fi> + <Fi>RP</Fi>{sb("%")})</span>)</>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<>(1 + <Fi>E</Fi>(<Fi>R</Fi>))</>} />
                  <br />
                  {or("➡ 위험조정할인율법(RAR) ➡ 할인율에서 위험을 가산")}
                </div>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 주식의 수익률과 위험의 측정">
          <div style={F_P}>
            <FMe>개별주식</FMe>
            <br />① 위험자산인 주식에 투자하는 경우 배당에 따른 배당소득과 처분에 따른 자본이득이 발생한다.
            <br />② 주식 투자수익률 = 자본이득률 + 배당수익률
          </div>
          <div style={F_EQ}>
            <Fi>R̃</Fi> = <FFrac n={<><Fi>P̃</Fi>₁ − <Fi>P</Fi>₀</>} d={<><Fi>P</Fi>₀</>} /> + <FFrac n={<><Fi>D̃</Fi>₁</>} d={<><Fi>P</Fi>₀</>} />
          </div>
          <div style={F_P}>
            ③ 주식 기대수익률 : 미래에 예상되는 평균적인 투자수익률
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = Σ<Fi>R<sub>i</sub>p<sub>i</sub></Fi>
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = 기대자본이득률 + 기대배당수익률
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = <Fi>R<sub>f</sub></Fi> + <Fi>RP</Fi>
            {sb("%")}
            <br />④ 주식투자시 사전적으로는 무위험수익률보다는 높은 수익률을 얻을 것으로 예상하기 때문에 기대수익률이 무위험수익률보다 높지만 사후적으로 실제수익률은 예상했던 수익률보다 높을 수도 낮을 수도 있다.
            <br />⑤ {fy("주식의 위험은 분산(σ² ; variance) 또는 표준편차(σ ; standard deviation)로 측정")}하며 실현수익률이 기대수익률과 차이가 나는 정도를 측정한 값이다. 이는 수익률의 변동성을 나타내며 위험의 측정치로 사용한다.
          </div>
          <div style={F_EQ}>
            • 분산 : <Fi>Var</Fi>(<Fi>R</Fi>) 또는 <Fi>σ</Fi>² = Σ[{"{"}<Fi>R<sub>i</sub></Fi> − <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>){"}"}² × <Fi>p<sub>i</sub></Fi>] ➡ Σ[(수익률편차)² × 확률]
            <br />• 표준편차 : <Fi>σ</Fi> = √<Fi>Var</Fi>(<Fi>R</Fi>)
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 정규분포와 주식수익률">
          <div style={F_P}>
            ① 정규분포는 기대값과 표준편차만으로 전체 확률분포를 규정하며, 좌우대칭형으로 나타난다.
            <br />② 기대값은 정규분포의 좌우대칭이 되는 중심점이 되며, 표준편차는 정규분포의 좌우 폭을 결정한다.
            <br />③ 주식수익률이 정규분포를 따른다고 할 때 표준편차가 클수록 실제수익률이 기대수익률과 차이가 날 가능성이 크다는 의미이며, 이는 위험이 큰 주식임을 의미한다.
            <br />④ 표준정규분포 : 기대값이 0이고 표준편차가 1인 표준화된 정규분포
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin6-value" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 최적자산의 선택과정 (6-5 ~ 6-8) ---------- */
function Fin6MvContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const ic = (a, u) => (x) => u + a * x * x;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F6_EYE} title={F6_TITLE("제4절 최적자산의 선택과정")} />

        <ContentBox accent={ACCENT} label="1. 평균-분산기준">
          <div style={F_P}>
            ① 합리적 투자자는 자산을 선택할 때 오직 기대수익(평균)과 위험(분산)만을 이용하여 자산을 선택한다.
            <br />② 투자자가 위험회피자이며 수익률의 확률분포가 정규분포이거나 투자자의 효용함수가 2차함수라면 투자자는 평균−분산기준에 의해 의사결정한다고 할 수 있다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 지배원리(dominance principle)와 효율적자산">
          <div style={F_P}>
            ① {fy("지배원리")} : ❶ {fy("기대수익률이 동일한 자산 중 위험이 작은 자산을 선택하고")}, ❷ {fy("위험이 동일한")} 자{fy("산 중에서는 기대수익률이 높은 자산을 선택한")}다. <FMe>cf) 7-16 : 프런티어</FMe>
            <br />② 효율적자산 : 지배원리를 충족하는 자산 <FMe>cf) 8-2 : CML</FMe>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 평균-분산 평면의 효용함수">
          <div style={F_P}>① 평균−분산평면에서의 효용함수는 무차별곡선으로 표현한다.</div>
          <div style={F_EQ}>
            <Fi>U</Fi> = <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) − <Fi>A</Fi><Fi>σ<sub>i</sub></Fi>² ➡ <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>A</Fi><Fi>σ<sub>i</sub></Fi>² + <Fi>U</Fi>
          </div>
          <div style={F_P}>
            &nbsp;&nbsp;➡ {fy("기대수익률이 증가할수록, 위험(분산 또는 표준편차)가 감소할수록 효용이 증가한다.")}
            <br />
            &nbsp;&nbsp;• <Fi>A</Fi> : 위험회피계수, 위험회피도
            <br />② 효용함수의 접선의 기울기(<Fi>MRS</Fi>)는 위험 1단위 증가에 따른 기대수익률의 증가를 의미한다.
          </div>
          <div style={F_EQ}>
            <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>A</Fi><Fi>σ<sub>i</sub></Fi>² + <Fi>U</Fi> ➡ <Fi>MRS</Fi> = 2<Fi>A</Fi><Fi>σ<sub>i</sub></Fi>
          </div>
          <FFig title="• 그림 05  위험회피도와 효용" minWidth={540}>
            <FGRow>
              <FG
                title="(a) 위험회피도 증가"
                w={250}
                h={190}
                xl="σᵢ"
                yl="E(Rᵢ)"
                ox={false}
                items={[
                  { t: "fn", f: (x) => 2 + 0.25 * x * x, from: 0, to: 5.5, c: F_GR },
                  { t: "fn", f: (x) => 2 + 0.12 * x * x, from: 0, to: 7.9, c: F_BL },
                  { t: "pt", x: 0, y: 2 },
                  { t: "txt", x: 2.6, y: 7, s: "위험회피도(A)大", c: F_GR, size: 10 },
                  { t: "txt", x: 6.4, y: 5.2, s: "위험회피도(A)小", c: F_BL, size: 10 },
                ]}
              />
              <FG
                title="(b) 효용 증가"
                w={250}
                h={190}
                xl="σᵢ"
                yl="E(Rᵢ)"
                ox={false}
                items={[
                  { t: "fn", f: (x) => 4.5 + 0.15 * x * x, from: 0, to: 6.5, c: F_OR },
                  { t: "fn", f: (x) => 2 + 0.15 * x * x, from: 0, to: 7.7, c: F_BL },
                  { t: "pt", x: 0, y: 4.5 },
                  { t: "pt", x: 0, y: 2 },
                  { t: "arrow", from: [0, 2.2], to: [0, 4.3], c: F_RD },
                  { t: "txt", x: 0.4, y: 3.2, s: "효용(U)증가", c: F_RD, size: 10 },
                ]}
              />
            </FGRow>
          </FFig>
          <FFig title="• 그림 06  평균-분산 평면의 효용함수(무차별곡선)" minWidth={540}>
            <FGRow>
              <FG title="(a) 위험회피자(위험회피도 小)" w={250} h={190} xl="σᵢ" yl="E(Rᵢ)" ox={false} items={[...[1, 3, 5].map((u) => ({ t: "fn", f: ic(0.07, u), from: 1, to: 8.5, c: "#C7C2B4" })), { t: "arrow", from: [7, 1], to: [5, 9], c: F_RD }, { t: "txt", x: 2, y: 0.4, s: "MRS(小) > 0", c: F_BL, size: 10 }]} />
              <FG title="(b) 위험회피자(위험회피도 大)" w={250} h={190} xl="σᵢ" yl="E(Rᵢ)" ox={false} items={[...[-4, -1, 2].map((u) => ({ t: "fn", f: ic(0.2, u), from: Math.sqrt(Math.max(0, -u) / 0.2) + 0.3, to: Math.sqrt((9.5 - u) / 0.2), c: "#C7C2B4" })), { t: "arrow", from: [8, 2.5], to: [4, 7], c: F_RD }, { t: "txt", x: 6, y: 1, s: "MRS(大) > 0", c: F_BL, size: 10 }]} />
            </FGRow>
            <FGRow>
              <FG title="(c) 위험중립자" w={250} h={190} xl="σᵢ" yl="E(Rᵢ)" ox={false} items={[...[3, 5, 7].map((u) => ({ t: "line", pts: [[1, u], [9, u]], c: "#C7C2B4" })), { t: "arrow", from: [5, 1.5], to: [5, 8.5], c: F_RD }, { t: "txt", x: 1.5, y: 4.2, s: "MRS = 0", c: F_OR, size: 10 }]} />
              <FG title="(d) 위험선호자" w={250} h={190} xl="σᵢ" yl="E(Rᵢ)" ox={false} items={[...[5, 7, 9].map((r) => ({ t: "fn", f: (x) => Math.sqrt(Math.max(0, r * r - x * x)) - 0.0, from: 1, to: r - 0.01, c: "#C7C2B4" })), { t: "arrow", from: [3.5, 2.5], to: [7, 7.5], c: F_RD }, { t: "txt", x: 2.5, y: 9.5, s: "MRS < 0", c: F_GR, size: 10 }]} />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 최적자산의 선택">
          <div style={F_P}>
            ① 1단계 : 지배원리를 적용하여 효율적자산을 도출
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;2단계 : 투자자의 효용함수를 고려하여 무차별곡선과 효율적자산이 접하는 곳에서 최적 자산 선택
            <br />② 위험회피도가 큰 투자자는 효율적자산 중에서 기대수익률은 작지만 위험이 작은 자산을 선택할 가능성이 높다.
            <br />③ 위험회피도가 작은 투자자는 효율적자산 중에서 위험은 크지만 기대수익률이 높은 자산을 선택할 가능성이 높다.
          </div>
          <FFig title="• 그림 07  최적자산의 선택과정" minWidth={560}>
            <FGRow>
              <FG
                title="(a) 지배원리에 의하여 효율적자산 선택"
                w={260}
                h={200}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: [[2, 2], [9.5, 2]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[4, 4], [9.5, 4]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[6, 6], [9.5, 6]], c: "#5B6470", w: 1, dash: true },
                  { t: "xt", x: 2, s: "", y: 2 },
                  { t: "xt", x: 4, s: "", y: 4 },
                  { t: "xt", x: 6, s: "", y: 6 },
                  { t: "pt", x: 2, y: 2, label: "A", c: F_BL, dx: -10 },
                  { t: "pt", x: 4, y: 4, label: "B", c: F_BL, dx: -10 },
                  { t: "pt", x: 6, y: 6, label: "C", c: F_BL, dx: -10 },
                  { t: "pt", x: 4, y: 2, label: "D", c: F_OR, dy: 12 },
                  { t: "pt", x: 6, y: 4, label: "E", c: F_OR, dy: 12 },
                ]}
              />
              <FG
                title="(b) 효용함수에 의하여 최적 자산 선택"
                w={260}
                h={200}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  ...[0, 1.6, 3.2].map((s) => ({ t: "fn", f: (x) => 0.35 * (x - s) * (x - s) + 0.5, from: s + 0.5, to: s + 5.3, c: F_BL })),
                  ...[2.6, 4, 5.5].map((u) => ({ t: "fn", f: (x) => u + 0.04 * x * x, from: 1, to: 9.5, c: F_GR })),
                  { t: "pt", x: 2.2, y: 2.8, label: "A", dx: -10 },
                  { t: "pt", x: 4.7, y: 4.9, label: "B", dx: -10 },
                  { t: "pt", x: 7, y: 7.5, label: "C", dx: -10 },
                  { t: "txt", x: 4.5, y: 1.4, s: "위험회피도大 A선택", c: F_BL, size: 10 },
                  { t: "txt", x: 4.5, y: 0.5, s: "위험회피도小 C선택", c: F_GR, size: 10 },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin6-mv" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.07 포트폴리오 선택이론 (강의노트 7-1 ~ ) — 손글씨 빨간 ★★★
=================================================== */
const F7_EYE = "재무관리 · CH.07 포트폴리오 선택이론";
const F7_TITLE = (t) => (
  <>
    <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★★★</span> {t}
  </>
);
const F7_RED = { color: CRITICAL_COLOR, fontSize: 12 };
const fiv = (t) => <Fi>{t}</Fi>;

/* 공분산 행렬 상자: top 열머리, left 행머리, cells 2차원 (1×1이면 큰 상자) */
function FMat({ top = [], left = [], cells, w = 260 }) {
  const rows = cells.length,
    cols = cells[0].length;
  const cw = w / cols;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 4, ...F_MATH, fontSize: 12.5, color: "#C7C2B4", verticalAlign: "middle" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1.3, marginTop: 20 }}>
        {left.map((l, i) => (
          <span key={i}>{l}</span>
        ))}
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "space-around", width: w, marginBottom: 2 }}>
          {top.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cw}px)`, border: `1px solid ${F_RD}` }}>
          {cells.flat().map((c, i) => {
            const r = Math.floor(i / cols),
              col = i % cols;
            return (
              <div key={i} style={{ textAlign: "center", padding: rows === 1 ? "14px 4px" : "5px 4px", borderLeft: col ? `1px dashed ${F_RD}88` : "none", borderTop: r ? `1px dashed ${F_RD}88` : "none" }}>
                {c}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
const FEqS = <span style={{ margin: "0 8px", color: "#C7C2B4" }}>=</span>;

/* 산점도 */
function FScatter({ pts, c, ell, title }) {
  const W = 130,
    H = 120;
  return (
    <div style={{ display: "inline-block", textAlign: "center", margin: "4px 8px" }}>
      <svg width={W} height={H}>
        <line x1="8" y1={H / 2} x2={W - 8} y2={H / 2} stroke="#8A8F98" />
        <line x1={W / 2} y1="6" x2={W / 2} y2={H - 6} stroke="#8A8F98" />
        {ell && <ellipse cx={W / 2} cy={H / 2} rx={ell[0]} ry={ell[1]} transform={`rotate(${ell[2]} ${W / 2} ${H / 2})`} fill={`${c}22`} stroke={F_OR} />}
        {pts.map(([x, y], i) => (
          <circle key={i} cx={W / 2 + x} cy={H / 2 - y} r="2.6" fill={c} />
        ))}
      </svg>
      <div style={{ fontSize: 11.5, color: "#C7C2B4", ...F_MATH }}>{title}</div>
    </div>
  );
}
const fRand = (n, seed, sx, sy, rho) => {
  let s = seed;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280) * 2 - 1;
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = r(),
      b = r();
    out.push([a * sx, rho * a * sy + Math.sqrt(1 - rho * rho) * b * sy]);
  }
  return out;
};

/* ---------- 서론 · 제1절 주식수익률간의 관계 (7-1 ~ 7-3) ---------- */
function Fin7CovContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const til = (t) => <span style={{ textDecoration: "overline" }}>{t}</span>;
  const quad = (n, s, c) => (
    <div style={{ border: `1.5px solid ${c}`, padding: "6px 12px", lineHeight: 1.8 }}>
      {n} 편차<sub>A</sub> × 편차<sub>B</sub>
      <br />
      &nbsp;&nbsp;{s}
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F7_EYE} title={F7_TITLE("서론 · 제1절 주식수익률간의 관계")} />
        <div style={{ margin: "-6px 0 10px" }}>
          <FMe>H. Markowitz 모형, 완전공분산모형</FMe>
        </div>

        <ContentBox accent={ACCENT} label="서론">
          <div style={F_P}>
            ① 포트폴리오(portfolio) : 투자자가 구성한 위험자산의 집합
            <br />② 포트폴리오 선택이론의 가정
            <br />
            &nbsp;&nbsp;❶ 투자자들은 합리적 투자자로서 위험회피자이며, 기대효용을 극대화한다.
            <br />
            &nbsp;&nbsp;❷ 투자자들은 위험자산의 선택에 있어 평균인 기대수익률과 위험인 분산만을 선택의 기준으로 한다.
            <br />
            &nbsp;&nbsp;❸ 투자자들의 투자기간은 현재와 미래만 존재하는 단일기간(single period)이다.
            <br />
            &nbsp;&nbsp;❹ 세금이나 거래비용과 같은 거래 마찰적 요인이 없다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제1절 주식수익률간의 관계 — 1. 공분산">
          <div style={F_P}>① {fy("공분산(covariance) : 두 주식의 수익률이 같이 움직이는 정도(방향)를 측정하여 두 주식의 수익률 변동이 얼마나 상호 관련있는지를 나타낸다")}.</div>
          <div style={F_EQ}>
            ② <Fi>Cov</Fi>({til(<Fi>R<sub>A</sub></Fi>)}, {til(<Fi>R<sub>B</sub></Fi>)}) = <Fi>σ<sub>AB</sub></Fi> = Σ[{"{"}<Fi>R<sub>Ai</sub></Fi> − <Fi>E</Fi>(<Fi>R<sub>A</sub></Fi>){"}"} × {"{"}<Fi>R<sub>Bi</sub></Fi> − <Fi>E</Fi>(<Fi>R<sub>B</sub></Fi>){"}"} × <Fi>p<sub>i</sub></Fi>]
            <br />
            <span style={{ paddingLeft: 110 }}>= (<Fi>A</Fi>의 편차) × (<Fi>B</Fi>의 편차) × 확률</span>
          </div>
          <div style={F_P}>
            ③ {fy(<><Fi>Cov</Fi>(R̃<sub>A</sub>, R̃<sub>B</sub>) &gt; 0 : 두 주식의 수익률이 같은 방향으로 움직임을 의미한다</>)}.
            <br />
            &nbsp;&nbsp;• (+)편차<sub>A</sub> × (+)편차<sub>B</sub> = (+) &nbsp;&nbsp; • (−)편차<sub>A</sub> × (−)편차<sub>B</sub> = (+)
            <br />④ {fy(<><Fi>Cov</Fi>(R̃<sub>A</sub>, R̃<sub>B</sub>) &lt; 0 : 두 주식의 수익률이 반대 방향으로 움직임을 의미한다</>)}.
            <br />
            &nbsp;&nbsp;• (+)편차<sub>A</sub> × (−)편차<sub>B</sub> = (−) &nbsp;&nbsp; • (−)편차<sub>A</sub> × (+)편차<sub>B</sub> = (−)
            <br />⑤ 편차가 클수록 공분산은 크게 계산되며, 편차가 작을수록 공분산은 작게 계산된다. 그러나 공분산이 크다고 하여 둘의 관계가 밀접하다고 볼 수 없다.
          </div>
          <FFig title="• 그림 01  공분산" minWidth={640}>
            <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 12.5, color: "#C7C2B4" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, position: "relative", ...F_MATH, fontStyle: "normal" }}>
                {quad("④", "(−) × (+) = (−)", F_BL)}
                {quad("①", "(+) × (+) = (+)", F_GR)}
                {quad("③", "(−) × (−) = (+)", F_GR)}
                {quad("②", "(+) × (−) = (−)", F_BL)}
              </div>
              <div style={{ lineHeight: 4 }}>
                <span style={{ color: F_GR }}>
                  ➡ ①, ③ ➡ <Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>B</sub></Fi>) &gt; 0
                </span>
                <br />
                <span style={{ color: F_BL }}>
                  ➡ ②, ④ ➡ <Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>B</sub></Fi>) &lt; 0
                </span>
              </div>
            </div>
            <div style={{ textAlign: "center", fontSize: 12, color: "#C7C2B4", margin: "4px 0 8px" }}>(a) 공분산의 의미 (가로축 R_A, 세로축 R_B)</div>
            <div style={{ textAlign: "center" }}>
              <FScatter pts={fRand(18, 7, 45, 45, 0.85)} c={F_GR} title="(b) Cov(R̃A, R̃B) > 0" />
              <FScatter pts={fRand(18, 11, 45, 45, -0.8)} c={F_BL} title="(c) Cov(R̃A, R̃B) < 0" />
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 상관계수">
          <div style={F_P}>① {fy("상관계수(correlation coefficient) : 공분산을 표준화한 값으로 수익률 간의 상관관계를 표준화된 수치로 제공하여 주식 간의 밀접한 정도")}를 나타낸다.</div>
          <div style={F_EQ}>
            ② <Fi>ρ<sub>AB</sub></Fi> = <FFrac n={<><Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>B</sub></Fi>)</>} d={<Fi>σ<sub>A</sub>σ<sub>B</sub></Fi>} /> = <FFrac n={<Fi>σ<sub>AB</sub></Fi>} d={<Fi>σ<sub>A</sub>σ<sub>B</sub></Fi>} /> &nbsp;&nbsp;(단, −1 ≦ <Fi>ρ<sub>AB</sub></Fi> ≦ +1)
            <span style={{ marginLeft: 10 }}>
              <FMe>
                ⟶ <Fi>σ<sub>AB</sub></Fi> = <Fi>σ<sub>A</sub></Fi> × <Fi>σ<sub>B</sub></Fi> × <Fi>ρ<sub>AB</sub></Fi>
              </FMe>
            </span>
          </div>
          <div style={F_P}>
            ③ 두 주식의 상관계수가 1인 경우 완전 정(+)의 관계를 가지며 수익률은 항상 동일한 방향, 동일한 비율로 변동함을 의미한다.
            <br />④ 두 주식의 상관계수가 0인 경우 독립적인 관계를 가지며 수익률은 상호관련이 없음을 의미한다.
            <br />⑤ 두 주식의 상관계수가 −1인 경우 완전 부(−)의 관계를 가지며 수익률은 항상 반대 방향, 동일한 비율로 변동함을 의미한다.
          </div>
          <FFig title="• 그림 02  상관계수" minWidth={600}>
            <div style={{ textAlign: "center" }}>
              <FScatter pts={[-40, -26, -13, 0, 13, 26, 40].map((x) => [x, x])} c={F_GR} ell={[58, 1, -45]} title="(a) ρ = +1" />
              <FScatter pts={fRand(10, 3, 40, 40, 0.93)} c={F_GR} ell={[60, 18, -45]} title="(b) ρ = +0.6" />
              <FScatter pts={fRand(22, 5, 40, 40, 0.5)} c={F_GR} ell={[58, 36, -45]} title="(c) ρ = +0.2" />
              <FScatter pts={fRand(22, 9, 34, 34, 0)} c="#C7C2B4" ell={[44, 44, 0]} title="(d) ρ = 0" />
              <br />
              <FScatter pts={[-40, -26, -13, 0, 13, 26, 40].map((x) => [x, -x])} c={F_BL} ell={[58, 1, 45]} title="(e) ρ = −1" />
              <FScatter pts={fRand(10, 13, 40, 40, -0.93)} c={F_BL} ell={[60, 18, 45]} title="(f) ρ = −0.6" />
              <FScatter pts={fRand(22, 17, 40, 40, -0.5)} c={F_BL} ell={[58, 36, 45]} title="(g) ρ = −0.2" />
            </div>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin7-cov" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 기대값, 분산, 공분산의 연산법칙 (7-4 ~ 7-6) ---------- */
function Fin7RuleContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const L = (items) => (
    <div style={{ ...F_P }}>
      {items.map(([t, f], i) => (
        <div key={i}>
          {t}
          {f && (
            <div style={{ paddingLeft: 16 }}>
              • <Fi>{f}</Fi>
            </div>
          )}
        </div>
      ))}
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F7_EYE} title={F7_TITLE("제2절 기대값, 분산, 공분산의 연산법칙")} />

        <ContentBox accent={ACCENT} label="제2절 기대값, 분산, 공분산의 연산법칙">
          <div style={{ ...F_BOX, border: `1px solid ${F_RD}`, display: "inline-block" }}>
            상수 : <Fi>a</Fi>, <Fi>b</Fi>, ⋯ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 확률변수 : <Fi>X</Fi>, <Fi>Y</Fi>, ⋯
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>1. 기대값의 연산법칙</b>
          </div>
          <div style={{ borderLeft: `1.5px solid ${CRITICAL_COLOR}`, borderRadius: "10px 0 0 10px", paddingLeft: 10 }}>
            {L([
              ["① 상수의 기대값은 상수 그 자체이다.", "E(a) = a"],
              ["② 상수를 곱한 확률변수의 기대값은 확률변수의 기대값에 상수를 곱한 값과 같다.", "E(aX) = aE(X)"],
              ["③ 확률변수 합의 기대값은 각 확률변수의 기대값의 합과 같다.", "E(X + Y) = E(X) + E(Y)"],
              [<>④ <Fi>E</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>) = <Fi>aE</Fi>(<Fi>X</Fi>) + <Fi>bE</Fi>(<Fi>Y</Fi>)</>],
            ])}
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>2. 공분산의 연산법칙</b>
          </div>
          {L([
            ["① 상수와 확률변수 간의 공분산은 0이다.", "Cov(a, X) = 0"],
            ["② 두 확률변수 간의 공분산에 있어 공분산 값과 확률변수의 순서는 관계없다.", "Cov(X, Y) = Cov(Y, X)"],
            ["③ 공분산에 있어 확률변수에 곱해진 상수는 공분산을 먼저 구하고 곱한 값과 같다.", "Cov(aX, Y) = aCov(X, Y)"],
            ["", "Cov(X, bY) = bCov(X, Y)"],
            ["", "Cov(aX, bY) = abCov(X, Y)"],
            ["④ 확률변수 간의 합과 다른 확률변수 간의 공분산은 분배법칙을 이용한다.", "Cov(X, Y + Z) = Cov(X, Y) + Cov(X, Z)"],
            ["", "Cov(X + Y, Z) = Cov(X, Z) + Cov(Y, Z)"],
          ])}
          <div style={F_EQ}>
            ⑤ <Fi>Cov</Fi>(<Fi>aX</Fi>, <Fi>bY</Fi> + <Fi>cZ</Fi>) = <Fi>Cov</Fi>(<Fi>aX</Fi>, <Fi>bY</Fi>) + <Fi>Cov</Fi>(<Fi>aX</Fi>, <Fi>cZ</Fi>) = <Fi>abCov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>) + <Fi>acCov</Fi>(<Fi>X</Fi>, <Fi>Z</Fi>)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<Fi>Cov</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>, <Fi>cZ</Fi>) = <Fi>Cov</Fi>(<Fi>aX</Fi>, <Fi>cZ</Fi>) + <Fi>Cov</Fi>(<Fi>bY</Fi>, <Fi>cZ</Fi>) = <Fi>acCov</Fi>(<Fi>X</Fi>, <Fi>Z</Fi>) + <Fi>bcCov</Fi>(<Fi>Y</Fi>, <Fi>Z</Fi>)
            <br />
            <span style={{ color: CRITICAL_COLOR }}>★</span> <Fi>Cov</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>, <Fi>cX</Fi> + <Fi>dY</Fi>) = <Fi>Cov</Fi>(<Fi>aX</Fi>, <Fi>cX</Fi>) + <Fi>Cov</Fi>(<Fi>aX</Fi>, <Fi>dY</Fi>) + <Fi>Cov</Fi>(<Fi>bY</Fi>, <Fi>cX</Fi>) + <Fi>Cov</Fi>(<Fi>bY</Fi>, <Fi>dY</Fi>)
            <br />
            <span style={{ paddingLeft: 200 }}>
              = <Fi>acVar</Fi>(<Fi>X</Fi>) + <Fi>adCov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>) + <Fi>bcCov</Fi>(<Fi>Y</Fi>, <Fi>X</Fi>) + <Fi>bdVar</Fi>(<Fi>Y</Fi>)
            </span>
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>3. 분산의 연산법칙</b>
          </div>
          {L([
            ["① 상수의 분산은 0이다.", "Var(a) = 0"],
            ["② 같은 확률변수 간의 공분산은 분산과 같다.", "Cov(X, X) = Var(X)"],
            ["③ 확률변수에 상수를 곱한 변수의 분산은 확률변수의 분산에 상수의 제곱을 곱한 값과 같다.", <>Var(aX) = Cov(aX, aX) = a²Cov(X, X) = a²Var(X)</>],
            ["④ 확률변수의 합의 분산은 분배법칙을 이용한다.", "Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y)"],
            [<>⑤ <Fi>Var</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>) = <Fi>a</Fi>²<Fi>Var</Fi>(<Fi>X</Fi>) + <Fi>b</Fi>²<Fi>Var</Fi>(<Fi>Y</Fi>) + 2<Fi>abCov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>)</>],
          ])}
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 분산과 공분산의 연산법칙의 직관적 접근">
          <div style={{ overflowX: "auto" }}>
            <div style={{ minWidth: 640 }}>
              <div style={F_P}>
                ① <Fi>Cov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi> + <Fi>Z</Fi>) = <Fi>Cov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>) + <Fi>Cov</Fi>(<Fi>X</Fi>, <Fi>Z</Fi>)
              </div>
              <FMat top={["Y", "+", "Z"]} left={["X"]} cells={[["Cov(X, Y + Z)"]]} />
              {FEqS}
              <FMat top={["Y", "+", "Z"]} left={["X"]} cells={[["Cov(X, Y)", "Cov(X, Z)"]]} />
              <div style={{ ...F_P, marginTop: 12 }}>
                ② <Fi>Cov</Fi>(<Fi>X</Fi> + <Fi>Y</Fi>, <Fi>Z</Fi>) = <Fi>Cov</Fi>(<Fi>X</Fi>, <Fi>Z</Fi>) + <Fi>Cov</Fi>(<Fi>Y</Fi>, <Fi>Z</Fi>)
              </div>
              <FMat top={["Z"]} left={["X", "+", "Y"]} cells={[["Cov(X + Y, Z)"]]} />
              {FEqS}
              <FMat top={["Z"]} left={["X", "Y"]} cells={[["Cov(X, Z)"], ["Cov(Y, Z)"]]} />
              <div style={{ ...F_P, marginTop: 12 }}>
                ③ {fy(<><Fi>Cov</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>, <Fi>cX</Fi> + <Fi>dY</Fi>) = <Fi>acVar</Fi>(<Fi>X</Fi>) + <Fi>adCov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>) + <Fi>bcCov</Fi>(<Fi>Y</Fi>, <Fi>X</Fi>) + <Fi>bdVar</Fi>(<Fi>Y</Fi>)</>)} <span style={F7_RED}>그림 그려서 풀기</span>
              </div>
              <FMat top={["cX", "+", "dY"]} left={["aX", "+", "bY"]} cells={[["Cov(aX + bY, cX + dY)"]]} />
              {FEqS}
              <FMat top={["cX", "+", "dY"]} left={["aX", "bY"]} cells={[["Cov(aX, cX)", "Cov(aX, dY)"], ["Cov(bY, cX)", "Cov(bY, dY)"]]} />
              <div style={{ marginTop: 6 }}>
                {FEqS}
                <FMat top={["cX", "+", "dY"]} left={["aX", "bY"]} cells={[["acCov(X, X)", "adCov(X, Y)"], ["bcCov(Y, X)", "bdCov(Y, Y)"]]} />
                {FEqS}
                <FMat top={["cX", "+", "dY"]} left={["aX", "bY"]} cells={[["acVar(X)", "adCov(X, Y)"], ["bcCov(Y, X)", "bdVar(Y)"]]} />
              </div>
              <div style={{ ...F_P, marginTop: 12 }}>
                ④ <Fi>Var</Fi>(<Fi>X</Fi> + <Fi>Y</Fi>) = <Fi>Var</Fi>(<Fi>X</Fi>) + <Fi>Var</Fi>(<Fi>Y</Fi>) + 2<Fi>Cov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>)
              </div>
              <FMat w={180} top={["X", "+", "Y"]} left={["X", "+", "Y"]} cells={[["Var(X + Y)"]]} />
              {FEqS}
              <FMat w={200} top={["X", "+", "Y"]} left={["X", "Y"]} cells={[["Cov(X, X)", "Cov(X, Y)"], ["Cov(Y, X)", "Cov(Y, Y)"]]} />
              {FEqS}
              <FMat w={200} top={["X", "+", "Y"]} left={["X", "Y"]} cells={[["Var(X)", "Cov(X, Y)"], ["Cov(Y, X)", "Var(Y)"]]} />
              <div style={{ ...F_P, marginTop: 12 }}>
                ⑤ <Fi>Var</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>) = <Fi>a</Fi>²<Fi>Var</Fi>(<Fi>X</Fi>) + <Fi>b</Fi>²<Fi>Var</Fi>(<Fi>Y</Fi>) + 2<Fi>abCov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>)
                <br />
                <span style={F7_RED}>= Cov(aX + bY, aX + bY)</span>
              </div>
              <FMat top={["aX", "+", "bY"]} left={["aX", "+", "bY"]} cells={[["Var(aX + bY)"]]} />
              {FEqS}
              <FMat top={["aX", "+", "bY"]} left={["aX", "bY"]} cells={[["Cov(aX, aX)", "Cov(aX, bY)"], ["Cov(bY, aX)", "Cov(bY, bY)"]]} />
              <div style={{ marginTop: 6 }}>
                {FEqS}
                <FMat top={["aX", "+", "bY"]} left={["aX", "bY"]} cells={[["aaCov(X, X)", "abCov(X, Y)"], ["baCov(Y, X)", "bbCov(Y, Y)"]]} />
                {FEqS}
                <FMat top={["aX", "+", "bY"]} left={["aX", "bY"]} cells={[["a²Var(X)", "abCov(X, Y)"], ["baCov(Y, X)", "b²Var(Y)"]]} />
              </div>
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin7-rule" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 포트폴리오의 기대수익률과 분산 (7-6 ~ 7-8) ---------- */
function Fin7PortContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const til = (t) => <span style={{ textDecoration: "overline" }}>{t}</span>;
  const rd = (t) => <span style={{ color: F_OR }}>{t}</span>;
  const w = (s) => <Fi>w<sub>{s}</sub></Fi>;
  const sg = (s, p) => (
    <Fi>
      σ<sub>{s}</sub>
      {p && <sup>{p}</sup>}
    </Fi>
  );
  const hb = (t) => <span style={{ background: HL_BLUE, borderRadius: 8, padding: "0 6px" }}>{t}</span>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F7_EYE} title={F7_TITLE("제3절 포트폴리오의 기대수익률과 분산")} />

        <ContentBox accent={ACCENT} label="1. 2개의 위험자산">
          <div style={F_P}>
            ① 두 주식의 투자비중의 합은 1이다. &nbsp;• {w("A")} + {w("B")} = 1
            <br />② 포트폴리오의 수익률은 두 주식의 수익률을 투자비율대로 가중평균한다
            <br />
            &nbsp;&nbsp;• {til(<Fi>R<sub>p</sub></Fi>)} = {w("A")} × {til(<Fi>R<sub>A</sub></Fi>)} + {w("B")} × {til(<Fi>R<sub>B</sub></Fi>)}
            <br />③ 포트폴리오의 기대수익률
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>({til(<Fi>R<sub>p</sub></Fi>)}) = <Fi>E</Fi>({w("A")} × {til(<Fi>R<sub>A</sub></Fi>)} + {w("B")} × {til(<Fi>R<sub>B</sub></Fi>)})
            <br />
            &nbsp;&nbsp;• {fy(rd(<><Fi>E</Fi>(R̃<sub>p</sub>) = <Fi>w<sub>A</sub></Fi> × <Fi>E</Fi>(R̃<sub>A</sub>) + <Fi>w<sub>B</sub></Fi> × <Fi>E</Fi>(R̃<sub>B</sub>)</>))}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            <div style={{ width: 70, flexShrink: 0, borderRight: `1.5px solid ${CRITICAL_COLOR}`, position: "relative" }}>
              <span style={{ ...F7_RED, position: "absolute", bottom: 20, right: 6 }}>그림03 참고</span>
            </div>
            <div style={F_P}>
              ④ 포트폴리오의 위험(분산)
              <br />
              &nbsp;&nbsp;• <Fi>Var</Fi>(R̃<sub>p</sub>) = <Fi>Var</Fi>({w("A")} × R̃<sub>A</sub> + {w("B")} × R̃<sub>B</sub>)
              <br />
              &nbsp;&nbsp;• <Fi>Var</Fi>(R̃<sub>p</sub>) = {w("A")}² × <Fi>Var</Fi>(R̃<sub>A</sub>) + {w("B")}² × <Fi>Var</Fi>(R̃<sub>B</sub>) + 2 × {w("A")} × {w("B")} × <Fi>Cov</Fi>(R̃<sub>A</sub>, R̃<sub>B</sub>)
              <br />
              &nbsp;&nbsp;• {rd(<>{sg("p", 2)} = {w("A")}²{sg("A", 2)} + {w("B")}²{sg("B", 2)} + 2{w("A")}{w("B")}{sg("AB")}</>)} &nbsp;&nbsp;&nbsp; ({sg("AB")} = {sg("A")}{sg("B")}<Fi>ρ<sub>AB</sub></Fi>)
              <br />⑤ 포트폴리오의 분산은 개별주식과 포트폴리오 간의 공분산을 각 주식에 대한 투자비율로 가중평균하여 계산한다.
              <br />
              &nbsp;&nbsp;• <Fi>Var</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>Cov</Fi>(<Fi>R<sub>p</sub></Fi>, <Fi>R<sub>p</sub></Fi>) = <Fi>Cov</Fi>({w("A")}<Fi>R<sub>A</sub></Fi> + {w("B")}<Fi>R<sub>B</sub></Fi>, <Fi>R<sub>p</sub></Fi>)
              <br />
              &nbsp;&nbsp;• <Fi>Var</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>Cov</Fi>({w("A")}<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>p</sub></Fi>) + <Fi>Cov</Fi>({w("B")}<Fi>R<sub>B</sub></Fi>, <Fi>R<sub>p</sub></Fi>) = {w("A")}<Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>p</sub></Fi>) + {w("B")}<Fi>Cov</Fi>(<Fi>R<sub>B</sub></Fi>, <Fi>R<sub>p</sub></Fi>)
              <br />
              &nbsp;&nbsp;• {rd(<>{sg("p", 2)} = {w("A")}{sg("Ap")} + {w("B")}{sg("Bp")}</>)} = <Fi>A</Fi>의 공헌도 + <Fi>B</Fi>의 공헌도
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;➡ {rd(<><Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>p</sub></Fi>)</>)} = <Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, {w("A")}<Fi>R<sub>A</sub></Fi> + {w("B")}<Fi>R<sub>B</sub></Fi>) = {w("A")}<Fi>Var</Fi>(<Fi>R<sub>A</sub></Fi>) + {w("B")}<Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>B</sub></Fi>) {rd(<>= {w("A")}{sg("A", 2)} + {w("B")}{sg("AB")}</>)}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;➡ {rd(<><Fi>Cov</Fi>(<Fi>R<sub>B</sub></Fi>, <Fi>R<sub>p</sub></Fi>)</>)} = <Fi>Cov</Fi>(<Fi>R<sub>B</sub></Fi>, {w("A")}<Fi>R<sub>A</sub></Fi> + {w("B")}<Fi>R<sub>B</sub></Fi>) = {w("A")}<Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>B</sub></Fi>) + {w("B")}<Fi>Var</Fi>(<Fi>R<sub>B</sub></Fi>) {rd(<>= {w("A")}{sg("AB")} + {w("B")}{sg("B", 2)}</>)}
              <br />⑥ 공헌도 : 포트폴리오의 위험 중 개별자산과 관련된 위험
              <br />⑦ 공헌비율 : 포트폴리오의 위험 중 개별자산의 위험이 차지하는 정도
              <br />
              &nbsp;&nbsp;• {rd(<>100% = {w("A")}<FFrac n={sg("Ap")} d={sg("p", 2)} /> + {w("B")}<FFrac n={sg("Bp")} d={sg("p", 2)} /></>)} = <Fi>A</Fi>의 공헌비율 + <Fi>B</Fi>의 공헌비율
            </div>
          </div>
          <FFig
            title={
              <>
                <span style={{ color: CRITICAL_COLOR }}>★★★</span> • 그림 03 &nbsp;분산-공분산 행렬을 이용한 포트폴리오 분산의 계산
              </>
            }
            minWidth={720}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14, ...F_MATH, fontSize: 12.5, color: "#C7C2B4" }}>
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "60px 160px 160px", textAlign: "center" }}>
                  <span />
                  <span>
                    (<span style={{ color: F_RD }}>w<sub>A</sub></span>)A
                  </span>
                  <span>
                    (<span style={{ color: F_BL }}>w<sub>B</sub></span>)B
                  </span>
                </div>
                {[
                  ["A", "A", <>{hb(<>w<sub>A</sub>σ<sub>A</sub>² &nbsp;&nbsp;+&nbsp;&nbsp; w<sub>B</sub>σ<sub>AB</sub></>)}</>],
                  ["B", "B", <>{hb(<>w<sub>A</sub>σ<sub>AB</sub> &nbsp;&nbsp;+&nbsp;&nbsp; w<sub>B</sub>σ<sub>B</sub>²</>)}</>],
                ].map(([l, s, c], i) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "60px 320px", alignItems: "center", marginTop: 4 }}>
                    <span>
                      (<span style={{ color: i ? F_BL : F_RD }}>w<sub>{s}</sub></span>){l}
                    </span>
                    <div style={{ border: `2px solid ${F_BL}`, padding: "8px 0", textAlign: "center" }}>{c} ⟶</div>
                  </div>
                ))}
              </div>
              <div style={{ border: `1px solid ${F_GR}`, padding: 6 }}>
                <div style={{ textAlign: "center" }}>P</div>
                <div style={{ border: `2px solid ${F_OR}`, padding: "4px 10px", lineHeight: 2.6 }}>
                  A &nbsp; <span style={{ color: F_RD }}>w<sub>A</sub></span> × <span style={{ border: `1.5px solid ${F_BL}`, padding: "0 3px" }}>σ<sub>Ap</sub></span> <span style={{ color: F_GR }}>⟶ A의 공헌도</span>
                  <br />B &nbsp; <span style={{ color: F_RD }}>w<sub>B</sub></span> × <span style={{ border: `1.5px solid ${F_BL}`, padding: "0 3px" }}>σ<sub>Bp</sub></span> <span style={{ color: F_GR }}>⟶ B의 공헌도</span>
                </div>
                <div style={{ textAlign: "center", color: F_OR }}>↓</div>
                <div style={{ border: `2px solid ${F_OR}`, textAlign: "center", padding: 6, color: F_OR }}>σ<sub>P</sub>²</div>
              </div>
              <div style={{ width: 150 }}>
                <FMe>σ<sub>Ap</sub> : A가 포트폴리오에 들어왔을 때 어느 정도의 위험을 갖고 있는지</FMe>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. n개의 위험자산">
          <div style={F_EQ}>
            ① 포트폴리오의 기대수익률 : <Fi>E</Fi>(<Fi>R<sub>p</sub></Fi>) = <FSum bot="i=1" /> <Fi>w<sub>i</sub>E</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>w</Fi>₁<Fi>E</Fi>(<Fi>R</Fi>₁) + <Fi>w</Fi>₂<Fi>E</Fi>(<Fi>R</Fi>₂) + ⋯ + <Fi>w<sub>n</sub>E</Fi>(<Fi>R<sub>n</sub></Fi>)
            <br />② 포트폴리오의 위험(분산) : <Fi>Var</Fi>(<Fi>R<sub>p</sub></Fi>) = <FSum bot="i=1" />
            <FSum bot="j=1" /> <Fi>w<sub>i</sub>w<sub>j</sub>σ<sub>ij</sub></Fi>
          </div>
          <div style={F_P}>③ 포트폴리오의 분산은 개별주식과 포트폴리오 간의 공분산을 각 주식에 대한 투자비율로 가중평균하여 계산한다.</div>
          <div style={F_EQ}>
            <Fi>Var</Fi>(<Fi>R<sub>p</sub></Fi>) = <FSum bot="i=1" /> <Fi>w<sub>i</sub>σ<sub>ip</sub></Fi> = <Fi>w</Fi>₁<Fi>σ</Fi>
            <sub>1p</sub> + <Fi>w</Fi>₂<Fi>σ</Fi>
            <sub>2p</sub> + ⋯ + <Fi>w<sub>n</sub>σ<sub>np</sub></Fi>
          </div>
          <div style={F_P}>④ 포트폴리오를 구성하는 주식의 수가 늘어날수록 포트폴리오의 분산은 개별주식의 분산보다는 개별주식 간의 공분산에 의해 더 크게 영향을 받는다.</div>
        </ContentBox>

        <NotesSection storageKey="notes-fin7-port" accent={ACCENT} />
      </div>
    </div>
  );
}

/* 2자산 포트폴리오 결합선 [σ, E] */
const fPort = (sA, sB, eA, eB, r, w0 = -0.25, w1 = 1.25, n = 80) => {
  const out = [];
  for (let k = 0; k <= n; k++) {
    const w = w0 + ((w1 - w0) * k) / n;
    const v = w * w * sA * sA + (1 - w) * (1 - w) * sB * sB + 2 * w * (1 - w) * sA * sB * r;
    out.push([Math.sqrt(Math.max(0, v)), w * eA + (1 - w) * eB]);
  }
  return out;
};
const fMvpW = (sA, sB, r) => (sB * sB - sA * sB * r) / (sA * sA + sB * sB - 2 * sA * sB * r);
function FWLabels({ eA, eB }) {
  return [1.25, 1, 0.75, 0.5, 0.25, 0, -0.25].map((w) => ({ t: "line", pts: [[0, w * eA + (1 - w) * eB], [70, w * eA + (1 - w) * eB]], c: "#3A414A", w: 1, dash: true }));
}
function FCombo({ sA, sB, pink }) {
  const eA = 40,
    eB = 20;
  const pts = (r) => fPort(sA, sB, eA, eB, r);
  const wm0 = fMvpW(sA, sB, 0);
  const m0 = fPort(sA, sB, eA, eB, 0, wm0, wm0, 1)[0];
  const wm1 = fMvpW(sA, sB, -1);
  const m1 = fPort(sA, sB, eA, eB, -1, wm1, wm1, 1)[0];
  return (
    <div style={{ display: "flex", alignItems: "flex-start" }}>
      <FG
        w={420}
        h={300}
        xM={70}
        yM={50}
        xl="σ"
        yl="E(R)"
        ox={false}
        items={[
          ...FWLabels({ eA, eB }),
          { t: "line", pts: pts(-1), c: F_RD },
          { t: "line", pts: pts(0), c: F_GR },
          { t: "line", pts: pts(1), c: F_OR },
          { t: "pt", x: sA, y: eA, label: "A", dx: -12 },
          { t: "pt", x: sB, y: eB, label: "B", dx: -12, dy: 14 },
          { t: "pt", x: m0[0], y: m0[1], c: F_GR, label: "MVP", dx: -30, dy: 12 },
          { t: "pt", x: m1[0], y: m1[1], c: F_RD, label: "MVP", dx: 4, dy: 14 },
          { t: "yt", y: 40, s: "40%" },
          { t: "yt", y: 20, s: "20%" },
          { t: "xt", x: sA, s: `${sA}%`, y: eA },
          ...(sA !== sB ? [{ t: "xt", x: sB, s: `${sB}%`, y: eB }] : []),
          { t: "txt", x: 4, y: 35, s: "ρAB = −1", c: F_RD, size: 10 },
          { t: "txt", x: m0[0] - 2, y: 33, s: "ρAB = 0", c: F_GR, size: 10, a: "end" },
          { t: "txt", x: sA === sB ? sA - 1 : 40, y: 30.5, s: "ρAB = 1", c: F_OR, size: 10, a: sA === sB ? "end" : "start" },
          ...(pink
            ? [
                { t: "arrow", from: [39, 32.5], to: [m0[0] + 3, 32.5], c: "#E06AB4" },
                { t: "txt", x: 29, y: 29.6, s: "분산투자효과", c: "#E06AB4", size: 9.5, a: "middle" },
              ]
            : []),
        ]}
      />
      <div style={{ fontSize: 11.5, color: "#C7C2B4", ...F_MATH, lineHeight: "33.6px", marginTop: 6 }}>
        {[1.25, 1, 0.75, 0.5, 0.25, 0, -0.25].map((w) => (
          <div key={w}>
            w<sub>A</sub> = {w}, w<sub>B</sub> = {+(1 - w).toFixed(2)}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 제4절 1~2 위험분산효과 (7-9 ~ 7-11) ---------- */
function Fin7DivContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sg = (s, p) => (
    <Fi>
      σ<sub>{s}</sub>
      {p && <sup>{p}</sup>}
    </Fi>
  );
  const w = (s) => <Fi>w<sub>{s}</sub></Fi>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F7_EYE} title={F7_TITLE("제4절 포트폴리오 선택이론 (1) 위험분산효과")} />

        <ContentBox accent={ACCENT} label="1. 포트폴리오 위험분산효과">
          <div style={F_P}>
            ① 위{fy("험분산효과(diversification effect) 또는 포트폴리오효과(portfolio effect) : 포트폴리오를 구성했을 때 기대수익률에 미치는 영향은 없으면서 위험이 감소하는 효과를 말한다. 기대수익률이 감소하면서 표준편차가 감소하는 것은 위험분산효과가 아니다")}. <span style={F7_RED}>→ 주식의 투자비중은 변하지 않음</span>
            <br />② 포트폴리오를 구성하는 개별 자산들의 수익률이 동일하게 변하지 않아 서로의 변화를 상쇄하기 때문에 위험분산효과가 발생한다.
            <br />③ 상관계수가 1인 주식들을 이용하여 포트폴리오를 구성한 경우 위험분산효과가 전혀 없다.
            <br />④ 상관계수가 −1인 주식들을 이용하여 포트폴리오를 구성한 경우 위험을 완전히 제거할 수 있다.
            <br />⑤ {fy("분산투자이득 = 분산효과 없을 때의 표준편차 − 현재 표준편차")}
            <br />
            <span style={{ paddingLeft: 102 }}>{fy("= 상관계수가 1 일때의 표준편차 − 현재 상관계수에서의 표준편차")}</span>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 2개의 위험자산으로 구성된 포트폴리오의 위험분산효과">
          <div style={F_P}>
            ① 상관계수는 포트폴리오의 기대수익률과 무관하다. &nbsp;• <Fi>E</Fi>(R̃<sub>p</sub>) = {w("A")}<Fi>E</Fi>(R̃<sub>A</sub>) + {w("B")}<Fi>E</Fi>(R̃<sub>B</sub>)
            <br />② {fy("상관계수가 작을수록 포트폴리오의 분산은 점차 작아진다")}.
            <br />
            &nbsp;&nbsp;• {fy(<>{sg("P", 2)} = {w("A")}²{sg("A", 2)} + {w("B")}²{sg("B", 2)} + 2{w("A")}{w("B")}{sg("AB")} = {w("A")}²{sg("A", 2)} + {w("B")}²{sg("B", 2)} + 2{w("A")}{w("B")}{sg("A")}{sg("B")}<Fi>ρ<sub>AB</sub></Fi></>)}
            <br />③ 포트폴리오 결합선 또는 투자기회집합 : 투자비율의 변화에 따른 포트폴리오 조합을 나타낸 선으로 두 주식의 상관계수가 1 또는 −1인 경우 포트폴리오 결합선이 직선으로 나타나며, 이외의 경우에는 곡선으로 나타난다.
            <br />④ 공매 : 개별주식의 투자비율이 0보다 작은 경우 (<Fi>w<sub>i</sub></Fi> &lt; 0)
            <br />⑤ 공매가 불가능한 경우 두 주식으로 구성한 포트폴리오의 기대수익률은 두 주식의 기대수익률 사이에 존재한다.
            <br />⑥ 공매가 가능한 경우 두 주식으로 구성한 포트폴리오의 기대수익률은 각 주식의 기대수익률보다 클 수도 있으며 작을 수도 있다.
          </div>
          {[
            ["(1) 상관계수가 1인 경우", "1", <>({w("A")}{sg("A")} + {w("B")}{sg("B")})²</>, <>{sg("p")} = |{w("A")}{sg("A")} + {w("B")}{sg("B")}|</>, "상관계수가 1인 경우 포트폴리오 구성에 따른 위험분산효과가 전혀 없다.", <>{w("A")} = − <FFrac n={sg("B")} d={<>{sg("A")} − {sg("B")}</>} /> (공매 필요, {sg("p")} = 0 · 단 {sg("A")} ≠ {sg("B")})</>],
            ["(2) 상관계수가 0인경우", "0", <>{w("A")}²{sg("A", 2)} + {w("B")}²{sg("B", 2)}</>, <>{sg("p")} = √({w("A")}²{sg("A", 2)} + {w("B")}²{sg("B", 2)})</>, "상관계수가 1인 경우와 다르게 위험분산효과가 존재하여 포트폴리오의 위험이 개별주식에 투자한 경우보다 감소하게 된다.", <>{w("A")} = <FFrac n={sg("B", 2)} d={<>{sg("A", 2)} + {sg("B", 2)}</>} /> &nbsp;→ {sg("MVP", 2)} = <FFrac n={<>{sg("A", 2)}{sg("B", 2)}</>} d={<>{sg("A", 2)} + {sg("B", 2)}</>} /></>],
            ["(3) 상관계수가 −1인 경우", "(−1)", <>({w("A")}{sg("A")} − {w("B")}{sg("B")})²</>, <>{sg("p")} = |{w("A")}{sg("A")} − {w("B")}{sg("B")}|</>, "상관계수가 −1인 경우 위험분산효과가 극대화된다.", <>{w("A")} = <FFrac n={sg("B")} d={<>{sg("A")} + {sg("B")}</>} /> ({sg("p")} = 0, 무위험포트폴리오)</>],
          ].map(([h, r, v, s, t, mv], i) => (
            <div key={i} style={{ ...F_P, marginTop: 8 }}>
              <b>{h}</b>
              <br />① 포트폴리오 분산 : {sg("p", 2)} = {w("A")}²{sg("A", 2)} + {w("B")}²{sg("B", 2)} + 2{w("A")}{w("B")}{sg("A")}{sg("B")} × <span style={{ color: F_RD }}>{r}</span> = {v}
              <br />② 포트폴리오 표준편차 : {fy(s)}
              <br />③ {fy(t)}
              <br />④ 최소분산포트폴리오 : {mv} <span style={{ fontSize: 10.5, color: "#8A8F98", border: "1px solid #3A4048", borderRadius: 3, padding: "0 4px", marginLeft: 4 }}>원본 외 정리</span>
            </div>
          ))}
          <FFig title="• 그림 04  상관계수와 포트폴리오 결합선 − 두 주식의 표준편차가 동일한 경우" minWidth={640}>
            <FCombo sA={30} sB={30} />
          </FFig>
          <FFig title="• 그림 05  상관계수와 포트폴리오 결합선 − 두 주식의 표준편차가 다른 경우" minWidth={640}>
            <FCombo sA={50} sB={30} pink />
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin7-div" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 3 최소분산포트폴리오의 특징 (7-12 ~ 7-14) ---------- */
function Fin7MvpContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sg = (s, p) => (
    <Fi>
      σ<sub>{s}</sub>
      {p && <sup>{p}</sup>}
    </Fi>
  );
  const w = (s) => <Fi>w<sub>{s}</sub></Fi>;
  const gb = (t) => <span style={{ border: `1.5px solid ${F_GR}`, padding: "0 3px" }}>{t}</span>;
  const rhos = [
    [-1, "#E2574C"],
    [-0.75, "#E8963A"],
    [-0.5, "#8B5A2B"],
    [-0.25, "#9CCB3B"],
    [0, "#4AA3DF"],
    [0.25, "#3B4BA0"],
    [0.5, "#8E5BC6"],
    [0.75, "#9AA4AE"],
    [1, "#C7C2B4"],
  ];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F7_EYE} title={F7_TITLE("제4절 포트폴리오 선택이론 (2) 최소분산포트폴리오")} />

        <ContentBox accent={ACCENT} label="3. 최소분산포트폴리오의 특징">
          <div style={F_P}>
            ① 최{fy("소분산포트폴리오(MVP ; minimum variance portfolio) : 구성가능한 포트폴리오 조합 중에서 위험이 가장 작은 포트폴리오")}
          </div>
          <div style={F_EQ}>
            ② {sg("p", 2)} = {w("A")}²{sg("A", 2)} + {w("B")}²{sg("B", 2)} + 2{w("A")}{w("B")}{sg("AB")} = {w("A")}²{sg("A", 2)} + (1 − {w("A")})²{sg("B", 2)} + 2{w("A")}(1 − {w("A")}){sg("AB")} ➡ 최소화
            <br />③ 최소분산포트폴리오를 구성하기 위한 <Fi>A</Fi>주식의 투자비율
            <br />
            &nbsp;&nbsp;• <FFrac n={<>∂{sg("p", 2)}</>} d={<>∂{w("A")}</>} /> = 2{w("A")}{sg("A", 2)} + 2(1 − {w("A")}){sg("B", 2)} × (−1) + 2{sg("AB")} − 4{w("A")}{sg("AB")} = 0
          </div>
          <div style={{ ...F_EQ, border: `2px solid ${HL_YELLOW}`, color: F_RD, display: "inline-block" }}>
            ➡ {w("A")} = <FFrac n={<>{sg("B", 2)} − {sg("AB")}</>} d={<>{sg("A", 2)} + {sg("B", 2)} − 2{sg("AB")}</>} /> <span style={{ color: CRITICAL_COLOR }}>★</span>
          </div>
          <div style={F_P}>
            ④ {fy("포트폴리오 결합선은 최소분산포트폴리오를 기준으로 상하대칭 형태이")}다. 만약 <Fi>n</Fi>개의 위험자산의 표준편차가 모두 같고, 자산간의 공분산이 서로 같으면 위험자산에 1/<Fi>n</Fi>의 투자비율로 투자하여 최소분산포트폴리오를 구성할 수 있다.
            <br />⑤ {fy("개별주식을 포함한 모든 투자기회집합의 포트폴리오와 최소분산포트폴리오 간의 공분산은 최소분산포트폴리오의 분산과 같다")}.
            <br />
            &nbsp;&nbsp;➡ <Fi>Var</Fi>(<Fi>R<sub>MVP</sub></Fi>) = <Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>MVP</sub></Fi>) = <Fi>Cov</Fi>(<Fi>R<sub>B</sub></Fi>, <Fi>R<sub>MVP</sub></Fi>) = <Fi>Cov</Fi>(<Fi>R<sub>p</sub></Fi>, <Fi>R<sub>MVP</sub></Fi>)
            <br />⑥ {fy("두개의 주식으로 포트폴리오를 구성하는 경우 두 주식 간의 상관계수가 작아질수록 최소분산포트폴리오의 기대수익률은 커진다")}.
            <br />⑦ 두 주식의 표준편차가 다른 경우 표준편차가 작은 주식에 100% 투자하는 것이 최소분산포트폴리오가 되는 점을 이용하여 두 주식의 상관계수의 범위를 구할 수 있다.
          </div>
          <div style={F_EQ}>
            • {w("A")} = <FFrac n={<>{sg("B", 2)} − {sg("AB")}</>} d={<>{sg("A", 2)} + {sg("B", 2)} − 2{sg("AB")}</>} /> = 0, {w("B")} = 1 &nbsp;&nbsp;&nbsp; {fy(<>({sg("A")} &gt; {sg("B")}이라 가정)</>)}
            <br />➡ {sg("B", 2)} − {sg("AB")} = 0 ➡ {sg("B")}{sg("B")} − {sg("A")}{sg("B")}<Fi>ρ<sub>AB</sub></Fi> = 0 ➡ {sg("B")} = {sg("A")}<Fi>ρ<sub>AB</sub></Fi> ➡{" "}
            <span style={{ border: `2px solid ${HL_YELLOW}`, padding: "2px 6px", color: F_BL }}>
              <Fi>ρ<sub>AB</sub></Fi> = <FFrac n={sg("B")} d={sg("A")} />
            </span>{" "}
            <span style={F7_RED}>← 작은 표준편차 / 큰 표준편차</span>
          </div>
          <div style={F_P}>
            &nbsp;&nbsp;➡ 공매가 불가능하며 두 주식의 상관계수의 범위가 <FFrac n={sg("B")} d={sg("A")} /> ≦ <Fi>ρ<sub>AB</sub></Fi> ≦ 1인 경우 표준편차가 작은 주식(<Fi>B</Fi>)에 100% 투자하는 것이 최소분산포트폴리오
            <br />• 두 주식의 상관계수가 <FFrac n={sg("B")} d={sg("A")} /> &gt; <Fi>ρ<sub>AB</sub></Fi> ≧ −1인 경우 위험(표준편차)이 감소하면서 기대수익률이 커진다.
          </div>

          <FFig title="• 그림 06  최소분산포트폴리오를 구성하기 위한 투자비율" minWidth={640}>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal", lineHeight: 2.4 }}>
              <Fi>Var</Fi>(<Fi>R<sub>MVP</sub></Fi>) = <Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>MVP</sub></Fi>) = <Fi>Cov</Fi>(<Fi>R<sub>B</sub></Fi>, <Fi>R<sub>MVP</sub></Fi>) = <Fi>Cov</Fi>(<Fi>R<sub>p</sub></Fi>, <Fi>R<sub>MVP</sub></Fi>)
              <div style={{ display: "grid", gridTemplateColumns: "150px 40px 110px 40px 1fr", alignItems: "center" }}>
                <div>
                  {sg("AV")} = {gb(sg("MVP", 2))}
                  <br />
                  {sg("BV")} = {gb(sg("MVP", 2))}
                </div>
                <span style={{ color: F_OR }}>➞</span>
                <div>
                  {sg("AV")} = {gb("1")}
                  <br />
                  {sg("BV")} = {gb("1")}
                </div>
                <span style={{ color: F_OR }}>➞</span>
                <div>
                  {w("A")}{sg("A", 2)} + {w("B")}{sg("AB")} = 1
                  <br />
                  {w("A")}{sg("AB")} + {w("B")}{sg("B", 2)} = 1
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", alignItems: "center" }}>
                <div style={{ color: F_GR }}>
                  ↓ {sg("MVP", 2)} × <Fi>C</Fi> = 1로 치환 ↑
                </div>
                <div>
                  <span style={{ color: F_OR }}>↓</span> {w("A")} + {w("B")} = <Fi>C</Fi> <span style={{ color: F_RD }}>──재조정──▶</span> {w("A")} + {w("B")} = 1
                </div>
              </div>
              <div style={{ color: F_BL, paddingLeft: 120 }}>
                ┈┈▶ {sg("MVP", 2)} = <FFrac n="1" d={<Fi>C</Fi>} /> ┈┈▶ (재조정)
              </div>
            </div>
          </FFig>

          <FFig title="• 그림 07  최소분산포트폴리오의 도출" minWidth={660}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal", lineHeight: 2.2 }}>
                {sg("p", 2)} = {w("A")} × {sg("Ap")} + {w("B")} × {sg("Bp")}
                <br />┌ {sg("Ap")} = {w("A")} × {sg("A", 2)} + {w("B")} × {sg("AB")}
                <br />└ {sg("Bp")} = {w("A")} × {sg("AB")} + {w("B")} × {sg("B", 2)}
                <br />
                <span style={{ color: F_GR }}>{w("A")} = 0</span> <span style={{ color: F_OR }}>──────▶</span> <span style={{ color: F_BL }}>{w("A")} = 1</span>
                <br />
                <span style={{ color: F_GR }}>{sg("AB")}</span> <span style={{ color: F_OR }}>──{sg("Ap")}──▶</span> <span style={{ color: F_BL }}>{sg("A", 2)}</span>
                <br />
                <span style={{ color: F_GR }}>{sg("B", 2)}</span> <span style={{ color: F_OR }}>──{sg("Bp")}──▶</span> <span style={{ color: F_BL }}>{sg("AB")}</span>
              </div>
              <FG
                w={300}
                h={210}
                xM={10}
                yM={10}
                xl="wA"
                yl=""
                ox={false}
                items={[
                  { t: "line", pts: [[0, 7.5], [10, 3]], c: F_BL },
                  { t: "line", pts: [[0, 3], [10, 8.5]], c: F_GR },
                  { t: "pt", x: 1.5, y: 7.5 - 0.675, c: F_BL, label: "σBp" },
                  { t: "pt", x: 1.5, y: 3 + 0.825, c: F_GR, label: "σAp", dy: 12 },
                  { t: "pt", x: 4.4, y: 5.42, c: F_OR, label: "σAp = σBp", dx: -30, dy: -8 },
                  { t: "pt", x: 7.5, y: 7.5 - 3.375, c: F_BL, label: "σBp", dy: 12 },
                  { t: "pt", x: 7.5, y: 3 + 4.125, c: F_GR, label: "σAp" },
                  { t: "xt", x: 1.5, s: "①", y: 7 },
                  { t: "xt", x: 4.4, s: "②", y: 5.4 },
                  { t: "xt", x: 7.5, s: "③", y: 7.1 },
                  { t: "yt", y: 7.5, s: "σB²" },
                  { t: "yt", y: 3, s: "σAB" },
                  { t: "txt", x: 10, y: 8.8, s: "σA²", c: "#C7C2B4", a: "end" },
                  { t: "txt", x: 10, y: 2.2, s: "σAB", c: "#C7C2B4", a: "end" },
                ]}
              />
            </div>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal", lineHeight: 2 }}>
              ① <span style={{ color: F_BL }}>{sg("Bp")}</span> &gt; <span style={{ color: F_GR }}>{sg("Ap")}</span> ➡ {sg("p", 2)} = 0.2 × <span style={{ color: F_GR }}>0.02</span> + 0.8 × <span style={{ color: F_BL }}>0.06</span> = 0.052
              <br />② <span style={{ color: F_BL }}>{sg("Bp")}</span> = <span style={{ color: F_GR }}>{sg("Ap")}</span> ➡ {sg("p", 2)} = 0.4 × <span style={{ color: F_GR }}>0.04</span> + 0.6 × <span style={{ color: F_BL }}>0.04</span> = 0.04 <span style={{ color: F_RD }}>➡ MVP</span>
              <br />③ <span style={{ color: F_BL }}>{sg("Bp")}</span> &lt; <span style={{ color: F_GR }}>{sg("Ap")}</span> ➡ {sg("p", 2)} = 0.6 × <span style={{ color: F_GR }}>0.07</span> + 0.4 × <span style={{ color: F_BL }}>0.03</span> = 0.054
            </div>
          </FFig>

          <FFig title="• 그림 08  최소분산포트폴리오의 특징" minWidth={560}>
            <FGRow>
              <FG
                title="(a) σP = σQ ➡ ½P + ½Q ➡ MVP"
                w={260}
                h={200}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: fPort(40, 30, 8, 2, 0, -0.3, 1.3).map(([s, e]) => [s / 6, e]), c: "#C7C2B4" },
                  { t: "line", pts: [[0, 5.1], [9.5, 5.1]], c: "#5B6470", w: 1, dash: true },
                  { t: "pt", x: 24 / 6, y: 5.11, c: F_RD, label: "MVP", dy: 14 },
                  { t: "pt", x: 6.7, y: 8.2, c: F_GR, label: "P", dx: -12 },
                  { t: "pt", x: 6.7, y: 2.0, c: F_BL, label: "Q", dx: -12, dy: 14 },
                  { t: "arrow", from: [6.7, 5.1], to: [6.7, 7.8], c: F_OR },
                  { t: "arrow", from: [6.7, 5.1], to: [6.7, 2.4], c: F_OR },
                  { t: "txt", x: 7, y: 5.6, s: "상하대칭", c: F_OR },
                ]}
              />
              <FG
                title="(b) Var(R_MVP) = Cov(R_A, R_MVP) = Cov(R_B, R_MVP) = Cov(R_P, R_MVP)"
                w={300}
                h={200}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: fPort(40, 30, 8, 2, 0, -0.3, 1.3).map(([s, e]) => [s / 6, e]), c: "#C7C2B4" },
                  { t: "line", pts: [[0, 5.1], [9.5, 5.1]], c: "#5B6470", w: 1, dash: true },
                  { t: "pt", x: 24 / 6, y: 5.11, c: F_RD, label: "MVP", dy: 14 },
                  { t: "pt", x: 7.5, y: 8.9, c: F_BL, label: "A", dy: 14 },
                  { t: "pt", x: 4.5, y: 6.4, c: F_GR, label: "P = A + B", dx: -40 },
                  { t: "pt", x: 4.5, y: 3.8, c: F_BL, label: "B", dx: -12, dy: 14 },
                ]}
              />
            </FGRow>
          </FFig>

          <FFig
            title={
              <>
                <span style={{ color: CRITICAL_COLOR }}>★★</span> • 그림 09 &nbsp;상관계수와 최소분산포트폴리오
              </>
            }
            minWidth={560}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <FG
                w={420}
                h={330}
                xM={60}
                yM={60}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  ...rhos.map(([r, c]) => ({ t: "line", pts: fPort(40, 20, 50, 30, r, -1.5, 1.6, 120).map(([s, e]) => [s, e - 0]).filter(([s, e]) => e >= 0 && e <= 60), c, w: 1.6 })),
                  ...rhos.slice(0, 8).map(([r, c]) => {
                    const wm = fMvpW(40, 20, r);
                    const p = fPort(40, 20, 50, 30, r, wm, wm, 1)[0];
                    return { t: "pt", x: p[0], y: p[1], c };
                  }),
                  { t: "pt", x: 40, y: 50, label: "A", dy: 14 },
                  { t: "pt", x: 20, y: 30, label: "B", dy: 14 },
                ]}
              />
              <div style={{ fontSize: 11.5, ...F_MATH, lineHeight: 1.7 }}>
                {rhos.map(([r, c]) => (
                  <div key={r} style={{ color: c }}>
                    ρ = {r}
                  </div>
                ))}
              </div>
            </div>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin7-mvp" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 4~5 n개 자산 · 최적포트폴리오 (7-14 ~ 7-17) ---------- */
function Fin7FrontierContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const ob = (t) => <span style={{ textDecoration: "overline" }}>{t}</span>;
  const si2 = (
    <Fi>
      {ob("σ")}
      <sub>i</sub>
      <sup>2</sup>
    </Fi>
  );
  const sij = (
    <Fi>
      {ob("σ")}
      <sub>ij</sub>
    </Fi>
  );
  const n1 = <FFrac n="1" d={<Fi>n</Fi>} />;
  const fr = (y) => 1.2 + 0.09 * (y - 3) * (y - 3);
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F7_EYE} title={F7_TITLE("제4절 포트폴리오 선택이론 (3) n개 자산 · 최적포트폴리오")} />

        <ContentBox accent={ACCENT} label="4. n개의 위험자산으로 구성된 포트폴리오의 위험분산효과">
          <div style={F_P}>
            ① 주식수를 늘려 <Fi>n</Fi>개의 주식에 투자하는 경우는 복잡하므로 단순화하기 위하여 {fy("n개의 주식에 1/n씩 균등하게 투자하여 포트폴리오를 구성하는 것으로 가정")}한다.
            <br />② 포트폴리오의 기대수익률
          </div>
          <div style={F_EQ}>
            <Fi>E</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>w</Fi>₁<Fi>E</Fi>(<Fi>R</Fi>₁) + <Fi>w</Fi>₂<Fi>E</Fi>(<Fi>R</Fi>₂) + ⋯ + <Fi>w<sub>n</sub>E</Fi>(<Fi>R<sub>n</sub></Fi>) = {n1}<Fi>E</Fi>(<Fi>R</Fi>₁) + {n1}<Fi>E</Fi>(<Fi>R</Fi>₂) + ⋯ + {n1}<Fi>E</Fi>(<Fi>R<sub>n</sub></Fi>) = {n1}<FSum bot="i=1" /><Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>)
          </div>
          <div style={F_P}>③ 포트폴리오의 위험(분산)</div>
          <div style={{ ...F_EQ, lineHeight: 2.8 }}>
            <Fi>Var</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>w</Fi>₁²<Fi>σ</Fi>₁² + <Fi>w</Fi>₂²<Fi>σ</Fi>₂² + ⋯ + <Fi>w</Fi>₁<Fi>w</Fi>₂<Fi>σ</Fi>₁₂ + <Fi>w</Fi>₁<Fi>w</Fi>₃<Fi>σ</Fi>₁₃ + ⋯
            <br />= ({n1})²<Fi>σ</Fi>₁² + ({n1})²<Fi>σ</Fi>₂² + ⋯ + ({n1})²<Fi>σ</Fi>₁₂ + ({n1})²<Fi>σ</Fi>₁₃ + ⋯ = ({n1})²(<Fi>σ</Fi>₁² + <Fi>σ</Fi>₂² + ⋯) + ({n1})²(<Fi>σ</Fi>₁₂ + <Fi>σ</Fi>₁₃ + ⋯)
            <br />= ({n1})²(<Fi>n</Fi> × <FUnder cap={<FMe>평균</FMe>}>{si2}</FUnder>) + ({n1})²{"{"}<Fi>n</Fi>(<Fi>n</Fi> − 1) × <FUnder cap={<FMe>평균</FMe>}>{sij}</FUnder>{"}"}
            <br />= ({n1} × {si2}) + (<FFrac n={<><Fi>n</Fi> − 1</>} d={<Fi>n</Fi>} /> × {sij}) = ({n1} × {si2}) + ({sij} − {n1} × {sij})
            <br />= <span style={{ border: `2px solid ${HL_YELLOW}`, padding: "2px 6px", color: F_RD }}>{n1}({si2} − {sij}) + {sij}</span> = {n1}(분산평균 − 공분산평균) + 공분산평균
          </div>
          <div style={F_P}>④ 분산효과를 극대화시키기 위하여 구성주식수인 <Fi>n</Fi>을 무한대로 늘린다고 가정하더라도 포트폴리오의 위험은 완전히 제거되지 않는다.</div>
          <div style={{ ...F_EQ, color: F_RD }}>
            <Fi>{ob("σ")}</Fi>
            <sub>p</sub>
            <sup>2</sup> = lim<sub>n→∞</sub> {n1}({si2} − {sij}) + {sij} = {sij}
          </div>
          <div style={F_P}>
            ⑤ {fy("체계적위험(systematic risk) : 분산투자를 통해서도 제거되지 않는 위험. 분산불가능위험")}
            <br />⑥ {fy("비체계적위험 : 분산투자를 통해서 사라지는 위험. 분산가능위험")}
            <br />⑦ 포트폴리오를 구성해서 제거되는 비체계적위험은 투자자가 궁극적으로 부담하지 않을 위험이므로 비체계적위험 부분에 대해서 위험에 대한 보상을 요구하지 않는다.
            <br />⑧ {fy("포트폴리오를 구성해도 제거되지 않는 체계적위험이 투자자가 궁극적으로 부담하는 위험이므로 체계적위험 부분에 대해서 위험에 대한 보상을 요구한다")}.
            <br />⑨ 합리적 투자자에 의해 잘 구성된 포트폴리오의 기대수익률은 체계적위험에 의해 결정된다.
          </div>
          <FFig title="• 그림 10  체계적위험과 비체계적위험" minWidth={540}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <FG
                w={300}
                h={200}
                xl="n"
                yl="총위험(σp²)"
                ox={false}
                items={[
                  { t: "fn", f: (n) => 3 + 6.5 / n, from: 0.75, to: 9, c: "#C7C2B4" },
                  { t: "line", pts: [[0, 3], [9.5, 3]], c: "#5B6470", w: 1, dash: true },
                  { t: "yt", y: 3, s: "σ̄ij" },
                  { t: "arrow", from: [2.5, 3.1], to: [2.5, 5.4], c: F_BL },
                  { t: "arrow", from: [2.5, 2.9], to: [2.5, 0.1], c: F_RD },
                ]}
              />
              <div style={{ fontSize: 12, lineHeight: 4 }}>
                <span style={{ color: F_BL }}>
                  분산가능위험(비체계적위험) = {n1}({si2} − {sij})
                </span>
                <br />
                <span style={{ color: F_RD }}>분산불가능위험(체계적위험) = {sij}</span>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 최적포트폴리오의 선택과정">
          <div style={F_P}>
            ① 투자기회집합(opportunity set) 또는 평균분산조합(mean−variance combinations) : 시장에 존재하는 개별자산으로 구성가능한 포트폴리오
            <br />② 프런티어 포트폴리오(frontier portfolio) : 투자기회집합 중 동일한 수익률을 가진 포트폴리오 중 위험이 가장 작은 포트폴리오를 말하며, 최소분산포트폴리오 집합(<Fi>MVS</Fi> ; minimum variance portfolio set)이라고도 한다.
            <br />③ <Fi>Global MVP</Fi>(global minimum variance portfolio) : 최소분산포트폴리오 집합 중에서 위험이 가장 작은 포트폴리오
            <br />④ 효율적 프런티어(efficient frontier) : 프런티어 포트폴리오 중에서 지배원리를 충족하는 것을 말하며, 프런티어 포트폴리오 중 <Fi>Global MVP</Fi>보다 기대수익률이 높은 프런티어 포트폴리오가 된다.
            <br />⑤ 비효율적 프런티어 : 동일 위험 하에서 기대수익률이 낮아 지배원리를 만족하지 못하는 포트폴리오
            <br />⑥ 효율적 프런티어 포트폴리오 투자기회집합선과 투자자의 무차별곡선이 접하는 곳에서 최적 포트폴리오가 선택되며, 최적포트폴리오에서 투자자의 효용이 극대화된다.
            <br />⑦ 위험회피도가 큰 투자자는 무차별곡선의 기울기가 크므로 기대수익률이 작더라도 위험이 작은 포트폴리오를 선택한다.
            <br />⑧ 위험회피도가 작은 투자자는 무차별곡선의 기울기가 작으므로 위험이 크더라도 기대수익률이 큰 포트폴리오를 선택한다.
            <br />⑨ 비효율적 프런티어 포트폴리오는 선택되지 않는다.
            <br />⑩ 2자산 분리정리(two fund separation theorem) : 효율적 포트폴리오끼리 결합한 포트폴리오는 효율적 포트폴리오가 된다. ➡ 최적포트폴리오 구성시 개별자산을 이용하는 것이 아닌 이미 개별자산들로 구성되어 있는 임의의 두 효율적 포트폴리오를 결합하여 위험회피도에 따른 포트폴리오를 선택하게 된다.
            <br />⑪ 2자산 분리정리에 의하면 투자자마다 위험회피도에 따라 두 효율적 포트폴리오의 투자비율만 다를 뿐이다.
          </div>
          <FFig title="• 그림 11  효율적 투자기회선과 최적포트폴리오의 선택" minWidth={540}>
            <FG
              w={460}
              h={300}
              xl="σ"
              yl="E(R)"
              ox={false}
              items={[
                { t: "area", pts: [...Array.from({ length: 31 }, (_, k) => [fr(0.6 + (k * 8.2) / 30), 0.6 + (k * 8.2) / 30]), [7.2, 7.6], [6.2, 6.6], [7.6, 5.6], [5.5, 4.6], [6, 1.2]], c: "rgba(111,168,199,0.18)" },
                
                { t: "line", pts: Array.from({ length: 21 }, (_, k) => [fr(0.6 + (k * 2.4) / 20), 0.6 + (k * 2.4) / 20]), c: "#C7C2B4", w: 1.5 },
                { t: "line", pts: Array.from({ length: 31 }, (_, k) => [fr(3 + (k * 5.8) / 30), 3 + (k * 5.8) / 30]), c: F_RD, w: 3 },
                { t: "pt", x: fr(3), y: 3, c: F_RD, label: "GMVP", dx: -42, dy: 4 },
                { t: "pt", x: fr(4.2), y: 4.2, c: F_OR, label: "P", dx: -14 },
                { t: "pt", x: fr(5.6), y: 5.6, c: F_RD, label: "T", dy: 14 },
                { t: "pt", x: fr(7.4), y: 7.4, c: F_GR, label: "Q", dx: -14 },
                { t: "pt", x: fr(8.8), y: 8.8, label: "A" },
                { t: "pt", x: 6.2, y: 6.6, label: "AB" },
                { t: "pt", x: 7.6, y: 5.6, label: "B" },
                { t: "pt", x: 5.5, y: 4.6, label: "BC" },
                { t: "pt", x: 6, y: 1.2, label: "C" },
                { t: "fn", f: (x) => 4.2 + 1.6 * (x - fr(4.2)) + 2.2 * (x - fr(4.2)) ** 2, from: fr(4.2) - 0.6, to: fr(4.2) + 0.35, c: F_OR },
                { t: "fn", f: (x) => 7.4 + 0.28 * (x - fr(7.4)) + 1.6 * (x - fr(7.4)) ** 2, from: fr(7.4) - 0.9, to: fr(7.4) + 0.8, c: F_GR },
                { t: "txt", x: 3.8, y: 4.5, s: "투자기회집합", c: F_BL },
                { t: "txt", x: 8.2, y: 9.2, s: "efficient frontier", c: F_RD },
                { t: "txt", x: 1.6, y: 0.6, s: "frontier portfolio", c: "#C7C2B4" },
                { t: "txt", x: 0.2, y: 6.2, s: "위험회피도가 높은 투자자의 최적포트폴리오(P)", c: F_OR, size: 10 },
                { t: "txt", x: 0.5, y: 9.7, s: "위험회피도가 낮은 투자자의 최적포트폴리오(Q)", c: F_GR, size: 10 },
              ]}
            />
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin7-frontier" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.08 자본자산가격결정모형(CAPM) (강의노트 8-1 ~ 8-31, 제1절 ~ 제7절) — 손글씨 빨간 ★★★★★
=================================================== */
const F8_EYE = "재무관리 · CH.08 자본자산가격결정모형(CAPM)";
const F8_TITLE = (t) => (
  <>
    <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★★★★★</span> {t}
  </>
);
const F8R = (n) => <span style={{ color: CRITICAL_COLOR, marginRight: 4 }}>{"★".repeat(n)}</span>;
const F8_BAR = { borderLeft: "2px solid #E6C846", paddingLeft: 10 };
const F8_BOXY = { border: `2px solid ${HL_YELLOW}`, borderRadius: 4, display: "inline-block", padding: "2px 10px" };
const v8 = (x) => <Fi>{x}</Fi>;
const E8 = (x) => (
  <>
    <Fi>E</Fi>({x})
  </>
);
const R8 = (s, til) => (
  <>
    {til ? (
      <span style={{ ...F_MATH }}>
        R̃<sub>{s}</sub>
      </span>
    ) : (
      <Fi>
        R<sub>{s}</sub>
      </Fi>
    )}
  </>
);
const s8 = (s, p) => (
  <>
    <Fi>σ</Fi>
    <sub>{s}</sub>
    {p && <sup>{p}</sup>}
  </>
);
const w8 = (s) => (
  <>
    <Fi>w</Fi>
    <sub>{s}</sub>
  </>
);
const b8 = (s, p) => (
  <>
    <Fi>β</Fi>
    <sub>{s}</sub>
    {p && <sup>{p}</sup>}
  </>
);
const rho8 = (s) => (
  <>
    <Fi>ρ</Fi>
    <sub>{s}</sub>
  </>
);

/* 효율적 투자선(쌍곡선 윗부분)과 Rf 에서 그은 접선 */
const F8_RF = 2;
const f8front = (s) => 3 + 5.5 * Math.sqrt(Math.max(0, s - 2.6));
const F8_M = (() => {
  let best = 0, bs = 3;
  for (let s = 2.65; s < 9; s += 0.01) {
    const k = (f8front(s) - F8_RF) / s;
    if (k > best) {
      best = k;
      bs = s;
    }
  }
  return { s: bs, e: f8front(bs), k: best };
})();

/* ---------- 제1절 CAPM의 가정과 자본시장선의 도출 ---------- */
function Fin8CmlContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const M = F8_M;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F8_EYE} title={F8_TITLE("제1절 CAPM의 가정과 자본시장선의 도출")} />
        <div style={{ ...F_P, marginBottom: 12 }}>
          <FMe>＊CAPM이 성립한다. → 기대수익률이 체계적위험과 선형관계에 있다. → SML을 사용할 수 있다.</FMe>
        </div>

        <ContentBox accent={ACCENT} label="1. CAPM의 가정">
          <div style={F_P}>
            ① {fy("합리적 투자자의 가정")}: 투자자들은 합리적 투자자로서 위험회피자이며, 기대효용을 극대화하며, 위험자산의 선택에 있어 평균인 기대수익률과 위험인 분산 기준에 따라 투자결정을 한다.
            <br />② {fy("동질적 기대의 가정")}: 모든 투자자들의 위험자산에 대한 예측은 동일하다. 위험자산의 수익률 분포, 기대수익률, 분산, 공분산 등에 관한 자료는 모든 투자자가 동일하게 알고 있다.
            <br />③ {fy("완전자본시장의 가정")}: 모든 투자자는 가격 수용자(price−taker)이기 때문에 어떤 투자자의 거래도 시장가격에 영향을 미칠만큼 크지 않으며, 세금이나 거래비용과 같은 거래 마찰적 요인이 없다. 또한 정보는 모든 투자자에게 신속하고 정확하게 알려지며 정보획득에 따른 비용도 존재하지 않는다. 자산은 무한히 분할하여 투자가 가능하다.
            <br />④ {fy("무위험자산의 가정")}: 시장에는 무위험자산이 존재하며, 무위험이자율로 차입과 대출에 제약이 없다.
            <br />⑤ {fy("단일기간의 가정")}: 투자기간은 현재와 미래만 존재하는 단일기간(single period)이다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 자본배분선과 자본시장선 — (1) 자본배분선(CAL ; capital allocation line)">
          <div style={F_P}>
            ① {fy(<>자본배분선: 위험자산만으로 구성된 효율적 투자기회선상에 존재하는 임의의 포트폴리오(<Fi>A</Fi>)와 무위험자산을 결합하여 포트폴리오를 구성할 때의 투자기회 집합선을 말하며,</>)} 위험자산과 무위험자산에 대한 자금 배분에 따라 위험과 수익률의 관계가 나타나는 직선이다.
            <br />② 자본배분선상 포트폴리오의 수익률
          </div>
          <div style={F_EQ}>
            • {R8("p", 1)} = (1 − {w8("A")}) × {R8("f")} + {w8("A")} × {R8("A", 1)}
          </div>
          <div style={F_P}>③ 자본배분선상 포트폴리오의 기대수익률</div>
          <div style={F_EQ}>
            • {E8(R8("p", 1))} = (1 − {w8("A")}) × {R8("f")} + {w8("A")} × {E8(R8("A", 1))}
          </div>
          <div style={F_P}>④ 자본배분선상 포트폴리오의 분산</div>
          <div style={F_EQ}>
            • <Fi>Var</Fi>({R8("p", 1)}) = (1 − {w8("A")})² × <Fi>Var</Fi>({R8("f")}) + {w8("A")}² × <Fi>Var</Fi>({R8("A", 1)}) + 2 × (1 − {w8("A")}) × {w8("A")} × <Fi>Cov</Fi>({R8("f")}, {R8("A", 1)})
            <br />• <Fi>Var</Fi>({R8("f")}) = 0, &nbsp;<Fi>Cov</Fi>({R8("f")}, {R8("A", 1)}) = 0 ⬅ {R8("f")}를 상수취급
            <br />• <Fi>Var</Fi>({R8("p", 1)}) = {w8("A")}² × <Fi>Var</Fi>({R8("A", 1)}) ➡ {s8("p")} = {w8("A")}
            {s8("A")}
          </div>
          <div style={{ ...F_EQ, color: F_RD }}>
            ⑤ ❶ {E8(R8("p", 1))} = (1 − {w8("A")}) × {R8("f")} + {w8("A")} × {E8(R8("A", 1))} + ❷ {s8("p")} = {w8("A")}
            {s8("A")}
            <br />➡{" "}
            <span style={F8_BOXY}>
              {E8(R8("p"))} = {R8("f")} + {"{"}
              <FFrac n={<>{E8(R8("A"))} − {R8("f")}</>} d={s8("A")} />
              {"}"}
              {s8("p")}
            </span>
          </div>
          <div style={F_P}>⑥ 샤프지수(<Fi>RVAR</Fi> ; reward to variability ratio): 추가적인 위험(표준편차) 1단위 부담에 따른 위험프리미엄으로 자본배분선의 기울기를 의미한다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="(2) 자본시장선(CML ; capital market line)">
          <div style={F_P}>
            ① {fy(<>접점포트폴리오(<Fi>T</Fi>, tangency portfolio) 또는 시장포트폴리오(<Fi>M</Fi>, market portfolio): 위험자산으로 구성된 포트폴리오 중 동일한 위험에 대해 보상비율이 극대화되는 위험자산 포트폴리오이다</>)}.
            <br />② {fy(<>자본시장선: 무위험자산과 시장포트폴리오(<Fi>M</Fi>) 또는 접점포트폴리오(<Fi>T</Fi>)와 결합된 자본배분선을 말한다</>)}.
            <br />③ 지배원리에 의해 투자자는 무위험자산과 위험자산으로 구성된 포트폴리오를 선택하는 경우 항상 시장포트폴리오(<Fi>M</Fi>) 또는 접점포트폴리오(<Fi>T</Fi>)를 선택하게 된다.
            <br />④ 자본시장선상 포트폴리오의 수익률
          </div>
          <div style={F_EQ}>
            • {R8("p")} = (1 − {w8("m")}) × {R8("f")} + {w8("m")} × {R8("m")}
          </div>
          <div style={F_P}>⑤ 자본시장선상 포트폴리오의 기대수익률</div>
          <div style={F_EQ}>
            • {E8(R8("p"))} = (1 − {w8("m")}) × {R8("f")} + {w8("m")} × {E8(R8("m"))}
          </div>
          <div style={F_P}>⑥ 자본시장선상 포트폴리오의 분산</div>
          <div style={F_EQ}>
            • <Fi>Var</Fi>({R8("p")}) = (1 − {w8("m")})² × <Fi>Var</Fi>({R8("f")}) + {w8("m")}² × <Fi>Var</Fi>({R8("m")}) + 2 × (1 − {w8("m")}) × {w8("m")} × <Fi>Cov</Fi>({R8("f")}, {R8("m")})
            <br />• <Fi>Var</Fi>({R8("f")}) = 0, &nbsp;<Fi>Cov</Fi>({R8("f")}, {R8("m")}) = 0 ⬅ {R8("f")}를 상수취급
            <br />• <Fi>Var</Fi>({R8("m")}) = {w8("m")}² × <Fi>Var</Fi>({R8("m")}) ➡ {s8("p")} = {w8("m")}
            {s8("m")}
          </div>
          <div style={{ ...F_EQ, color: F_RD }}>
            ⑦ ❶ {E8(R8("p"))} = (1 − {w8("m")}) × {R8("f")} + {w8("m")} × {E8(R8("m"))} + ❷ {s8("p")} = {w8("m")}
            {s8("m")}
            <br />➡ {F8R(2)}
            <span style={F8_BOXY}>
              {E8(R8("p"))} = {R8("f")} + {"{"}
              <FFrac n={<>{E8(R8("m"))} − {R8("f")}</>} d={s8("m")} />
              {"}"}
              {s8("p")}
            </span>
          </div>
          <div style={F_P}>
            ⑧ {fy(<>자본시장선(<Fi>CML</Fi>)이 지배원리를 충족시키는 효율적 투자선이 되며, 무위험자산이 존재하는 세상에서 효율적 포트폴리오들은 모두 자본시장선상에 위치하는 시장포트폴리오(<Fi>M</Fi>) 또는 접점포트폴리오(<Fi>T</Fi>)와 무위험자산으로 결합된 포트폴리오가 된다</>)}.
          </div>

          <FFig title="• 그림 01  자본배분선(CAL)과 자본시장선(CML)" minWidth={520}>
            <FGRow>
              <FG
                w={520}
                h={320}
                xM={11}
                yM={21}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "fn", f: f8front, from: 2.6, to: 9.2, c: F_RD },
                  { t: "line", pts: [[0, F8_RF], [(19.8 - F8_RF) / M.k, 19.8]], c: F_BL, label: "CML" },
                  ...[
                    [3.6, "CAL_B", 18.6],
                    [9.2, "CAL_F", 17.4],
                    [2.9, "CAL_A", 99],
                    [2.6, "CAL_E", 99],
                  ].map(([s, l, ym]) => {
                    const k = (f8front(s) - F8_RF) / s;
                    const xe = Math.min(10.4, (ym - F8_RF) / k);
                    return { t: "line", pts: [[0, F8_RF], [xe, F8_RF + k * xe]], c: F_GR, w: 1.4, label: l };
                  }),
                  { t: "pt", x: 0, y: F8_RF, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: M.s, y: M.e, c: F_BL, label: "M", dx: -4, dy: -8 },
                  { t: "pt", x: 3.6, y: f8front(3.6), c: F_RD, label: "B", dx: 6, dy: 12 },
                  { t: "pt", x: 2.9, y: f8front(2.9), c: F_RD, label: "A", dx: 6, dy: 12 },
                  { t: "pt", x: 2.6, y: f8front(2.6), c: F_RD, label: "E", dx: -4, dy: 14 },
                  { t: "pt", x: 9.2, y: f8front(9.2), c: F_RD, label: "F", dx: -4, dy: 14 },
                  { t: "pt", x: 1.4, y: F8_RF + ((f8front(2.9) - F8_RF) / 2.9) * 1.4, c: F_OR, label: "A₁", dx: 4, dy: 12 },
                  { t: "pt", x: 6, y: F8_RF + ((f8front(2.9) - F8_RF) / 2.9) * 6, c: F_OR, label: "A₂", dx: 4, dy: 12 },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin8-cml" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 자본시장선의 이해 ---------- */
function Fin8CmlUnderstandContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const M = F8_M;
  const QS = Math.min(M.s + 2.6, (19 - F8_RF) / M.k);
  const D = <Fi>D</Fi>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F8_EYE} title={F8_TITLE("제2절 자본시장선의 이해")} />

        <ContentBox accent={ACCENT} label="1. 접점포트폴리오" badge="심화">
          <div style={F_P}>① 위험자산이 <Fi>n</Fi>개로 구성된 포트폴리오의 기대수익률</div>
          <div style={F_EQ}>
            • {E8(R8("p"))} = <FSum bot="i=1" /> {w8("i")}
            {E8(R8("i"))} = {w8("1")}
            {E8(R8("1"))} + {w8("2")}
            {E8(R8("2"))} + ⋯ + {w8("n")}
            {E8(R8("n"))}
            <br />
            &nbsp;&nbsp;➡ 양변에서 무위험이자율({R8("f")})차감하여 초과수익률의 형태로 표현
            <br />
            &nbsp;&nbsp;➡ {E8(R8("p"))} − {R8("f")} = <FSum bot="i=1" /> {w8("i")}
            {"{"}
            {E8(R8("i"))} − {R8("f")}
            {"}"}
            <br />
            <span style={{ paddingLeft: 120 }}>
              ={" "}
              {fy(
                <>
                  {w8("1")}
                  {"{"}
                  {E8(R8("1"))} − {R8("f")}
                  {"}"} + {w8("2")}
                  {"{"}
                  {E8(R8("2"))} − {R8("f")}
                  {"}"} + ⋯ + {w8("n")}
                  {"{"}
                  {E8(R8("n"))} − {R8("f")}
                  {"}"}
                </>
              )}
            </span>
            <br />
            &nbsp;&nbsp;➡ 초과수익률의 기대치는 자산의 사전적 위험프리미엄을 의미한다.
          </div>
          <div style={F_P}>② 위험자산이 <Fi>n</Fi>개로 구성된 포트폴리오의 분산</div>
          <div style={F_EQ}>
            • <Fi>Var</Fi>({R8("p")}) = <FSum bot="i=1" />
            <FSum bot="j=1" /> {w8("i")}
            {w8("j")}
            {s8("ij")} = <FSum bot="i=1" /> {w8("i")}
            {s8("ip")} ={" "}
            {fy(
              <>
                {w8("1")}
                {s8("1p")} + {w8("2")}
                {s8("2p")} + ⋯ + {w8("n")}
                {s8("np")}
              </>
            )}
          </div>
          <div style={F_P}>
            ③ 개별자산 <Fi>i</Fi>가 포트폴리오의 초과수익률에 기여하는 부분이 {w8("i")}
            {"{"}
            {E8(R8("i"))} − {R8("f")}
            {"}"}이고, 포트폴리오의 분산에 기여하는 부분이 {w8("i")}
            {s8("ip")}이므로 {fy(<>개별자산의 초과수익률 기여분을 위험기여분으로 나누면 개별자산 <Fi>i</Fi>의 위험(분산) 한 단위당 위험프리미엄을 의미한다</>)}.
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            • <FFrac n={<>{w8("1")}{"{"}{E8(R8("1"))} − {R8("f")}{"}"}</>} d={<>{w8("1")}{s8("1p")}</>} /> = <FFrac n={<>{E8(R8("1"))} − {R8("f")}</>} d={s8("1p")} />
          </div>
          <div style={F_P}>④ {fy(<>위험 대비 수익률을 극대화시키는 조건은 모든 자산의 위험 한단위당 위험프리미엄이 동일하며, 이는 접점포트폴리오(<Fi>T</Fi>)의 분산 단위당 위험프리미엄과 동일하다</>)}.</div>
          <div style={{ ...F_EQ, color: F_RD }}>
            • {"{"}
            <FFrac n={<>{E8(R8("1"))} − {R8("f")}</>} d={s8("1T")} />
            {"}"} = {"{"}
            <FFrac n={<>{E8(R8("2"))} − {R8("f")}</>} d={s8("2T")} />
            {"}"} = ⋯ = {"{"}
            <FFrac n={<>{E8(R8("n"))} − {R8("f")}</>} d={s8("nT")} />
            {"}"} = {"{"}
            <FFrac n={<>{E8(R8("T"))} − {R8("f")}</>} d={s8("T", 2)} />
            {"}"}
          </div>

          <FFig title={<>{F8R(3)}• 그림 02  접점포트폴리오의 도출</>} minWidth={720}>
            <div style={{ display: "grid", gridTemplateColumns: "auto auto auto", gap: "10px 26px", alignItems: "center", ...F_MATH, fontStyle: "normal", fontSize: 13, color: "#C7C2B4" }}>
              <div style={{ lineHeight: 2.6 }}>
                <FFrac n={<>{E8(R8("A"))} − {R8("f")}</>} d={s8("Ap")} /> ={" "}
                <span style={{ border: `1px solid ${F_GR}`, padding: "4px 6px", display: "inline-block", verticalAlign: "middle", lineHeight: 1.4 }}>
                  <FFrac n={<>{E8(R8("m"))} − {R8("f")}</>} d={s8("m", 2)} />
                </span>
                <br />
                <FFrac n={<>{E8(R8("B"))} − {R8("f")}</>} d={s8("Bp")} /> ={" "}
                <span style={{ border: `1px solid ${F_GR}`, padding: "4px 6px", display: "inline-block", verticalAlign: "middle", lineHeight: 1.4 }}>
                  <FFrac n={<>{E8(R8("m"))} − {R8("f")}</>} d={s8("m", 2)} />
                </span>
              </div>
              <div style={{ lineHeight: 2.6 }}>
                <span style={{ color: F_OR }}>──▶ </span>
                <FFrac n={<>{E8(R8("A"))} − {R8("f")}</>} d={s8("Ap")} /> = <span style={{ border: `1px solid ${F_GR}`, padding: "2px 6px" }}>1</span>
                <br />
                <span style={{ color: F_OR }}>──▶ </span>
                <FFrac n={<>{E8(R8("B"))} − {R8("f")}</>} d={s8("Bp")} /> = <span style={{ border: `1px solid ${F_GR}`, padding: "2px 6px" }}>1</span>
              </div>
              <div style={{ lineHeight: 2.2 }}>
                <span style={{ color: F_OR }}>──▶ </span>
                {s8("Ap")} = {E8(R8("A"))} − {R8("f")}
                <br />
                <span style={{ paddingLeft: 30 }}>
                  {s8("Bp")} = {E8(R8("B"))} − {R8("f")}
                </span>
              </div>
              <div style={{ color: F_GR }}>
                ↳ <FFrac n={<>{E8(R8("m"))} − {R8("f")}</>} d={s8("m", 2)} /> × <FFrac n="1" d={D} /> = 1로 치환 ↗
              </div>
              <div />
              <div style={{ lineHeight: 2.2 }}>
                <span style={{ color: F_OR }}>▼</span>
                <br />
                {w8("A")}
                {s8("A", 2)} + {w8("B")}
                {s8("AB")} = {E8(R8("A"))} − {R8("f")}
                <br />
                {w8("A")}
                {s8("AB")} + {w8("B")}
                {s8("B", 2)} = {E8(R8("B"))} − {R8("f")}
              </div>
              <div style={{ color: F_BL }}>
                <Fi>λ</Fi> = <FFrac n={<>{E8(R8("m"))} − {R8("f")}</>} d={s8("m", 2)} /> = {D} <span style={{ color: "#5B6470" }}>┄┄┄▶</span>
              </div>
              <div />
              <div>
                <span style={{ color: F_OR }}>▼</span>
                <br />
                {w8("A")} + {w8("B")} = {D} <span style={{ color: F_RD }}>──재조정──▶ </span>
                {w8("A")} + {w8("B")} = 1
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 시장포트폴리오">
          <div style={F_P}>
            ① 모든 투자자는 위험자산과 무위험자산을 결합하는 경우 접점포트폴리오만 이용하게 된다.
            <br />② 접점포트폴리오에 포함되지 않은 개별자산은 시장에서 거래되지 않거나 시장에서 거래되기 위해서 접점포트폴리오에 포함되어야 한다.
            <br />③ {fy("결국 접점포트폴리오는 시장에서 거래되는 모든 위험자산이 포함되며, 각 위험자산을 시장가치비율대로 포함한 것이 된다. 따라서 투자자가 접점포트폴리오에 투자하는 것은 시장에 거래되는 모든 위험자산을 자산의 총시장가치비율로 투자함을 의미하기도 한다")}.
          </div>
          <div style={F_EQ}>
            • {w8("i")} = <FFrac n={<Fi>P<sub>i</sub>Q<sub>i</sub></Fi>} d={<>Σ<Fi>P<sub>i</sub>Q<sub>i</sub></Fi></>} /> = <FFrac n={<>위험자산 <Fi>i</Fi>의 시장가치</>} d="시장전체 위험자산의 시장가치" />
          </div>
          <div style={F_P}>
            ④ {fy("시장에서 거래되는 모든 위험자산을 시장가치비율대로 투자한 포트폴리오이기에 시장포트폴리오(market portfolio)라고 한다")}.
            <br />⑤ 위험자산을 주식으로 한정한 경우 시장에서 거래되는 주식의 시장가치로 가중평균한 주가지수인 종합주가지수를 대용치(proxy)로 이용하며 투자를 위해서는 지수펀드를 이용한다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 대출포트폴리오와 차입포트폴리오">
          <div style={F_P}>
            ① 대출포트폴리오: 투자자금의 일부를 무위험자산에 투자하고, 일부를 시장포트폴리오에 투자한 경우 ➡ 0 &lt; {w8("f")} ≦ 1, &nbsp;0 ≦ {w8("m")} &lt; 1
            <br />② 차입포트폴리오: 무위험자산을 공매하여 증가한 총 투자자금을 시장포트폴리오에 투자한 경우 ➡ {w8("f")} &lt; 0, &nbsp;{w8("m")} &gt; 1
            <br />③ 무위험자산을 매입하는 것은 무위험대출(채권매입)을 의미하며, 무위험자산을 공매 또는 발행하는 것은 무위험차입(채권매도)을 의미한다.
            <br />④ <Fi>CML</Fi>선상에 존재하는 대출포트폴리오와 차입포트폴리오 모두 효율적 포트폴리오이다.
            <br />⑤ {fy("시장 전체의 대출액과 차입액의 합계액은 0이므로 시장포트폴리오 평균 투자비중은 1이 된다. 결국 시장모든 투자자의 부는 시장포트폴리오의 가치와 동일하다")}.
          </div>
          <FFig title="• 그림 03  자본시장에서의 대출포트폴리오와 차입포트폴리오" minWidth={480}>
            <FGRow>
              <FG
                w={460}
                h={290}
                xM={11}
                yM={21}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "fn", f: f8front, from: 2.6, to: 9.2, c: F_RD },
                  { t: "line", pts: [[0, F8_RF], [M.s, M.e]], c: F_BL, w: 3 },
                  { t: "line", pts: [[M.s, M.e], [(19 - F8_RF) / M.k, 19]], c: F_GR, w: 3, label: "CML" },
                  { t: "pt", x: 0, y: F8_RF, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: M.s, y: M.e, c: F_BL, label: "M", dx: 6, dy: 12 },
                  { t: "pt", x: 9.2, y: f8front(9.2), c: F_RD, label: "F", dx: -4, dy: 14 },
                  { t: "xt", x: M.s, s: "σm", y: M.e },
                  { t: "yt", y: M.e, s: "E(Rm)", x: M.s },
                  { t: "txt", x: 0.4, y: F8_RF + M.k * 1.6 + 2, s: "대출포트폴리오", c: F_BL },
                  { t: "txt", x: M.s - 0.6, y: M.e + 3.6, s: "차입포트폴리오", c: F_GR },
                  { t: "txt", x: M.s + 0.6, y: F8_RF + 0.8, s: "기울기 {E(Rm) − Rf} / σm", c: F_OR },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 최적포트폴리오의 선택">
          <div style={F_P}>① 자본시장선상의 포트폴리오 중 효용을 극대화하는 최적 포트폴리오를 구하는 과정은 다음과 같이 나타낼 수 있다.</div>
          <div style={F_EQ}>
            • max <Fi>U</Fi> = {E8(R8("p"))} − <Fi>A</Fi>
            {s8("p", 2)} &nbsp;&nbsp;&nbsp;&nbsp; <Fi>s.t.</Fi> {E8(R8("p"))} = (1 − {w8("m")}){R8("f")} + {w8("m")}
            {E8(R8("m"))}, &nbsp; {s8("p")} = {w8("m")}
            {s8("m")}
          </div>
          <div style={F_P}>② 투자자의 효용함수</div>
          <div style={F_EQ}>
            • <Fi>U</Fi> = {E8(R8("p"))} − <Fi>A</Fi>
            {s8("p", 2)} ➡ {E8(R8("p"))} = <Fi>A</Fi>
            {s8("p", 2)} + <Fi>U</Fi>
            <br />
            <span style={{ color: F_BL }}>
              • <Fi>MRS</Fi> = <FFrac n={<>∂{E8(R8("p"))}</>} d={<>∂{s8("p")}</>} /> = 2<Fi>A</Fi>
              {s8("p")} = 2<Fi>A</Fi>({w8("m")}
              {s8("m")})
            </span>
          </div>
          <div style={F_P}>③ <Fi>CML</Fi>의 기울기</div>
          <div style={{ ...F_EQ, color: F_BL }}>
            • <FFrac n={<>{E8(R8("m"))} − {R8("f")}</>} d={s8("m")} />
          </div>
          <div style={F_P}>④ 모든 투자자들의 최적포트폴리오는 무차별곡선과 자본시장선이 접하는 점이므로 최적포트폴리오 수준에서 무차별곡선의 기울기와 자본시장선(<Fi>CML</Fi>)의 기울기가 일치한다.</div>
          <div style={{ ...F_EQ, color: F_RD }}>
            • <FFrac n={<>{E8(R8("m"))} − {R8("f")}</>} d={s8("m")} /> = 2<Fi>A</Fi>({w8("m")}
            {s8("m")}) ➡ {w8("m")}
            <sup>*</sup> = <FFrac n={<>{E8(R8("m"))} − {R8("f")}</>} d={<>2<Fi>A</Fi>{s8("m", 2)}</>} />
          </div>
          <div style={F_P}>
            ⑤ 시장포트폴리오의 기대수익률이 커질수록 시장포트폴리오 투자비중은 증가한다.
            <br />⑥ 투자자의 위험회피도(<Fi>A</Fi>)가 커질수록 시장포트폴리오 투자비중은 감소한다.
            <br />⑦ 시장포트폴리오의 분산(표준편차)이 커질수록 시장포트폴리오 투자비중은 감소한다.
            <br />⑧ 확실성 등가수익률(<Fi>CER</Fi> ; certainty equivalent rate): 위험자산 투자시의 효용과 동일한 효용을 주는 무위험수익률이므로 최적포트폴리오와 효용은 동일하지만 위험은 없는 경우가 된다.
          </div>
          <FFig title="• 그림 04  최적포트폴리오의 선택" minWidth={480}>
            <FGRow>
              <FG
                w={460}
                h={320}
                xM={11}
                yM={23}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "fn", f: f8front, from: 2.6, to: 9.4, c: F_RD },
                  { t: "fn", f: (s) => 3 - 5.5 * Math.sqrt(Math.max(0, s - 2.6)), from: 2.6, to: 3.6, c: "#8A8F98" },
                  { t: "line", pts: [[0, F8_RF], [(22 - F8_RF) / M.k, 22]], c: F_BL },
                  { t: "fn", f: (s) => F8_RF + M.k * 2.4 + M.k * (s - 2.4) + 1.2 * (s - 2.4) * (s - 2.4), from: 1.5, to: 3.3, c: F_OR, w: 1.4 },
                  { t: "fn", f: (s) => F8_RF + M.k * QS + M.k * (s - QS) + 0.5 * (s - QS) * (s - QS), from: QS - 1.6, to: QS + 1.6, c: F_GR, w: 1.4 },
                  { t: "pt", x: 0, y: F8_RF, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: 2.6, y: 3, c: F_RD, label: "GMVP", dx: 6, dy: 4 },
                  { t: "pt", x: M.s, y: M.e, c: F_BL, label: "M", dx: 6, dy: 12 },
                  { t: "pt", x: 2.4, y: F8_RF + M.k * 2.4, c: F_OR, label: "P*", dx: -18, dy: -4 },
                  { t: "pt", x: QS, y: F8_RF + M.k * QS, c: F_GR, label: "Q*", dx: -14, dy: -6 },
                  { t: "txt", x: 0.4, y: 19.5, s: "위험회피도가 높은 투자자 : P*", c: F_OR },
                  { t: "txt", x: 0.4, y: 21.3, s: "위험회피도가 낮은 투자자 : Q*", c: F_GR },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 토빈의 분리정리">
          <div style={F_P}>
            ① 토빈의 분리정리: 무위험자산이 존재하는 경우의 2자산 화폐분리정리(two fund monetary separation theorem)
            <br />② 모든 효율적 포트폴리오가 무위험자산과 시장포트폴리오라는 단 두개의 효율적 포트폴리오의 결합으로 구성된다.
            <br />③ 1단계: 투자자의 효용함수와는 상관없이 무위험자산과 시장포트폴리오로 구성된 효율적 투자기회선(<Fi>CML</Fi>)을 구한다. ➡ 객관적
            <br />④ 2단계: 효율적 투자기회선상에 존재하는 효율적 포트폴리오 중에서 투자자의 효용을 극대화시키는 포트폴리오를 최적포트폴리오로 선택한다. ➡ 주관적
            <br />⑤ 투자자의 위험성향에 따라 무위험자산과 시장포트폴리오에 투자하는 비율만 다를 뿐이다.
            <br />⑥ 시장 모든 투자자가 투자하는 위험자산은 결국 시장포트폴리오가 되므로 패시브펀드(passive fund)에 투자하는 수동적 투자전략(passive investing)이 투자자에게 더 유리함을 시사한다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="6. 자본시장선(CML)의 한계점">
          <div style={F_P}>
            ① {fy(<>자본시장선상의 효율적 포트폴리오의 수익률 변동은 시장포트폴리오의 수익률 변동에 기인하므로 자본시장선상의 효율적 포트폴리오와 시장포트폴리오와의 상관계수는 항상 1이다. ({rho8("pm")} = +1)</>)}{" "}
            <FMe>
              {s8("p")} = {w8("m")}
              {s8("m")}
            </FMe>
            <br />② 효율적 포트폴리오의 위험(표준편차)이 증가할수록 기대수익률도 선형으로 증가함을 보여준다.{" "}
            <FMe>
              E(Rp) = Rf + {"{"}(E(Rm) − Rf) / σm{"}"}σp
            </FMe>
            <br />③ 자본시장선을 통해 구한 기대수익률을 이용하여 효율적 포트폴리오의 미래 현금유입액을 할인하여 효율적 포트폴리오의 균형가격을 구할 수 있다.
            <br />④ {fy("그러나 자본시장선은 선상에 위치한 효율적 포트폴리오를 제외한 나머지 비효율적 포트폴리오나 개별자산의 기대수익률에 대해서는 설명하지 못하는 한계가 있다")}.
            <br />⑤ 증권시장선(<Fi>SML</Fi>)을 통해 자본시장선이 설명하지 못하는 비효율적 포트폴리오와 개별자산의 위험과 기대수익률 간의 관계를 설명하게 된다.
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin8-cml2" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 시장포트폴리오와 체계적위험 ---------- */
function Fin8BetaContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const cb = (t) => <span style={{ color: F_BL }}>{t}</span>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F8_EYE} title={F8_TITLE("제3절 시장포트폴리오와 체계적위험")} />

        <ContentBox accent={ACCENT} label="1. 시장포트폴리오 위험의 분해와 체계적위험의 지표">
          <div style={F_P}>① 합리적인 투자자가 선택하는 최적포트폴리오는 무위험자산과 시장포트폴리오로 구성되어 있으며, 무위험자산에는 아무런 위험이 없으므로 합리적 투자자는 오직 시장포트폴리오의 위험만 부담하게 된다.</div>
          <div style={{ ...F_P, ...F8_BAR, margin: "4px 0" }}>
            ② 합리적인 투자자가 최대한 위험을 제거하려고 노력한 결과 부담하는 위험이 시장포트폴리오 위험이므로 시장포트폴리오 위험은 더 이상 분산 불가능한 위험이며, 시장포트폴리오는 시장에 존재하는 자산 중 위험대비수익률이 극대화된 포트폴리오라고 할 수 있다.
            <br />③ 시장포트폴리오는 비체계적위험이 완전히 제거된 체계적위험만 남아있는 완전 분산투자된 포트폴리오이며, 시장포트폴리오의 위험(분산)은 개별주식의 체계적위험을 투자비율로 가중평균한 것이다.
          </div>
          <div style={F_EQ}>
            • {s8("m", 2)} = {w8("A")}
            {cb(s8("Am"))} + {w8("B")}
            {cb(s8("Bm"))} + ⋯ + {w8("i")}
            {cb(s8("im"))}
            <br />
            &nbsp;&nbsp;➡ {s8("m", 2)} = {w8("A")}
            {cb(<>(<Fi>A</Fi>자산 체계적위험)</>)} + {w8("B")}
            {cb(<>(<Fi>B</Fi>자산 체계적위험)</>)} + ⋯ + {w8("i")}
            {cb(<>(<Fi>i</Fi>자산 체계적위험)</>)}
          </div>
          <div style={F_P}>
            • {s8("im")}: {fy("개별주식의 체계적위험을 의미. 시장포트폴리오에 포함된 개별주식의 위험")}
            <br />④ {F8R(1)}
            {fy(<>베타(<Fi>β</Fi> ; beta): 개별주식의 체계적위험을 시장포트폴리오의 위험을 기준으로 잡아 상대적으로 나타낸 것</>)}
          </div>
          <div style={F_EQ}>
            • {s8("m", 2)} = {w8("A")}
            {cb(s8("Am"))} + {w8("B")}
            {cb(s8("Bm"))} + ⋯ + {w8("i")}
            {cb(s8("im"))} ➡ 양변을 {s8("m", 2)}으로 나눈다.
            <br />
            &nbsp;&nbsp;➡ 1 = {w8("A")}
            <FFrac n={cb(s8("Am"))} d={s8("m", 2)} /> + {w8("B")}
            <FFrac n={cb(s8("Bm"))} d={s8("m", 2)} /> + ⋯ + {w8("i")}
            <FFrac n={cb(s8("im"))} d={s8("m", 2)} /> ➡ 1 = {w8("A")}
            {cb(b8("A"))} + {w8("B")}
            {cb(b8("B"))} + ⋯ + {w8("i")}
            {cb(b8("i"))}
          </div>
          <div style={F_EQ}>
            •{" "}
            <span style={{ ...F8_BOXY, color: F_RD }}>
              {b8("i")} = <FFrac n={s8("im")} d={s8("m", 2)} /> = <FFrac n={s8("i")} d={s8("m")} />
              {rho8("im")}
            </span>{" "}
            &nbsp;&nbsp;({s8("im")} = {s8("i")}
            {s8("m")}
            {rho8("im")})
            <br />• 베타는 시장포트폴리오를 기준으로 하기에 시장포트폴리오의 베타는 1임 ({b8("m")} = 1)
          </div>
          <div style={F_P}>
            ⑤ 개별주식의 베타가 1보다 큰 자산을 공격적 자산이라 하며, 1보다 작은 자산을 방어적 자산이라 한다.
            <br />⑥ {fy("시장포트폴리오의 위험은 모든 위험자산의 평균적인 위험이라고 볼 수 있으므로 개별주식의 베타는 시장 평균적인 위험에 비해 개별주식이 얼마나 위험한지 알려주는 척도가 된다")}. 따라서 개별주식의 베타는 시장포트폴리오의 수익률 분포와 개별주식 수익률 분포의 관계로 파악할 수 있다.
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            ➡ {fy(<>{R8("i")} = <Fi>α<sub>i</sub></Fi> + {b8("i")}{R8("m")}</>)}
          </div>
          <FFig title="• 그림 05  베타" minWidth={300}>
            <FGRow>
              <FG
                w={260}
                h={220}
                xM={4}
                yM={8}
                xl="Rm"
                yl="RA"
                ox={false}
                items={[
                  { t: "line", pts: [[-0.4, -0.8], [3.6, 7.2]], c: F_BL },
                  { t: "line", pts: [[1.6, 3.2], [1.6, 0]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[2.6, 5.2], [2.6, 0]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[0, 3.2], [1.6, 3.2]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[0, 5.2], [2.6, 5.2]], c: "#5B6470", w: 1, dash: true },
                  { t: "txt", x: 0.15, y: 4.1, s: "2%", c: F_OR },
                  { t: "txt", x: 1.8, y: 0.5, s: "1%", c: F_OR },
                  { t: "txt", x: 2.9, y: 5.6, s: "βA = 2", c: F_RD },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 베타의 측정 — (1) 사전적 베타(이론적)">
          <div style={F_P}>① 자산의 현재 균형가격 계산을 위한 미래 기대현금흐름을 할인할 할인율인 균형기대수익률은 미래의 사전적 자료(개별주식과 시장포트폴리오의 미래 수익률 분포)를 이용한 베타를 이용하여 계산하는 것이 타당하다.</div>
          <div style={F_EQ}>
            • {b8("i")} = <FFrac n={<><Fi>Cov</Fi>({R8("i")}, {R8("m")})</>} d={<><Fi>Var</Fi>({R8("m")})</>} /> = <FFrac n={s8("im")} d={s8("m", 2)} /> = <FFrac n={s8("i")} d={s8("m")} />
            {rho8("im")}
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="(2) 사후적 베타(현실적)">
          <div style={F_P}>
            ① 현실적으로 과거의 사후적 수익률 자료를 이용해서 베타를 추정하는 방법을 사용한다.
            <br />② 과거자료는 전체 수익률의 모집단이 아니라 표본일 뿐이므로 분산과 공분산을 구할 때 모집단에 대한 불편추정량을 얻기 위해서는 자유도를 고려하여 표본수(<Fi>n</Fi>)에서 1을 뺀 값을 이용해야 함에 주의해야 한다.
          </div>
          <div style={F_EQ}>
            • 평균수익률(표본평균) = <Fi>R̄<sub>i</sub></Fi> = <FFrac n={<>Σ{R8("i")}</>} d={v8("n")} /> ➡ 모집단 평균인 기대수익률의 불편추정량
            <br />• 수익률분산(표본분산) = <Fi>S<sub>i</sub></Fi>
            <sup>2</sup> = <FFrac n={<>Σ({R8("i")} − <Fi>R̄<sub>i</sub></Fi>)²</>} d={<><Fi>n</Fi> − 1</>} /> ➡ 모집단 분산의 불편추정량
            <br />• 수익률의 공분산 = <Fi>S<sub>ij</sub></Fi> = <FFrac n={<>Σ({R8("i")} − <Fi>R̄<sub>i</sub></Fi>)({R8("j")} − <Fi>R̄<sub>j</sub></Fi>)</>} d={<><Fi>n</Fi> − 1</>} />
            <br />• {b8("i")} = <FFrac n={<Fi>S<sub>im</sub></Fi>} d={<><Fi>S<sub>m</sub></Fi><sup>2</sup></>} />
          </div>
          <div style={F_P}>
            ③ 과거자료를 이용해 추정한 베타는 시간이 흘러도 베타가 안정적이라면 미래의 위험을 알려주는 사전적 베타로 사용할 수 있다.
            <br />④ 과거자료를 이용해 추정한 베타는 과거의 위험수준을 나타낼 뿐 미래의 위험과는 차이가 있으므로 이를 조정할 필요가 있다는 주장도 있다.
          </div>
          <div style={F_EQ}>
            • 수정{b8("i")} = <FFrac n="2" d="3" /> × 과거{b8("i")} + <FFrac n="1" d="3" /> × 1
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="(3) 포트폴리오의 베타">
          <div style={F_P}>① 시장에서 거래되는 모든 개별주식의 베타를 시장가치비율로 가중평균하면 시장포트폴리오의 베타가 계산된다.</div>
          <div style={F_EQ}>
            • {b8("m")} = {w8("A")}
            {b8("A")} + {w8("B")}
            {b8("B")} + ⋯ + {w8("i")}
            {b8("i")} = 1
          </div>
          <div style={F_P}>② {fy("포트폴리오의 베타는 포트폴리오에서 개별자산의 시장가격이 차지하는 비율로 개별주식의 베타를 가중평균하여 계산한다")}.</div>
          <div style={F_EQ}>
            • {b8("p")} = {w8("A")}
            {b8("A")} + {w8("B")}
            {b8("B")} + ⋯ + {w8("k")}
            {b8("k")}
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin8-beta" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 시장모형 ---------- */
function Fin8MarketModelContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const e8 = (s) => (
    <span style={F_MATH}>
      ẽ<sub>{s}</sub>
    </span>
  );
  const box = (bg, t, sz) => (
    <div style={{ background: bg, border: "1px solid #5B6470", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: 11.5, color: "#EDE7D9", width: sz, height: sz, ...F_MATH, fontStyle: "normal" }}>{t}</div>
  );
  const sq = (sys, label, rho, pct) => {
    const S = 150, a = Math.sqrt(pct) * S;
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ position: "relative", width: S, height: S, border: "1px solid #8A8F98", margin: "0 auto" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: a, height: a, background: "rgba(217,120,95,0.45)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11.5, color: "#EDE7D9", ...F_MATH }}>
            β²σm² ({Math.round(pct * 100)}%)
          </div>
          {pct < 1 && (
            <div style={{ position: "absolute", left: a, top: a, width: S - a, height: S - a, background: "rgba(224,160,80,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#EDE7D9", ...F_MATH }}>
              σ²e({sys})
            </div>
          )}
        </div>
        <div style={{ fontSize: 12, color: "#C7C2B4", marginTop: 6 }}>
          {label} ({rho})
        </div>
      </div>
    );
  };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F8_EYE} title={F8_TITLE("제4절 시장모형")} />

        <ContentBox accent={ACCENT} label="시장모형(market model)">
          <div style={{ ...F_P, ...F8_BAR }}>시장모형(market model): 시장포트폴리오라는 하나의 시장요인이 이를 구성하는 모든 개별자산에 미치는 영향을 분석하여 개별자산의 총위험을 체계적위험과 비체계적위험으로 구분한 모형으로 시장포트폴리오 수익률이라는 독립변수와 개별자산 수익률이라는 종속변수간의 관계를 확인하기 위한 단순선형회귀모형이다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 단순선형회귀분석">
          <div style={F_P}>
            ① 하나의 독립변수(시장포트폴리오의 수익률)와 종속변수(개별자산의 수익률) 간의 관계를 분석하는 것이다. ➡ {fy("체계적위험에 대한 부분")}
            <br />② 독립변수의 변화에 따른 종속변수의 민감도가 큰 경우 큰 위험에 노출된 것으로 볼 수 있다.
            <br />③ 잔차(residual) 또는 추정오차(estimation error): 공통요인의 변동과 관계가 없는 개별적인 요인에 따른 변동 ➡ {fy("비체계적위험에 대한 부분")}
            <br />④ 개별주식의 수익률 = <Fi>y</Fi>절편 + 민감도 × 시장평균수익률({R8("m")}) + 잔차(<Fi>e<sub>i</sub></Fi>)
            <br />
            <FMe>
              기울기가 클수록 민감하게 반응
              <br />
              기울기 : β
            </FMe>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 시장모형과 증권특성선">
          <div style={F_P}>
            ① 시장상황의 변화는 모든 개별주식의 수익률에 영향을 미치는 공통요인이 된다. ➡ 시장포트폴리오의 수익률이 공통요인 ➡ 공통요인에 의한 변동은 모든 주식에 영향을 미치므로 포트폴리오를 구성하더라도 회피할 수 있는 위험이 아니다. ➡ 체계적위험
            <br />② 개별기업에만 영향을 미치는 요인은 포트폴리오를 구성하여 제거가능하다. ➡ 비체계적위험
            <br />③ {fy("증권특성선")}(<Fi>SCL</Fi> ; security characteristic line): 회귀모형 직선식
          </div>
          <div style={{ ...F_EQ, color: F_RD }}>
            •{" "}
            {fy(
              <>
                {R8("i", 1)} = <Fi>α<sub>i</sub></Fi> + {b8("i")}
                {R8("m", 1)} + <span style={{ textDecoration: "line-through 1.5px #C7C2B4" }}>{e8("i")}</span>
              </>
            )}
          </div>
          <div style={F_P}>
            ④ 시장모형의 가정
            <br />
            &nbsp;&nbsp;❶ <Fi>E</Fi>(<Fi>e<sub>i</sub></Fi>) = 0: {fy("잔차의 기대값은 0")}이다.
            <br />
            &nbsp;&nbsp;❷ <Fi>Cov</Fi>({R8("m")}, <Fi>e<sub>i</sub></Fi>) = 0: 공통요인인 시장의 변동과 개별자산 잔차의 변동은 관계없다. 즉, 체계적위험과 비체계적위험은 관계없다.
            <br />
            &nbsp;&nbsp;❸ <Fi>Cov</Fi>(<Fi>e<sub>i</sub></Fi>, <Fi>e<sub>j</sub></Fi>) = 0: 개별자산의 잔차 간에는 관계없다. 즉, 개별자산의 비체계적위험 간에 관계없다.
          </div>
          <FFig title="• 그림 06  증권특성선(SCL)" minWidth={720}>
            <FGRow>
              {[
                ["RA", "(a) ρAm = 1", 0],
                ["RB", "(b) ρBm = 0.8", 0.9],
                ["RC", "(c) ρCm = 0.5", 2],
              ].map(([yl, t, dev]) => (
                <FG
                  key={yl}
                  w={220}
                  h={200}
                  xM={4}
                  yM={6}
                  xl="Rm"
                  yl={yl}
                  ox={false}
                  title={t}
                  items={[
                    { t: "line", pts: [[0, 0.6], [3.6, 6]], c: F_BL },
                    { t: "pt", x: 2, y: 3.6, c: F_BL },
                    { t: "pt", x: 3, y: 5.1 + dev * 0.4, c: F_BL },
                    { t: "xt", x: 2, s: "20%", y: 3.6 },
                    { t: "xt", x: 3, s: "30%", y: 5.1 },
                    { t: "yt", y: 3.6, s: "30%", x: 2 },
                    { t: "yt", y: 5.1, s: "50%", x: 3 },
                    ...(dev ? [{ t: "line", pts: [[3, 5.1], [3, 5.1 + dev * 0.4]], c: F_GR, w: 1.4 }] : []),
                    { t: "txt", x: 3.2, y: 5.8, s: "β = 2", c: F_RD },
                  ]}
                />
              ))}
            </FGRow>
            <div style={{ display: "flex", justifyContent: "space-around", ...F_MATH, fontStyle: "normal", fontSize: 12.5, color: "#C7C2B4", marginTop: 4 }}>
              <span>
                <FMe>βA = (σi / σm)ρim</FMe> &nbsp;{b8("A")} = <FFrac n="20%" d="10%" /> × 1 = 2
              </span>
              <span>
                {b8("B")} = <FFrac n="25%" d="10%" /> × 0.8 = 2
              </span>
              <span>
                {b8("C")} = <FFrac n="40%" d="10%" /> × 0.5 = 2
              </span>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="(1) 효율적 포트폴리오 · (2) 비효율적 포트폴리오 및 개별자산">
          <div style={F_P}>
            <b>(1) 효율적 포트폴리오</b>
            <br />① 시장포트폴리오와 상관계수가 1인 자산 ({rho8("pm")} = 1)
            <br />② 회귀분석상 잔차는 존재하지 않고 자본시장선(<Fi>CML</Fi>)상에 존재한다.
            <br />③ 무위험자산과 시장포트폴리오로만 구성되어 있다.
            <br />④ 비체계적위험은 없으므로, 잔차분산은 0이 된다. (<Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>) = 0)
            <br />
            <br />
            <b>(2) 비효율적 포트폴리오 및 개별자산</b>
            <br />① 시장포트폴리오와의 상관계수가 1보다 작은 자산
            <br />② 실제수익률은 회귀식에서 추정한 수익률과 차이가 있어 잔차가 존재한다.
            <br />
            &nbsp;&nbsp;• 잔차 = 실제수익률 − 추정수익률
            <br />③ 포트폴리오를 구성하면 개별자산 수익률 변동분 중 잔차에 의한 변동분은 서로 상쇄되어 제거될 수 있다.
          </div>
          <FFig title="• 그림 07  자본시장선과 비효율적자산의 수익률" minWidth={420}>
            <FGRow>
              <FG
                w={400}
                h={240}
                xM={45}
                yM={36}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "fn", f: (s) => 20 + 10 * Math.sqrt(Math.max(0, (s - 8.6) / 16.4)) * 1.0, from: 8.6, to: 40, c: "#C7C2B4" },
                  { t: "fn", f: (s) => 20 - 10 * Math.sqrt(Math.max(0, (s - 8.6) / 16.4)), from: 8.6, to: 12, c: "#C7C2B4" },
                  { t: "line", pts: [[0, 10], [26, 36]], c: F_BL },
                  { t: "pt", x: 0, y: 10, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: 10, y: 20, c: F_BL, label: "M", dx: 6, dy: 12 },
                  { t: "pt", x: 20, y: 30, c: F_BL, label: "A", dx: -10, dy: -6 },
                  { t: "pt", x: 25, y: 30, label: "B", dx: 4, dy: 14 },
                  { t: "pt", x: 40, y: 30, label: "C", dx: 4, dy: 14 },
                  { t: "xt", x: 10, s: "10%", y: 20 },
                  { t: "xt", x: 20, s: "20%", y: 30 },
                  { t: "xt", x: 25, s: "25%", y: 30 },
                  { t: "xt", x: 40, s: "40%", y: 30 },
                  { t: "yt", y: 20, s: "20%", x: 10 },
                  { t: "yt", y: 30, s: "30%", x: 40 },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 위험과 기대수익률">
          <div style={F_P}>① 잔차의 기대값은 0이므로 개별자산의 기대수익률은 전적으로 시장포트폴리오의 기대수익률의 변화와 체계적위험을 나타내는 개별자산의 베타에 의해 결정된다.</div>
          <div style={F_EQ}>
            • {R8("i", 1)} = <Fi>α<sub>i</sub></Fi> + {b8("i")}
            {R8("m", 1)} + {e8("i")}
            <br />•{" "}
            <span style={{ color: F_BL }}>
              {fy(
                <>
                  {E8(R8("i", 1))} = <Fi>α<sub>i</sub></Fi> + {b8("i")}
                  {E8(R8("m", 1))}
                </>
              )}
            </span>{" "}
            &nbsp;&nbsp;&nbsp;∵ <Fi>E</Fi>(<Fi>e<sub>i</sub></Fi>) = 0
            <br />•{" "}
            {fy(
              <>
                {b8("i")} = <FFrac n={s8("im")} d={s8("m", 2)} /> = <FFrac n={s8("i")} d={s8("m")} />
                {rho8("im")}
              </>
            )}
            , &nbsp;&nbsp;<Fi>α<sub>i</sub></Fi> = {E8(R8("i"))} − {b8("i")}
            {E8(R8("m"))}
          </div>
          <div style={F_P}>
            ② <Fi>α<sub>i</sub></Fi>(시장모형 알파)는 {E8(R8("m"))} = 0일 때의 {E8(R8("i"))}을 의미한다.
            <br />③ 수익률에서 무위험수익률을 차감한 초과수익률(excess return)을 이용할 수도 있다.
          </div>
          <div style={F_EQ}>
            • <Fi>er̃<sub>i</sub></Fi> = {R8("i", 1)} − {R8("f")}
            <br />• <Fi>er̃<sub>i</sub></Fi> = <Fi>α<sub>i</sub></Fi>
            <sup>*</sup> + {b8("i")}
            <Fi>er̃<sub>m</sub></Fi> + {e8("i")} ➡ {R8("i", 1)} − {R8("f")} = <Fi>α<sub>i</sub></Fi>
            <sup>*</sup> + {b8("i")}({R8("m", 1)} − {R8("f")}) + {e8("i")}
            <br />• <Fi>E</Fi>(<Fi>er̃<sub>i</sub></Fi>) = <Fi>α<sub>i</sub></Fi>
            <sup>*</sup> + {b8("i")}
            <Fi>E</Fi>(<Fi>er̃<sub>m</sub></Fi>) ➡{" "}
            <span style={{ color: F_BL }}>
              {E8(R8("i", 1))} − {R8("f")} = <Fi>α<sub>i</sub></Fi>
              <sup>*</sup> + {b8("i")}
              {"{"}
              {E8(R8("m", 1))} − {R8("f")}
              {"}"}
            </span>{" "}
            &nbsp;&nbsp;∵ <Fi>E</Fi>(<Fi>e<sub>i</sub></Fi>) = 0
          </div>
          <div style={F_P}>
            ④ <Fi>α<sub>i</sub></Fi>
            <sup>*</sup>를 {fy("젠센지수")}(Jensen's measure)라 하며, 이는 개별주식의 정상수익률을 넘어서는 비정상수익률(<Fi>AR</Fi> ; abnormal return)을 의미한다. ➡{" "}
            <span style={{ color: F_RD, ...F_MATH, fontStyle: "normal" }}>
              {fy(
                <>
                  <Fi>α<sub>i</sub></Fi>
                  <sup>*</sup> = {E8(R8("i", 1))} − [{R8("f")} + {b8("i")}
                  {"{"}
                  {E8(R8("m", 1))} − {R8("f")}
                  {"}"}]
                </>
              )}
            </span>
            <br />⑤ 시장이 균형상태일 때 개별주식에 투자한 경우 정상수익률만을 얻을 수 있을 것이므로 비정상수익률은 없다. ➡ <Fi>α<sub>i</sub></Fi>
            <sup>*</sup> = 0 ➡{" "}
            <span style={{ color: F_BL, ...F_MATH, fontStyle: "normal" }}>
              {E8(R8("i", 1))} = {R8("f")} + {b8("i")}
              {"{"}
              {E8(R8("m", 1))} − {R8("f")}
              {"}"}
            </span>{" "}
            ➡ 증권시장선(<Fi>SML</Fi>)이 성립함을 의미한다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 개별자산 위험의 분해">
          <div style={F_P}>① 총위험을 나타내는 개별자산의 분산을 체계적위험 부분과 비체계적위험 부분으로 구분할 수 있다.</div>
          <div style={F_EQ}>
            • <Fi>Var</Fi>({R8("i", 1)}) = <Fi>Var</Fi>(<Fi>α<sub>i</sub></Fi> + {b8("i")}
            {R8("m", 1)} + {e8("i")}) = {b8("i", 2)}
            <Fi>Var</Fi>({R8("m", 1)}) + <Fi>Var</Fi>({e8("i")}) + 2{b8("i")}
            <Fi>Cov</Fi>({R8("m", 1)}, {e8("i")})
            <br />➡{" "}
            <span style={{ color: F_RD }}>
              {fy(
                <>
                  <Fi>Var</Fi>({R8("i", 1)}) = <FUnder cap="체계적위험 부분">{b8("i", 2)}<Fi>Var</Fi>({R8("m", 1)})</FUnder> + <FUnder cap="비체계적위험 부분"><Fi>Var</Fi>({e8("i")})</FUnder>
                </>
              )}
            </span>{" "}
            &nbsp;&nbsp;∵ <Fi>Cov</Fi>({R8("m", 1)}, {e8("i")}) = 0
          </div>
          <FFig title="• 그림 08  개별자산의 총위험과 체계적위험" minWidth={560}>
            <div style={{ display: "flex", justifyContent: "space-around", gap: 16 }}>
              {sq("A", "(a) A주식", "ρAm = 1", 1)}
              {sq("B", "(b) B주식", "ρBm = 0.8", 0.64)}
              {sq("C", "(c) C주식", "ρCm = 0.5", 0.25)}
            </div>
            <div style={{ ...F_NOTE, textAlign: "center", marginTop: 6 }}>나머지 두 칸 : β · Cov(Rm, ei) = 0</div>
          </FFig>
          <div style={F_P}>② 결정계수(ℝ²): 설명력을 나타내는 척도로 상관계수의 제곱으로 구하며, 이는 총위험 중 체계적위험이 차지하는 비율을 의미한다.</div>
          <div style={F_EQ}>
            •{" "}
            <span style={{ ...F8_BOXY, color: F_BL }}>
              ℝ² = {rho8("im")}
              <sup>2</sup> = <FFrac n={<>{b8("i", 2)}{s8("m", 2)}</>} d={s8("i", 2)} /> <FMe>= 체계적위험 / 총위험</FMe>
            </span>
          </div>
          <div style={F_P}>③ 개별주식의 수익률 변동 중 체계적위험 부분이 클수록 시장수익률 변동에 따른 개별주식의 수익률 변동을 더 잘 설명할 수 있다.</div>
          <FFig title="• 정리 01  체계적위험의 의미" minWidth={420}>
            <div style={{ ...F_P, ...F8_BAR }}>
              ❶ 분산불가능 위험
              <br />❷ {s8("im")}: 시장포트폴리오에 속해 있는 개별주식의 체계적위험의 크기
              <br />❸ {b8("i")}: 시장포트폴리오에 속해 있는 개별주식의 체계적위험의 상대적크기
              <br />❹ {b8("i", 2)}
              {s8("m", 2)}: 분산 중에서 체계적위험과 관련된 부분
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 포트폴리오 위험의 분해">
          <div style={F_P}>① 개별자산 간의 공분산</div>
          <div style={F_EQ}>
            • <Fi>Cov</Fi>({R8("A")}, {R8("B")}) = <Fi>Cov</Fi>(<Fi>α<sub>A</sub></Fi> + {b8("A")}
            {R8("m")} + <Fi>e<sub>A</sub></Fi>, <Fi>α<sub>B</sub></Fi> + {b8("B")}
            {R8("m")} + <Fi>e<sub>B</sub></Fi>)
            <br />• <Fi>Cov</Fi>({R8("A")}, {R8("B")}) = <Fi>Cov</Fi>({b8("A")}
            {R8("m")}, {b8("B")}
            {R8("m")}) + <Fi>Cov</Fi>({b8("A")}
            {R8("m")}, <Fi>e<sub>B</sub></Fi>) + <Fi>Cov</Fi>(<Fi>e<sub>A</sub></Fi>, {b8("B")}
            {R8("m")}) + <Fi>Cov</Fi>(<Fi>e<sub>A</sub></Fi>, <Fi>e<sub>B</sub></Fi>)
            <br />
            &nbsp;&nbsp;➡ <Fi>Cov</Fi>({b8("A")}
            {R8("m")}, <Fi>e<sub>B</sub></Fi>) = 0, <Fi>Cov</Fi>(<Fi>e<sub>A</sub></Fi>, {b8("B")}
            {R8("m")}) = 0, <Fi>Cov</Fi>(<Fi>e<sub>A</sub></Fi>, <Fi>e<sub>B</sub></Fi>) = 0
            <br />•{" "}
            <span style={{ color: F_RD }}>
              {fy(
                <>
                  <Fi>Cov</Fi>({R8("A")}, {R8("B")}) = {b8("A")}
                  {b8("B")}
                  <Fi>Var</Fi>({R8("m")})
                </>
              )}
            </span>{" "}
            <FMe>→ 추정값</FMe> &nbsp;&nbsp;
            <FMe>
              ＊ {rho8("AB")} = {rho8("Am")} × {rho8("Bm")}
              <br />
              <span style={{ paddingLeft: 260 }}>시장모형이 성립한다면 추정값 = 정확한 값</span>
            </FMe>
          </div>
          <div style={F_P}>② 두 자산으로 구성된 포트폴리오의 분산</div>
          <div style={F_EQ}>
            •{" "}
            <span style={{ color: F_RD }}>
              <Fi>Var</Fi>({R8("p")}) = {b8("p", 2)}
              <Fi>Var</Fi>({R8("m")}) + <Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>)
            </span>
            <br />
            &nbsp;&nbsp;➡ {b8("p")} = {w8("A")}
            {b8("A")} + {w8("B")}
            {b8("B")}, <Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>) = {w8("A")}² <Fi>Var</Fi>(<Fi>e<sub>A</sub></Fi>) + {w8("B")}² <Fi>Var</Fi>(<Fi>e<sub>B</sub></Fi>) + 2{w8("A")}
            {w8("B")}
            <Fi>Cov</Fi>(<Fi>e<sub>A</sub></Fi>, <Fi>e<sub>B</sub></Fi>)
            <br />• <Fi>Var</Fi>({R8("p")}) = ({w8("A")}
            {b8("A")} + {w8("B")}
            {b8("B")})² <Fi>Var</Fi>({R8("m")}) + {"{"}
            {w8("A")}² <Fi>Var</Fi>(<Fi>e<sub>A</sub></Fi>) + {w8("B")}² <Fi>Var</Fi>(<Fi>e<sub>B</sub></Fi>){"}"} &nbsp;&nbsp;∵ <Fi>Cov</Fi>(<Fi>e<sub>A</sub></Fi>, <Fi>e<sub>B</sub></Fi>) = 0
            <br />• <Fi>Var</Fi>({R8("p")}) = {w8("A")}²{s8("A", 2)} + {w8("B")}²{s8("B", 2)} + 2{w8("A")}
            {w8("B")}
            <span style={{ color: F_OR }}>{s8("AB")}</span> = {w8("A")}²{s8("A", 2)} + {w8("B")}²{s8("B", 2)} + 2{w8("A")}
            {w8("B")}
            <span style={{ color: F_OR }}>
              ({b8("A")}
              {b8("B")}
              {s8("m", 2)})
            </span>
          </div>
          <div style={{ ...F_NOTE, color: F_OR }}>※ 마코위츠모형에 시장모형의 공분산을 대입하여 포트폴리오 분산을 구할 수도 있으나 정석적인 풀이가 아님에 주의.</div>
          <div style={F_P}>③ <Fi>n</Fi>개의 자산으로 구성된 포트폴리오의 분산</div>
          <div style={F_EQ}>
            • <Fi>Var</Fi>({R8("p")}) = {b8("p", 2)}
            <Fi>Var</Fi>({R8("m")}) + <Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>)
            <br />
            &nbsp;&nbsp;➡ {b8("p")} = {w8("A")}
            {b8("A")} + {w8("B")}
            {b8("B")} + ⋯ + {w8("n")}
            {b8("n")}
            <br />
            &nbsp;&nbsp;➡ <Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>) = {w8("A")}² <Fi>Var</Fi>(<Fi>e<sub>A</sub></Fi>) + {w8("B")}² <Fi>Var</Fi>(<Fi>e<sub>B</sub></Fi>) + ⋯ + {w8("n")}² <Fi>Var</Fi>(<Fi>e<sub>n</sub></Fi>)
          </div>
          <div style={F_P}>④ <Fi>n</Fi>개의 자산에 균등투자한 경우 포트폴리오의 분산</div>
          <div style={F_EQ}>
            • <Fi>Var</Fi>({R8("p")}) = {b8("p", 2)}
            <Fi>Var</Fi>({R8("m")}) + <Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>)
            <br />
            &nbsp;&nbsp;➡ {b8("p")} = <FFrac n="1" d={v8("n")} />
            {b8("A")} + <FFrac n="1" d={v8("n")} />
            {b8("B")} + ⋯ + <FFrac n="1" d={v8("n")} />
            {b8("n")}
            <br />
            &nbsp;&nbsp;➡ <Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>) = (<FFrac n="1" d={v8("n")} />)² <Fi>Var</Fi>(<Fi>e<sub>A</sub></Fi>) + (<FFrac n="1" d={v8("n")} />)² <Fi>Var</Fi>(<Fi>e<sub>B</sub></Fi>) + ⋯ + (<FFrac n="1" d={v8("n")} />)² <Fi>Var</Fi>(<Fi>e<sub>n</sub></Fi>)
            <br />•{" "}
            <span style={{ color: F_RD }}>
              {fy(
                <>
                  <Fi>Var</Fi>({R8("p")}) = {b8("p", 2)}
                  <Fi>Var</Fi>({R8("m")})
                </>
              )}
            </span>
            <br />
            &nbsp;&nbsp;∵ <Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>) = lim<sub>n→∞</sub> {"{"}(<FFrac n="1" d={v8("n")} />)² <Fi>Var</Fi>(<Fi>e<sub>A</sub></Fi>) + ⋯ + (<FFrac n="1" d={v8("n")} />)² <Fi>Var</Fi>(<Fi>e<sub>n</sub></Fi>){"}"} = 0
          </div>
          <div style={{ ...F_P, ...F8_BAR }}>⑤ 분산투자로 제거가능한 비체계적위험은 투자자들이 부담하지 않을 위험이므로 위험프리미엄과 무관하나, 분산투자로 제거되지 않는 체계적위험은 궁극적으로 투자자들이 부담하는 위험이 되므로 위험프리미엄을 요구한다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="6. 시장모형과 마코위츠모형(완전공분산모형)의 비교">
          <div style={F_P}>
            ① <Fi>n</Fi>개의 자산으로 포트폴리오를 구성할 때 마코위츠모형에서 필요한 정보의 양은 개별자산의 기대수익률 <Fi>n</Fi>개, 분산 <Fi>n</Fi>개, 공분산 (<Fi>n</Fi>² − <Fi>n</Fi>)/2개로 총 (<Fi>n</Fi>² − 3<Fi>n</Fi>)/2개의 정보가 필요하다.
            <span style={{ ...F_NOTE, marginLeft: 6 }}>
              (원본 그대로 · 더하면 <Fi>n</Fi> + <Fi>n</Fi> + (<Fi>n</Fi>² − <Fi>n</Fi>)/2 = (<Fi>n</Fi>² + 3<Fi>n</Fi>)/2 — 원본 외 정리)
            </span>
            <br />② 마코위츠모형은 주식수익률에 대한 별다른 가정이 없다.
            <br />③ <Fi>n</Fi>개의 자산으로 포트폴리오를 구성할 때 시장모형에서 필요한 정보의 양은 개별자산의 <Fi>α<sub>i</sub></Fi> <Fi>n</Fi>개, {b8("i")} <Fi>n</Fi>개, <Fi>Var</Fi>(<Fi>e<sub>i</sub></Fi>) <Fi>n</Fi>개, 그리고 {E8(R8("m"))}과 {s8("m", 2)}으로 총 3<Fi>n</Fi> + 2개의 정보가 필요하다.
          </div>
          <div style={{ ...F_P, ...F8_BAR, marginTop: 4 }}>④ 시장모형은 공통요인과 개별기업특성요인과의 무관련성, 개별기업특성요인 간의 무관련성에 대한 가정이 있으므로 가정이 현실시장에서 성립하지 않는다면 모형의 정확성이 떨어지는 단점이 있다.</div>
        </ContentBox>

        <NotesSection storageKey="notes-fin8-market" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.08 제5절 ~ 제7절 (강의노트 8-15 ~ 8-31, 2026-12-03)
=================================================== */
const F8_TAG = (t, c = F_BL) => <span style={{ border: `1px solid ${c}`, color: c, borderRadius: 4, padding: "0 4px", fontSize: 10.5, marginLeft: 6, fontStyle: "normal" }}>{t}</span>;
const f8red = (t) => <span style={{ color: CRITICAL_COLOR, fontSize: 11.5 }}>{t}</span>;
const F8_MRP = (
  <>
    {"{"}
    {E8(R8("m"))} − {R8("f")}
    {"}"}
  </>
);
/* 곡선 (x = xf(E)) 점열 · 접점 */
const f8curve = (xf, e1, e2, n = 60) => Array.from({ length: n + 1 }, (_, k) => { const e = e1 + ((e2 - e1) * k) / n; return [xf(e), e]; });
const f8tan = (rf, xf, e1, e2) => {
  let best = -1e9, b = [0, 0];
  for (let e = e1; e <= e2; e += 0.005) {
    const x = xf(e), k = (e - rf) / x;
    if (k > best) { best = k; b = [x, e]; }
  }
  return { x: b[0], y: b[1], k: best };
};
const f8hyp = (s0, e0, a) => (e) => Math.sqrt(s0 * s0 + a * (e - e0) * (e - e0));
/* 축이 가운데서 교차하는 작은 그림 (그림 16 · 17) */
function F8Cross({ w = 200, h = 170, xl, yl, kind, f, cross = true, title }) {
  const L = 14, R = 14, T = 16, B = 16;
  const ox = cross ? w / 2 : L + 8, oy = cross ? h / 2 : h - B;
  const pts = [];
  if (kind === "scatter") {
    let s = 7;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (let i = 0; i < 26; i++) {
      const u = rnd();
      const x = cross ? -0.85 + 1.7 * u : 0.05 + 0.9 * u;
      const y = f(x) + (rnd() - 0.5) * 0.22;
      pts.push([x, y]);
    }
  }
  const X = (x) => (cross ? ox + x * (w / 2 - R) : ox + x * (w - ox - R));
  const Y = (y) => (cross ? oy - y * (h / 2 - T) : oy - y * (oy - T));
  const line = [];
  for (let k = 0; k <= 40; k++) {
    const x = cross ? -0.9 + (1.8 * k) / 40 : (0.95 * k) / 40;
    const y = f(x);
    if (y > (cross ? -1 : 0) && y < 1) line.push(`${X(x)},${Y(y)}`);
  }
  return (
    <div style={{ display: "inline-block", textAlign: "center", verticalAlign: "top", margin: "4px 6px" }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block" }}>
        <line x1={cross ? L : ox} y1={oy} x2={w - 4} y2={oy} stroke="#8A8F98" strokeWidth="1.1" />
        <line x1={ox} y1={T - 8} x2={ox} y2={cross ? h - 4 : oy} stroke="#8A8F98" strokeWidth="1.1" />
        <text x={ox - 6} y={T - 2} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif" textAnchor="end">{yl}</text>
        <text x={w - 4} y={oy + 14} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif" textAnchor="end">{xl}</text>
        {pts.map(([x, y], i) => (
          <circle key={i} cx={X(x)} cy={Y(y)} r="2.6" fill={F_OR} />
        ))}
        <polyline points={line.join(" ")} fill="none" stroke={kind === "scatter" ? F_BL : title && title.includes("cᵢ < 0") ? F_GR : F_BL} strokeWidth="2" />
      </svg>
      {title && <div style={{ ...F_MATH, fontStyle: "normal", fontSize: 12, color: "#C7C2B4", marginTop: 2, lineHeight: 1.6, whiteSpace: "pre" }}>{title}</div>}
    </div>
  );
}

/* ---------- 제5절 증권시장선 (1. 도출 · 2. 차익거래 · 3. CML과 SML 비교) ---------- */
function Fin8SmlContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const ERi = (s) => (
    <>
      {E8(R8(s))} − {R8("f")}
    </>
  );
  const ratio = (s, d) => (
    <>
      {"{"}
      <FFrac n={ERi(s)} d={d} />
      {"}"}
    </>
  );
  const h = f8hyp(2.4, 5, 0.5), M = f8tan(2, h, 5, 14);
  const yA = 2 + (M.y - 2) * 0.5, sA = (yA - 2) / M.k, sC = M.x + 1.4;
  const bA = (yA - 2) / (M.y - 2);
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F8_EYE} title={F8_TITLE("제5절 증권시장선 — 1. 도출 · 2. 차익거래 · 3. CML과 SML의 비교")} />

        <ContentBox accent={ACCENT} label="증권시장선(SML)">
          <div style={F_P}>{fy(<>증권시장선(<Fi>SML</Fi> ; security market line): 모든 위험자산의 기대수익률과 체계적위험인 베타와의 선형관계를 설명한 식</>)}</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 증권시장선의 도출">
          <div style={F_P}>
            ① 초과수익률(excess return): {R8("i")} − {R8("f")} 위험에 대한 보상
          </div>
          <div style={F_EQ}>
            • {E8(R8("m"))} = {w8("A")}
            {E8(R8("A"))} + {w8("B")}
            {E8(R8("B"))} + ⋯ + {w8("i")}
            {E8(R8("i"))}
            <br />
            &nbsp;&nbsp;➡ {E8(R8("m"))} − {R8("f")} = {w8("A")}
            {"{"}
            {ERi("A")}
            {"}"} + {w8("B")}
            {"{"}
            {ERi("B")}
            {"}"} + ⋯ + {w8("i")}
            {"{"}
            {ERi("i")}
            {"}"}
            <br />• 개별자산 <Fi>i</Fi>가 시장포트폴리오의 위험프리미엄에 기여하는 부분 = {w8("i")}
            {"{"}
            {ERi("i")}
            {"}"}
          </div>
          <div style={F_P}>② 시장포트폴리오 분산은 개별자산의 시장포트폴리오에 대한 공헌도로 구분 가능하다.</div>
          <div style={F_EQ}>
            • {s8("m", 2)} = {w8("A")}
            {s8("Am")} + {w8("B")}
            {s8("Bm")} + ⋯ + {w8("i")}
            {s8("im")}
            <br />• 개별자산 <Fi>i</Fi>가 시장포트폴리오의 위험에 기여하는 부분 = {w8("i")}
            {s8("im")}
          </div>
          <div style={F_P}>③ {fy("시장균형조건: 개별자산의 체계적위험 대비 위험프리미엄이 시장포트폴리오의 위험 대비 위험프리미엄과 동일해야 한다")}.</div>
          <div style={F_EQ}>
            • {ratio("A", s8("Am"))} = {ratio("B", s8("Bm"))} = ⋯ = {ratio("i", s8("im"))} = {ratio("m", s8("m", 2))}
          </div>
          <div style={F_P}>
            ④ 개별자산 <Fi>i</Fi>와 시장포트폴리오간의 관계로부터 증권시장선을 도출할 수 있다.
          </div>
          <div style={F_EQ}>
            • {ratio("i", s8("im"))} = {ratio("m", s8("m", 2))}
            <br />
            &nbsp;&nbsp;➡ {E8(R8("i"))} = {R8("f")} + {F8_MRP}
            <FFrac n={s8("im")} d={s8("m", 2)} />
            <br />
            &nbsp;&nbsp;➡ {F8R(4)}
            <span style={{ color: F_RD }}>
              {fy(
                <>
                  {E8(R8("i"))} = {R8("f")} + {F8_MRP}
                  {b8("i")}
                </>
              )}
            </span>
            &nbsp;&nbsp;&nbsp;&nbsp;∵ {b8("i")} = <FFrac n={s8("im")} d={s8("m", 2)} />
          </div>
          <div style={F_P}>
            ⑤ 투자자들은 체계적위험에 대해서만 위험프리미엄을 요구하므로 총위험이 달라도 체계적위험이 동일한 자산은 기대수익률이 동일하다. ➡ {fy("체계적위험의 측정치인 베타가 1단위씩 증가할 때마다 시장위험프리미엄만큼의 추가적인 위험보상이 따름을 보여준다")}.
            <br />
            &nbsp;&nbsp;• {fy(<>시장위험프리미엄(market risk premium): {E8(R8("m"))} − {R8("f")}</>)}
            <br />⑥ {fy(<>효율적 포트폴리오의 경우 자본시장선(<Fi>CML</Fi>)과 증권시장선(<Fi>SML</Fi>)은</>)} 동일하다. 즉, 효율적 포트폴리오는 자본시장선과 증권시장선이 동시에 성립한다.
          </div>
          <div style={F_EQ}>
            • {E8(R8("p"))} = {R8("f")} + {F8_MRP}
            <FFrac n={s8("pm")} d={s8("m", 2)} />
            &nbsp;&nbsp;&nbsp;&nbsp;⬅ {b8("p")} = <FFrac n={s8("pm")} d={s8("m", 2)} />
            <br />
            &nbsp;&nbsp;➡ {E8(R8("p"))} = {R8("f")} + {F8_MRP}
            <FFrac n={<>{s8("p")}{s8("m")}{rho8("pm")}</>} d={s8("m", 2)} />
            &nbsp;&nbsp;&nbsp;&nbsp;⬅ {rho8("pm")} = 1 &nbsp;{f8red("→ 상관계수가 1이라면 CML과 SML이 동일")}
            <br />
            &nbsp;&nbsp;➡ {E8(R8("p"))} = {R8("f")} + {F8_MRP}
            <FFrac n={s8("p")} d={s8("m")} />
          </div>
          <FFig title="• 그림 09  증권시장선" minWidth={540}>
            <FGRow>
              <FG
                w={540}
                h={280}
                xM={4}
                yM={10}
                xl="βi"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: [[0, 2], [2.5, 9.5]], c: F_BL, w: 2.4 },
                  { t: "line", pts: [[0, 2], [2.3, 2]], c: "#5B6470", w: 1, dash: true },
                  { t: "pt", x: 0, y: 2, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: 1, y: 5, c: F_BL, label: "M", dx: -6, dy: -8 },
                  { t: "pt", x: 2, y: 8, c: F_BL, label: "A", dx: -12, dy: -6 },
                  { t: "xt", x: 1, s: "1", y: 5 },
                  { t: "xt", x: 2, s: "βA", y: 8 },
                  { t: "yt", y: 8, s: "E(RA)", x: 2 },
                  { t: "yt", y: 5, s: "E(Rm)", x: 1 },
                  { t: "txt", x: 0.45, y: 2.55, s: "기울기 = E(Rm) − Rf", c: F_GR },
                  { t: "line", pts: [[2.08, 2.1], [2.08, 7.9]], c: F_RD, w: 1.4 },
                  { t: "txt", x: 2.16, y: 5, s: "위험보상 = {E(Rm) − Rf}βA", c: F_OR },
                  { t: "line", pts: [[2.08, 0.1], [2.08, 1.9]], c: F_OR, w: 1.4 },
                  { t: "txt", x: 2.16, y: 0.9, s: "시차보상 = Rf", c: F_OR },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 증권시장선과 차익거래">
          <div style={F_P}>① 시장균형식의 변형</div>
          <div style={F_EQ}>
            • {ratio("A", s8("Am"))} = {ratio("B", s8("Bm"))} = ⋯ = {ratio("i", s8("im"))} = {ratio("m", s8("m", 2))}
            <br />
            &nbsp;&nbsp;➡ 양변에 × {s8("m", 2)}
            <br />
            &nbsp;&nbsp;➡ {ratio("A", s8("Am"))} × {s8("m", 2)} = {ratio("B", s8("Bm"))} × {s8("m", 2)} = ⋯ = {ratio("i", s8("im"))} × {s8("m", 2)} = {ratio("m", s8("m", 2))} × {s8("m", 2)}
            <br />
            &nbsp;&nbsp;➡{" "}
            <span style={{ color: F_BL }}>
              {ratio("A", b8("A"))} = {ratio("B", b8("B"))} = ⋯ = {ratio("i", b8("i"))} = {ratio("m", b8("m"))}
            </span>
          </div>
          <div style={F_P}>② 개별자산의 베타 1단위당 위험프리미엄이 동일하지 않은 경우 차익거래 기회가 발생한다.</div>
          <div style={F_EQ}>
            • {ratio("A", b8("A"))} &gt; {ratio("B", b8("B"))}
            <br />
            &nbsp;&nbsp;➡ <Fi>A</Fi>수요증가, <Fi>A</Fi>가격상승, {E8(R8("A"))}하락 &amp; <Fi>B</Fi>수요감소, <Fi>B</Fi>가격하락, {E8(R8("B"))}상승
          </div>
          <div style={F_P}>
            • 차익거래를 통해서 각 자산의 베타 1단위당 위험프리미엄이 동일한 수준이 되는 균형에 도달한다.
            <br />③ 결국 증권시장선을 이용하여 구한 기대수익률은 그 자산의 균형기대수익률이다.
          </div>
          <FFig title="• 그림 10  증권시장선과 시장균형" minWidth={560}>
            <FGRow>
              <FG
                w={560}
                h={300}
                xM={3.6}
                yM={10.4}
                xl="βi"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "area", pts: [[0, 0], [2, 0], [2, 9], [0, 9]], c: "rgba(230,200,70,0.07)" },
                  { t: "line", pts: [[0, 2], [2.4, 9.2]], c: F_BL, w: 2.4 },
                  { t: "pt", x: 0, y: 2, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: 1, y: 5, c: F_BL, label: "M", dx: 6, dy: 14 },
                  { t: "pt", x: 1.5, y: 4, c: F_GR, label: "A", dx: 6, dy: 12 },
                  { t: "pt", x: 1.5, y: 6.5, c: F_GR, label: "A′", dx: 6, dy: 12 },
                  { t: "pt", x: 2, y: 9, c: F_OR, label: "B", dx: 6, dy: 2 },
                  { t: "pt", x: 2, y: 8, c: F_OR, label: "B′", dx: 6, dy: 14 },
                  { t: "arrow", from: [1.5, 4.25], to: [1.5, 6.2], c: F_RD },
                  { t: "arrow", from: [2, 8.8], to: [2, 8.3], c: F_RD },
                  { t: "xt", x: 1, s: "1", y: 5 },
                  { t: "xt", x: 1.5, s: "βA", y: 4 },
                  { t: "xt", x: 2, s: "βB", y: 8 },
                  { t: "yt", y: 9, s: "E(RB)", x: 2 },
                  { t: "yt", y: 5, s: "E(Rm)", x: 1 },
                  { t: "yt", y: 4, s: "E(RA)", x: 1.5 },
                  { t: "txt", x: 0.42, y: 8.2, s: "(기대수익률 과대)", c: CRITICAL_COLOR, size: 10 },
                  { t: "txt", x: 0.5, y: 7.5, s: "과소평가영역", c: F_RD },
                  { t: "txt", x: 0.5, y: 1.3, s: "과대평가영역", c: F_RD },
                  { t: "txt", x: 0.42, y: 0.55, s: "(기대수익률 과소)", c: CRITICAL_COLOR, size: 10 },
                  { t: "txt", x: 2.35, y: 7.6, s: "↓ P₀ = E(CF) / E(R) ↑", c: "#C7C2B4" },
                  { t: "txt", x: 2.35, y: 3.6, s: "↑ P₀ = E(CF) / E(R) ↓", c: "#C7C2B4" },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 자본시장선(CML)과 증권시장선(SML)의 비교">
          <div style={F_P}>
            ① 공통점
            <br />
            &nbsp;&nbsp;❶ 위험과 기대수익률의 선형관계를 설명한다.
            <br />
            &nbsp;&nbsp;❷ 위험회피자는 위험부담에 따른 추가적인 보상을 요구하므로 위험의 증가에 따라 기대수익률이 증가한다. ➡ 기울기는 0보다 커야 함 ➡ {E8(R8("m"))} &gt; {R8("f")}
            <br />② 차이점
            <br />
            &nbsp;&nbsp;❶ 자본시장선은 효율적 포트폴리오의 총위험과 기대수익률의 선형관계를 설명할 수 있으나 비효율적 포트폴리오나 개별자산의 위험과 기대수익률의 관계를 설명하지 못하는 단점이 있다.
            <br />
            &nbsp;&nbsp;❷ 증권시장선은 효율적 포트폴리오는 물론 비효율적 포트폴리오, 개별자산을 포함한 모든 위험자산의 체계적위험과 기대수익률의 선형관계를 설명할 수 있다.
          </div>
          <div style={{ ...F_SCROLL, marginTop: 8 }}>
            <table style={{ ...F_TBL, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={{ ...F_TH, width: 70 }}></th>
                  <th style={F_TH}>자본시장선(<Fi>CML</Fi>)</th>
                  <th style={F_TH}>증권시장선(<Fi>SML</Fi>)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_LAB}>공통점</td>
                  <td style={F_TDC} colSpan={2}>기대수익률과 위험의 선형관계 존재</td>
                </tr>
                <tr>
                  <td style={F_LAB}>대상</td>
                  <td style={F_TDC}>효율적 포트폴리오</td>
                  <td style={F_TDC}>모든 위험자산</td>
                </tr>
                <tr>
                  <td style={F_LAB}>위험</td>
                  <td style={F_TDC}>총위험(표준편차)</td>
                  <td style={F_TDC}>체계적위험(베타)</td>
                </tr>
                <tr>
                  <td style={F_LAB}>표현식</td>
                  <td style={{ ...F_TDC, ...F_MATH, fontStyle: "normal" }}>
                    {E8(R8("p"))} = {R8("f")} + {"{"}
                    <FFrac n={ERi("m")} d={s8("m")} />
                    {"}"}
                    {s8("p")}
                  </td>
                  <td style={{ ...F_TDC, ...F_MATH, fontStyle: "normal" }}>
                    {E8(R8("i"))} = {R8("f")} + {F8_MRP}
                    {b8("i")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <FFig title="• 그림 11  자본시장선(CML)과 증권시장선(SML)" minWidth={640}>
            <FGRow>
              <FG
                w={320}
                h={250}
                xM={7.6}
                yM={13}
                xl="σp"
                yl="E(R)"
                ox={false}
                title="(a) 자본시장선(CML)"
                items={[
                  { t: "line", pts: f8curve(h, 1.4, M.y + 1.6), c: "#C7C2B4", w: 1.6 },
                  { t: "line", pts: [[0, 2], [(12.4 - 2) / M.k, 12.4]], c: F_BL, w: 2.2, label: "CML" },
                  { t: "pt", x: 0, y: 2, c: F_BL, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: M.x, y: M.y, c: F_BL, label: "M", dx: -12, dy: -6 },
                  { t: "pt", x: sA, y: yA, c: F_BL, label: "A", dx: -10, dy: -6 },
                  { t: "pt", x: M.x, y: yA, label: "B", dx: 5, dy: 13 },
                  { t: "pt", x: sC, y: yA, label: "C", dx: 5, dy: 13 },
                  { t: "pt", x: sC, y: M.y, label: "D", dx: 5, dy: 13 },
                  { t: "line", pts: [[0, M.y], [sC, M.y]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[0, yA], [sC, yA]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[0, 2], [sC, 2]], c: "#5B6470", w: 1, dash: true },
                  { t: "xt", x: M.x, s: "σm", y: M.y },
                  { t: "xt", x: sA, s: "", y: yA },
                  { t: "xt", x: sC, s: "", y: M.y },
                  { t: "yt", y: M.y, s: "E(Rm)", line: false },
                  { t: "yt", y: yA, s: "E(RA)", line: false },
                ]}
              />
              <FG
                w={320}
                h={250}
                xM={1.8}
                yM={13}
                xl="βi"
                yl="E(R)"
                ox={false}
                title="(b) 증권시장선(SML)"
                items={[
                  { t: "line", pts: [[0, 2], [1.6, 2 + (M.y - 2) * 1.6]], c: F_BL, w: 2.2, label: "SML" },
                  { t: "pt", x: 0, y: 2, c: F_BL, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: 1, y: M.y, c: F_BL, label: "M, D", dx: 6, dy: 14 },
                  { t: "pt", x: bA, y: yA, c: F_BL, label: "A, B, C", dx: 6, dy: 14 },
                  { t: "xt", x: bA, s: "βA=βB=βC", y: yA },
                  { t: "xt", x: 1, s: "1=βD", y: M.y },
                  { t: "yt", y: M.y, s: "E(Rm)", x: 1 },
                  { t: "yt", y: yA, s: "E(RA)", x: bA },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin8-sml" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제5절 증권시장선 (4. 이용 · 5. 기타주제) ---------- */
function Fin8SmlUseContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sum = (body) => (
    <>
      <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", lineHeight: 1, margin: "0 2px", fontStyle: "normal" }}>
        <span style={{ fontSize: 9 }}>
          <Fi>n</Fi>
        </span>
        <span style={{ fontSize: 17 }}>Σ</span>
        <span style={{ fontSize: 9 }}>
          <Fi>i</Fi>=1
        </span>
      </span>
      {body}
    </>
  );
  const wP = <Fi>w<sub>Pi</sub></Fi>, wB = <Fi>w<sub>Bi</sub></Fi>, RP = <Fi>R<sub>Pi</sub></Fi>, RB = <Fi>R<sub>Bi</sub></Fi>;
  const g = (t) => <span style={{ color: F_GR }}>{t}</span>;
  const o = (t) => <span style={{ color: F_OR }}>{t}</span>;
  const cell = { flex: 1, textAlign: "center", fontSize: 12.5, color: "#C7C2B4", borderTop: "1px solid #5B6470", borderBottom: "1px solid #5B6470", padding: "4px 6px", margin: "0 6px" };
  const P0 = <Fi>P</Fi>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F8_EYE} title={F8_TITLE("제5절 증권시장선 — 4. 증권시장선의 이용 · 5. 기타주제")} />

        <ContentBox accent={ACCENT} label="4. 증권시장선의 이용 — (1) 투자의사결정">
          <div style={F_P}>
            ① {fy("투자안의 위험을 베타로 측정한 후 증권시장선을 이용하여 기대수익률을 측정한다")}.
            <br />② 투자안의 투자수익률과 증권시장선에 따른 기대수익률을 비교하여 의사결정을 한다.
            <br />
            &nbsp;&nbsp;• 투자안의 투자수익률 &gt; 증권시장선에 따른 기대수익률: 투자안 채택
            <br />
            &nbsp;&nbsp;• 투자안의 투자수익률 &lt; 증권시장선에 따른 기대수익률: 투자안 기각
            <br />③ {fy("증권시장선으로 구한 기대수익률은 투자안의 자본비용이 된다")}.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="(2) 투자성과의 분석">
          <div style={F_P}>
            ① <Fi>Sharpe</Fi>지수(<Fi>RVAR</Fi> ; reward to variability): 표준편차를 이용하여 부담한 위험대비 얼마만큼의 위험프리미엄을 얻었는지 계산하는 방식. {fy("총위험 대비 위험프리미엄")}
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            • <FFrac n={<>{R8("p")} − {R8("f")}</>} d={s8("p")} />
          </div>
          <div style={F_P}>
            ② <Fi>Treynor</Fi>지수(<Fi>RVOL</Fi> ; reward to volatility): 체계적위험인 베타1단위당 얼마만큼의 위험프리미엄을 얻었는지를 계산하는 방식. {fy("체계적위험 대비 위험프리미엄")}
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            • <FFrac n={<>{R8("p")} − {R8("f")}</>} d={b8("p")} />
          </div>
          <div style={F_P}>
            ③ <Fi>Jensen</Fi>지수(<Fi>AR</Fi> ; abnormal return): <Fi>CAPM</Fi>에서 계산된 {fy("정상수익률에 비해 얼마나 더 높은 수익률을 얻었는지 계산하는 방식")}
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            • {R8("p")} − [{R8("f")} + {F8_MRP}
            {b8("p")}]
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="(3) 성과기여의 분석">
          <div style={F_P}>
            <FMe>1차 등장 X</FMe>
            <br />① 성과의 기여요인 분석(attribution study)은 관리된 포트폴리오의 성과를 매니저가 수행한 선택과정별로 어느 정도의 성과가 있었는지 분해하는 작업이다.
            <br />② {fy(<>관리한 포트폴리오(<Fi>P</Fi>)와 비교대상이 되는 벤치마크 포트폴리오(<Fi>B</Fi>)의 수익률 격차가 발생한 원인을 분석하는 것이다</>)}.
            <br />③ 벤치마크 포트폴리오는 소극적 투자전략에 의해 구성되며, 주식이나 채권에 통상적인 또는 중립적인 방법으로 자산이 배분된다.
            <br />④ 관리된 포트폴리오와 벤치마크 포트폴리오의 수익률 차이가 포트폴리오의 우월한 성과를 의미한다.
          </div>
          <div style={F_EQ}>
            • <Fi>R<sub>P</sub></Fi> − <Fi>R<sub>B</sub></Fi> = {sum(<>{wP}{RP}</>)} − {sum(<>{wB}{RB}</>)} = {sum(<>({wP}{RP} − {wB}{RB})</>)}
          </div>
          <div style={F_P}>
            ⑤ 자산배분기여분(asset allocation decision): 자산분배의 효과를 나타내는데 벤치마크 포트폴리오와 다른 투자비율로부터 발생한 성과를 의미한다.
            <br />⑥ 증권선택기여분(security selection decision): 특정자산클래스 내의 종목선정능력을 나타내는 것으로 특정증권에서 얻은 수익률과 포트폴리오를 구성하는 지수포트폴리오 수익률과의 차이에서 발생하는 성과를 의미한다.
            <br />⑦ 포트폴리오의 성과는 자산배분결정에 의한 부분과 증권선택결정에 의한 부분으로 구분할 수 있다.
          </div>
          <div style={F_EQ}>
            • <Fi>R<sub>P</sub></Fi> − <Fi>R<sub>B</sub></Fi> = {sum(<>({wP}{RP} − {wB}{RB})</>)} = {sum(<>({wP}{RP} − {wP}{RB} + {wP}{RB} − {wB}{RB})</>)}
            <br />
            &nbsp;&nbsp;= {sum(<>({wP}{RP} − {wP}{RB})</>)} + {sum(<>({wP}{RB} − {wB}{RB})</>)}
            <br />
            &nbsp;&nbsp;= {g(sum(<>{wP}({RP} − {RB})</>))} + {o(sum(<>({wP} − {wB}){RB}</>))}
            <br />
            &nbsp;&nbsp;= {g("증권선택기여분")} + {o("자산배분기여분")}
          </div>
          <FFig title="• 그림 12  성과기여요인 분석" minWidth={620}>
            <div style={{ display: "flex", ...F_MATH, fontStyle: "normal" }}>
              <div style={{ flex: 1, textAlign: "center", fontSize: 12.5, color: "#C7C2B4" }}>
                <Fi>AQ</Fi> × <Fi>AP</Fi>
              </div>
              <div style={{ flex: 1, textAlign: "center", fontSize: 12.5, color: "#C7C2B4" }}>
                <Fi>AQ</Fi> × <Fi>SP</Fi>
              </div>
              <div style={{ flex: 1, textAlign: "center", fontSize: 12.5, color: "#C7C2B4" }}>
                <Fi>SQ</Fi> × <Fi>SP</Fi>
              </div>
            </div>
            <div style={{ display: "flex", ...F_MATH, fontStyle: "normal", marginTop: 4 }}>
              <div style={cell}>
                실제비중({wP}) × 실제수익률({g(RP)})
              </div>
              <div style={cell}>
                실제비중({o(wP)}) × 벤치수익률({g(RB)})
              </div>
              <div style={cell}>
                벤치비중({o(wB)}) × 벤치수익률({RB})
              </div>
            </div>
            <div style={{ position: "relative", height: 42, ...F_MATH, fontStyle: "normal" }}>
              <div style={{ position: "absolute", left: "16.7%", width: "33.3%", top: 4, height: 10, borderLeft: `1.5px solid ${F_GR}`, borderRight: `1.5px solid ${F_GR}`, borderBottom: `1.5px solid ${F_GR}` }} />
              <div style={{ position: "absolute", left: "50.6%", width: "32.7%", top: 4, height: 10, borderLeft: `1.5px solid ${F_OR}`, borderRight: `1.5px solid ${F_OR}`, borderBottom: `1.5px solid ${F_OR}` }} />
              <div style={{ position: "absolute", left: "16.7%", width: "33.3%", top: 18, textAlign: "center", fontSize: 12.5, color: F_GR }}>
                증권선택기여분 {wP}({RP} − {RB})
              </div>
              <div style={{ position: "absolute", left: "50.6%", width: "32.7%", top: 18, textAlign: "center", fontSize: 12.5, color: F_OR }}>
                자산배분기여분 ({wP} − {wB}){RB}
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 증권시장선의 기타주제 — (1) 상관계수와 CML에서의 위치">
          <div style={{ ...F_P, ...F8_BAR }}>① 시장균형 하에 기대수익률이 동일한 두 자산의 베타는 동일하다는 점과 효율적자산은 시장포트폴리오와의 상관계수가 1이라는 점을 이용하여 비효율적인 자산과 시장포트폴리오와의 상관계수를 구할 수 있다.</div>
          <div style={F_P}>&nbsp;&nbsp;• 효율적인 자산A의 기대수익률과 비효율적인 자산B의 기대수익률이 같은 경우</div>
          <div style={F_EQ}>
            &nbsp;&nbsp;➡ {E8(R8("A"))} = {E8(R8("B"))} ➡ {b8("A")} = {b8("B")} ➡ <FFrac n={s8("A")} d={s8("m")} /> × {rho8("Am")} = <FFrac n={s8("B")} d={s8("m")} /> × {rho8("Bm")}
            <br />
            &nbsp;&nbsp;➡ <FFrac n={s8("A")} d={s8("m")} />
            <span style={{ color: F_OR }}> × 1</span> = <FFrac n={s8("B")} d={s8("m")} /> × {rho8("Bm")} ➡ {rho8("Bm")} = <FFrac n={s8("A")} d={s8("B")} />
          </div>
          <div style={F_P}>
            ② 동일한 자본배분선(<Fi>CAL</Fi>)상에 있는 비효율적자산은 시장포트폴리오와의 상관계수가 동일하다.
            <br />③ 표준편차가 동일하더라도 시장포트폴리오와의 상관계수가 클수록 자본시장선(<Fi>CML</Fi>)에 가까이 위치하며, 상관계수가 작을수록 멀리 위치한다.
            <br />④ <Fi>CAPM</Fi>이 성립하는 세상에서 자본시장선보다 좌측 또는 위쪽에는 어떠한 자산도 존재할 수 없다.
            <br />⑤ 시장포트폴리오와의 상관계수가 0보다 작아 베타도 0보다 작은 경우 기대수익률이 무위험수익률보다 작다. 이러한 자산을 포트폴리오에 편입하는 경우 투자자의 위험을 크게 감소시킬 수 있으므로 시장포트폴리오에 포함될 수 있으며, 이는 시장에서 거래될 수 있음을 의미한다.
          </div>
          <FFig title="• 그림 13  시장포트폴리오와 상관계수(ρim)" minWidth={660}>
            <FGRow>
              <FG
                w={340}
                h={270}
                xM={10}
                yM={11}
                xl="σp"
                yl="E(R)"
                ox={false}
                title="(a) 자본시장선(CML)"
                items={[
                  { t: "line", pts: [[0, 2], [7.4, 9.4]], c: F_BL, w: 2.2, label: "CML" },
                  { t: "line", pts: [[0, 2], [9, 8.75]], c: F_GR, w: 2, label: "CAL" },
                  { t: "pt", x: 0, y: 2, c: F_BL, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: 3, y: 5, c: F_BL, label: "M", dx: -2, dy: -8 },
                  { t: "pt", x: 4, y: 5, label: "C", dx: 5, dy: 13 },
                  { t: "pt", x: 6, y: 8, c: F_BL, label: "A", dx: -4, dy: -8 },
                  { t: "pt", x: 8, y: 8, label: "B", dx: 5, dy: 13 },
                  { t: "xt", x: 3, s: "σm", y: 5 },
                  { t: "xt", x: 4, s: "σC", y: 5 },
                  { t: "xt", x: 6, s: "σA", y: 8 },
                  { t: "xt", x: 8, s: "σB", y: 8 },
                  { t: "yt", y: 8, s: "E(RA)", x: 0, line: false },
                  { t: "yt", y: 5, s: "E(Rm)", x: 0, line: false },
                  { t: "line", pts: [[0.05, 8.5], [6, 8.5]], c: F_OR, w: 1.3 },
                  { t: "txt", x: 2.4, y: 8.75, s: "분자", c: F_OR },
                  { t: "line", pts: [[0.05, 7.55], [8, 7.55]], c: F_RD, w: 1.3 },
                  { t: "txt", x: 4.5, y: 6.85, s: "분모", c: F_RD },
                  { t: "line", pts: [[0.05, 5.5], [3, 5.5]], c: F_OR, w: 1.3 },
                  { t: "txt", x: 0.6, y: 5.75, s: "분자", c: F_OR },
                  { t: "line", pts: [[0.05, 4.55], [4, 4.55]], c: F_RD, w: 1.3 },
                  { t: "txt", x: 1.2, y: 3.75, s: "분모", c: F_RD },
                ]}
              />
              <FG
                w={300}
                h={270}
                xM={2.8}
                yM={11}
                xl="βi"
                yl="E(R)"
                ox={false}
                title="(b) 증권시장선(SML)"
                items={[
                  { t: "line", pts: [[0, 2], [2.6, 9.8]], c: F_BL, w: 2.2, label: "SML" },
                  { t: "pt", x: 0, y: 2, c: F_BL, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: 1, y: 5, c: F_BL, label: "M, C", dx: 6, dy: 14 },
                  { t: "pt", x: 2, y: 8, c: F_BL, label: "A, B", dx: 6, dy: 14 },
                  { t: "xt", x: 1, s: "1=βC", y: 5 },
                  { t: "xt", x: 2, s: "βA=βB", y: 8 },
                  { t: "yt", y: 8, s: "E(RA)", x: 2 },
                  { t: "yt", y: 5, s: "E(Rm)", x: 1 },
                ]}
              />
            </FGRow>
          </FFig>
          <FFig title="• 그림 14  상관계수(ρim)에 따른 자본시장선(CML)과 증권시장선(SML)상의 위치" minWidth={700}>
            <FGRow>
              <FG
                w={380}
                h={290}
                xM={9.6}
                yM={11}
                xl="σp"
                yl="E(R)"
                ox={false}
                title="(a) 자본시장선(CML)"
                items={[
                  { t: "line", pts: [[0, 2], [6.9, 10.28]], c: F_BL, w: 2.2, label: "CML" },
                  { t: "line", pts: [[0, 2], [6, 7.76]], c: F_GR, w: 1.4, dash: true },
                  { t: "line", pts: [[0, 2], [6, 4.16]], c: F_OR, w: 1.4, dash: true },
                  { t: "line", pts: [[0, 2], [6, 2]], c: "#9B7BC4", w: 1.4, dash: true },
                  { t: "line", pts: [[0, 2], [6, 0.56]], c: F_RD, w: 1.4, dash: true },
                  { t: "line", pts: [[0, 4.16], [6, 4.16]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[6, 0], [6, 9.2]], c: "#5B6470", w: 1, dash: true },
                  { t: "pt", x: 0, y: 2, c: F_BL, label: "Rf", dx: -18, dy: 4 },
                  { t: "pt", x: 2.6, y: 5.12, c: F_BL, label: "M", dx: -6, dy: -8 },
                  { t: "pt", x: 1.8, y: 4.16, c: F_BL, label: "A", dx: -8, dy: -7 },
                  { t: "pt", x: 2.25, y: 4.16, c: F_GR, label: "B", dx: 2, dy: 14 },
                  { t: "pt", x: 6, y: 9.2, c: F_BL, label: "A*(ρAm = 1)", dx: 6, dy: 4 },
                  { t: "pt", x: 6, y: 7.76, c: F_GR, label: "B*(ρBm = 0.8)", dx: 6, dy: 4 },
                  { t: "pt", x: 6, y: 4.16, c: F_OR, label: "C(ρCm = 0.3)", dx: 6, dy: 4 },
                  { t: "pt", x: 6, y: 2, c: "#9B7BC4", label: "D(ρDm = 0)", dx: 6, dy: 4 },
                  { t: "pt", x: 6, y: 0.56, c: F_RD, label: "E(ρEm = −0.2)", dx: 6, dy: -4 },
                ]}
              />
              <FG
                w={300}
                h={290}
                xM={2.8}
                xMin={-0.75}
                yM={11}
                xl="βi"
                yl="E(R)"
                ox={false}
                title="(b) 증권시장선(SML)"
                items={[
                  { t: "line", pts: [[-0.65, 2 - 3.12 * 0.65], [2.55, 2 + 3.12 * 2.55]], c: F_BL, w: 2.2, label: "SML" },
                  { t: "pt", x: 2.31, y: 9.2, c: F_BL, label: "A*", dx: 6, dy: 12 },
                  { t: "pt", x: 1.846, y: 7.76, c: F_GR, label: "B*", dx: 6, dy: 12 },
                  { t: "pt", x: 1, y: 5.12, c: F_BL, label: "M", dx: -12, dy: -6 },
                  { t: "pt", x: 0.692, y: 4.16, c: F_OR, label: "C", dx: 6, dy: 12 },
                  { t: "pt", x: 0, y: 2, c: "#9B7BC4", label: "D", dx: 6, dy: 12 },
                  { t: "pt", x: -0.4615, y: 0.56, c: F_RD, label: "E", dx: 6, dy: 12 },
                  { t: "txt", x: -0.32, y: 2.6, s: "Rf", c: "#8A8F98" },
                  { t: "xt", x: -0.46, s: "βE < 0", y: 0.56 },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="(2) 증권시장선(SML)의 변화">
          <div style={F_P}>
            ① 인플레이션이 예상되는 경우 무위험이자율이 상승 ➡ <Fi>SML</Fi>수평상승
            <br />
            &nbsp;&nbsp;• <Fi>SML</Fi>의 기울기인 {F8_MRP}는 변하지 않음에 주의
            <br />② 시장참여자의 위험회피도가 증가하는 경우 ➡ <Fi>SML</Fi>기울기 증가
          </div>
          <FFig title="• 그림 15  증권시장선(SML)의 변화" minWidth={600}>
            <FGRow>
              <FG
                w={290}
                h={220}
                xM={3}
                yM={11}
                xl="βi"
                yl="E(R)"
                ox={false}
                title="(a) 무위험이자율 상승"
                items={[
                  { t: "line", pts: [[0, 2], [2.8, 8.6]], c: F_BL, w: 2.2 },
                  { t: "line", pts: [[0, 4.4], [2.3, 9.8]], c: F_GR, w: 2.2 },
                  { t: "arrow", from: [1.2, 5.1], to: [1.2, 6.9], c: F_RD },
                  { t: "yt", y: 2, s: "Rf", line: false },
                  { t: "yt", y: 4.4, s: "Rf′", line: false },
                ]}
              />
              <FG
                w={290}
                h={220}
                xM={3}
                yM={11}
                xl="βi"
                yl="E(R)"
                ox={false}
                title="(b) 위험회피도 증가"
                items={[
                  { t: "line", pts: [[0, 3], [2.8, 8.6]], c: F_BL, w: 2.2 },
                  { t: "line", pts: [[0, 3], [1.95, 10]], c: F_GR, w: 2.2 },
                  { t: "arrow", from: [2.3, 7.8], to: [2.0, 9.6], c: F_RD },
                  { t: "txt", x: 0.75, y: 7.9, s: "기울기大", c: F_OR },
                  { t: "txt", x: 1.6, y: 5.2, s: "기울기小", c: F_OR },
                  { t: "yt", y: 3, s: "Rf", line: false },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="(3) CAPM과 CEQ">
          <div style={F_P}>
            {F8_TAG("2차", F_RD)}
            <br />① <Fi>CAPM</Fi>은 위험을 할인율에 가산하는 위험조정할인율법에 해당한다.
            <br />② 확실성등가법은 위험을 현금흐름에서 차감한다.
            <br />③ 위험조정할인율법에 따른 가치계산의 변형
            <br />
            &nbsp;&nbsp;❶ 현재주가는 1년 후 주가를 위험조정할인율로 할인하여 계산
          </div>
          <div style={F_EQ}>
            {P0}
            <sub>0</sub> = <FFrac n={<>{E8(<>{P0}<sub>1</sub></>)}</>} d={<>[1 + {E8(R8("i"))}]</>} /> = <FFrac n={<>{E8(<>{P0}<sub>1</sub></>)}</>} d={<>[1 + {R8("f")} + {F8_MRP}{b8("i")}]</>} /> = <FFrac n={<>{E8(<>{P0}<sub>1</sub></>)}</>} d={<>[1 + {R8("f")} + {F8_MRP}<FFrac n={<><Fi>Cov</Fi>({R8("i")}, {R8("m")})</>} d={<><Fi>Var</Fi>({R8("m")})</>} />]</>} />
          </div>
          <div style={F_P}>&nbsp;&nbsp;❷ <Fi>λ</Fi> = <FFrac n={<>{E8(R8("m"))} − {R8("f")}</>} d={<><Fi>Var</Fi>({R8("m")})</>} />이라고 할 때 {P0}<sub>0</sub> = <FFrac n={<>{E8(<>{P0}<sub>1</sub></>)}</>} d={<>[1 + {R8("f")} + <Fi>λCov</Fi>({R8("i")}, {R8("m")})]</>} /></div>
          <div style={F_P}>
            &nbsp;&nbsp;❸ {R8("i")} = <FFrac n={<>{P0}<sub>1</sub></>} d={<>{P0}<sub>0</sub></>} /> − 1을 대입 {P0}<sub>0</sub> = <FFrac n={<>{E8(<>{P0}<sub>1</sub></>)}</>} d={<>[1 + {R8("f")} + <Fi>λCov</Fi>(<FFrac n={<>{P0}<sub>1</sub></>} d={<>{P0}<sub>0</sub></>} /> − 1, {R8("m")})]</>} /> = <FFrac n={<>{E8(<>{P0}<sub>1</sub></>)}</>} d={<>[1 + {R8("f")} + <FFrac n={<Fi>λ</Fi>} d={<>{P0}<sub>0</sub></>} /><Fi>Cov</Fi>({P0}<sub>1</sub>, {R8("m")})]</>} />
          </div>
          <div style={F_EQ}>
            ❹ {P0}<sub>0</sub>[1 + {R8("f")} + <FFrac n={<Fi>λ</Fi>} d={<>{P0}<sub>0</sub></>} /><Fi>Cov</Fi>({P0}<sub>1</sub>, {R8("m")})] = {E8(<>{P0}<sub>1</sub></>)} ➡ {P0}<sub>0</sub>(1 + {R8("f")}) = {E8(<>{P0}<sub>1</sub></>)} − <Fi>λCov</Fi>({P0}<sub>1</sub>, {R8("m")})
            <br />
            &nbsp;&nbsp;➡ <span style={{ color: F_RD }}>{P0}<sub>0</sub> = <FFrac n={<>{E8(<>{P0}<sub>1</sub></>)} − <Fi>λCov</Fi>({P0}<sub>1</sub>, {R8("m")})</>} d={<>(1 + {R8("f")})</>} /></span>
          </div>
          <div style={F_P}>④ 확실성등가법에 따른 가치계산</div>
          <div style={F_EQ}>
            • {P0}<sub>0</sub> = <FFrac n={<><Fi>CEQ</Fi><sub>1</sub></>} d={<>(1 + {R8("f")})</>} /> = <FFrac n={<>{E8(<>{P0}<sub>1</sub></>)} − <Fi>λCov</Fi>({P0}<sub>1</sub>, {R8("m")})</>} d={<>(1 + {R8("f")})</>} />
            <br />
            &nbsp;&nbsp;➡ <Fi>CEQ</Fi><sub>1</sub> = {E8(<>{P0}<sub>1</sub></>)} − <Fi>λCov</Fi>({P0}<sub>1</sub>, {R8("m")}) = {E8(<>{P0}<sub>1</sub></>)} − <Fi>RP</Fi><sub>₩</sub>
          </div>
          <div style={F_P}>⑤ <Fi>λCov</Fi>({P0}<sub>1</sub>, <Fi>P<sub>m</sub></Fi>)는 위험프리미엄(<Fi>RP</Fi><sub>₩</sub>)을 의미한다.</div>
        </ContentBox>

        <NotesSection storageKey="notes-fin8-smluse" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제6절 CAPM의 실증검증 ---------- */
function Fin8TestContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const ov = (x) => <span style={{ textDecoration: "overline" }}>{x}</span>;
  const Rb = (s) => ov(<Fi>R<sub>{s}</sub></Fi>);
  const Rt = (s) => (
    <span style={F_MATH}>
      R̃<sub>{s}</sub>
    </span>
  );
  const et = (s) => (
    <span style={F_MATH}>
      ẽ<sub>{s}</sub>
    </span>
  );
  const er = (s, tl) => (tl ? <span style={F_MATH}>ẽr<sub>{s}</sub></span> : ov(<Fi>er<sub>{s}</sub></Fi>));
  const ai = (k) => (
    <>
      <Fi>α<sub>i</sub></Fi>
      <sup>{k}</sup>
    </>
  );
  const gm = (n) => (
    <Fi>
      γ<sub>{n}</sub>
    </Fi>
  );
  const mu = (
    <Fi>
      μ<sub>i</sub>
    </Fi>
  );
  const BOX = { ...F8_BOXY, margin: "2px 0" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F8_EYE} title={F8_TITLE("제6절 CAPM의 실증검증")} />

        <ContentBox accent={ACCENT} label="CAPM의 실증검증 (2단계 횡단면 검증)">
          <div style={F_P}>
            ① <Fi>CAPM</Fi>이 현실의 자본시장에서 성립하는지 검증하기 위해서 2단계 횡단면 검증(two-stage cross-sectional test)방법을 사용한다.
            <br />② {fy(<>첫번째 단계: 시계열분석으로 과거 자료를 이용하여 증권특성선(<Fi>SCL</Fi>)을 추정하여 개별 주식의 베타계수를 추정하는 단계이다</>)}.
          </div>
          <div style={F_EQ}>
            • <Fi>R<sub>it</sub></Fi> = <Fi>α<sub>i</sub></Fi> + {b8("i")}
            <Fi>R<sub>mt</sub></Fi> + <Fi>e<sub>it</sub></Fi>
          </div>
          <div style={F_P}>③ {fy(<>두번째 단계: 횡단면분석으로 베타자료를 이용하여 증권시장선(<Fi>SML</Fi>)과 동일한 형식의 검증식을 설정하여 회귀분석을 수행한다</>)}.</div>
          <div style={F_EQ}>
            • 증권시장선: {E8(R8("i"))} = {R8("f")} + {F8_MRP}
            {b8("i")}
            <br />• 2단계 회귀식: {R8("i")} = {gm(0)} + {gm(1)}
            {b8("i")} + {mu}
            <br />• ❶ {gm(0)} = {R8("f")}, ❷ {gm(1)} = {E8(R8("m"))} − {R8("f")}, ❸ {mu} = 0을 검증
            <br />• 현실적으로 {E8(R8("m"))}은 구할 수 없으므로 과거 시장수익률의 평균인 {Rb("m")}을 이용
          </div>
          <div style={F_P}>
            ④ 현실검증시 베타계수 추정시 측정오차가 발생할 수 있다.
            <br />
            &nbsp;&nbsp;• 측정오차가 큰 베타계수를 사용하게 되는 경우 <Fi>SML</Fi>의 기울기는 실제보다 작게 추정되고 절편은 실제보다 크게 추정되는 문제가 있다.
            <br />
            &nbsp;&nbsp;• 베타계수가 크면 비체계적위험도 크게 나타나는 문제가 있다.
            <br />
            &nbsp;&nbsp;• 일반적으로 개별주식이 아닌 포트폴리오의 수익률 자료를 이용하여 베타계수를 추정한다.
          </div>
          <FFig title="• 그림 16  CAPM의 실증검증" minWidth={660}>
            <FGRow>
              <F8Cross kind="scatter" cross xl="Rm" yl="Ri" f={(x) => 0.05 + 0.95 * x} title={"Rit = αi + βiRmt + ei\nRi − Rf = αi + βi(Rm − Rf) + ei\nerit = αi* + βiermt + ei\n\n(a) 1단계 실증검증"} />
              <F8Cross kind="scatter" cross={false} xl="βi" yl="R̄i" f={(x) => 0.22 + 0.8 * x} title={"E(Ri) = Rf + {E(Rm) − Rf}βi\nR̄i = γ0 + γ1βi + μi\n① γ0 = Rf\n② γ1 = R̄m − Rf\n③ μi = 0\n(b) 2단계 실증검증 수익률 모형"} />
              <F8Cross kind="scatter" cross={false} xl="βi" yl="ēri" f={(x) => 0.04 + 0.9 * x} title={"E(Ri) − Rf = 0 + {E(Rm) − Rf}βi\nēri = γ0 + γ1βi + μi\n① γ0 = 0\n② γ1 = R̄m − Rf\n③ μi = 0\n(c) 2단계 실증검증 초과수익률 모형"} />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 실증검증 1단계 — 시계열 분석을 통한 베타의 측정">
          <div style={F_P}>
            <b>(1) 시장모형(수익률이용)</b>
            <br />① 개별자산의 수익률과 시장포트폴리오라는 공통요인의 수익률을 이용한 회귀분석
          </div>
          <div style={F_EQ}>
            ② {Rt("i")} = <Fi>α<sub>i</sub></Fi> + {b8("i")}
            {Rt("m")} + {et("i")}
            <br />
            &nbsp;&nbsp;&nbsp;{Rb("i")} = <Fi>α<sub>i</sub></Fi> + {b8("i")}
            {Rb("m")} + {ov(et("i"))} ➡ {Rb("i")} = <Fi>α<sub>i</sub></Fi> + {b8("i")}
            {Rb("m")}
            <br />
            <span style={{ ...BOX, display: "inline-block", lineHeight: 2.2 }}>
              • <Fi>α<sub>i</sub></Fi> = {Rb("i")} − {b8("i")}
              {Rb("m")}
              <br />• {b8("i")} = <FFrac n={<><Fi>Cov</Fi>({R8("i")}, {R8("m")})</>} d={<><Fi>Var</Fi>({R8("m")})</>} />
            </span>
            <br />③ <Fi>Var</Fi>({R8("i")}) = <Fi>Var</Fi>({b8("i")}
            {R8("m")}) + <Fi>Var</Fi>(<Fi>e<sub>i</sub></Fi>) + 2<Fi>Cov</Fi>({b8("i")}
            {R8("m")}, <Fi>e<sub>i</sub></Fi>)
            <br />
            &nbsp;&nbsp;➡ <Fi>Var</Fi>({R8("i")}) = {b8("i", 2)}
            <Fi>Var</Fi>({R8("m")}) + <Fi>Var</Fi>(<Fi>e<sub>i</sub></Fi>) &nbsp;&nbsp;&nbsp;&nbsp;∵ 2<Fi>Cov</Fi>({b8("i")}
            {R8("m")}, <Fi>e<sub>i</sub></Fi>) = 0
          </div>
          <div style={F_P}>
            <b>(2) 블랙젠센모형(초과수익률이용)</b>
            <br />① 수익률에서 무위험수익률을 차감한 초과수익률(<Fi>er</Fi> ; excess return)을 이용한 회귀분석
          </div>
          <div style={F_EQ}>
            ② {Rt("i")} − {R8("f")} = {ai("*")} + {b8("i")}({Rt("m")} − {R8("f")}) + {et("i")} ➡ {er("i", 1)} = {ai("*")} + {b8("i")}
            {er("m", 1)} + {et("i")}
            <br />
            &nbsp;&nbsp;&nbsp;{Rb("i")} − {R8("f")} = {ai("*")} + {b8("i")}({Rb("m")} − {R8("f")}) + {ov(et("i"))} ➡ {er("i")} = {ai("*")} + {b8("i")}
            {er("m")}
            <br />• {ai("*")} = ({Rb("i")} − {R8("f")}) − {b8("i")}({Rb("m")} − {R8("f")}) = {Rb("i")} − {"{"}
            {R8("f")} + {b8("i")}({Rb("m")} − {R8("f")}){"}"} ➡ {ai("*")} = {er("i")} − {b8("i")}
            {er("m")}
            <br />•{" "}
            <span style={BOX}>
              {ai("*")} = 실제<Fi>R</Fi> − 정상<Fi>R</Fi>
            </span>{" "}
            ➡ 비체계적위험을 부담한 대가
            <br />
            &nbsp;&nbsp;➡ 정보비율 = <FFrac n={ai("*")} d={<><Fi>σ<sub>ei</sub></Fi>(잔차의 표준편차)</>} /> ➡ 부담한 비체계적위험 단위당 추가수익의 비율
            <br />•{" "}
            <span style={BOX}>
              {b8("i")} = <FFrac n={<><Fi>Cov</Fi>({R8("i")}, {R8("m")})</>} d={<><Fi>Var</Fi>({R8("m")})</>} />
            </span>
            <br />③ <Fi>Var</Fi>(<Fi>er<sub>i</sub></Fi>) = <Fi>Var</Fi>({b8("i")}
            <Fi>er<sub>m</sub></Fi>) + <Fi>Var</Fi>(<Fi>e<sub>i</sub></Fi>) + 2<Fi>Cov</Fi>({b8("i")}
            <Fi>er<sub>m</sub></Fi>, <Fi>e<sub>i</sub></Fi>)
            <br />
            &nbsp;&nbsp;➡ <Fi>Var</Fi>(<Fi>er<sub>i</sub></Fi>) = {b8("i", 2)}
            <Fi>Var</Fi>(<Fi>er<sub>m</sub></Fi>) + <Fi>Var</Fi>(<Fi>e<sub>i</sub></Fi>)
            <br />
            &nbsp;&nbsp;➡ <Fi>Var</Fi>({R8("i")}) = {b8("i", 2)}
            <Fi>Var</Fi>({R8("m")}) + <Fi>Var</Fi>(<Fi>e<sub>i</sub></Fi>) &nbsp;&nbsp;&nbsp;&nbsp;∵ 2<Fi>Cov</Fi>({b8("i")}
            <Fi>er<sub>m</sub></Fi>, <Fi>e<sub>i</sub></Fi>) = 0
          </div>
          <div style={F_P}>
            <b>(3) 시장타이밍모형(초과수익률이용)</b>
            {F8_TAG("심화")}
            <br />① 기존의 선형관계를 분석하는 모형으로는 시장타이밍능력을 확인할 수 없으며, 이를 확인하기 위해서 비선형모형을 이용한 회귀분석
          </div>
          <div style={F_EQ}>
            ② {Rt("i")} − {R8("f")} = {ai("**")} + {b8("i")}({Rt("m")} − {R8("f")}) + <Fi>c<sub>i</sub></Fi>({Rt("m")} − {R8("f")})<sup>2</sup> + {et("i")} ➡ {er("i", 1)} = {ai("**")} + {b8("i")}
            {er("m", 1)} + <Fi>c<sub>i</sub></Fi>
            {er("m", 1)}
            <sup>2</sup> + {et("i")}
          </div>
          <div style={F_P}>
            ③ <Fi>c<sub>i</sub></Fi> &gt; 0: 시장타이밍 능력 있음 ➡ 호황시 주식비중 大, 불황시 주식비중 小
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<Fi>c<sub>i</sub></Fi> &lt; 0: 시장타이밍 능력 없음 ➡ 호황시 주식비중 小, 불황시 주식비중 大
            <br />④ {ai("**")} &gt; 0: 종목선정 능력 있음
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;{ai("**")} &lt; 0: 종목선정 능력 없음
          </div>
          <FFig title="• 그림 17  시장타이밍모형" minWidth={680}>
            <FGRow>
              <F8Cross w={160} h={160} xl="Rm" yl="Ri" f={(x) => 0.15 + 0.6 * x + 0.9 * x * x} title={"(a) αi** > 0\ncᵢ > 0"} />
              <F8Cross w={160} h={160} xl="Rm" yl="Ri" f={(x) => -0.3 + 0.4 * x + 0.9 * x * x} title={"(b) αi** < 0\ncᵢ > 0"} />
              <F8Cross w={160} h={160} xl="Rm" yl="Ri" f={(x) => 0.2 + 0.9 * x - 0.6 * x * x} title={"(c) αi** > 0\ncᵢ < 0"} />
              <F8Cross w={160} h={160} xl="Rm" yl="Ri" f={(x) => -0.2 + 0.9 * x - 0.6 * x * x} title={"(d) αi** < 0\ncᵢ < 0"} />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 실증검증 2단계 — 횡단면분석을 통한 베타와 수익률의 선형관계 검증">
          <div style={F_P}>
            <b>(1) 블랙, 젠센, 숄즈의 연구</b>
            <br />① 측정오차를 감소시키기 위해 포트폴리오를 구성하여 초과수익률을 이용하여 추정하였다.
          </div>
          <div style={F_EQ}>
            • 증권시장선: {E8(R8("i"))} − {R8("f")} = {F8_MRP}
            {b8("i")}
            <br />• 2단계 회귀식: {Rb("i")} − {Rb("f")} = {gm(0)} + {gm(1)}
            {b8("i")} + {mu}
            <br />• ❶ {gm(0)} = 0, ❷ {gm(1)} = {E8(R8("m"))} − {R8("f")}을 검증
          </div>
          <div style={F_P}>② 실증분석결과</div>
          <div style={F_EQ}>
            • {Rb("i")} − {Rb("f")} = <FUnder cap="(t = 6.52)">0.00359</FUnder> + <FUnder cap="(t = 20.77)">0.0108{b8("i")}</FUnder> &nbsp;&nbsp;&nbsp;&nbsp;ℝ<sup>2</sup> = 0.98
          </div>
          <div style={F_P}>
            &nbsp;&nbsp;➡ {gm(0)}는 0보다 크고 {gm(1)}은 연구대상기간 동안의 시장포트폴리오 위험프리미엄 추정치인 1.42%보다 작게 추정되어 <Fi>CAPM</Fi>이 현실적으로 맞지 않음을 의미한다.
            <br />③ {gm(0)}(절편)가 0보다 크며 {gm(1)}(기울기)은 시장포트폴리오의 위험프리미엄보다 작다는 결과는 제로베타<Fi>CAPM</Fi>이 현실시장에 잘 부합함을 의미한다.
            <br />
            <br />
            <b>(2) 파마, 맥베스의 연구</b>
            <br />① <Fi>CAPM</Fi>을 검증함에 있어 여러 가지 독립변수를 추가하여 자산의 위험프리미엄이 베타계수와 선형관계를 갖고 있는지와 비체계적위험에 의해 설명되고 있지 않은지를 검증하고자 하였다.
          </div>
          <div style={F_EQ}>
            • 2단계 회귀식: {Rb("i")} = {gm(0)} + {gm(1)}
            {b8("i")} + {gm(2)}
            {b8("i", 2)} + {gm(3)}
            <Fi>σ<sub>ei</sub></Fi> + {mu}
          </div>
          <div style={F_P}>② 실증분석결과</div>
          <div style={F_EQ}>
            • {Rb("i")} = <FUnder cap="(t = 0.55)">0.002</FUnder> + <FUnder cap="(t = 1.85)">0.0114{b8("i")}</FUnder> − <FUnder cap="(t = −0.86)">0.0026{b8("i", 2)}</FUnder> + <FUnder cap="(t = 1.1)">0.0516<Fi>σ<sub>ei</sub></Fi></FUnder>
          </div>
          <div style={F_P}>
            &nbsp;&nbsp;➡ 포트폴리오의 수익률은 베타계수와 선형관계를 가지고 있다. (신뢰수준 90%하에 <Fi>t</Fi> = 1.64)
            <br />
            &nbsp;&nbsp;➡ 포트폴리오의 수익률이 비체계적위험에 의해 설명되거나 비선형관계를 갖고 있는 것으로 판단되지 않는다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 실증연구결과의 요약">
          <div style={F_P}>
            ① 추정된 증권시장선의 절편은 무위험수익률보다 대체로 높다.
            <br />② 추정된 증권시장선의 기울기는 시장포트폴리오의 위험프리미엄보다 낮다.
            <br />③ 위험프리미엄의 크기를 설명하는 위험척도는 베타계수이며, 둘은 선형관계를 갖는다.
            <br />④ 위험프리미엄과 베타계수의 선형관계는 장기적으로는 성립하나 단기적으로는 그렇지 않을 수 있다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. Roll의 비판">
          <div style={F_P}>
            ① 기존의 <Fi>CAPM</Fi>의 실증연구는 현실시장에서 수익률과 베타의 선형관계가 성립하는지에 집중하였다.
            <br />② <Fi>Roll</Fi>의 연구에 따르면 이러한 실증검증 방법이 각 연구에서 시장포트폴리오로 가정한 시장의 거시적 지표가 효율적인가 비효율적인가를 검증하는 것일 뿐 <Fi>CAPM</Fi>의 현실적인 성립여부를 검증하는 것이 아니라고 비판하였다.
            <br />③ {fy("진정한 시장포트폴리오가 아닌 임의의 효율적 포트폴리오를 시장포트폴리오로 가정하게 되면 기대수익률과 베타가 선형관계에 있음을 증명하였")}다.
            <br />④ <Fi>CAPM</Fi>이 현실적으로 성립한다는 사실을 증명하려면 현실의 진정한 시장포트폴리오가 효율적임을 증명해야 한다.
            <br />⑤ {fy(<>현실적으로 진정한 포트폴리오는 측정이 불가능한 인적자본 등을 포함하는 포트폴리오이므로 <Fi>CAPM</Fi>의 실증검증은 현실적으로 불가능하다.</>)}
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin8-test" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제7절 CAPM의 현실화 ---------- */
function Fin8RealContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const Rz = (
    <Fi>
      R<sub>z</sub>
    </Fi>
  );
  /* 그림 18 : 분산 평면(포물선) · 표준편차 평면(쌍곡선) — 접선 절편 E(Rz) */
  const s0 = 2.2, e0 = 5, a = 0.12, eM = 8.6;
  const vx = (e) => 6 + 0.25 * (e - e0) * (e - e0);
  const sx = (e) => Math.sqrt(s0 * s0 + a * 4 * (e - e0) * (e - e0));
  const ezV = eM - vx(eM) / (0.5 * (eM - e0));
  const ezS = eM - sx(eM) / ((8 * a * (eM - e0)) / (2 * sx(eM)));
  const lowE = (f, ez) => { let best = 9e9, e = e0; for (let x = e0 - 6; x < e0; x += 0.002) { const d = Math.abs(x - ez); if (d < best) { best = d; e = x; } } return [f(e), e]; };
  const zV = lowE(vx, ezV), zS = lowE(sx, ezS);
  /* 그림 19 */
  const h19 = f8hyp(2.2, 6, 0.5);
  const ML = f8tan(2, h19, 6, 14), MB = f8tan(3.6, h19, 6, 14);
  /* 그림 20 · 21 : 작은 효율적 투자선 조각 */
  /* (x0, y0)에서 기울기 k 직선에 접하는 효율적 투자선 조각 */
  const arc = (x0, y0, k, c = 1.1, up = 0.9, dn = 1.3) => f8curve((e) => x0 + (e - y0) / k + c * (e - y0) * (e - y0), y0 - dn, y0 + up, 30);
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F8_EYE} title={F8_TITLE("제7절 CAPM의 현실화")} />

        <ContentBox accent={ACCENT} label="1. 무위험자산이 존재하지 않는 경우">
          <div style={F_P}>
            ① 총위험(표준편차 또는 분산)이 전혀 없는 무위험자산은 현실적으로 존재하지 않는다고 할 수 있다.
            <br />② 블랙은 베타가 0인 제로베타포트폴리오(<Fi>Z</Fi> ; zero beta portfolio)의 기대수익률을 무위험수익률 대신 사용할 수 있음을 주장하였다.
          </div>
          <div style={F_EQ}>
            • {E8(R8("i"))} = {E8(Rz)} + {"{"}
            {E8(R8("m"))} − {E8(Rz)}
            {"}"}
            {b8("i")}
          </div>
          <div style={F_P}>
            ③ 제로베타포트폴리오(<Fi>Z</Fi>)와 시장포트폴리오(<Fi>M</Fi>)의 결합으로 얻어진 포트폴리오 역시 효율적 포트폴리오(프런티어 포트폴리오)이다.
            <br />④ 효율적 포트폴리오(프런티어 포트폴리오)중 시장포트폴리오와의 공분산(<Fi>Cov</Fi>({R8("m")}, {Rz}))이 0이면 베타({b8("z")})가 0이되는 점을 이용하였다.
            <br />⑤ 제로베타포트폴리오는 프런티어 포트폴리오임에도 불구하고 <Fi>GMVP</Fi> 아래에 존재하므로 비효율적 포트폴리오다.
          </div>
          <FFig title="• 그림 18  제로베타CAPM" minWidth={760}>
            <FGRow>
              <FG
                w={250}
                h={220}
                xM={Math.ceil(vx(10.4))}
                yM={11}
                xl="σi²"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: f8curve(vx, 1.8, 10.2), c: F_RD, w: 1.8 },
                  { t: "line", pts: [[0, ezV], [vx(eM) * 1.25, ezV + 1.25 * (eM - ezV)]], c: F_BL, w: 2 },
                  { t: "line", pts: [[0, ezV], [zV[0] + 2, ezV]], c: "#5B6470", w: 1, dash: true },
                  { t: "pt", x: vx(eM), y: eM, c: F_BL, label: "M", dx: 2, dy: 14 },
                  { t: "pt", x: vx(e0), y: e0, c: F_RD, label: "MVP", dx: 6, dy: 4 },
                  { t: "pt", x: zV[0], y: ezV, c: F_GR, label: "Z", dx: -4, dy: 14 },
                  { t: "yt", y: ezV, s: "E(Rz)", line: false },
                ]}
              />
              <FG
                w={250}
                h={220}
                xM={Math.ceil(sx(10.4))}
                yM={11}
                xl="σi"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: f8curve(sx, 1.8, 10.2), c: F_RD, w: 1.8 },
                  { t: "line", pts: [[0, ezS], [sx(eM) * 1.2, ezS + 1.2 * (eM - ezS)]], c: F_BL, w: 2 },
                  { t: "line", pts: [[0, ezS], [zS[0] + 1, ezS]], c: "#5B6470", w: 1, dash: true },
                  { t: "pt", x: sx(eM), y: eM, c: F_BL, label: "M", dx: 2, dy: 14 },
                  { t: "pt", x: s0, y: e0, c: F_RD, label: "MVP", dx: 6, dy: 4 },
                  { t: "pt", x: zS[0], y: ezS, c: F_GR, label: "Z", dx: -4, dy: 14 },
                  { t: "yt", y: ezS, s: "E(Rz)", line: false },
                ]}
              />
              <FG
                w={230}
                h={220}
                xM={1.8}
                yM={11}
                xl="βi"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: [[0, 3.5], [1.7, 3.5 + 1.7 * 5]], c: F_BL, w: 2 },
                  { t: "pt", x: 0, y: 3.5, c: F_GR, label: "Z", dx: 6, dy: 12 },
                  { t: "pt", x: 1, y: 8.5, c: F_BL, label: "M", dx: 6, dy: 12 },
                  { t: "yt", y: 3.5, s: "E(Rz)", line: false },
                ]}
              />
            </FGRow>
            <div style={{ display: "flex", fontSize: 12, color: "#C7C2B4", marginTop: 2 }}>
              <div style={{ flex: 2.1, textAlign: "center" }}>(a) 제로베타포트폴리오의 도출</div>
              <div style={{ flex: 1, textAlign: "center" }}>(b) 제로베타<Fi>CAPM</Fi></div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 대출이자율과 차입이자율이 다른 경우">
          <div style={F_P}>
            ① 현실적으로 대출이자율보다 차입이자율이 높은 것이 일반적이다.
            <br />② 대출자와 차입자에게 적용되는 이자율이 다른 경우 각자가 선택하는 시장포트폴리오가 다르게 된다. 이는 각 개별자산이 시장포트폴리오에서 차지하는 비율이 다르다는 의미로 동일한 자산에 대해서 서로 다른 시장가격이 존재할 수 있게 된다.
            <br />③ 대출이자율과 차입이자율이 다른 경우 일물일가법칙이 성립하지 않아 <Fi>CAPM</Fi>이 성립하지 않는다.
          </div>
          <FFig title="• 그림 19  대출이자율과 차입이자율이 다른 경우" minWidth={640}>
            <FGRow>
              <FG
                w={330}
                h={250}
                xM={6}
                yM={13}
                xl="σp"
                yl="E(R)"
                ox={false}
                title="(a) 자본시장선(CML)"
                items={[
                  { t: "line", pts: f8curve(h19, 3.2, 11.4), c: "#8A8F98", w: 1.6 },
                  { t: "line", pts: f8curve(h19, ML.y, MB.y, 30), c: "#C7C2B4", w: 3 },
                  { t: "line", pts: [[ML.x, ML.y], [ML.x + 1.6, ML.y + 1.6 * ML.k]], c: F_RD, w: 1.4, dash: true },
                  { t: "line", pts: [[0, 3.6], [MB.x, MB.y]], c: F_BL, w: 1.4, dash: true },
                  { t: "line", pts: [[0, 2], [ML.x, ML.y]], c: F_RD, w: 2.4 },
                  { t: "line", pts: f8curve(h19, MB.y, 11.4, 20), c: F_BL, w: 2.4 },
                  { t: "pt", x: ML.x, y: ML.y, c: F_RD, label: "M대출", dx: 6, dy: 14 },
                  { t: "pt", x: MB.x, y: MB.y, c: F_BL, label: "M차입", dx: 6, dy: 14 },
                  { t: "yt", y: 3.6, s: "R차입", line: false },
                  { t: "yt", y: 2, s: "R대출", line: false },
                ]}
              />
              <FG
                w={300}
                h={250}
                xM={1.8}
                yM={13}
                xl="βi"
                yl="E(R)"
                ox={false}
                title="(b) 증권시장선(SML)"
                items={[
                  { t: "line", pts: [[0, 2], [1, ML.y]], c: F_RD, w: 2.4 },
                  { t: "line", pts: [[1, MB.y], [1.4, MB.y + 0.4 * (MB.y - 3.6)]], c: F_BL, w: 2.4 },
                  { t: "line", pts: [[1, 0], [1, MB.y]], c: "#C7C2B4", w: 1, dash: true },
                  { t: "pt", x: 1, y: ML.y, c: F_RD, label: "M대출", dx: 6, dy: 12 },
                  { t: "pt", x: 1, y: MB.y, c: F_BL, label: "M차입", dx: 6, dy: 14 },
                  { t: "xt", x: 1, s: "1", line: false },
                  { t: "yt", y: 2, s: "Rf", line: false },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 이질적기대">
          <div style={F_P}>
            ① 현실적으로 투자자들마다 개별자산의 기대수익률이나 위험에 대한 예상은 다르다.
            <br />② 투자자마다 고유의 자본시장선과 증권시장선이 존재하게 된다. 동일한 위험자산에 대해서 요구수익률이 다르므로 동일한 자산에 대해서 서로 다른 시장가격이 존재할 수 있다.
            <br />③ 투자자들 사이에 동질적기대 가정이 성립하지 않는 경우 일물일가법칙이 성립하지 않으므로 <Fi>CAPM</Fi>은 성립하지 않는다.
          </div>
          <FFig title="• 그림 20  이질적기대" minWidth={620}>
            <FGRow>
              <FG
                w={310}
                h={240}
                xM={10}
                yM={11}
                xl="σp"
                yl="E(R)"
                ox={false}
                title="(a) 자본시장선(CML)"
                items={[
                  { t: "line", pts: [[0, 2], [6, 10.4]], c: F_BL, w: 2.2, label: "CML乙" },
                  { t: "line", pts: [[0, 2], [7.6, 7.32]], c: F_RD, w: 2.2, label: "CML甲" },
                  { t: "line", pts: arc(3.8, 7.32, 1.4), c: F_BL, w: 1.6 },
                  { t: "line", pts: arc(5.2, 5.64, 0.7), c: F_RD, w: 1.6 },
                  { t: "pt", x: 3.8, y: 7.32, c: F_BL, label: "M乙", dx: 6, dy: 14 },
                  { t: "pt", x: 5.2, y: 5.64, c: F_RD, label: "M甲", dx: 6, dy: 14 },
                  { t: "yt", y: 2, s: "Rf", line: false },
                ]}
              />
              <FG
                w={290}
                h={240}
                xM={1.8}
                yM={11}
                xl="βi"
                yl="E(R)"
                ox={false}
                title="(b) 증권시장선(SML)"
                items={[
                  { t: "line", pts: [[0, 2], [1.3, 2 + 1.3 * 5.32]], c: F_BL, w: 2.2, label: "SML乙" },
                  { t: "line", pts: [[0, 2], [1.6, 2 + 1.6 * 3.64]], c: F_RD, w: 2.2, label: "SML甲" },
                  { t: "line", pts: [[1, 0], [1, 7.32]], c: "#C7C2B4", w: 1, dash: true },
                  { t: "pt", x: 1, y: 7.32, c: F_BL, label: "M乙", dx: 6, dy: 12 },
                  { t: "pt", x: 1, y: 5.64, c: F_RD, label: "M甲", dx: 6, dy: 12 },
                  { t: "xt", x: 1, s: "1", line: false },
                  { t: "yt", y: 2, s: "Rf", line: false },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 세금의 존재">
          <div style={F_P}>
            ① 모든 투자자에게 동일한 세율이 적용되는 경우 모든 투자자의 자본시장선은 세율만큼 하향 이동하기에 동질적기대 하에 <Fi>CAPM</Fi>이 성립한다.
            <br />② 현실적으로 투자자마다 다른 세율이 적용되면 투자자마다 고유의 자본시장선과 증권시장선이 존재하게 된다. 동일한 위험자산에 대해서 요구수익률이 다르므로 동일한 자산에 대해서 서로 다른 시장가격이 존재할 수 있다.
            <br />③ 투자자들 사이에 동질적기대 가정이 성립하지 않는 경우 일물일가법칙이 성립하지 않으므로 <Fi>CAPM</Fi>은 성립하지 않는다.
          </div>
          <FFig title="• 그림 21  세금의 존재" minWidth={640}>
            <FGRow>
              <FG
                w={320}
                h={240}
                xM={10}
                yM={11}
                xl="σp"
                yl="E(R)"
                ox={false}
                title="(a) 단일세율"
                items={[
                  { t: "line", pts: [[0, 4], [8, 10]], c: F_BL, w: 2.2, label: "CML" },
                  { t: "line", pts: [[0, 2.6], [8, 8.6]], c: F_RD, w: 2.2, label: "CMLt" },
                  { t: "line", pts: arc(4, 7, 0.75), c: F_BL, w: 1.6 },
                  { t: "line", pts: arc(4, 5.6, 0.75), c: F_RD, w: 1.6 },
                  { t: "line", pts: [[4, 0], [4, 7]], c: "#C7C2B4", w: 1, dash: true },
                  { t: "arrow", from: [6.6, 9.6], to: [6.6, 8.3], c: F_OR },
                  { t: "pt", x: 4, y: 7, c: F_BL, label: "M", dx: 6, dy: 14 },
                  { t: "pt", x: 4, y: 5.6, c: F_RD, label: "Mt", dx: 6, dy: 14 },
                  { t: "yt", y: 4, s: "Rf", line: false },
                  { t: "yt", y: 2.6, s: "Rf(1−t)", line: false },
                ]}
              />
              <FG
                w={330}
                h={240}
                xM={10}
                yM={11}
                xl="σp"
                yl="E(R)"
                ox={false}
                title="(b) 차등세율"
                items={[
                  { t: "line", pts: [[0, 4.6], [8, 10.6]], c: F_BL, w: 2.2, label: "CML" },
                  { t: "line", pts: [[0, 3.2], [8, 9.2]], c: F_RD, w: 2.2, label: "CMLtL" },
                  { t: "line", pts: [[0, 1.8], [8, 7.8]], c: F_GR, w: 2.2, label: "CMLtH" },
                  { t: "line", pts: arc(4, 7.6, 0.75), c: F_BL, w: 1.6 },
                  { t: "line", pts: arc(4, 6.2, 0.75), c: F_RD, w: 1.6 },
                  { t: "line", pts: arc(4, 4.8, 0.75), c: F_GR, w: 1.6 },
                  { t: "line", pts: [[4, 0], [4, 7.6]], c: "#C7C2B4", w: 1, dash: true },
                  { t: "arrow", from: [6.5, 10.1], to: [6.5, 8.9], c: F_OR },
                  { t: "arrow", from: [7.2, 10.6], to: [7.2, 7.8], c: F_OR },
                  { t: "pt", x: 4, y: 7.6, c: F_BL, label: "M", dx: 6, dy: 14 },
                  { t: "pt", x: 4, y: 6.2, c: F_RD, label: "MtL", dx: 6, dy: 14 },
                  { t: "pt", x: 4, y: 4.8, c: F_GR, label: "MtH", dx: 6, dy: 14 },
                  { t: "xt", x: 4, s: "1", line: false },
                  { t: "yt", y: 4.6, s: "Rf", line: false },
                  { t: "yt", y: 3.2, s: "Rf(1−tL)", line: false },
                  { t: "yt", y: 1.8, s: "Rf(1−tH)", line: false },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 거래비용의 존재">
          <div style={F_P}>
            ① 거래시 수수료 등의 거래비용이 존재하는 경우 차익거래를 통한 이득보다 거래비용이 더 크면 차익거래가 발생할 수 없어 시장균형 도달할 수 없다.
            <br />② 거래비용의 범위내에서 증권시장선(<Fi>SML</Fi>)이 <Fi>Band</Fi>의 형태를 가지게 된다.
          </div>
          <FFig title="• 그림 22  거래비용의 존재(Band SML)" minWidth={420}>
            <FGRow>
              <FG
                w={400}
                h={260}
                xM={10}
                yM={10}
                xl="βi"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "area", pts: [[0, 1.2], [9, 7.5], [9, 9.3], [0, 3]], c: "rgba(111,168,199,0.16)" },
                  { t: "line", pts: [[0, 2.1], [9, 8.4]], c: F_BL, w: 2 },
                  { t: "line", pts: [[0, 3], [9, 9.3]], c: F_BL, w: 1, dash: true },
                  { t: "line", pts: [[0, 1.2], [9, 7.5]], c: F_BL, w: 1, dash: true },
                  ...[[0.6, 2.2], [1.2, 2.9], [1.5, 2.3], [2.2, 3.4], [2.6, 2.8], [3.1, 3.9], [3.6, 3.7], [4.1, 4.6], [4.4, 4.0], [5.0, 5.2], [5.4, 4.8], [6.1, 5.9], [6.5, 5.3], [7.0, 6.6], [7.4, 6.2], [8.1, 7.6], [8.5, 7.0], [0.4, 1.6], [2.0, 2.5], [4.8, 4.2]].map(([x, y]) => ({ t: "pt", x, y, c: F_BL, open: false })),
                  { t: "pt", x: 4.6, y: 7.6, c: F_RD },
                  { t: "arrow", from: [4.6, 7.2], to: [4.6, 5.6], c: F_OR },
                  { t: "pt", x: 7.4, y: 9.4, c: F_RD },
                  { t: "arrow", from: [7.4, 9.0], to: [7.4, 7.8], c: F_OR },
                  { t: "pt", x: 6.2, y: 2.4, c: F_RD },
                  { t: "arrow", from: [6.2, 2.8], to: [6.2, 5.0], c: F_OR },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin8-real" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.09 차익거래가격결정모형(APT) (강의노트 9-1 ~ 9-13, 제1절 ~ 제6절, 2026-12-15) — 손글씨 빨간 ★★
   - 형광펜(노랑) : 요인모형(linear factor model) · 단일요인모형 Ri−E(Ri)=biF+ei / Ri=E(Ri)+biF+ei / Var · Cov
   - 손글씨 : 제목 옆 CAPM · APT 흐름 메모, 「= 시장모형」, Cov(Fk, Fl) 「= 0」
   - 인쇄 색글씨(파랑 · 빨강 · 주황)는 교재 그대로 F_BL · F_RD · F_OR
=================================================== */
const F9_EYE = "재무관리 · CH.09 차익거래가격결정모형(APT)";
const F9_TITLE = (t) => (
  <>
    <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★★</span> {t}
  </>
);
const c9 = (col, t) => <span style={{ color: col }}>{t}</span>;
const R9 = (s) => (
  <Fi>
    R<sub>{s}</sub>
  </Fi>
);
const E9 = (x) => (
  <>
    <Fi>E</Fi>({x})
  </>
);
const b9 = (s, p) => (
  <Fi>
    b<sub>{s}</sub>
    {p && <sup>{p}</sup>}
  </Fi>
);
const B9 = (s) => (
  <Fi>
    β<sub>{s}</sub>
  </Fi>
);
const F9 = (s) => (
  <Fi>
    F<sub>{s}</sub>
  </Fi>
);
const f9 = (s) => (
  <Fi>
    f<sub>{s}</sub>
  </Fi>
);
const e9 = (s = "i") => (
  <Fi>
    e<sub>{s}</sub>
  </Fi>
);
const L9 = (s) => (
  <Fi>
    λ<sub>{s}</sub>
  </Fi>
);
const w9 = (s) => (
  <Fi>
    w<sub>{s}</sub>
  </Fi>
);
const V9 = (x) => (
  <>
    <Fi>Var</Fi>({x})
  </>
);
const C9 = (a, b) => (
  <>
    <Fi>Cov</Fi>({a}, {b})
  </>
);
const Rf9 = R9("f");
const MRP9 = (
  <>
    {"{"}
    {E9(R9("m"))} − {Rf9}
    {"}"}
  </>
);
const F9_CELL = { border: "1px solid #3A4048", padding: "10px 8px", textAlign: "center", fontSize: 12.5, lineHeight: 1.6, ...F_MATH, fontStyle: "normal" };

/* ---------- 제1절 요인모형 ---------- */
function Fin9FactorContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F9_EYE} title={F9_TITLE("제1절 요인모형")} />
        <div style={{ ...F_P, marginBottom: 12 }}>
          <FMe>
            CAPM : 시장모형 ({B9("i")} 확인) → 시장균형모형 → SML
            <br />
            APT : 요인모형 ({b9("i")} 확인) → 시장균형모형 → APT
          </FMe>
        </div>

        <ContentBox accent={ACCENT} label="요인모형의 의의">
          <div style={F_P}>
            ① {fy("요인모형(linear factor model)")}: 모든 자산에 공통적으로 영향을 미치는 공통요인의 변동이 개별자산의 수익률의 변동을 설명할 수 있다는 모형으로 수익률생성모형이라고도 한다.
          </div>
          <div style={F_EQ}>
            • {c9(F_BL, <>{R9("i")} = {E9(R9("i"))} + {b9("i1")}{F9(1)} + {b9("i2")}{F9(2)} + ⋯ + {b9("ik")}{F9("k")} + {e9()}</>)}
            <br />
            <span style={{ fontSize: 11, color: "#8A8F98", fontStyle: "normal" }}>&nbsp;&nbsp;&nbsp;&nbsp;{b9("i1")}{F9(1)} + ⋯ + {b9("ik")}{F9("k")} : 공통요인에 의한 변동 &nbsp;/&nbsp; {e9()} : 개별기업 특성에 의한 변동</span>
          </div>
          <div style={F_P}>
            ② 개별주식의 실제수익률({R9("i")})이 기대수익률({E9(R9("i"))})과 차이가 나는 부분을 위험이라 한다.
            <br />③ 개별주식 전체에 영향을 미치는 거시적 공통요인(factor)에 의한 변동({b9("ik")}{F9("k")})을 체계적위험에 의한 수익률 변동으로 보며, 개별 기업의 특성으로 인한 수익률 변동({e9()})을 기업특성위험(firm−specific risk) 또는 비체계적위험에 의한 변동으로 본다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 요인모형의 가정">
          <div style={F_P}>
            ① 공통요인의 예측오차는 없다. ➡ {E9(F9("k"))} = 0
            <br />② 개별기업특성요인은 없을 것으로 예상된다. ➡ {E9(e9())} = 0 ➡ 시장모형과 동일
            <br />③ 공통요인과 개별기업특성요인은 상관관계가 없다. ➡ {C9(F9("k"), e9())} = 0 ➡ 시장모형과 동일
            <br />④ 개별기업특성요인 간의 상관관계는 없다. ➡ {C9(e9(), e9("k"))} = 0 ➡ 시장모형과 동일
            <br />⑤ 공통요인간 상관관계 없다. ➡ {C9(F9("k"), F9("l"))} <FMe>= 0</FMe>
          </div>
          <FFig title="• 그림 01  공통요인의 예측오차" minWidth={560}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, ...F_P, ...F_MATH, fontStyle: "normal" }}>
              <div>
                <div style={{ color: F_GR }}>공통요인 <Fi>f</Fi></div>
                <div>
                  {R9("m")} ⟶ 30% / 10% (확률 0.5씩)
                </div>
                <div style={{ color: F_GR }}>{E9(<Fi>f</Fi>)}</div>
                <div>
                  {E9(R9("m"))} = 0.5 × 30% + 0.5 × 10% = 20%
                </div>
                <div style={{ color: F_GR }}>{V9(<Fi>f</Fi>)}</div>
                <div>
                  {V9(R9("m"))} = (30% − 20%)² × 0.5 + (10% − 20%)² × 0.5 = 0.01
                </div>
              </div>
              <div>
                <div style={{ color: F_OR }}>
                  공통요인의 편차 = <Fi>F</Fi> = <Fi>f</Fi> − {E9(<Fi>f</Fi>)}
                </div>
                <div>
                  <Fi>F</Fi> ⟶ +10% / −10%
                </div>
                <div style={{ color: F_OR }}>{E9(<Fi>F</Fi>)}</div>
                <div>{E9(<Fi>F</Fi>)} = 0.5 × 10% + 0.5 × (−10%) = 0</div>
                <div style={{ color: F_OR }}>{V9(<Fi>F</Fi>)}</div>
                <div>
                  {V9(<Fi>F</Fi>)} = (10% − 0)² × 0.5 + (−10% − 0)² × 0.5 = 0.01 <span style={{ color: F_RD }}>(= {V9(<Fi>f</Fi>)})</span>
                </div>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>2. 단일요인모형(single factor model) <FMe>= 시장모형</FMe></>}>
          <div style={F_P}>
            <b>(1) 단일요인모형의 이해</b>
            <br />① 시장의 개별증권에 공통적인 영향을 미치는 요인이 하나인 모형이다.
            <br />② 개별증권과의 선형회귀모형
          </div>
          <div style={F_EQ}>
            • {R9("i")} = <Fi>α<sub>i</sub></Fi> + {b9("i")}<Fi>f</Fi> + {e9()} &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ fontStyle: "normal" }}><Fi>f</Fi> = 공통요인의 변동률</span>
          </div>
          <div style={F_P}>③ 단일요인모형하의 기대수익률</div>
          <div style={F_EQ}>
            • {E9(R9("i"))} = <Fi>α<sub>i</sub></Fi> + {b9("i")}{E9(<Fi>f</Fi>)} + {E9(e9())}
            <br />
            &nbsp;&nbsp;➡ {E9(R9("i"))} = <Fi>α<sub>i</sub></Fi> + {b9("i")}{E9(<Fi>f</Fi>)} &nbsp;&nbsp;&nbsp;&nbsp;∵ {E9(e9())} = 0
          </div>
          <div style={F_P}>④ 실제수익률({R9("i")})에서 기대수익률({E9(R9("i"))})을 차감</div>
          <div style={F_EQ}>
            • {R9("i")} − {E9(R9("i"))} = (<Fi>α<sub>i</sub></Fi> + {b9("i")}<Fi>f</Fi> + {e9()}) − (<Fi>α<sub>i</sub></Fi> + {b9("i")}{E9(<Fi>f</Fi>)})
            <br />
            &nbsp;&nbsp;➡ {R9("i")} − {E9(R9("i"))} = {b9("i")}{"{"}
            <Fi>f</Fi> − {E9(<Fi>f</Fi>)}
            {"}"} + {e9()}
            <br />
            &nbsp;&nbsp;➡ {fy(c9(F_BL, <>{R9("i")} − {E9(R9("i"))} = {b9("i")}<Fi>F</Fi> + {e9()}</>))}
          </div>
          <div style={F_P}>
            ⑤ <Fi>F</Fi> = <Fi>f</Fi> − {E9(<Fi>f</Fi>)} = 공통요인의 실제변동률 − 예상변동률
            <br />
            &nbsp;&nbsp;➡ 공통요인의 실제변동이 예상치에서 벗어난 정도를 측정하는 예측오차를 의미한다.
            <br />⑥ 요인모형: 개별주식의 실제수익률과 예상수익률의 차이는 공통요인의 변동이 영향을 미친 부분과 개별기업특성의 변동이 영향을 미친 부분으로 구분된다.
          </div>
          <div style={F_EQ}>
            • {R9("i")} − {E9(R9("i"))} = {b9("i")}<Fi>F</Fi> + {e9()}
            <br />
            &nbsp;&nbsp;➡ {fy(c9(F_RD, <>{R9("i")} = {E9(R9("i"))} + {b9("i")}<Fi>F</Fi> + {e9()}</>))}
          </div>
          <div style={F_P}>
            <b>(2) 단일요인모형의 분산</b>
            <br />① 단일요인모형하의 분산
          </div>
          <div style={F_EQ}>
            • {V9(R9("i"))} = <Fi>Var</Fi>({E9(R9("i"))} + {b9("i")}<Fi>F</Fi> + {e9()}) = {b9("i", 2)}{V9(<Fi>F</Fi>)} + {V9(e9())} + 2{b9("i")}{C9(<Fi>F</Fi>, e9())}
            <br />• {fy(c9(F_RD, <>{V9(R9("i"))} = {b9("i", 2)}{V9(<Fi>F</Fi>)} + {V9(e9())}</>))} &nbsp;&nbsp;&nbsp;&nbsp;∵ {C9(<Fi>F</Fi>, e9())} = 0
            <br />
            <span style={{ fontStyle: "normal" }}>&nbsp;&nbsp;&nbsp;&nbsp;➡ 접근방법에 차이가 있을 뿐 시장모형과 동일</span>
          </div>
          <div style={F_P}>② 단일요인모형하의 개별자산 간의 공분산</div>
          <div style={F_EQ}>
            • {fy(c9(F_RD, <>{C9(R9("i"), R9("j"))} = {b9("i")}{b9("j")}{V9(<Fi>F</Fi>)}</>))} &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ fontStyle: "normal" }}>➡ 시장모형과 동일</span>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 다요인모형(multi factor model)">
          <div style={F_P}>
            <b>(1) 다요인모형의 이해</b>
            <br />① 시장의 개별증권에 공통적인 영향을 미치는 요인이 여러 개인 모형이다.
            <br />② 개별증권과의 선형회귀모형
          </div>
          <div style={F_EQ}>
            • {R9("i")} = <Fi>α<sub>i</sub></Fi> + {b9("i1")}{f9(1)} + {b9("i2")}{f9(2)} + ⋯ + {b9("ik")}{f9("k")} + {e9()} &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ fontStyle: "normal" }}>{f9("k")} = 공통요인의 변동률</span>
          </div>
          <div style={F_P}>③ 다요인모형하의 기대수익률</div>
          <div style={F_EQ}>
            • {E9(R9("i"))} = <Fi>α<sub>i</sub></Fi> + {b9("i1")}{E9(f9(1))} + {b9("i2")}{E9(f9(2))} + ⋯ + {b9("ik")}{E9(f9("k"))} + {E9(e9())}
            <br />
            &nbsp;&nbsp;➡ {E9(R9("i"))} = <Fi>α<sub>i</sub></Fi> + {b9("i1")}{E9(f9(1))} + {b9("i2")}{E9(f9(2))} + ⋯ + {b9("ik")}{E9(f9("k"))} &nbsp;&nbsp;&nbsp;&nbsp;∵ {E9(e9())} = 0
          </div>
          <div style={F_P}>④ 실제수익률({R9("i")})에서 기대수익률({E9(R9("i"))})을 차감</div>
          <div style={F_EQ}>
            • {R9("i")} − {E9(R9("i"))} = {b9("i1")}{"{"}
            {f9(1)} − {E9(f9(1))}
            {"}"} + {b9("i2")}{"{"}
            {f9(2)} − {E9(f9(2))}
            {"}"} + ⋯ + {b9("ik")}{"{"}
            {f9("k")} − {E9(f9("k"))}
            {"}"} + {e9()}
            <br />
            &nbsp;&nbsp;➡ {c9(F_BL, <>{R9("i")} − {E9(R9("i"))} = {b9("i1")}{F9(1)} + {b9("i2")}{F9(2)} + ⋯ + {b9("ik")}{F9("k")} + {e9()}</>)}
          </div>
          <div style={F_P}>
            ⑤ {F9("k")} = {f9("k")} − {E9(f9("k"))} = 공통요인의 실제변동률 − 예상변동률
            <br />
            &nbsp;&nbsp;➡ 공통요인의 실제변동이 예상치에서 벗어난 정도를 측정하는 예측오차를 의미한다.
            <br />⑥ 요인모형: 개별주식의 실제수익률과 예상수익률의 차이는 공통요인의 변동이 영향을 미친 부분과 개별기업특성의 변동이 영향을 미친 부분으로 구분된다.
          </div>
          <div style={F_EQ}>
            • {R9("i")} − {E9(R9("i"))} = {b9("i1")}{F9(1)} + {b9("i2")}{F9(2)} + ⋯ + {b9("ik")}{F9("k")} + {e9()}
            <br />
            &nbsp;&nbsp;➡ {c9(F_RD, <>{R9("i")} = {E9(R9("i"))} + {b9("i1")}{F9(1)} + {b9("i2")}{F9(2)} + ⋯ + {b9("ik")}{F9("k")} + {e9()}</>)}
          </div>
          <div style={F_P}>
            <b>(2) 다요인모형의 분산</b>
            <br />① 다요인모형하의 분산
          </div>
          <div style={F_EQ}>
            • {V9(R9("i"))} = <Fi>Var</Fi>({E9(R9("i"))} + {b9("i1")}{F9(1)} + {b9("i2")}{F9(2)} + ⋯ + {b9("ik")}{F9("k")} + {e9()})
            <br />• {c9(F_RD, <>{V9(R9("i"))} = {b9("i1", 2)}{V9(F9(1))} + {b9("i2", 2)}{V9(F9(2))} + ⋯ + {b9("ik", 2)}{V9(F9("k"))} + {V9(e9())}</>)}
          </div>
          <div style={F_P}>② 다요인모형하의 개별자산 간의 공분산</div>
          <div style={F_EQ}>
            • {c9(F_RD, <>{C9(R9("i"), R9("j"))} = {b9("i1")}{b9("j1")}{V9(F9(1))} + {b9("i2")}{b9("j2")}{V9(F9(2))} + ⋯ + {b9("ik")}{b9("jk")}{V9(F9("k"))}</>)}
          </div>
          <FFig title="• 그림 02  개별주식의 분산(총위험)의 분해" minWidth={620}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
              <div>
                <div style={{ textAlign: "center", ...F_P }}>{V9(R9("i"))}</div>
                <table style={{ ...F_TBL, tableLayout: "fixed" }}>
                  <tbody>
                    <tr>
                      <td style={{ ...F9_CELL, background: "rgba(217,120,95,0.35)", height: 70 }}>
                        <Fi>β<sub>i</sub><sup>2</sup>σ<sub>m</sub><sup>2</sup></Fi>
                      </td>
                      <td style={{ ...F9_CELL, height: 70 }}>
                        {B9("i")}
                        {C9(R9("m"), e9())}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ ...F9_CELL, height: 70 }}>
                        {B9("i")}
                        {C9(R9("m"), e9())}
                      </td>
                      <td style={{ ...F9_CELL, background: "rgba(224,160,80,0.35)", height: 70 }}>
                        <Fi>σ<sub>e(i)</sub><sup>2</sup></Fi>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div style={{ textAlign: "center", ...F_NOTE, marginTop: 6 }}>(a) 단일요인모형 또는 시장모형</div>
              </div>
              <div>
                <div style={{ textAlign: "center", ...F_P }}>{V9(R9("i"))}</div>
                <table style={{ ...F_TBL, tableLayout: "fixed" }}>
                  <tbody>
                    <tr>
                      <td style={{ ...F9_CELL, background: "rgba(217,120,95,0.35)" }}>
                        <Fi>b<sub>i1</sub><sup>2</sup>σ<sub>F1</sub><sup>2</sup></Fi>
                      </td>
                      <td style={F9_CELL}>
                        {b9("i1")}
                        {b9("i2")}
                        {C9(F9(1), F9(2))}
                      </td>
                      <td style={{ ...F9_CELL, fontSize: 11 }}>
                        {b9("i1")}
                        {C9(F9(1), e9())}
                      </td>
                    </tr>
                    <tr>
                      <td style={F9_CELL}>
                        {b9("i1")}
                        {b9("i2")}
                        {C9(F9(1), F9(2))}
                      </td>
                      <td style={{ ...F9_CELL, background: "rgba(111,168,199,0.35)" }}>
                        <Fi>b<sub>i2</sub><sup>2</sup>σ<sub>F2</sub><sup>2</sup></Fi>
                      </td>
                      <td style={{ ...F9_CELL, fontSize: 11 }}>
                        {b9("i2")}
                        {C9(F9(2), e9())}
                      </td>
                    </tr>
                    <tr>
                      <td style={{ ...F9_CELL, fontSize: 11 }}>
                        {b9("i1")}
                        {C9(F9(1), e9())}
                      </td>
                      <td style={{ ...F9_CELL, fontSize: 11 }}>
                        {b9("i2")}
                        {C9(F9(2), e9())}
                      </td>
                      <td style={{ ...F9_CELL, background: "rgba(224,160,80,0.35)" }}>
                        <Fi>σ<sub>e(i)</sub><sup>2</sup></Fi>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div style={{ textAlign: "center", ...F_NOTE, marginTop: 6 }}>(b) 다요인모형</div>
              </div>
            </div>
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin9-factor" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 차익거래가격결정모형(APT) ---------- */
function Fin9AptContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sw = (x) => (
    <>
      Σ{x}
    </>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F9_EYE} title={F9_TITLE("제2절 차익거래가격결정모형(APT)")} />

        <ContentBox accent={ACCENT} label="무위험차익거래와 시장균형">
          <div style={F_P}>
            ① 무위험차익거래(arbitrage transaction): 동일한 자산이 서로 다른 가격 또는 서로 다른 수익률일 때 과대평가된 자산을 매도하고 과소평가된 자산을 매입하여 아무런 위험 없이 이득을 얻는 거래
            <br />② 시장이 불균형상태일 때 무위험 차익거래가 발생한다. ➡ 차익거래를 통해서 시장은 균형으로 수렴한다. ➡ 무위험차익거래가 불가능한 경우가 시장균형상태라고 할 수 있다. ➡ 시장균형상태에서 위험자산의 균형기대수익률을 도출할 수 있다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. APT의 가정">
          <div style={F_P}>
            ① <Fi>APT</Fi>는 <Fi>CAPM</Fi>에 비하여 일반화된 모형이므로 완화된 가정을 사용한다.
            <br />② 수익률은 선형 요인 모형(linear factor model)에 의하여 생성된다.
            <br />③ 자산의 수는 거의 무한에 가깝다.
            <br />④ 투자자들은 동질적기대를 가진다. ➡ <Fi>CAPM</Fi>과 동일
            <br />⑤ 완전자본시장을 가정한다. ➡ <Fi>CAPM</Fi>과 동일
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 시장균형의 조건">
          <div style={F_P}>
            ① 무위험차익거래가 가능한지 확인하기 위해 모든 것이 차익거래대상자산(<Fi>T</Fi>)과 동일한 복제포트폴리오를 구성해야 한다.
            <br />② 동일한 자금 부담: 차익거래대상자산에 투자하는 금액을 1이라고 할 때, 다른 자산들로 구성된 차익거래대상자산에 대한 복제포트폴리오에도 동일한 금액을 투자된다.
          </div>
          <div style={F_EQ}>
            • {w9("T")} = 1 ➡ 1 = {w9("A")} + {w9("B")} + ⋯ + {w9("N")}
          </div>
          <div style={F_P}>③ 동일한 위험 부담: 복제포트폴리오는 차익거래대상자산과 동일한 위험을 부담해야 한다. 체계적위험만 동일하다면 동일한 위험을 부담하는 것이 된다.</div>
          <div style={F_EQ}>
            • {b9("T1")} = {w9("A")}{b9("A1")} + {w9("B")}{b9("B1")} + ⋯ + {w9("N")}{b9("N1")}
            <br />
            &nbsp;&nbsp;{b9("T2")} = {w9("A")}{b9("A2")} + {w9("B")}{b9("B2")} + ⋯ + {w9("N")}{b9("N2")}
            <br />
            &nbsp;&nbsp;⋮
            <br />
            &nbsp;&nbsp;{b9("Tk")} = {w9("A")}{b9("Ak")} + {w9("B")}{b9("Bk")} + ⋯ + {w9("N")}{b9("Nk")}
          </div>
          <div style={F_P}>④ 동일한 수익률: 차익거래대상자산과 복제포트폴리오의 수익률 차이가 없어서 차익거래기회가 존재하지 않아야 한다.</div>
          <div style={F_EQ}>
            • {E9(R9("T"))} = {w9("A")}{E9(R9("A"))} + {w9("B")}{E9(R9("B"))} + ⋯ + {w9("N")}{E9(R9("N"))}
          </div>
          <div style={F_P}>⑤ 세 가지 조건을 만족하는 경우에 차익거래기회가 존재하지 않는 시장균형상태 달성된다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 차익거래 포트폴리오">
          <div style={F_P}>
            ① 차익거래 포트폴리오(arbitrage portfolio): 차익거래를 위해 차익거래대상자산(<Fi>T</Fi>)과 복제포트폴리오로 구성한 포트폴리오
            <br />② 차익거래 포트폴리오에서 일정한 수익률을 얻을 수 있다면 차익거래가 가능한 시장 불균형상태를 의미하며, 아무런 수익을 얻을 수 없는 경우가 차익거래가 불가능한 시장균형의 상태를 의미한다.
            <br />③ <Fi>No Cost</Fi>(자금부담 없음)
          </div>
          <div style={F_EQ}>
            • {sw(w9("i"))} = 0; {w9("T")} + {w9("A")} + {w9("B")} + ⋯ + {w9("N")} = 0
          </div>
          <div style={F_P}>
            ④ <Fi>No risk</Fi>(위험부담 없음)
            <br />
            &nbsp;&nbsp;❶ 비체계적위험 없음 ➡ 충분히 분산된 포트폴리오를 이용
            <br />
            &nbsp;&nbsp;❷ 체계적위험 없음
          </div>
          <div style={F_EQ}>
            • {sw(<>{w9("i")}{b9("i1")}</>)} = 0; {w9("T")}{b9("T1")} + {w9("A")}{b9("A1")} + {w9("B")}{b9("B1")} + ⋯ + {w9("N")}{b9("N1")} = 0
            <br />
            &nbsp;&nbsp;{sw(<>{w9("i")}{b9("i2")}</>)} = 0; {w9("T")}{b9("T2")} + {w9("A")}{b9("A2")} + {w9("B")}{b9("B2")} + ⋯ + {w9("N")}{b9("N2")} = 0
            <br />
            &nbsp;&nbsp;⋮
            <br />
            &nbsp;&nbsp;{sw(<>{w9("i")}{b9("ik")}</>)} = 0; {w9("T")}{b9("Tk")} + {w9("A")}{b9("Ak")} + {w9("B")}{b9("Bk")} + ⋯ + {w9("N")}{b9("Nk")} = 0
          </div>
          <div style={F_P}>⑤ <Fi>No addtional return</Fi>(추가수익 없음)</div>
          <div style={F_EQ}>
            • {sw(<>{w9("i")}{E9(R9("i"))}</>)} = 0; {w9("T")}{E9(R9("T"))} + {w9("A")}{E9(R9("A"))} + {w9("B")}{E9(R9("B"))} + ⋯ + {w9("N")}{E9(R9("N"))} = 0
          </div>
          <div style={F_P}>⑥ 세 가지 조건이 성립하는 경우가 차익거래기회가 존재하지 않는 시장균형상태가 된다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. APT의 도출">
          <div style={F_P}>
            ① 여러 개(<Fi>k</Fi>)의 공통요인이 주식의 수익률에 영향을 미치며, 비체계적위험은 충분히 분산 투자된 포트폴리오(well−diversified portfolio)를 구성하여 제거할 수 있다는 전제하에 도출된다.
            <br />② 수익생성과정(return generating process)을 나타내는 요인모형으로부터 차익거래 포트폴리오를 구성한다.
          </div>
          <div style={F_EQ}>• {c9(F_BL, <>{R9("i")} = {E9(R9("i"))} + {b9("i1")}{F9(1)} + {b9("i2")}{F9(2)} + ⋯ + {b9("ik")}{F9("k")} + {e9()}</>)}</div>
          <div style={F_P}>③ <Fi>No Cost</Fi>(자금부담 없음)</div>
          <div style={F_EQ}>• {sw(w9("i"))} = 0</div>
          <div style={F_P}>④ <Fi>No risk</Fi>(위험부담 없음)</div>
          <div style={F_EQ}>
            • 체계적위험을 제거: {sw(<>{w9("i")}{b9("ik")}</>)} = 0 &nbsp;&nbsp;(<Fi>k</Fi> = 1, 2, ⋯, <Fi>K</Fi>)
            <br />• 비체계적위험을 제거: {sw(<>{w9("i")}{e9()}</>)} = 0 &nbsp;&nbsp;(∵ {w9("i")} ≈ <FFrac n="1" d={<Fi>n</Fi>} />, <Fi>n</Fi>은 충분히 큰 수)
          </div>
          <div style={F_P}>⑤ <Fi>No addtional return</Fi>(추가수익 없음)</div>
          <div style={F_EQ}>
            • {R9("p")} = {sw(<>{w9("i")}{R9("i")}</>)} = {sw(<>{w9("i")}{E9(R9("i"))}</>)} + {sw(<>{w9("i")}{b9("i1")}{F9(1)}</>)} + {sw(<>{w9("i")}{b9("i2")}{F9(2)}</>)} + ⋯ + {sw(<>{w9("i")}{b9("ik")}{F9("k")}</>)} + {sw(<>{w9("i")}{e9()}</>)}
            <br />
            &nbsp;&nbsp;➡ {R9("p")} = {sw(<>{w9("i")}{E9(R9("i"))}</>)} = 0 &nbsp;&nbsp;&nbsp;&nbsp;(∵ {sw(<>{w9("i")}{b9("ik")}</>)} = 0 and {sw(<>{w9("i")}{e9()}</>)} = 0)
          </div>
          <div style={F_P}>⑥ <Fi>APT</Fi>균형식 도출</div>
          <div style={F_EQ}>• {c9(F_RD, <>{E9(R9("i"))} = {L9(0)} + {L9(1)}{b9("i1")} + {L9(2)}{b9("i2")} + ⋯ + {L9("k")}{b9("ik")}</>)}</div>
          <FFig title="• 그림 03  CAPM과 APT의 비교" minWidth={540}>
            <FGRow>
              <FG
                title="(a) CAPM"
                w={250}
                h={180}
                xl="β"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: [[0, 3], [9, 8.4]], c: F_BL, w: 2 },
                  { t: "line", pts: [[0, 3], [6, 3]], c: F_OR, dash: true },
                  { t: "line", pts: [[6, 3], [6, 6.6]], c: "#8A8F98", dash: true },
                  { t: "pt", x: 6, y: 6.6, open: true, label: "M", dx: 6, dy: 12, c: F_BL },
                  { t: "txt", x: 0.3, y: 3.5, s: "Rf", c: F_GR, size: 10 },
                  { t: "txt", x: 1.6, y: 2.1, s: "E(Rm) − Rf", c: F_OR, size: 10 },
                ]}
              />
              <FG
                title="(b) APT"
                w={250}
                h={180}
                xl="b"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: [[0, 3], [9, 8.4]], c: F_RD, w: 2 },
                  { t: "line", pts: [[0, 3], [1.2, 3], [1.2, 3.72]], c: F_OR },
                  { t: "pt", x: 4.5, y: 5.7, open: true, label: "A", dx: 4, dy: 14, c: F_RD },
                  { t: "pt", x: 8, y: 7.8, open: true, label: "B", dx: 4, dy: -6, c: F_RD },
                  { t: "txt", x: 0.3, y: 3.5, s: "λ0", c: F_GR, size: 10 },
                  { t: "txt", x: 1.5, y: 2.6, s: "λ1", c: F_OR, size: 10 },
                ]}
              />
            </FGRow>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", lineHeight: 2.2, marginTop: 8, textAlign: "center" }}>
              <Fi>CAPM</Fi> : {E9(R9("i"))} = <span style={{ border: `1px solid ${F_GR}`, padding: "0 3px" }}>{Rf9}</span> + <span style={{ border: `1px solid ${F_OR}`, padding: "0 3px" }}>{MRP9}</span>
              {B9("i")}
              <br />
              단일요인<Fi>APT</Fi> : {E9(R9("i"))} = <span style={{ border: `1px solid ${F_GR}`, padding: "0 3px" }}>{L9(0)}</span> + <span style={{ border: `1px solid ${F_OR}`, padding: "0 3px" }}>{L9(1)}</span> × {b9("i1")}
              <br />
              다요인<Fi>APT</Fi> : {E9(R9("i"))} = <span style={{ border: `1px solid ${F_GR}`, padding: "0 3px" }}>{L9(0)}</span> + <span style={{ border: `1px solid ${F_OR}`, padding: "0 3px" }}>{L9(1)}</span> × {b9("i1")} + <span style={{ border: `1px solid ${F_OR}`, padding: "0 3px" }}>{L9(2)}</span> × {b9("i2")} + ⋯
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 요인포트폴리오와 요인위험프리미엄">
          <div style={F_P}>① {L9(0)}: 모든 공통요인에 대한 민감도가 0인 자산의 수익률로 무위험수익률이 된다.</div>
          <div style={F_EQ}>
            • {E9(R9("i"))} = {L9(0)} + 0 × {L9(1)} + 0 × {L9(2)} + ⋯ + 0 × {L9("k")} = {c9(F_BL, <>{L9(0)} = {Rf9}</>)}
          </div>
          <div style={F_P}>② 요인포트폴리오: 어느 하나의 공통요인에 대한 민감도만 1이고 나머지 공통요인에 대한 민감도가 0인 포트폴리오를 말한다.</div>
          <div style={F_EQ}>
            • 1번째 요인포트폴리오: {E9(R9("F1"))} = {L9(0)} + {c9(F_BL, <>1 × {L9(1)}</>)} + 0 × {L9(2)} + ⋯ + 0 × {L9("k")} = {L9(0)} + {L9(1)}
            <br />• 2번째 요인포트폴리오: {E9(R9("F2"))} = {L9(0)} + 0 × {L9(1)} + {c9(F_BL, <>1 × {L9(2)}</>)} + ⋯ + 0 × {L9("k")} = {L9(0)} + {L9(2)}
            <br />• <Fi>k</Fi>번째 요인포트폴리오: {E9(R9("Fk"))} = {L9(0)} + 0 × {L9(1)} + 0 × {L9(2)} + ⋯ + {c9(F_BL, <>1 × {L9("k")}</>)} = {L9(0)} + {L9("k")}
          </div>
          <div style={F_P}>③ 각 공통요인에 대한 체계적위험 1단위당 위험프리미엄</div>
          <div style={F_EQ}>
            • 공통요인1: {L9(1)} = {E9(R9("F1"))} − {L9(0)} = {E9(R9("F1"))} − {Rf9}
            <br />• 공통요인2: {L9(2)} = {E9(R9("F2"))} − {L9(0)} = {E9(R9("F2"))} − {Rf9}
            <br />• 공통요인<Fi>k</Fi>: {L9("k")} = {E9(R9("Fk"))} − {L9(0)} = {E9(R9("Fk"))} − {Rf9}
          </div>
          <div style={F_P}>④ 자산의 단위당 요인프리미엄이 모두 {L9("k")}와 동일한 경우에 차익거래가 발생하지 않는다.</div>
          <div style={F_EQ}>
            • <FFrac n={<>{E9(R9("i"))} − {Rf9}</>} d={b9("i1")} /> = <FFrac n={<>{E9(R9("j"))} − {Rf9}</>} d={b9("j1")} /> = {L9(1)}
            <br />
            &nbsp;&nbsp;➡ <FFrac n={<>{E9(R9("i"))} − {Rf9}</>} d={B9("i")} /> = <FFrac n={<>{E9(R9("j"))} − {Rf9}</>} d={B9("j")} /> = {E9(R9("m"))} − {Rf9}
            <br />
            &nbsp;&nbsp;➡ {E9(R9("i"))} = {Rf9} + {MRP9}
            {B9("i")}
          </div>
          <div style={F_P}>
            &nbsp;&nbsp;➡ <Fi>CAPM</Fi>은 <Fi>APT</Fi>에서 공통요인을 한 개로 가정한 특수한 형태로 볼 수 있다.
          </div>
          <FFig title="• 그림 04  요인모형과 APT" minWidth={600}>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", textAlign: "center" }}>
              요인모형(사후적 모형) : {R9("i")} = {E9(R9("i"))} + {b9("i1")}{F9(1)} + {b9("i2")}{F9(2)} + ⋯ + {b9("ik")}{F9("k")} + {e9()}
            </div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18, margin: "8px 0" }}>
              <div style={{ color: F_BL, fontSize: 22 }}>↓</div>
              <div style={{ border: `1px dashed ${HL_PINK}`, borderRadius: 6, padding: "6px 12px", ...F_P, ...F_MATH, fontStyle: "normal" }}>
                차익거래기회 없음(시장균형상태)
                <br />① <Fi>No cost</Fi> ({sw(w9("i"))} = 0)
                <br />② <Fi>No risk</Fi> ({sw(<>{w9("i")}{b9("ik")}</>)} = 0)
                <br />③ <Fi>No return</Fi> ({sw(<>{w9("i")}{E9(R9("i"))}</>)} = 0)
              </div>
            </div>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", textAlign: "center", marginBottom: 10 }}>
              <Fi>APT</Fi>균형식(사전적 모형) : {E9(R9("i"))} = {L9(0)} + {L9(1)}{b9("i1")} + {L9(2)}{b9("i2")} + ⋯ + {L9("k")}{b9("ik")}
            </div>
            <table style={F_TBL}>
              <thead>
                <tr>
                  <th style={F_TH}></th>
                  <th style={F_TH}>기대수익률</th>
                  <th style={F_TH}>=</th>
                  <th style={F_TH}>무위험수익률</th>
                  <th style={F_TH}>+</th>
                  <th style={F_TH}>체계적 위험에 대한 위험보상</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_LAB}>단일요인 <Fi>APT</Fi></td>
                  <td style={F_TDC}>{E9(R9("i"))}</td>
                  <td style={F_TDC}>=</td>
                  <td style={F_TDC}>{L9(0)}</td>
                  <td style={F_TDC}>+</td>
                  <td style={F_TDC}>
                    {L9(1)}
                    {b9("i1")}
                  </td>
                </tr>
                <tr>
                  <td style={F_LAB}>다요인 <Fi>APT</Fi></td>
                  <td style={F_TDC}>{E9(R9("i"))}</td>
                  <td style={F_TDC}>=</td>
                  <td style={F_TDC}>{L9(0)}</td>
                  <td style={F_TDC}>+</td>
                  <td style={F_TDC}>
                    {L9(1)}
                    {b9("i1")} + {L9(2)}
                    {b9("i2")} + ⋯ + {L9("k")}
                    {b9("ik")}
                  </td>
                </tr>
                <tr>
                  <td style={F_LAB}></td>
                  <td style={F_TDC} colSpan={3}>
                    {L9(0)} = {Rf9}
                  </td>
                  <td style={F_TDC}></td>
                  <td style={F_TDC}>
                    {L9("k")} = {E9(R9("Fk"))} − {Rf9}
                  </td>
                </tr>
              </tbody>
            </table>
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin9-apt" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 ~ 제5절 APT vs CAPM · 실증검증 · 우수성과 단점 ---------- */
function Fin9VsContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sm2 = (
    <Fi>
      σ<sub>m</sub>
      <sup>2</sup>
    </Fi>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F9_EYE} title={F9_TITLE("제3절 ~ 제5절 APT vs CAPM · 실증검증 · 우수성과 단점")} />

        <ContentBox
          accent={ACCENT}
          label={
            <>
              제3절 APT vs CAPM <span style={{ border: `1px solid ${F_RD}`, color: F_RD, borderRadius: 4, padding: "0 5px", fontSize: 11, marginLeft: 6 }}>2차</span>
            </>
          }
        >
          <div style={F_P}>
            ① <Fi>CAPM</Fi>은 시장포트폴리오라는 공통요인1개, <Fi>APT</Fi>는 여러 개의 공통요인을 가정한 것이다.
            <br />② <Fi>CAPM</Fi>과 <Fi>APT</Fi>가 동시에 성립한다고 가정한다면 시장의 공통요인이 여러 개 존재한다는 것이 <Fi>APT</Fi>가 성립하고 <Fi>CAPM</Fi>이 기각되는 증거가 되지 못한다.
            <br />③ <Fi>APT</Fi>에 의한 기대수익률과 <Fi>CAPM</Fi>에 의한 기대수익률은 동일하다.
          </div>
          <div style={F_EQ}>
            • <Fi>APT</Fi>: {E9(R9("i"))} = {L9(0)} + {L9(1)}{b9("i1")} + {L9(2)}{b9("i2")}
            <br />• <Fi>CAPM</Fi>: {E9(R9("i"))} = {Rf9} + {MRP9}
            {B9("i")}
          </div>
          <div style={F_P}>④ 베타의 변형: <Fi>CAPM</Fi>에서의 자산<Fi>i</Fi>에 대한 베타에 2요인모형을 대입한다.</div>
          <div style={F_EQ}>
            • {B9("i")} = <FFrac n={C9(R9("i"), R9("m"))} d={sm2} /> = <FFrac n={<><Fi>Cov</Fi>({E9(R9("i"))} + {b9("i1")}{F9(1)} + {b9("i2")}{F9(2)} + {e9()}, {R9("m")})</>} d={sm2} />
            <br />
            &nbsp;&nbsp;&nbsp;= {b9("i1")} × <FFrac n={C9(F9(1), R9("m"))} d={sm2} /> + {b9("i2")} × <FFrac n={C9(F9(2), R9("m"))} d={sm2} /> &nbsp;&nbsp;&nbsp;∵ {C9(e9(), R9("m"))} = 0
            <br />
            &nbsp;&nbsp;&nbsp;= {c9(F_BL, <>{b9("i1")}{B9("F1")} + {b9("i2")}{B9("F2")}</>)} &nbsp;&nbsp;&nbsp;단, {B9("F1")} = <FFrac n={C9(F9(1), R9("m"))} d={sm2} />, {B9("F2")} = <FFrac n={C9(F9(2), R9("m"))} d={sm2} />
          </div>
          <div style={F_P}>⑤ <Fi>CAPM</Fi>에 대입</div>
          <div style={F_EQ}>
            • {E9(R9("i"))} = {Rf9} + {MRP9}({c9(F_BL, <>{b9("i1")}{B9("F1")} + {b9("i2")}{B9("F2")}</>)})
            <br />
            &nbsp;&nbsp;&nbsp;= {Rf9} + {MRP9}
            {b9("i1")}
            {B9("F1")} + {MRP9}
            {b9("i2")}
            {B9("F2")}
            <br />
            &nbsp;&nbsp;&nbsp;= {Rf9} + [{c9(F_OR, <>{MRP9}{B9("F1")}</>)}]{b9("i1")} + [{c9(F_OR, <>{MRP9}{B9("F2")}</>)}]{b9("i2")}
            <br />
            &nbsp;&nbsp;&nbsp;= {Rf9} + {c9(F_OR, L9(1))}
            {b9("i1")} + {c9(F_OR, L9(2))}
            {b9("i2")}
            <br />
            &nbsp;&nbsp;➡ {L9(1)} = {MRP9}
            {B9("F1")}, {L9(2)} = {MRP9}
            {B9("F2")}
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제4절 APT의 실증검증">
          <div style={F_P}>
            <Fi>Roll</Fi>과 <Fi>Ross</Fi>(1980)의 요인분석(factor analysis)은 증권가격과 관련된 공통요인의 수가 3~4개인 것을 발견하였으나 어떤 경제적의미가 있는지를 밝히지 못했다는 단점이 있다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제5절 APT의 우수성과 단점">
          <div style={F_P}>
            <b>1. 공통요인의 수와 의미</b>
            <br />① <Fi>APT</Fi>는 <Fi>CAPM</Fi>보다 일반적인 모형이라 할 수 있다.
            <br />② <Fi>CAPM</Fi>에서 나타나는 시장포트폴리오의 검증문제가 나타나지 않는다.
            <br />
            <br />
            <b>2. 검증가능성</b>
            <br />① <Fi>CAPM</Fi>의 성립에 필요한 무위험자산과 시장포트폴리오의 존재에 대한 검증이 필요 없다.
            <br />② 소규모 또는 임의의 자산집합에 대해서도 성립하므로 시장에 존재하는 모든 자산을 전부 측정하지 않아도 된다. ➡ <Fi>Roll</Fi>의 비판 해결
            <br />
            <br />
            <b>3. 균형의 달성</b>
            <br />① <Fi>CAPM</Fi>은 엄격한 가정으로 인해 시장불균형이 발생한 경우 모든 투자자가 각각의 포트폴리오를 조금씩 변화시켜 균형에 이르도록 하기에 많은 수의 투자자가 필요하다.
            <br />② <Fi>APT</Fi>의 경우 소수의 투자자만이 불균형을 인지하게 되어도 차익거래 동기에 의해 시장균형에 도달가능하다.
            <br />
            <br />
            <b>4. 가정의 차이</b>
            <br />① <Fi>APT</Fi>는 위험회피적 투자자의 불포화성에 근거한 무위험차익거래의 가정과 다요인모형의 성립을 위한 가정이 필요하다.
            <br />② 단일기간에 대한 가정이 없어 다기간으로 확장 가능하다.
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fin9-vs" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제6절 Fama-French(FF)의 3요인 모형 ---------- */
const F9_FF = {
  "β": [
    [1.04, 1.02, 0.95, 0.91, 0.96],
    [1.11, 1.06, 1.0, 0.97, 1.09],
    [1.12, 1.02, 0.98, 0.97, 1.09],
    [1.07, 1.08, 1.04, 1.05, 1.18],
    [0.96, 1.02, 0.98, 0.99, 1.06],
  ],
  "βSMB": [
    [1.46, 1.26, 1.19, 1.17, 1.23],
    [1.0, 0.98, 0.88, 0.73, 0.89],
    [0.76, 0.65, 0.6, 0.48, 0.66],
    [0.37, 0.33, 0.29, 0.24, 0.41],
    [-0.17, -0.12, -0.23, -0.17, -0.05],
  ],
  "βHML": [
    [-0.29, 0.08, 0.26, 0.4, 0.62],
    [-0.52, 0.01, 0.26, 0.46, 0.7],
    [-0.38, -0.0, 0.32, 0.51, 0.68],
    [-0.42, 0.04, 0.3, 0.56, 0.74],
    [-0.46, 0.0, 0.21, 0.57, 0.76],
  ],
};
function Fin9FfContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const fmt = (v) => (Object.is(v, -0) ? "−0.00" : (v < 0 ? "−" : "") + Math.abs(v).toFixed(2));
  const tbl = (k, sub, colorRow, colorCol) => (
    <div style={{ ...F_SCROLL, marginTop: 10 }}>
      <table style={{ ...F_TBL, minWidth: 520 }}>
        <thead>
          <tr>
            <th style={F_TH} rowSpan={2} colSpan={2}>
              <Fi>β</Fi>
              {sub && <sub style={F_MATH}>{sub}</sub>}
            </th>
            <th style={F_TH} colSpan={5}>
              장부가(<Fi>B</Fi>)/시장가(<Fi>M</Fi>) 5분위
            </th>
          </tr>
          <tr>
            {["1(Low)", "2", "3", "4", "5(High)"].map((h) => (
              <th key={h} style={F_TH}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {F9_FF[k].map((row, r) => (
            <tr key={r}>
              {r === 0 && (
                <td style={F_LAB} rowSpan={5}>
                  기업
                  <br />
                  규모
                  <br />
                  5분위
                </td>
              )}
              <td style={F_TDC}>{["1(Small)", "2", "3", "4", "5(Big)"][r]}</td>
              {row.map((v, c) => (
                <td key={c} style={{ ...F_TDC, color: r === colorRow ? F_GR : c === colorCol ? F_BL : F_TDC.color }}>
                  {fmt(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F9_EYE} title={F9_TITLE("제6절 Fama-French(FF)의 3요인 모형")} />

        <ContentBox accent={ACCENT} label="1. 3요인모형">
          <div style={F_P}>
            ① 실증적 기반 하에서 체계적위험에 대한 노출의 대용치(proxy)로 보이는 기업특성을 사용한 방법으로 기대수익률과 체계적위험 간의 관계를 표현하였다. ➡ 시장지수로 거시경제적요인에 의한 체계적위험을 고려하며, 기업의 규모와 장부가 대 시장가 비율이라는 기업의 특성변수가 시장지수 이외의 알려지지 않은 거시경제 위험요인을 대리하여 나타낸다고 예측한다.
          </div>
          <div style={F_EQ}>
            • {c9(F_RD, <>{R9("it")} = <Fi>α<sub>i</sub></Fi> + {B9("iM")}{R9("Mt")} + {B9("iSMB")}<Fi>SMB<sub>t</sub></Fi> + {B9("iHML")}<Fi>HML<sub>t</sub></Fi> + {e9("it")}</>)}
          </div>
          <div style={{ ...F_P, ...F_IND }}>
            단, {R9("it")} = 주식<Fi>i</Fi>의 초과수익률
            <br />
            {R9("Mt")} = 시장포트폴리오의 초과수익률
            <br />
            <Fi>SMB</Fi> = 소형주 포트폴리오의 수익률(<Fi>Small</Fi>) − 대형주 포트폴리오의 수익률(<Fi>Big</Fi>)
            <br />
            <Fi>HML</Fi> = 장부가 대 시장가 비율이 높은 주식 포트폴리오의 수익률(<Fi>HBM</Fi>) − 장부가 대 시장가 비율이 낮은 주식 포트폴리오의 수익률(<Fi>LBM</Fi>)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 시장가 대 장부가 비율이 낮은 주식 포트폴리오의 수익률(저<Fi>PBR</Fi>) − 시장가 대 장부가 비율이 높은 주식 포트폴리오의 수익률(고<Fi>PBR</Fi>)
          </div>
          <div style={F_P}>
            ② 기업규모요인(<Fi>SMB</Fi>): 소형주가 대형주에 보다 더 위험하다. ➡ {B9("SMB")}가 큼
            <br />③ 가치주요인(<Fi>HML</Fi>): 장부가 대 시장가 비율(<Fi>BMR</Fi> = <FFrac n={<Fi>BV</Fi>} d={<Fi>MV</Fi>} />)이 클수록 더 위험하다. ➡ {B9("HML")}가 큼
            <br />④ 회귀분석결과
          </div>
          {tbl("β", "")}
          {tbl("βSMB", "SMB", 2)}
          {tbl("βHML", "HML", -1, 2)}
          <div style={{ ...F_NOTE, marginTop: 6 }}>※ 색 숫자는 교재 인쇄 그대로 ({B9("SMB")} 기업규모 3분위 행 · {B9("HML")} B/M 3분위 열)</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 모멘텀요인">
          <div style={F_P}>
            ① 3요인 모형 이후 네번째 요인으로 모멘텀(momentum)요인을 추가하였다.
            <br />② 모멘텀 효과: 특정시점의 주식수익률과 그 이후의 주식수익률 간의 상관성을 의미한다.
            <br />③ 모멘텀 효과가 양(+)일 경우 과거에 수익률이 높은 주식(승자포트폴리오)이 미래에도 계속 높은 수익률을 보인다. ➡ 과거 수익률이 높은 주식을 매입하고 낮은 주식을 매도하는 모멘텀투자전략(momentum investment strategy)을 사용해야 한다.
            <br />④ 모멘텀 효과가 음(−)일 경우 수익률 반전현상이 존재하므로 과거에 수익률이 낮은 주식(패자포트폴리오)이 미래에는 반대로 높은 수익률을 보인다. ➡ 과거 수익률이 낮은 주식을 매입하고 높은 주식을 매도하는 역행투자전략(contrarian investment strategy)을 사용해야 한다.
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fin9-ff" accent={ACCENT} />
      </div>
    </div>
  );
}


/* ===================================================
   CH.10 효율적 자본시장과 자본조달 (강의노트 10-1 ~ , 2026-12-15) — 손글씨 빨간 ★★★
   - 손글씨(제목 위) : 「배당정책 국제재무관리 버려도 될」
   - 형광펜(노랑)은 교재 그대로 fy, 손글씨는 FMe
=================================================== */
const F10_EYE = "재무관리 · CH.10 효율적 자본시장과 자본조달";
const F10_TITLE = (t) => (
  <>
    <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★★★</span> {t}
  </>
);
const c10 = (col, t) => <span style={{ color: col }}>{t}</span>;
const R10 = (s) => (
  <Fi>
    R<sub>{s}</sub>
  </Fi>
);
const k10 = (s) => (
  <Fi>
    k<sub>{s}</sub>
  </Fi>
);
const v10 = (s) => <Fi>{s}</Fi>;

/* ---------- 제1절 효율적 시장가설 ---------- */
function Fin10EmhContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F10_EYE} title={F10_TITLE("제1절 효율적 시장가설")} />
        <div style={{ ...F_P, marginBottom: 12 }}>
          <FMe>배당정책 국제재무관리 버려도 될</FMe>
        </div>

        <ContentBox accent={ACCENT} label="효율적 시장가설(EMH)">
          <div style={F_P}>
            ① <Fi>Fama</Fi>(1970)는 증권가격과 관련된 정보가 증권의 시장가격에 미치는 효과를 설명하기 위하여 {fy(<>효율적시장가설(<Fi>EMH</Fi>: Efficient market hypothesis)을 제시</>)}하였다.
            <br />② {fy("정보의 효율성")}: 증권에 대한 정보가 신속하고 정확하게 가격에 반영되어 적정한 가격에 거래가 이루어지는 것
            <br />③ 운영의 효율성: 거래비용이나 세금과 같은 시장 마찰적 요인이 존재하지 않아 원활하게 거래가 이루어지는 것
            <br />④ 분배의 효율성: 시장자금이 적재적소에 배분되는 것
            <br />⑤ {fy("효율적 시장가설에 따르면 증권의 시장가격은 그 증권의 진정하고 합리적인 가격을 반영하고 있으므로 시장에서는 증권이 공정한 가격에 거래된다.")}
            <br />⑥ 합리적인 투자자는 증권의 미래 예상현금흐름의 발생시기와 위험, 현금흐름의 현재가치를 구하는데 적용할 적절한 할인율을 결정하는데 도움이 되는 모든 정보를 사용할 것이므로 시장 가격은 항상 공정가격을 유지하게 된다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 효율적 시장가설의 구분">
          <div style={F_P}>
            <b>(1) {fy("약형 효율적 시장가설")}</b>
            <br />① {fy("모든 과거 정보가 현재 증권의 가격에 반영되어 있는 시장")}
            <br />② 과거 정보란 과거 주식가격의 변화행태나 거래량에 관한 것을 말한다.
            <br />③ 기술적분석: 과거 주가 행태를 분석하는 것
            <br />④ 약형 효율적 시장에 따르면 기술적분석으로는 비정상수익을 얻을 수 없다.
            <br />
            <br />
            <b>(2) {fy("준강형 효율적 시장가설")}</b>
            <br />① {fy("현재 공시되거나 공개된 모든 정보까지 현재 증권의 가격에 반영되어 있는 시장")}
            <br />② 기본적분석: 과거 정보와 현재 공시된 정보를 분석하는 것(재무분석)
            <br />③ 준강형 효율적 시장에 따르면 기본적분석으로는 비정상수익을 얻을 수 없다.
            <br />④ 준강형 효율적 시장에서는 자본구조 변경의 효과는 변경 시점이 아니라 공시 시점에 주가와 기업가치에 영향을 미친다.
            <br />⑤ 투자안의 경우에도 투자 시점이 아니라 투자안 채택을 공시하는 시점에 투자안의 순현가(<Fi>NPV</Fi>)만큼 기업가치가 변한다.
            <br />
            <br />
            <b>(3) {fy("강형 효율적 시장가설")}</b>
            <br />① {fy("현재 공시된 정보뿐만 아니라 아직 공개되지 않은 내부정보까지도 모두 현재의 증권가격에 반영되어 있는 시장")}
            <br />② 강형 효율적 시장에 따르면 내부정보를 가진 내부자(inside trader)도 비정상수익을 얻을 수 없다.
          </div>
          <FFig title="• 그림 01  효율적 시장가설의 분류" minWidth={460}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={{ background: "rgba(111,168,199,0.35)", borderRadius: "50%", padding: "14px 40px 22px", textAlign: "center", fontSize: 12.5, color: "#EDE7D9" }}>
                강형 효율적 시장 : 모든 정보
                <div style={{ background: "rgba(141,178,85,0.45)", borderRadius: "50%", padding: "12px 34px 18px", marginTop: 8 }}>
                  준강형 효율적 시장 : 공시된 정보
                  <div style={{ background: "rgba(224,160,80,0.55)", borderRadius: "50%", padding: "10px 26px", marginTop: 8 }}>약형 효율적 시장 : 과거 정보</div>
                </div>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 효율적 시장가설의 실증분석">
          <div style={F_P}>
            ① 효율적 시장론자는 적극적 투자전략보다는 주가지수에 투자하는 소극적 투자전략이 더 우월한 전략이라고 주장한다.
            <br />② 효율적 시장하에서는 저평가된 주식을 찾아내려는 시도는 의미가 없으며, 이는 분산투자 효과를 감소시킨다. 따라서 적극적 포트폴리오를 관리하는 펀드매니저들은 효율적 시장가설에 대해서 부정적이다.
            <br />③ 효율적 시장가설에 대한 논쟁
            <br />
            &nbsp;&nbsp;❶ 투자규모의 문제: 펀드매니저가 충분히 제 역할을 하고 있다고 하더라도 초과성과나 공헌도는 통계적으로 측정하는 것이 거의 불가능하다.
            <br />
            &nbsp;&nbsp;❷ 선택 편의의 문제: 우월한 투자기법은 세상에 알려지지 않기 때문에 세상에 알려진 투자기법으로 비정상수익률을 얻지 못하는 것이 효율적 시장에 대한 증거가 되지 못한다고 주장한다.
            <br />
            &nbsp;&nbsp;❸ 행운의 문제: 모든 주식가격이 공정하게 형성되어 있는 효율적 시장하에서도 주식 투자수익률이 높은 투자자가 존재할 수 있으며, 이에 대해서 효율적 시장론자들은 이러한 결과가 단순히 행운에 의한 것이라고 주장한다.
            <br />
            <br />
            <b>(1) 약형 효율적 시장가설의 실증분석</b>
            <br />① 약형 효율적 시장가설은 증권가격의 변동에 일정한 패턴이나 추세가 없음을 의미한다.
            <br />② 증권가격이 무작위의 형태(random walk)로 변동한다면 각각의 시계열자료들이 독립적이어서 약형 효율적시장이 성립한다고 할 수 있다.
            <br />③ 시계열 상관분석: 주가가 시계열 상관관계를 가진다는 것은 과거 주가의 가격변동 추세를 이용하여 비정상 수익을 얻을 수 있다는 의미가 된다. ➡ 주가 패턴 연구결과 패턴은 존재하지 않는 것으로 밝혀짐에 따라 약형 효율적 시장가설이 성립한다고 할 수 있다.
            <br />④ 필터기법: 과거 주가의 변동에 따라 주식을 매매하는 방법으로 주가 변동에 일정한 추세가 있는 경우 매매에 따른 이득을 얻을 수 있는 전략이다. ➡ 우수한 성과를 얻지 못하는 것으로 확인되어 약형 효율적 시장가설이 성립하는 것을 지지하게 되었다.
            <br />⑤ 연의 검정: 주가 상승과 주가 하락을 부호로 표시하여 현실시장에서 관찰된 부호와 무작위성을 가정한 이론적 부호의 패턴을 비교하여 통계적 유의성을 관찰하였다. ➡ 유의성이 없어 약형 효율적 시장가설이 성립하는 것을 확인하였다.
            <br />
            <br />
            <b>(2) 준강형 효율적 시장가설의 실증분석</b>
            <br />① 준강형 효율적 시장가설은 공개된 모든 정보가 즉각적으로 증권가격에 반영되므로, 주가변동, 거래량과 같은 시장관련자료, 재무제표와 같은 기업관련 자료, 정부의 금융정책과 같은 거시경제관련 자료들이 공표되었을 때 이러한 새로운 자료들에 대한 주가의 반응을 살펴보는 것을 통해서 실증분석을 할 수 있다.
            <br />② 사건연구(event study): 특정 사건이 특정 기업의 주가에 미치는 영향을 측정하기 위한 연구기법을 말하는 것으로 이를 잔차분석(residual analysis)라고도 한다.
            <br />
            <br />
            <b>(3) 강형 효율적 시장가설의 실증분석</b>
            <br />① 공표되지 않은 정보를 가진 내부자가 비정상수익을 얻고 있는지를 파악하기란 쉽지 않기에 강형 효율적 시장가설의 실증분석은 어려움이 뒤따른다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 시장이상현상">
          <div style={F_P}>
            ① 시장이상현상(market anomaly): 효율적 시장에서 얻으리라 예상되는 정상수익률보다 높은 수익률을 계속적으로 얻는 현상 <FMe>⟶ 젠센의 α가 존재하는 상황</FMe>
            <br />② 시장이상현상의 두가지 관점
            <br />
            &nbsp;&nbsp;❶ 실제수익률과 비교하게 되는 <Fi>CAPM</Fi>에 따른 정상수익률이 잘못 산출되었다면 시장은 효율적이어서 비정상수익을 얻지 못하고 있음에도 불구하고 마치 비정상수익을 얻는 것과 같은 결과가 도출된다.
            <br />
            &nbsp;&nbsp;❷ 특정 사건에 관한 정보가 주가에 신속하고 정확하게 반영되지 않는 비효율적 시장이기에 비정상수익을 계속적으로 얻을 수 있게 된다.
            <br />
            <br />
            <b>(1) 주가수익비율 효과(PER effect)</b>{" "}
            <FMe>
              <Fi>PER</Fi> = <FFrac n={<Fi>P<sub>0</sub></Fi>} d={<Fi>EPS</Fi>} /> = <FFrac n={<>1 − <Fi>b</Fi></>} d={<>{k10("e")} − <Fi>g</Fi></>} />
            </FMe>
            <br />① 주가수익비율(<Fi>PER</Fi>; price earning ratio)이 낮은 주식의 수익률이 주가수익비율이 높은 주식의 수익률보다 체계적으로 높게 나타난다는 주장을 하였다.
            <br />② 효율적 시장론을 부정: 공시정보의 분석을 통해 <Fi>PER</Fi>이 낮은 주식을 선별할 수 있으며, 선별된 주식에 투자하여 체계적으로 높은 수익을 얻을 수 있음을 암시하므로 시장의 효율성을 부정하는 증거가 된다고 주장하였다.
            <br />③ 효율적 시장론자: 저<Fi>PER</Fi>주식은 잠재적인 이익성장률이 낮거나 위험이 높아 주가가 낮게 형성된 것이지 과소평가된 것이 아님을 의미하며, <Fi>CAPM</Fi>에 의한 위험프리미엄 외에 다른 추가적인 위험프리미엄의 설명요인이 존재할 수 있다고 주장하였다.
            <br />
            <br />
            <b>(2) 규모효과(Size effect)</b>
            <br />① 소규모 기업의 주식수익률이 대규모 기업의 주식수익률보다 지속적으로 높게 나타나는 효과를 말하며, 이는 소규모 주식을 보유할 때 부담하는 체계적위험에 대한 위험프리미엄보다 더 높은 수익을 얻어 소규모 주식에 투자하는 경우 비정상수익을 얻을 수 있다는 뜻이 된다.
            <br />② 효율적 시장론을 부정: 기업규모와 비정상수익률이 높은 상관관계가 있어 소규모 주식에 투자하는 경우 높은 수익을 얻을 수 있어 효율적 시장이 성립하지 않는다고 주장하였다.
            <br />③ 효율적 시장론자: <Fi>CAPM</Fi>에 기업규모에 대한 효과를 반영해야 한다고 주장하였다.
            <br />
            <br />
            <b>(3) 장부가치 대 시장가치 비율(book to market ratio)</b>
            <br />① 장부가치대 시장가치 비율이 높은 주식(저<Fi>PBR</Fi>주 또는 가치주)은 상대적으로 저평가되어 있거나 기대수익률에 영향을 주는 위험요인이 큰 주식임을 의미한다.
            <br />② 장부가치대 시장가치 비율이 낮은 주식(고<Fi>PBR</Fi>주 또는 성장주)은 상대적으로 고평가되어 있거나 위험요인이 작은 주식임을 의미한다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 행동재무학(behavioral finance)">
          <div style={F_P}>
            <b>(1) 정보처리의 오류</b>
            <br />① 투자자는 미래 발생가능한 사건이나 이와 관련된 수익률의 확률분포를 잘못 평가할 수 있다.
            <br />② {fy("예측오류")}(forecasting error): 사람들이 의사결정시 사전적인 믿음에 비해 최근의 경험에 높은 가중치를 두어 정보가 내포하고 있는 불확실성의 수준에 비해 지나치게 극단적인 예측을 하는 경향
            <br />③ {fy("과신")}(overconfidence): 자신의 믿음이나 예측의 부정확성을 과소평가하며, 자신의 능력을 과대평가하는 경향
            <br />④ {fy("보수주의 편의")}(conservative bias): 최근의 새로운 증거에 대해 자신의 신념을 새롭게 바꾸는 데 지나치게 느린 것을 의미
            <br />⑤ {fy("대표성")}(representative): 표본의 크기를 고려하지 않은 것으로 작은 규모의 표본으로 큰 표본과 동일하게 모집단에 대한 대표성을 가진다고 추론하는 것
            <br />
            <br />
            <b>(2) 행동학적 편의</b>
            <br />① 투자자는 제대로 된 정보를 가지고도 이를 활용하여 합리적인 의사결정을 하지 않을 수 있다.
            <br />② {fy("액자편향")}(framing): 투자안에 대한 설명방식에 따라 동일한 투자안에 대한 의사결정이 달라지는 것
            <br />③ {fy("고정관념")}(anchoring): 불확실한 결과를 예측할 때 초기 기준점에 집착하여 적절히 수정하지 못하는 오류
            <br />④ {fy("심리회계")}(mental accounting): 의사결정시 관련된 것을 통합하지 않고 분리하여 건별로 의사결정하는 것
            <br />⑤ {fy("후회기피")}: 좋지 않은 결과가 나타났을 때 그 결정이 관행을 벗어난 것일수록 더 많이 후회하는 현상
            <br />⑥ {fy("군중심리")}(herd behavior): 다수의 의견이 틀리지 않을 것이라는 믿음하에 대중적인 정보를 신뢰하고 개별적으로 수집한 정보를 무시하는 행동
            <br />⑦ {fy("전망이론")}(prospect theory): 현재 부의 수준에서 부가 증가하는 것인지(이득), 부가 감소하는 것인지(손실)에 따라 위험에 대한 태도가 달라지는 것
            <br />
            <br />
            <b>(3) 전망이론(prospect theory)</b>
            <br />① 확실성효과(certainty effect): 확실한 결과에 이례적으로 높은 가중치를 부여하는 현상
            <br />② 반사효과(reflection effect): 절대적인 금액은 동일한데 단지 이득인지 손실인지에 따라 사람들의 선택행위가 정반대로 나타나는 현상 ➡ 이득의 영역에서는 확실한 이익을 더 선호하는 위험회피적 성향을 보이는 반면에 손실의 영역에서는 확실한 손실을 더 기피하는 위험선호적 성향을 보인다. ➡ 손실회피현상(loss aversion)
            <br />③ 확률의 크기에 따라 위험에 대한 태도가 달라지는 효과
          </div>
          <div style={{ ...F_SCROLL, margin: "6px 0" }}>
            <table style={{ ...F_TBL, minWidth: 380 }}>
              <thead>
                <tr>
                  <th style={F_TH}></th>
                  <th style={F_TH}>낮은 확률</th>
                  <th style={F_TH}>중간 또는 높은 확률</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_LAB}>이득</td>
                  <td style={F_TDC}>위험선호적</td>
                  <td style={F_TDC}>위험회피적</td>
                </tr>
                <tr>
                  <td style={F_LAB}>손실</td>
                  <td style={F_TDC}>위험회피적</td>
                  <td style={F_TDC}>위험선호적</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={F_P}>④ 고립효과(isolation effect): 두 가지 중 하나를 선택하는 문제에 있어서 사람들은 두 문제의 공통적인 부분을 무시하고, 두 문제가 서로 다른 부분에만 초점을 맞추어 의사결정을 하는 것</div>
          <FFig title="• 그림 02  전통적인 효용함수와 전망이론의 효용함수" minWidth={540}>
            <FGRow>
              <FG title="(a) 전통적인 효용함수" w={250} h={180} xl="W" yl="U" ox={false} items={[{ t: "fn", f: (x) => 8.2 * (1 - Math.exp(-0.45 * x)), from: 0, to: 9.5, c: F_BL, w: 2 }, { t: "txt", x: 5.6, y: 8.9, s: "위험회피", c: F_BL, size: 10 }]} />
              <FG
                title="(b) 전망이론의 효용함수"
                w={250}
                h={180}
                xMin={-5}
                xM={5}
                yM={10}
                xl="ΔW"
                yl=""
                ox={false}
                items={[
                  { t: "line", pts: [[-5, 5], [5, 5]], c: "#5B6470" },
                  { t: "line", pts: [[0, 0.3], [0, 9.8]], c: "#5B6470" },
                  { t: "fn", f: (x) => (x >= 0 ? 5 + 4 * (1 - Math.exp(-1.1 * x)) : 5 - 4.4 * (1 - Math.exp(0.9 * x))), from: -4.5, to: 4.8, c: F_RD, w: 2 },
                  { t: "txt", x: 1.6, y: 9.6, s: "위험회피", c: F_RD, size: 10 },
                  { t: "txt", x: -4.6, y: 1.6, s: "위험선호", c: F_RD, size: 10 },
                  { t: "txt", x: 0.3, y: 9.6, s: "U", c: "#C7C2B4", size: 10 },
                ]}
              />
            </FGRow>
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(4) 차익거래의 현실적 제한사항들</b>
            <br />① 기본적위험(fundamental risk): 차익거래로 인해 시장가격이 즉각적으로 반응이 이루어지지 않아 자신의 투자기한 내에 시장가격이 내재가치 수준으로 올라가지 않는다면 차익거래를 통해 손실을 볼 수도 있다.
            <br />② 집행비용: 매도수수료나 공매 등의 거래비용이 위험으로 작용할 수 있다.
            <br />③ 모형위험: 평가모형에서 계산된 주가가 실제 적정한 수준이 아닐 가능성이 존재한다.
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fin10-emh" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 주식의 가치평가 ---------- */
const F10_BOX = { border: `2px solid ${HL_YELLOW}`, borderRadius: 4, display: "inline-block", padding: "2px 10px", margin: "2px 0" };
function Fin10StockContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const ke = k10("e");
  const d = (s) => (
    <Fi>
      d<sub>{s}</sub>
    </Fi>
  );
  const EPS = (s) => (
    <Fi>
      EPS<sub>{s}</sub>
    </Fi>
  );
  const P = (s) => (
    <Fi>
      P<sub>{s}</sub>
    </Fi>
  );
  const pw = (n) => (
    <>
      (1 + {ke})<sup>{n}</sup>
    </>
  );
  const g = <Fi>g</Fi>;
  const b = <Fi>b</Fi>;
  const ROE = <Fi>ROE</Fi>;
  const NPVGO = <Fi>NPVGO</Fi>;
  const tl = { textAlign: "center", fontSize: 12, padding: "4px 6px", ...F_MATH, fontStyle: "normal", whiteSpace: "nowrap" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F10_EYE} title={F10_TITLE("제2절 주식의 가치평가")} />

        <ContentBox accent={ACCENT} label="1. 배당평가모형">
          <div style={F_P}>
            ① 주식의 내재가치는 주식에서 발생하는 미래 현금유입액인 배당금과 주식 처분가격의 현재가치이다.
            <br />② {fy("배당평가모형")}: 주식 매수자의 보유기간과는 무관하게 주식을 계속 보유하여 지속적으로 배당만을 받는다는 가정하에 주식의 가치를 구하는 모형
            <br />③ 배당금은 주주에게 귀속되는 현금흐름이므로 현재가치를 구할 때 적용할 적절한 할인율은 {fy(<>주주의 요구수익률인 자기자본비용({ke})이 된다</>)}.
            <br />④ <Fi>n</Fi>시점에 처분시 주가
          </div>
          <div style={F_EQ}>
            • {P(0)} = <FFrac n={d(1)} d={pw(1)} /> + <FFrac n={d(2)} d={pw(2)} /> + ⋯ + <FFrac n={d("n")} d={pw(<Fi>n</Fi>)} /> + <FFrac n={P("n")} d={pw(<Fi>n</Fi>)} />
          </div>
          <div style={F_P}>⑤ 계속 보유시 주가</div>
          <div style={F_EQ}>
            • {P(0)} = <FFrac n={d(1)} d={pw(1)} /> + <FFrac n={d(2)} d={pw(2)} /> + ⋯ + <FFrac n={d("n")} d={pw(<Fi>n</Fi>)} /> + <FFrac n={d("n+1")} d={pw(<><Fi>n</Fi>+1</>)} /> + ⋯
          </div>
          <div style={F_P}>
            <b>(1) 무성장모형(zero growth model)</b>
            <br />① 매년 동일한 순이익이 발생할 때 이 순이익을 전액 배당하게 되면 기업은 새로운 투자활동을 위한 투자를 할 수 없으므로 성장할 수 없게 된다.
            <br />② 성장이 없는 경우 주식의 내재가치
          </div>
          <div style={F_EQ}>
            •{" "}
            <span style={F10_BOX}>
              {c10(F_RD, <>{P(0)} = <FFrac n={EPS(1)} d={ke} /> = <FFrac n={d(1)} d={ke} /></>)}
            </span>{" "}
            &nbsp;&nbsp;단, {EPS(1)} = {d(1)}, {ke} = <Fi>E</Fi>({R10("i")}) = {R10("f")} + {"{"}
            <Fi>E</Fi>({R10("m")}) − {R10("f")}
            {"}"}
            <Fi>β<sub>i</sub></Fi>
          </div>
          <div style={F_P}>③ 무성장 주식의 경우 <Fi>PER</Fi>는 회수기간의 의미가 있으며, {fy(<>할인율의 역수가 <Fi>PER</Fi>가 된다</>)}.</div>
          <div style={F_EQ}>
            •{" "}
            <span style={F10_BOX}>
              <FFrac n="1" d={ke} /> = <FFrac n={P(0)} d={EPS(1)} /> = <Fi>PER</Fi> = 회수기간
            </span>
          </div>
          <FFig title="• 그림 03  무성장 배당평가모형" minWidth={620}>
            <table style={{ ...F_TBL, tableLayout: "fixed" }}>
              <tbody>
                <tr>
                  {["0", "1", "2", "3", "4", ""].map((t, i) => (
                    <td key={i} style={{ ...tl, borderBottom: "1px solid #8A8F98" }}>
                      {t}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td style={tl}></td>
                  {[1, 2, 3, 4].map((n) => (
                    <td key={n} style={tl}>
                      <Fi>
                        NI<sub>{n}</sub>
                      </Fi>
                      <div style={{ color: F_OR }}>↓</div>
                      <Fi>
                        D<sub>{n}</sub>
                      </Fi>
                    </td>
                  ))}
                  <td style={tl}>
                    <Fi>
                      NI<sub>t</sub>/n = EPS<sub>t</sub>
                    </Fi>
                    <div style={{ color: F_OR, fontSize: 11 }}>➡ 유보없이 전액배당</div>
                    <Fi>
                      D<sub>t</sub>/n = d<sub>t</sub>
                    </Fi>
                  </td>
                </tr>
                <tr>
                  <td style={tl}>{P(0)} =</td>
                  {[1, 2, 3, 4].map((n) => (
                    <td key={n} style={tl}>
                      + <FFrac n={d(n)} d={pw(n)} />
                    </td>
                  ))}
                  <td style={tl}>+ ⋯</td>
                </tr>
              </tbody>
            </table>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", marginTop: 6 }}>
              {c10(F_RD, <>{P(0)} = <FFrac n={EPS(1)} d={ke} /> = <FFrac n={d(1)} d={ke} /></>)} &nbsp;&nbsp;단, {EPS(1)} = {d(1)}
            </div>
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(2) 고정성장률모형(constant growth model)</b>
            <br />① {fy("매년 동일한 순이익이 발생할 때 이 순이익의 일부를 유보하여 재투자")}하게 되면 추가투자수익을 얻을 수 있게 되어 기업은 성장할 수 있다.
            <br />② 매년 일정한 유보비율({b})로 순이익을 유보하여 동일한 재투자수익률({ROE}; return on equity)을 가지는 투자안에 재투자한다면 매년 순이익과 배당금이 성장하여 주식가치가 성장하게 된다.
            <br />③ 성장이 있는 경우 주식의 내재가치
          </div>
          <div style={F_EQ}>
            •{" "}
            <span style={F10_BOX}>
              {c10(F_RD, <>{P(0)} = <FFrac n={d(1)} d={<>{ke} − {g}</>} /></>)}
            </span>{" "}
            &nbsp;&nbsp;단, {d(1)} = {EPS(1)}(1 − {b}) = {d(0)}(1 + {g})
            <br />• {fy(<>순이익성장률 = 배당성장률({g}) = 유보비율({b}) × 재투자수익률({ROE})</>)}
          </div>
          <div style={F_P}>④ 일정한 성장률이 유지되는 주식의 경우 주가의 성장률은 배당성장률과 동일하여 주가상승으로 인한 자본이득률은 배당성장률과 동일하다.</div>
          <div style={F_EQ}>• 주식의 연간 보유수익률({ke}) = 자본이득률({g}) + 배당수익률</div>
          <FFig title="• 그림 04  고정성장 배당평가모형" minWidth={700}>
            <table style={{ ...F_TBL, tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th style={{ ...tl, width: 90 }}></th>
                  <th style={tl}><Fi>t</Fi> = 1</th>
                  <th style={tl}><Fi>t</Fi> = 2</th>
                  <th style={tl}><Fi>t</Fi> = 3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tl}>현재투자안</td>
                  <td style={{ ...tl, background: "rgba(230,200,70,0.18)" }}>{EPS(1)}</td>
                  <td style={{ ...tl, background: "rgba(230,200,70,0.18)" }}>{EPS(1)}</td>
                  <td style={{ ...tl, background: "rgba(230,200,70,0.18)" }}>{EPS(1)}</td>
                </tr>
                <tr>
                  <td style={tl}></td>
                  <td style={{ ...tl, color: F_BL }}>↓ × {b}</td>
                  <td style={{ ...tl, color: F_OR }}>× ({b} × {ROE}) = {g}</td>
                  <td style={tl}></td>
                </tr>
                <tr>
                  <td style={tl}>1기 투자안</td>
                  <td style={{ ...tl, color: F_BL }}>
                    −{EPS(1)} × {b} <span style={{ color: F_GR }}>── × {ROE} ⟶</span>
                  </td>
                  <td style={{ ...tl, color: F_GR, background: "rgba(230,200,70,0.18)" }}>
                    {EPS(1)} × {b} × {ROE}
                  </td>
                  <td style={{ ...tl, color: F_GR, background: "rgba(230,200,70,0.18)" }}>
                    {EPS(1)} × {b} × {ROE}
                  </td>
                </tr>
                <tr>
                  <td style={tl}></td>
                  <td style={tl}></td>
                  <td style={{ ...tl, color: F_BL }}>↓ × {b}</td>
                  <td style={{ ...tl, color: F_OR }}>× ({b} × {ROE}) = {g}</td>
                </tr>
                <tr>
                  <td style={tl}>2기 투자안</td>
                  <td style={tl}></td>
                  <td style={{ ...tl, color: F_BL }}>
                    −{"{"}
                    {EPS(1)} × (1 + {g}){"}"} × {b} <span style={{ color: F_GR }}>── × {ROE} ⟶</span>
                  </td>
                  <td style={{ ...tl, color: F_GR, background: "rgba(230,200,70,0.18)" }}>
                    {"{"}
                    {EPS(1)} × (1 + {g}){"}"} × {b} × {ROE}
                  </td>
                </tr>
                <tr>
                  <td style={tl}></td>
                  <td style={tl}></td>
                  <td style={tl}></td>
                  <td style={{ ...tl, color: F_BL }}>↓ × {b}</td>
                </tr>
                <tr>
                  <td style={tl}>3기 투자안</td>
                  <td style={tl}></td>
                  <td style={tl}></td>
                  <td style={{ ...tl, color: F_BL }}>
                    −{"{"}
                    {EPS(1)} × (1 + {g})<sup>2</sup>
                    {"}"} × {b}
                  </td>
                </tr>
                <tr>
                  <td style={{ ...tl, borderTop: "1px solid #8A8F98" }}>배 당 금</td>
                  <td style={{ ...tl, borderTop: "1px solid #8A8F98" }}>
                    {EPS(1)} × (1 − {b})
                  </td>
                  <td style={{ ...tl, borderTop: "1px solid #8A8F98" }}>
                    {"{"}
                    {EPS(1)} × (1 + {g}){"}"} × (1 − {b})
                  </td>
                  <td style={{ ...tl, borderTop: "1px solid #8A8F98" }}>
                    {"{"}
                    {EPS(1)} × (1 + {g})<sup>2</sup>
                    {"}"} × (1 − {b})
                  </td>
                </tr>
              </tbody>
            </table>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 성장기회평가모형">
          <div style={F_P}>
            ① {fy(<>성장기회의 순현재가치({NPVGO}: net present value of growth opportunity): 지금 투자된 것은 아니나 미래에 투자할 투자안에서 발생할 <Fi>NPV</Fi>의 현재가치의 합</>)}
            <br />② 주식의 내재가치는 미래성장기회가 없다고 가정할 때의 주가(무성장주가)에 성장기회의 순현재가치를 합한 것이다.
          </div>
          <div style={F_EQ}>• 주식의 내재가치 = 무성장주가 + {NPVGO}</div>
          <div style={F_EQ}>
            ③ {NPVGO} = Σ <Fi>PV</Fi>(주당<Fi>NPV<sub>t</sub></Fi>)
            <br />④ {NPVGO} = 주식가치 − 무성장주식가치
            <br />
            &nbsp;&nbsp;&nbsp;{c10(F_RD, <>{NPVGO} = <FFrac n={d(1)} d={<>{ke} − {g}</>} /> − <FFrac n={EPS(1)} d={ke} /></>)}
          </div>
          <div style={F_EQ}>
            ⑤ {ROE} &gt; {ke} ➡ {NPVGO} &gt; 0 ➡ 현재 주식의 내재가치 &gt; 무성장 주가
            <br />
            &nbsp;&nbsp;&nbsp;{ROE} = {ke} ➡ {NPVGO} = 0 ➡ 현재 주식의 내재가치 = 무성장 주가
            <br />
            &nbsp;&nbsp;&nbsp;{ROE} &lt; {ke} ➡ {NPVGO} &lt; 0 ➡ 현재 주식의 내재가치 &lt; 무성장 주가
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. PER와 PBR분석">
          <div style={F_P}>① 배당평가모형에 의한 현재주가를 이용하여 <Fi>PER</Fi>를 정리할 수 있다.</div>
          <div style={F_EQ}>
            •{" "}
            <span style={F10_BOX}>
              <Fi>PER</Fi> = <FFrac n={P(0)} d={EPS(1)} /> = <FFrac n={<FFrac n={<>{EPS(1)}(1 − {b})</>} d={<>{ke} − {g}</>} />} d={EPS(1)} /> = <FFrac n={<>1 − {b}</>} d={<>{ke} − {g}</>} />
            </span>
            <br />
            &nbsp;&nbsp;&nbsp;= <FFrac n={<><FFrac n={EPS(1)} d={ke} /> + {NPVGO}</>} d={EPS(1)} /> = <FFrac n="1" d={ke} /> + <FFrac n={NPVGO} d={EPS(1)} />
          </div>
          <div style={F_P}>
            &nbsp;&nbsp;➡ {fy(<>자기자본비용이 작을수록, 성장률이 클수록 <Fi>PER</Fi>가 상승한다. 그러나 유보율이 커진다고 하여 반드시 <Fi>PER</Fi>가 상승한다고는 할 수 없다.</>)}
            <br />② 배당평가모형에 의한 현재주가를 이용하여 <Fi>PBR</Fi>을 정리할 수 있다.
          </div>
          <div style={F_EQ}>
            •{" "}
            <span style={F10_BOX}>
              <Fi>PBR</Fi> = <FFrac n={P(0)} d={<Fi>BPS<sub>0</sub></Fi>} /> = <FFrac n={<FFrac n={<>{EPS(1)}(1 − {b})</>} d={<>{ke} − {g}</>} />} d={<FFrac n={EPS(1)} d={ROE} />} /> = <FFrac n={<>{ROE}(1 − {b})</>} d={<>{ke} − {g}</>} /> = <FFrac n={<>{ROE} − {ROE} × {b}</>} d={<>{ke} − {g}</>} /> = <FFrac n={<>{ROE} − {g}</>} d={<>{ke} − {g}</>} />
            </span>
            <br />
            &nbsp;&nbsp;∵ {ROE} = <FFrac n={<Fi>NI</Fi>} d={<Fi>S<sub>book</sub></Fi>} /> ➡ <FFrac n={<><Fi>NI</Fi> ÷ 주식수</>} d={<><Fi>S<sub>book</sub></Fi> ÷ 주식수</>} /> = <FFrac n={EPS(1)} d={<Fi>BPS<sub>0</sub></Fi>} /> = {ROE} ➡ <Fi>BPS<sub>0</sub></Fi> = <FFrac n={EPS(1)} d={ROE} />
            <br />• {fy(<><Fi>PBR</Fi> = {ROE} × <Fi>PER</Fi></>)}
          </div>
          <div style={F_EQ}>
            ③ {ROE} &gt; {ke} ➡ <Fi>PBR</Fi> &gt; 1 ➡ 현재주가 &gt; 주당순자산장부가
            <br />
            &nbsp;&nbsp;&nbsp;{ROE} = {ke} ➡ <Fi>PBR</Fi> = 1 ➡ 현재주가 = 주당순자산장부가
            <br />
            &nbsp;&nbsp;&nbsp;{ROE} &lt; {ke} ➡ <Fi>PBR</Fi> &lt; 1 ➡ 현재주가 &lt; 주당순자산장부가
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 신주인수권">
          <div style={F_P}>
            ① 신주인수권(stockholder's subscription right): 회사가 신주를 발행할 때 증자에 우선적으로 참여할 수 있는 권리. {fy("기존주주들이 주식취득시 당연히 가지는 권리로 자신의 지분비율에 비례하여 신주를 인수할 수 있는 권리")}
            <br />② {fy("권리부주가")}(right−on price): 신주인수권 행사직전 주가
            <br />③ {fy("권리락주가")}(ex−right price): 행사직후의 주가
          </div>
          <div style={F_EQ}>
            •{" "}
            <span style={F10_BOX}>
              권리락주가 = <FFrac n="증자 후 자기자본가치" d="증자 후 주식수" />
            </span>
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <FFrac n="증자 전 자기자본가치 + 주당발행가격 × 증자주식수" d="증자 전 주식수 + 증자주식수" />
          </div>
          <div style={F_P}>④ 신주인수권의 가치 = 권리부주가 − 권리락주가</div>
        </ContentBox>
        <NotesSection storageKey="notes-fin10-stock" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 채권 가치평가의 기초 ---------- */
function Fin10BondContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const B = (s) => (
    <Fi>
      B<sub>{s}</sub>
    </Fi>
  );
  const F = <Fi>F</Fi>;
  const R = <Fi>R</Fi>;
  const c = <Fi>c</Fi>;
  const T = <Fi>T</Fi>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F10_EYE} title={F10_TITLE(<>제3절 채권 가치평가의 기초 <FMe>ch.20</FMe></>)} />

        <ContentBox accent={ACCENT} label="1. 채권의 종류">
          <div style={F_P}>① 순수할인채권(무이표채): 이자의 지급 없이 만기에 액면금액만을 지급하는 채권</div>
          <div style={F_EQ}>
            • {B(0)} = <FFrac n={F} d={<>(1 + {R})<sup>{T}</sup></>} />
          </div>
          <div style={F_P}>
            ② 이자부채권(이표채): 만기 이전 일정한 기간동안의 액면이자({c}; coupon)를 지급하며, 만기에는 액면금액을 지급하는 일반적인 형태의 채권
            <br />
            &nbsp;&nbsp;❶ 고정금리채권: 매년 이자지급액이 이자율에 따라 변하지 않고 일정한 금액으로 정해진 채권
            <br />
            &nbsp;&nbsp;❷ 변동금리채권: 이자율에 따라 매년 이자지급액이 달라지는 채권
          </div>
          <div style={F_EQ}>
            ❸ {B(0)} = Σ<sub>t=1</sub>
            <sup>T</sup> <FFrac n={<Fi>c<sub>t</sub></Fi>} d={<>(1 + {R})<sup>t</sup></>} /> + <FFrac n={F} d={<>(1 + {R})<sup>{T}</sup></>} />
          </div>
          <div style={F_P}>
            &nbsp;&nbsp;❹ 할인발행채권: 시장이자율 &gt; 액면이자율 ➡ 채권가격 &lt; 액면금액
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;액면발행채권: 시장이자율 = 액면이자율 ➡ 채권가격 = 액면금액
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;할증발행채권: 시장이자율 &lt; 액면이자율 ➡ 채권가격 &gt; 액면금액
            <br />
            &nbsp;&nbsp;❺ 시장이자율의 변화가 없는 경우 만기에 가까워질수록 채권가격과 액면금액의 차이인 할증폭과 할인폭은 작아지며, 채권의 가치는 액면금액에 수렴한다.
            <br />
            &nbsp;&nbsp;❻ 액면금액으로 수렴할 때 채권의 가격변화율은 커진다.
            <br />③ 영구채권: 만기가 존재하지 않아 영구히 액면이자만을 지급하는 채권
          </div>
          <div style={F_EQ}>
            • {B(0)} = <FFrac n={c} d={R} /> &nbsp;&nbsp;&nbsp;단, {c} = 액면금액 × 액면이자율
          </div>
          <FFig title="• 그림 05  액면금액 수렴현상" minWidth={420}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <FG
                w={360}
                h={200}
                xl="만기(T)"
                yl=""
                xM={10}
                yM={10}
                ox={false}
                items={[
                  { t: "fn", f: (x) => 5 + 4 * Math.sqrt(Math.max(0, 1 - x / 8.6)), from: 0, to: 8.6, c: F_BL, w: 2 },
                  { t: "fn", f: (x) => 5 - 3.8 * Math.sqrt(Math.max(0, 1 - x / 8.6)), from: 0, to: 8.6, c: F_GR, w: 2 },
                  { t: "line", pts: [[0, 5], [8.6, 5]], c: F_RD, w: 2 },
                  { t: "txt", x: 0.3, y: 9.5, s: "할증발행채권", c: F_BL, size: 10 },
                  { t: "txt", x: 0.3, y: 5.5, s: "액면발행채권", c: F_RD, size: 10 },
                  { t: "txt", x: 0.3, y: 0.4, s: "할인발행채권", c: F_GR, size: 10 },
                  { t: "txt", x: 8.7, y: 5.5, s: "액면금액", c: "#C7C2B4", size: 10 },
                ]}
              />
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 이자지급기간 사이의 채권가격">
          <div style={F_P}>
            ① 순수채권가격(clean price): 특정 시점의 채권자체의 가치
            <br />② 현금가격(cash price 또는 dirty price): 실제 채권 매입시 지급해야 하는 가격
            <br />③ 발생이자(<Fi>AI</Fi>; accrual interest): 직전 이자지급시점에서부터 현재시점까지 발생한 이자
            <br />④ 현금가격 = 순수채권가격 + 발생이자 ➡ 순수채권가격 = 현금가격 − 발생이자
          </div>
          <div style={F_EQ}>
            • 현금가격 = <FFrac n={<>{c} + {B(1)}</>} d={<>(1 + {R} × <FFrac n={<Fi>n</Fi>} d="12" />)</>} /> = <FFrac n={<>{c} + <FFrac n={c} d={<>(1 + {R})</>} /> + <FFrac n={<>{c} + {F}</>} d={<>(1 + {R})<sup>2</sup></>} /></>} d={<>(1 + {R} × <FFrac n={<Fi>n</Fi>} d="12" />)</>} />
            <br />• 발생이자 = {c} × <FFrac n={<Fi>n</Fi>} d="12" />
          </div>
          <FFig title="• 그림 06  이자지급기간 사이의 채권가격" minWidth={520}>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", lineHeight: 2 }}>
              0 ── <span style={{ color: F_OR }}>←── <Fi>n</Fi> ──</span> 1 ──────── 2 ──────── 3
              <br />
              시점 1 : <span style={{ border: `1px solid ${F_GR}`, borderRadius: 6, padding: "0 6px" }}>{c} + {B(1)}</span> &nbsp;&nbsp;← <span style={{ border: `1px solid ${F_BL}`, borderRadius: 6, padding: "0 6px" }}>시점 2 : {c}, 시점 3 : {c} + {F}</span> 를 시점 1로 할인
              <br />
              <span style={{ color: F_BL }}>
                {B(1)} = <FFrac n={c} d={<>(1 + {R})<sup>1</sup></>} /> + <FFrac n={<>{c} + {F}</>} d={<>(1 + {R})<sup>2</sup></>} />
              </span>
              <br />
              <span style={{ color: F_GR }}>
                현금가격 = <FFrac n={<>{c} + {B(1)}</>} d={<>(1 + {R} × <FFrac n={<Fi>n</Fi>} d="12" />)</>} />
              </span>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 만기수익률과 기대수익률">
          <div style={F_P}>① 만기수익률(<Fi>YTM</Fi>; yield to maturity): 채권현금흐름의 현재가치를 채권가격과 일치시켜주는 이자율. 현재 채권을 매입하여 만기({T})까지 보유할 때 얻을 수 있는 평균수익률. 채권투자에 대한 내부수익률(<Fi>IRR</Fi>).</div>
          <div style={F_EQ}>
            • {B(0)} = Σ<sub>t=1</sub>
            <sup>T</sup> <FFrac n={<Fi>c<sub>t</sub></Fi>} d={<>(1 + <Fi>YTM</Fi>)<sup>t</sup></>} /> + <FFrac n={F} d={<>(1 + <Fi>YTM</Fi>)<sup>t</sup></>} />
          </div>
          <div style={F_P}>
            ② 만기수익률의 가정
            <br />
            &nbsp;&nbsp;❶ 채권을 만기까지 보유함
            <br />
            &nbsp;&nbsp;❷ 중도 이자수취액을 만기수익률로 재투자함
            <br />
            &nbsp;&nbsp;❸ 채무불이행이 발생하지 않음
            <br />③ 기대수익률: 채무불이행을 고려한 채권의 기대현금흐름을 할인할 할인율
          </div>
          <div style={F_EQ}>
            • {B(0)} = Σ<sub>t=1</sub>
            <sup>T</sup> <FFrac n={<><Fi>E</Fi>(<Fi>CF<sub>t</sub></Fi>)</>} d={<>{"{"}1 + <Fi>E</Fi>({R}){"}"}<sup>t</sup></>} />
          </div>
          <div style={F_P}>
            ④ 만기수익률을 이용하여 구한 채권의 현재가치와 기대수익률을 이용하여 구한 채권의 현재가치는 같다.
            <br />⑤ 만기수익률과 기대수익률은 채무불이행 위험프리미엄만큼 차이가 난다.
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fin10-bond" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 자본비용의 추정 ---------- */
function Fin10CostContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const kd = k10("d");
  const ke = k10("e");
  const kp = k10("p");
  const d = (s) => (
    <Fi>
      d<sub>{s}</sub>
    </Fi>
  );
  const P0 = (
    <Fi>
      P<sub>0</sub>
    </Fi>
  );
  const g = <Fi>g</Fi>;
  const f = <Fi>f</Fi>;
  const wv = { textDecoration: "underline wavy", textDecorationColor: CONNECTOR_COLOR };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F10_EYE} title={F10_TITLE("제4절 자본비용의 추정")} />
        <div style={{ ...F_P, marginBottom: 10 }}>
          <FMe>
            B/S &nbsp;
            <span style={{ display: "inline-grid", gridTemplateColumns: "auto auto", border: "0", verticalAlign: "middle" }}>
              <span style={{ borderRight: `1px solid ${CONNECTOR_COLOR}`, borderTop: `1px solid ${CONNECTOR_COLOR}`, padding: "2px 10px" }}>
                <Fi>V<sub>L</sub></Fi> &nbsp;<Fi>k<sub>0</sub><sup>L</sup></Fi>
              </span>
              <span style={{ borderTop: `1px solid ${CONNECTOR_COLOR}`, padding: "2px 10px" }}>
                <Fi>B</Fi> &nbsp;<Fi>k<sub>d</sub></Fi>
                <br />
                <Fi>S<sub>L</sub></Fi> &nbsp;<Fi>k<sub>e</sub><sup>L</sup></Fi>
              </span>
            </span>
          </FMe>
        </div>

        <ContentBox accent={ACCENT} label="자본비용(cost of capital)">
          <div style={F_P}>
            {fy("자본비용(cost of capital): 투자자의 입장에서 보면 투자자금에 대해 최소한으로 요구하는 요구수익률(minimum required rate of return)")}이자 투자자들의 기회비용이 되며, 기업입장에서 보면 투자를 채택하기 위한 최저필수수익률이자 장애율(hurdle rate) 또는 절사율(cut−off rate)이 된다. 따라서 {fy("자본비용은 기업이나 투자안으로부터 발생할 미래 기대현금흐름을 할인할 할인율로 사용")}된다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>1. 타인자본비용 <FMe>= 채권자요구수익률</FMe></>}>
          <div style={F_P}>
            ① {fy(<>타인자본비용 또는 부채비용({kd}; cost of debt): 부채로 조달된 자금에 대한 사용대가로 채권의 기대수익률</>)}
            <br />② 기업의 채무불이행 가능성이 거의 없다면 채권의 기대수익률과 만기수익률은 큰 차이가 없으므로 {fy("계속기업가정하에서 기업의 가치를 평가할 때 채권의 만기수익률을 타인자본비용으로 사용한다")}.
            <br />③ 무성장 부채사용기업의 영구부채 자금조달에 따른 세전 타인자본비용
          </div>
          <div style={F_EQ}>
            •{" "}
            <span style={F10_BOX}>
              <Fi>B<sub>0</sub></Fi> = <FFrac n={<Fi>I</Fi>} d={<Fi>YTM</Fi>} /> ➡ <Fi>YTM</Fi> = <FFrac n={<Fi>I</Fi>} d={<Fi>B<sub>0</sub></Fi>} /> ➡ {kd} = <Fi>YTM</Fi>
            </span>{" "}
            <FMe>└→ 만기수익률</FMe>
          </div>
          <div style={F_P}>④ 이자비용의 법인세 감소효과를 고려한 기업입장의 세후 타인자본비용</div>
          <div style={F_EQ}>• {fy(<>{kd}(1 − <Fi>t</Fi>)</>)}</div>
          <div style={F_P}>⑤ 타인자본비용은 액면이자율(coupon rate)이 아니라 만기수익률(시장이자율)이므로, 시장상황에 따라 채권가격이 변하면 타인자본비용도 변하게 된다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 우선주자본비용">
          <div style={F_P}>① 우선주자본비용({kp}; cost of preferred stock): 매년 고정적인 배당을 지급하는 우선주로 조달된 자금에 대한 사용대가</div>
          <div style={F_EQ}>
            • {kp} = <FFrac n={d("p")} d={<Fi>P<sub>p</sub></Fi>} /> = <FFrac n="우선주배당금" d="우선주발행가" />
          </div>
          <div style={F_P}>② 우선주 배당금은 순이익이 발생하면 보통주 배당보다 먼저 지급되고 고정적인 금액이라는 점에서 부채의 이자와 성격이 동일하나, 이자비용과 달리 비용처리가 되지 않아 절세효과는 발생하지 않는다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>3. 자기자본비용 <FMe>= 주주요구수익률</FMe></>}>
          <div style={F_P}>
            ① {fy(<>자기자본비용({ke}; cost of equity): 기업의 보통주주가 자금투자에 따른 대가로 요구하는 비용</>)}
            <br />
            <br />
            <b>(1) {fy("배당평가모형을 이용한 방법")}</b>
            <br />① {fy("배당평가모형하에 균형주가를 이용하여 균형자기자본비용을 계산할 수 있다")}.
          </div>
          <div style={F_EQ}>
            ❶ 무성장모형: {P0} = <FFrac n={d(1)} d={ke} /> ➡ {ke} = <FFrac n={d(1)} d={<span style={wv}>{P0}</span>} /> &nbsp;&nbsp;&nbsp;<FMe>{P0}이 균형주가라는 가정이 있어야 함.</FMe>
            <br />❷ 고정성장률모형: {P0} = <FFrac n={d(1)} d={<>{ke} − {g}</>} /> ➡ {ke} = <FFrac n={d(1)} d={<span style={wv}>{P0}</span>} /> + {g}
          </div>
          <div style={F_P}>
            ② {fy("기업에 남아있는 유보액 또한 주주의 재투자이기 때문에 유보액에 대한 자본비용 역시 자기자본비용과 동일하다")}.
            <br />③ 신주발행경비({f}; flotation cost)가 발생하는 경우
          </div>
          <div style={F_EQ}>
            ❶ 무성장모형: {P0} − {f} = <FFrac n={d(1)} d={ke} /> ➡ {ke} = <FFrac n={d(1)} d={<>{P0} − {f}</>} />
            <br />❷ 고정성장률모형: {P0} − {f} = <FFrac n={d(1)} d={<>{ke} − {g}</>} /> ➡ {ke} = <FFrac n={d(1)} d={<>{P0} − {f}</>} /> + {g}
          </div>
          <div style={F_P}>
            ④ 유보이익을 사용하는 경우 발행비용이 발생하지 않으므로, 유보이익에 대한 자본비용은 발행비용이 없는 경우의 자기자본비용이 된다.
            <br />
            <br />
            <b>(2) {fy(<><Fi>CAPM</Fi>을 이용한 방법</>)}</b>
            <br />① <Fi>CAPM</Fi>에 의한 주식의 기대수익률은 시장균형하에서 주주들의 투자에 대한 요구수익률이 되므로 기업의 입장에서는 자기자본조달에 따른 자기자본비용이 된다.
          </div>
          <div style={F_EQ}>
            • {fy(<>{ke} = <Fi>E</Fi>({R10("i")}) = {R10("f")} + {"{"}<Fi>E</Fi>({R10("m")}) − {R10("f")}{"}"}<Fi>β<sub>i</sub></Fi></>)}
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>4. 가중평균자본비용 <FMe>= 투자자요구수익률</FMe></>}>
          <div style={F_P}>① {fy(<>가중평균자본비용({k10("0")}; weighted average cost of capital): 기업이 조달한 총조달자금에 대한 자본비용</>)}. 자본조달방법에 의한 자본비용을 각각의 원천별 자본조달액이 차지하는 비율에 따라 가중평균한 값</div>
          <div style={F_EQ}>
            • <span style={{ color: CRITICAL_COLOR }}>★</span>
            <span style={F10_BOX}>
              {c10(
                F_RD,
                <>
                  <Fi>WACC</Fi> = <span style={{ border: `1px solid ${CRITICAL_COLOR}`, borderRadius: "50%", padding: "0 4px" }}>{k10("0")}</span> = {ke}<FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + <span style={{ textDecoration: "line-through", textDecorationColor: CRITICAL_COLOR, textDecorationThickness: 3, opacity: 0.55 }}>{kp}<FFrac n={<Fi>P</Fi>} d={<Fi>V<sub>L</sub></Fi>} /> +</span> {kd}(1 − <Fi>t</Fi>)<FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} />
                </>
              )}
            </span>
            <span style={{ color: CRITICAL_COLOR }}>★</span> &nbsp;&nbsp;단, <Fi>V<sub>L</sub></Fi> = <Fi>S<sub>L</sub></Fi> + <Fi>P</Fi> + <Fi>B</Fi>
            <div style={{ ...F_NOTE, fontStyle: "normal", whiteSpace: "normal" }}>※ 우선주 항({kp}·P/V<sub>L</sub>)은 손글씨로 빨갛게 지워져 있음 (교재 그대로 표시)</div>
          </div>
          <div style={F_P}>
            ② 가중평균자본비용 산출시 사용해야 하는 가중치 기준
            <br />
            &nbsp;&nbsp;❶ 시장가치 기준: 기업가치는 장부가치가 아닌 시장가치를 의미하므로 기업가치의 극대화라는 목표에 부합하기 위해서는 시장가치 기준의 가중치를 사용하는 것이 이론적으로 타당하다.
            <br />
            &nbsp;&nbsp;❷ 목표자본구조 기준: 현재의 기업가치를 구하기 위해서 미래 현금흐름을 할인하기 위한 가중평균자본비용을 계산할 때 현재의 시장가치보다는 미래에 장기적으로 유지할 시장가치비율을 이용하는 것이 이론적으로 타당하다.
            <br />
            &nbsp;&nbsp;❸ 장부가치 기준: 장부가치는 과거 역사적 가치일 뿐 현재의 실질적인 가치를 반영하지 못하므로 장부가치를 가중치로 사용하는 것은 이론적으로 타당하지 않으나 장부가치와 시장가치의 차이가 크지 않을 것으로 예상되는 경우 사용할 수도 있다.
            <br />③ {fy("가중평균자본비용 계산시 이론적으로는 목표자본구조, 시장가치, 장부가치 순으로 가중치를 사용하는 것이 타당하다")}.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 한계자본비용">
          <div style={F_P}>
            ① 한계자본비용(marginal cost of capital): 투자의사결정은 증분기준에 따르므로 자본비용 역시 이미 조달된 자본에 대한 비용이 아니라 신규 투자를 위해 새롭게 조달되는 자본의 자본비용을 할인율로 이용한다. 이를 증분기준의 자본비용이라 한다.
            <br />② 기업이 조달 규모와 관계없이 항상 동일한 비용으로 자금조달이 가능하다면 추가로 조달되는 자본의 자본비용도 기존 기업의 자본비용과 동일할 것이나, 현실적으로 자금조달 규모가 커질수록 자금조달에 따른 비용인 자본비용은 증가한다.
            <br />③ 최적 투자규모는 투자수익률이 한계자본비용과 같아지는 수준이 된다.
          </div>
          <FFig title="• 그림 07  최적투자규모의 결정" minWidth={420}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <FG
                w={360}
                h={200}
                xl="투자규모"
                yl="%"
                ox={false}
                items={[
                  { t: "fn", f: (x) => 2.2 + 0.09 * x * x, from: 0.8, to: 9.5, c: F_BL, w: 2 },
                  { t: "fn", f: (x) => 2.2 + 7.2 * Math.exp(-0.32 * (x - 0.8)), from: 0.8, to: 9.5, c: F_GR, w: 2 },
                  { t: "line", pts: [[4.9, 0], [4.9, 4.4]], c: F_RD, dash: true },
                  { t: "txt", x: 6.4, y: 9.6, s: "한계자본비용", c: F_BL, size: 10 },
                  { t: "txt", x: 7.2, y: 1.7, s: "투자수익률", c: F_GR, size: 10 },
                  { t: "txt", x: 3.6, y: 0.4, s: "최적투자규모", c: F_RD, size: 10 },
                ]}
              />
            </div>
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin10-cost" accent={ACCENT} />
      </div>
    </div>
  );
}


/* ===================================================
   재무관리 CH.11 자본구조이론의 기초 (강의노트 11-1 ~ 11-13, 교재 Chapter 7)
      =================================================== */
const F11_EYE = "재무관리 · CH.11 자본구조이론의 기초";
const F11_TITLE = (t) => <>{t}</>;
const c11 = (col, t) => <span style={{ color: col }}>{t}</span>;
const k11 = (s, L) => (
  <Fi>
    k
    <sub>{s}</sub>
    {L && <sup>{L}</sup>}
  </Fi>
);
const v11 = (s) => <Fi>{s}</Fi>;
const D11 = (s) => <Fi>Δ{s}</Fi>;
const t11 = { ...F_MATH, fontStyle: "normal", fontSize: 12.5, padding: "3px 8px", whiteSpace: "nowrap", textAlign: "center" };

/* ---------- 제1절 레버리지분석 ---------- */
function Fin11LevContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const EBIT = v11("EBIT");
  const EPS = v11("EPS");
  const NI = v11("NI");
  const dp = (
    <Fi>
      d<sub>p</sub>
    </Fi>
  );
  const row = (cells, opts = {}) => (
    <tr>
      {cells.map((c, i) => (
        <td key={i} style={{ ...t11, ...(opts.top ? { borderTop: "1px solid #5B6470" } : {}), ...(opts.st?.[i] || {}) }}>
          {c}
        </td>
      ))}
    </tr>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F11_EYE} title={F11_TITLE("제1절 레버리지분석")} />
        <div style={{ ...F_P, marginBottom: 10 }}>
          동일한 사업을 영위하는 기업이라고 하더라도 영업이익이나 순이익의 변동성은 고정비용의 수준에 따라 달라지므로 {fy(<>고정비용에 의한 이익의 변동성 크기를 측정할 때 레버리지도(degree of leverage)를 사용한다</>)}.
        </div>

        <ContentBox accent={ACCENT} label="1. 영업레버리지도">
          <div style={F_P}>① {fy(<>영업레버리지도(<Fi>DOL</Fi>; degree of operating leverage): 매출액이 1% 변동할 때 영업이익이 몇 배나 크게 변동하는지를 측정하는 측정치</>)}</div>
          <div style={F_EQ}>
            ② <Fi>DOL</Fi> = <FFrac n={c11(F_BL, "영업이익 변동률")} d={c11(F_BL, "매출액 변동률")} /> = <FFrac n={<>{D11("EBIT")}/{EBIT}</>} d={<>{D11("R")}/<Fi>R</Fi></>} />
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <FFrac n={c11(F_BL, <><Fi>R</Fi> − <Fi>VC</Fi></>)} d={c11(F_BL, <><Fi>R</Fi> − <Fi>VC</Fi> − <Fi>FC</Fi></>)} /> = <FFrac n={<Fi>CM</Fi>} d={<><Fi>CM</Fi> − <Fi>FC</Fi></>} /> = <FFrac n={c11(F_RD, <Fi>CM</Fi>)} d={c11(F_RD, EBIT)} />
          </div>
          <div style={F_P}>③ 영업고정비가 커질수록 <Fi>DOL</Fi>도 커져서 영업이익이 더 크게 변동한다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>2. {fy("재무레버리지도")}</>}>
          <div style={F_P}>① {fy(<>재무레버리지도(<Fi>DFL</Fi>; degree of financial leverage): 영업이익이 1% 변동할 때 순이익 또는 주당순이익이 몇 배나 크게 변동하는지를 측정하는 측정치</>)}</div>
          <div style={F_EQ}>
            ② <Fi>DFL</Fi> = <FFrac n={c11(F_BL, "순이익 변동률")} d={c11(F_BL, "영업이익 변동률")} /> = <FFrac n={<>{D11("NI")}/{NI}</>} d={<>{D11("EBIT")}/{EBIT}</>} /> = <FFrac n={<>{D11("EPS")}/{EPS}</>} d={<>{D11("EBIT")}/{EBIT}</>} />
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <FFrac n={EBIT} d={<>{EBIT} − <Fi>I</Fi></>} /> = <FFrac n={c11(F_RD, EBIT)} d={c11(F_RD, v11("EBT"))} />
          </div>
          <div style={F_P}>
            ③ 재무고정비인 이자비용이 커질수록 <Fi>DFL</Fi>도 커져서 순이익 또는 주당순이익도 더 크게 변동한다.
            <br />④ {fy(<>우선주 배당금({dp})이 존재하는 경우</>)} 이자비용과 더불어 우선주 배당금 또한 재무고정비용이 되므로 {fy("재무레버리지도는 좀더 크게 계산된다")}. 우선주 배당금을 고려하는 경우 세전 우선주 배당금을 이용하여 재무레버리지도를 계산해야 한다.
          </div>
          <div style={F_EQ}>
            • <Fi>DFL</Fi> = <FFrac n={EBIT} d={<>{EBIT} − <Fi>I</Fi> − <FFrac n={dp} d={<>(1 − <Fi>t</Fi>)</>} /></>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 결합레버리지도">
          <div style={F_P}>① {fy(<>결합레버리지도(<Fi>DCL</Fi>; degree of combined leverage): 매출액이 1% 변동할 때 순이익 또는 주당순이익이 몇 배나 크게 변동하는지를 측정하는 측정치</>)}</div>
          <div style={F_EQ}>
            ② <Fi>DCL</Fi> = <FFrac n={c11(F_BL, "순이익 변동률")} d={c11(F_BL, "매출액 변동률")} /> = <FFrac n={<>{D11("NI")}/{NI}</>} d={<>{D11("R")}/<Fi>R</Fi></>} /> = {c11(F_RD, <><Fi>DOL</Fi> × <Fi>DFL</Fi></>)}
          </div>
          <FFig title="• 사례 01  레버리지분석" minWidth={620}>
            <table style={{ ...F_TBL, tableLayout: "fixed" }}>
              <thead>
                <tr>
                  {["(n = 10)", "현재", "매출액 10% 증가", "", "매출액 10% 감소", ""].map((h, i) => (
                    <th key={i} style={{ ...t11, color: "#C7C2B4", fontWeight: 600 }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {row(["매 출 액", "1,000", "1,100", c11(F_RD, "+10%"), "900", c11(F_RD, "−10%")])}
                {row(["변 동 비", "(300)", "(330)", "", "(270)", ""])}
                {row(["공 헌 이 익", "700", "770", <>{c11(F_GR, "×1.4")} <FMe>(DOL)</FMe></>, "630", c11(F_GR, "×1.4")], { top: true })}
                {row(["고 정 비", "(200)", "(200)", c11(CONNECTOR_COLOR, "×3.5 ↓"), "(200)", c11(CONNECTOR_COLOR, "×3.5 ↓")])}
                {row(["영 업 이 익", "500", "570", c11(F_RD, "+14%"), "430", c11(F_RD, "−14%")], { top: true })}
                {row(["이 자 비 용", "(300)", "(300)", <>{c11(F_BL, "×2.5")} <FMe>(DFL)</FMe></>, "(300)", c11(F_BL, "×2.5")])}
                {row(["세전순이익", "200", "270", c11(F_RD, "+35%"), "130", c11(F_RD, "−35%")], { top: true })}
                {row(["법인세비용", "(40)", "(54)", "", "(26)", ""])}
                {row(["세후순이익", "160", "216", c11(F_RD, "+35%"), "104", c11(F_RD, "−35%")], { top: true })}
                {row(["주당순이익", "16", "21.6", "", "10.4", ""])}
              </tbody>
            </table>
            <div style={{ ...F_P, marginTop: 6 }}>
              <FMe>
                * <Fi>DOL</Fi> = <FFrac n={<Fi>CM</Fi>} d={EBIT} /> = <FFrac n="700" d="500" /> = 1.4
              </FMe>
              &nbsp;&nbsp;<span style={F_NOTE}>(보라 화살표 ×3.5 = 결합레버리지도 <Fi>DCL</Fi> = 1.4 × 2.5)</span>
            </div>
          </FFig>
        </ContentBox>


        <ContentBox accent={ACCENT} label="4. EBIT-EPS분석">
          <div style={F_P}>
            ① {fy(<>자본조달의 재무손익분기점</>)}(financial breakeven point): {fy(<><Fi>EPS</Fi>를 0으로 하는 <Fi>EBIT</Fi>수준</>)} ➡ <Fi>EBIT</Fi>가 이자비용과 동일할 때 세전순이익과 순이익이 0이 되므로 재무손익분기점은 영업이익이 이자비용과 같을 때가 된다.
            <br />② {fy("자본조달분기점")}(indifference point): {fy(<>서로 다른 자본조달의사결정에 있어서 동일한 <Fi>EPS</Fi>를 가져다주는 <Fi>EBIT</Fi>수준</>)} ➡ 자본조달분기점에서는 자본조달방법이 바뀌어도 <Fi>EPS</Fi>가 변하지 않는다.
          </div>
          <div style={F_EQ}>
            ③ {EPS} = <FFrac n={<>({EBIT} − <Fi>I</Fi>)(1 − <Fi>t</Fi>) − {dp}</>} d={<Fi>n</Fi>} /> &nbsp;&nbsp;&nbsp;<span style={F_NOTE}>단, <Fi>I</Fi>: 이자비용, {dp}: 우선주배당, <Fi>n</Fi>: 보통주식수</span>
            <br />④ {EPS} = <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span>(<FFrac n={<>1 − <Fi>t</Fi></>} d={<Fi>n</Fi>} />)</span><span style={{ fontSize: 10.5, color: "#8A8F98", fontStyle: "normal" }}>기울기</span></span> × {EBIT} − <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span>{"{"}<FFrac n={<><Fi>I</Fi>(1 − <Fi>t</Fi>) + {dp}</>} d={<Fi>n</Fi>} />{"}"}</span><span style={{ fontSize: 10.5, color: "#8A8F98", fontStyle: "normal" }}>y절편</span></span>
          </div>
          <div style={F_P}>
            ⑤ <Fi>EBIT</Fi>−<Fi>EPS</Fi>분석의 한계점
            <br />
            &nbsp;&nbsp;❶ <Fi>EPS</Fi>극대화를 기준으로 자금조달방안을 선택하므로 기업가치 극대화로 연결되지 않을 수 있다.
            <br />
            &nbsp;&nbsp;❷ 회계상 이익을 사용하므로 회계처리 방법의 선택에 따라 자본조달의사결정이 달라질 가능성이 존재한다.
            <br />
            &nbsp;&nbsp;❸ 단순히 <Fi>EPS</Fi>크기로만 의사결정을 하므로 재무위험을 무시한다.
          </div>
          <FFig title="• 그림 01  EBIT-EPS 분석" minWidth={420}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <FG
                w={380}
                h={220}
                xl="EBIT"
                yl="EPS"
                xM={10}
                yM={10}
                ox={false}
                items={[
                  { t: "area", pts: [[0, 0], [5, 0], [5, 0.9], [0, 0.9]], c: "rgba(111,168,199,0.15)" },
                  { t: "area", pts: [[5, 0], [9.5, 0], [9.5, 0.9], [5, 0.9]], c: "rgba(230,200,70,0.15)" },
                  { t: "line", pts: [[0, 0], [9.5, 7.6]], c: F_BL, w: 2 },
                  { t: "line", pts: [[2.6, 0], [7.4, 8.6]], c: F_GR, w: 2 },
                  { t: "line", pts: [[5, 0], [5, 4]], c: "#8A8F98", dash: true },
                  { t: "pt", x: 0, y: 0 },
                  { t: "pt", x: 2.6, y: 0 },
                  { t: "pt", x: 5, y: 4 },
                  { t: "txt", x: 7.6, y: 8.9, s: "부채사용시", c: F_GR, size: 10 },
                  { t: "txt", x: 6.4, y: 5.0, s: "부채를 사용하지 않는 경우", c: F_BL, size: 10 },
                  { t: "txt", x: 0.3, y: 0.3, s: "부채 사용이 불리한 구간", c: "#9FC3D9", size: 9.5 },
                  { t: "txt", x: 5.3, y: 0.3, s: "부채 사용이 유리한 구간", c: "#E3CF7A", size: 9.5 },
                  { t: "xt", x: 2.6, s: "재무손익분기점" },
                  { t: "xt", x: 5.6, s: "자본조달분기점" },
                ]}
              />
            </div>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin11-lev" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 레버리지와 위험 ---------- */
function Fin11RiskContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const box = (title, kids, foot, me) => (
    <div style={{ flex: "1 1 220px", textAlign: "center", fontSize: 12.5, color: "#C7C2B4" }}>
      {kids}
      <div style={{ borderTop: "1px solid #8A8F98", margin: "6px 18px 2px", paddingTop: 4 }}>{foot}</div>
      <div style={F_NOTE}>{title}</div>
      <div style={{ marginTop: 4 }}>
        <FMe>{me}</FMe>
      </div>
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F11_EYE} title={F11_TITLE("제2절 레버리지와 위험")} />
        <ContentBox accent={ACCENT} label="1. 영업위험">
          <div style={F_P}>
            ① {fy("영업위험(operating risk): 영업이익의 변동성")}
            <br />② 영업이익의 변동성에 영향을 미치는 요인은 기업이 속한 사업의 위험이 되며, 일반적으로 동일한 사업에 속한 기업의 주주는 동일한 영업위험을 부담한다고 가정한다.
          </div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 재무위험">
          <div style={F_P}>
            ① {fy("재무위험(financial risk): 기업이 부채를 사용하여 발생하는 고정재무비용으로 인해 주주가 추가로 부담하게 되는 위험")}
            <br />② 무부채기업(Unlevered firm)의 경우 재무레버리지가 없어서 영업이익의 변동률과 순이익의 변동률이 동일하므로 주주는 영업위험만 부담한다.
            <br />③ 부채기업(Levered firm)의 경우 이자비용으로 인하여 순이익의 변동률이 더 커지게 되므로 부채기업의 주주는 영업위험에 추가하여 재무위험도 부담한다.
          </div>
          <FFig title="• 그림 02  영업위험(BR)과 재무위험(FR)" minWidth={480}>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {box(
                "(a) 무부채기업의 주주",
                <>
                  <div>⟵ 영업이익 ⟶</div>
                  <div style={{ color: F_OR, margin: "6px 0" }}>↓</div>
                  <div>⟵ 순이익 ⟶</div>
                </>,
                c11(F_GR, "영업위험"),
                <>
                  <Fi>k<sub>e</sub><sup>U</sup></Fi> = <Fi>R<sub>f</sub></Fi> + <Fi>BRP</Fi>
                </>
              )}
              {box(
                "(b) 부채기업의 주주",
                <>
                  <div>⟵ 영업이익 ⟶</div>
                  <div style={{ color: F_RD, margin: "2px 0" }}>이자비용 ↓</div>
                  <div style={{ color: F_BL }}>⟵—— 순이익 ——⟶</div>
                </>,
                <>
                  {c11(F_GR, "영업위험")} + {c11(F_BL, "재무위험")}
                </>,
                <>
                  <Fi>k<sub>e</sub><sup>L</sup></Fi> = <Fi>R<sub>f</sub></Fi> + <Fi>BRP</Fi> + <Fi>FRP</Fi>
                </>
              )}
            </div>
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin11-risk" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 현금흐름의 분석 ---------- */
function Fin11CfContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const EBIT = v11("EBIT");
  const Dep = v11("Dep");
  const I = v11("I");
  const t = v11("t");
  const cfBox = (col, rows) => (
    <div style={{ border: `1px solid ${col}`, borderRadius: 8, padding: "6px 10px", margin: "8px 0" }}>
      <table style={{ ...F_TBL, tableLayout: "auto" }}>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} style={{ ...t11, textAlign: j === 0 ? "left" : "center" }}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F11_EYE} title={F11_TITLE("제3절 현금흐름의 분석")} />

        <ContentBox accent={ACCENT} label="1. 기업잉여현금흐름">
          <div style={F_P}>① 영업현금흐름(<Fi>OCF</Fi>; operating cash flow): 자금조달활동에 영향을 받지 않고, 기업의 정상적인 영업활동에서 발생하는 현금흐름</div>
          <div style={F_EQ}>
            {c11(F_RD, <>• <Fi>OCF</Fi> = {EBIT}(1 − {t}) + {Dep}</>)}
            <br />
            {c11(F_RD, <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>EBITDA</Fi>(1 − {t}) + {Dep} × {t}</>)}
          </div>
          <div style={F_P}>② 잉여현금흐름(<Fi>FCF</Fi>; free cash flow) 또는 기업잉여현금흐름(<Fi>FCFF</Fi>; free cash flow of the firm): 영업활동으로 인한 영업현금흐름에서 성장이나 유지를 위한 영업자산에 대한 투자를 차감하여 구한 현금흐름</div>
          <div style={F_EQ}>
            {c11(
              F_RD,
              <>
                • <Fi>FCFF</Fi> = <Fi>OCF</Fi> − 영업자산 재투자
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>OCF</Fi> − ({Dep} + {D11("OA")})
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>OCF</Fi> − ({Dep} + {D11("FA")} + {D11("NWC")})
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>OCF</Fi> − (자본적지출 + 추가순운전자본)
              </>
            )}
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 기업잉여현금흐름의 배분">
          <div style={F_P}>기업잉여현금흐름은 주주에게 귀속되는 주주잉여현금흐름(<Fi>FCFE</Fi>; free cash flow to equity)과 채권자에게 귀속되는 현금흐름으로 구분된다.</div>
          <div style={F_EQ}>• {fy(c11(F_BL, <><Fi>FCFF</Fi> = 세후 채권자 현금흐름 + 주주잉여현금흐름(<Fi>FCFE</Fi>)</>))}</div>
          <div style={F_P}>
            <b>(1) 세후 채권자 현금흐름</b>
            <br />① 기업은 기업잉여현금으로 채권자에게 투자에 대한 대가로 이자를 지급한다.
            <br />② {fy("기업은 이자지급을 통해 법인세 절감효과를 얻으므로 실제 기업이 지급하는 이자금액은 법인세 절감효과를 고려한 세후이자액이 된다")}.
            <br />③ 기업은 잉여자금으로 차입액을 상환하기도 하며, 재투자액이 부족한 경우에는 추가로 차입하기도 한다.
            <br />④ {fy(c11(F_RD, <>세후 채권자 현금흐름 = {I}(1 − {t}) − {D11("B")}</>))}
            <br />
            &nbsp;&nbsp;• {D11("B")} = 기말타인자본 − 기초타인자본 = 차입액 − 상환액
            <br />
            <br />
            <b>(2) 주주잉여현금흐름</b>
            <br />① {fy(<>주주는 채권자보다 지분청구권의 순위가 낮은 잔여지분권자이므로 주주잉여현금흐름(<Fi>FCFE</Fi>)은 기업잉여현금흐름(<Fi>FCFF</Fi>) 중 채권자에게 지급되고 난 나머지 현금흐름이 된다</>)}.
          </div>
          <div style={F_EQ}>
            ② {c11(F_RD, <Fi>FCFE</Fi>)} = 기업잉여현금흐름(<Fi>FCFF</Fi>) − 세후 채권자 현금흐름
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= {"{"}
            {EBIT}(1 − {t}) + {Dep} − ({Dep} + {D11("OA")}){"}"} − {"{"}
            {I}(1 − {t}) − {D11("B")}
            {"}"}
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= {EBIT}(1 − {t}) − {I}(1 − {t}) − ({D11("OA")} − {D11("B")})
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{fy(c11(F_RD, <>= ({EBIT} − {I})(1 − {t}) − {D11("S")} = <Fi>NI</Fi> − {D11("S")}</>))}
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 배당액 − 유상증자액 + 자사주매입액
            <br />• {D11("S")} = 기말자기자본 − 기초자기자본 = 유보액 + 유상증자 − 자사주매입
          </div>
          <FFig title="• 그림 03  기업잉여현금흐름(FCFF)의 배분" minWidth={640}>
            {cfBox(F_OR, [
              [<><Fi>FCFF</Fi> = 영업현금흐름</>, "− (", "영업자산 재투자", ")"],
              [c11(F_RD, <>= {EBIT}(1 − {t}) + {Dep}</>), "− (", <>{Dep} + {D11("영업자산")}</>, ")"],
              [c11(F_RD, <>= <Fi>EBITDA</Fi>(1 − {t}) + {Dep} × {t}</>), "− (", <>{c11(F_RD, Dep)} + {c11(F_RD, D11("고정자산"))} + {c11(F_RD, D11("순운전자본"))}</>, ")"],
              [<>= <Fi>NI</Fi> + {Dep} + {I}(1 − {t})</>, "− (", "자본적 지출 + 추가순운전자본", ")"],
            ])}
            {cfBox(F_GR, [
              [<>채권자<Fi>CF</Fi> = {I}(1 − {t})</>, "− (", "채권자 투자액", ")"],
              [c11(F_RD, <>= {I}(1 − {t})</>), "− (", c11(F_RD, D11("타인자본")), ")"],
              [<>= {I}(1 − {t})</>, "− (", "차입액 − 상환액", ")"],
            ])}
            {cfBox(F_BL, [
              [<><Fi>FCFE</Fi> = {EBIT}(1 − {t}) + {Dep} − {I}(1 − {t})</>, "− (", "영업자산 재투자 − 채권자 투자액", ")"],
              [c11(F_RD, <>= ({EBIT} − {I})(1 − {t}) + {Dep}</>), "− (", c11(F_RD, <>{D11("자기자본")} + {Dep}</>), ")"],
              [<>= <Fi>NI</Fi></>, "− (", "유보액 + 유상증자액 − 자사주매입액", ")"],
              ["= 배당액", "− (", "유상증자액 − 자사주매입액", ")"],
            ])}
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 조달자본현금흐름">
          <div style={F_P}>
            ① {fy(<>조달자본현금흐름(<Fi>CCF</Fi>: capital cash flow): 투자자들에게 배분된 현금흐름을 합하여 측정한 기업의 현금흐름</>)}
            <br />② 기업이 영업의 결과로 벌어들인 현금흐름은 투자자에게 각각 나뉘어져 귀속되는데, 투자자에게 귀속되는 현금흐름을 합하면 기업이 벌어들인 현금흐름을 구할 수 있다는 논리에서 출발한 현금흐름 측정치이다. 두 현금흐름은 채권자의 현금흐름을 측정하는 입장에 따라 차이가 발생한다.
            <br />③ {fy("채권자의 현금흐름 중 이자는 채권자입장에서는 법인세와 관계없이 이자 전액을 받지만 기업의 입장에서는 이자비용의 법인세 절세효과로 실질적으로 세후 이자만 지급하게 된다")}.
          </div>
          <div style={F_EQ}>
            • 기업입장: 세후 채권자 현금흐름 = {I}(1 − {t}) − {D11("B")}
            <br />
            &nbsp;&nbsp;채권자입장: 세전 채권자 현금흐름 = {I} − {D11("B")}
          </div>
          <div style={F_P}>④ 세후 채권자 현금흐름과 세전 채권자 현금흐름의 차이는 {I} × {t}로 이자비용 절세효과만큼의 차이가 있다.</div>
          <div style={F_EQ}>• {fy(<>세전 채권자 현금흐름 = 세후 채권자 현금흐름 + {c11(F_RD, <>{I} × {t}</>)}</>)}</div>
          <div style={F_P}>⑤ 주주는 기업으로부터 법인세를 차감한 순이익을 지급받으므로 채권자 현금흐름과는 달리 주주의 입장과 기업의 입장에서의 현금흐름에 차이가 없다.</div>
          <div style={F_EQ}>
            ⑥ {c11(F_RD, <Fi>CCF</Fi>)} = ({I} − {D11("B")}) + ({EBIT} − {I})(1 − {t}) + {Dep} − ({D11("S")} + {Dep})
            <br />
            <FMe>이자비용 절세효과가 포함된 현금흐름</FMe> = {EBIT}(1 − {t}) + {Dep} − ({Dep} + <span style={{ textDecoration: "underline wavy", textDecorationColor: "#8A8F98" }}>{D11("S")} + {D11("B")}</span>) + {I} − {I}(1 − {t})
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={F_NOTE}>{D11("OA")}</span>
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{c11(F_RD, <>= <Fi>FCFF</Fi> + {I} × {t}</>)}
          </div>
          <FFig title="• 그림 04  기업잉여현금흐름과 조달자본현금흐름" minWidth={640}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 70, flex: "0 0 70px" }}>
                <FMe>기업입장에서 바라봄</FMe>
              </div>
              <div style={{ flex: 1 }}>
                {cfBox("#5B6470", [
                  [c11(F_RD, <><Fi>FCFF</Fi> = {EBIT}(1 − {t}) + {Dep}</>), "− (", <>{Dep} + {D11("고정자산")} + {D11("순운전자본")}</>, ")"],
                  [c11(F_GR, <>채권자 <Fi>CF</Fi> = {I}(1 − {t})</>), "− (", c11(F_GR, D11("타인자본")), ")"],
                  [c11(F_BL, <><Fi>FCFE</Fi> = ({EBIT} − {I})(1 − {t}) + {Dep}</>), "− (", c11(F_BL, <>{D11("자기자본")} + {Dep}</>), ")"],
                ])}
                <div style={{ ...F_NOTE, textAlign: "center" }}>(a) 기업잉여현금흐름</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 70, flex: "0 0 70px" }}>
                <FMe>채권자입장에서 바라봄</FMe>
              </div>
              <div style={{ flex: 1 }}>
                {cfBox("#5B6470", [
                  [<>{c11(F_RD, <><Fi>CCF</Fi> = {EBIT}(1 − {t}) + {Dep} + <Fi>It</Fi></>)}</>, "− (", <>{Dep} + {D11("고정자산")} + {D11("순운전자본")}</>, ")"],
                  [c11(F_GR, <>채권자 <Fi>CF</Fi> = {I}</>), "− (", c11(F_GR, D11("타인자본")), ")"],
                  [c11(F_BL, <><Fi>FCFE</Fi> = ({EBIT} − {I})(1 − {t}) + {Dep}</>), "− (", c11(F_BL, <>{D11("자기자본")} + {Dep}</>), ")"],
                ])}
                <div style={{ ...F_NOTE, textAlign: "center" }}>(b) 조달자본현금흐름</div>
              </div>
            </div>
            <div style={{ textAlign: "center", margin: "10px 0 4px", ...F_MATH, fontStyle: "normal" }}>
              <span style={{ border: "1px solid #8A8F98", borderRadius: 6, padding: "3px 14px" }}>기업</span> &nbsp;──{" "}
              <span style={{ fontSize: 12 }}>
                −{I} + {c11(F_RD, <Fi>It</Fi>)} = −{I}(1 − {t})
              </span>{" "}
              ──▶ &nbsp;<span style={{ border: "1px solid #8A8F98", borderRadius: 6, padding: "3px 14px" }}>채권자</span>
              <div style={F_NOTE}>(c) 채권자 현금흐름</div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>4. 현금흐름과 기업가치 &nbsp;<FMe>기업가치 = 현금흐름 / 자본비용</FMe></>}>
          <div style={F_P}>
            <b>(1) 법인세가 없는 경우</b> <FMe>시험 X</FMe>
            <br />① 기업가치는 자기자본가치와 부채가치의 합계액이다.
            <br />② 기업잉여현금흐름은 주주와 채권자에게 귀속되는 현금흐름의 합계액이다.
            <br />③ 할인율은 자기자본비용과 타인자본비용을 가중평균한다.
            <br />④ 기업가치는 기업잉여현금흐름을 가중평균자본비용으로 할인하여 구할 수 있다.
          </div>
          <div style={F_EQ}>
            • <Fi>V<sub>L</sub></Fi> = <Fi>S<sub>L</sub></Fi> + <Fi>B</Fi> = <FFrac n={<>{EBIT} − {I}</>} d={k11("e", "L")} /> + <FFrac n={I} d={k11("d")} /> = <FFrac n={<>({EBIT} − {I}) + {I}</>} d={<>{k11("e", "L")}<FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + {k11("d")}<FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} /></>} /> = <FFrac n={EBIT} d={k11("0", "L")} /> &nbsp;&nbsp;<span style={F_NOTE}>(무성장 현금흐름 가정시)</span>
            <br />
            <FMe>
              <Fi>V<sub>L</sub></Fi> = <FFrac n={<Fi>FCFF</Fi>} d={k11("0", "L")} /> = <FFrac n={EBIT} d={k11("0", "L")} /> = <Fi>S<sub>L</sub></Fi> + <Fi>B</Fi> &nbsp;&nbsp;&nbsp; {k11("0", "L")} = {k11("e", "L")}<FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + {k11("d")}<FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} />
            </FMe>
          </div>
          <div style={F_P}>
            <b>(2) 법인세가 존재하는 경우</b>
            <br />① 법인세가 존재하면 영업이익 중 법인세가 사외로 유출되기 때문에 기업가치가 감소하지만 {fy("부채를 사용하는 기업의 경우 이자비용이 유출되는 법인세를 줄이는 효과가 있어 이자비용 절세효과로 인해서 기업가치가 상승하는 효과도 있다")}.
            <br />② 이자비용 절세효과로 기업가치가 상승하는 효과를 {fy("가중평균자본비용에 반영")}하여 기업의 가치를 구할 수 있다.
          </div>
          <div style={F_EQ}>
            • <Fi>V<sub>L</sub></Fi> = <FFrac n={<Fi>FCFF</Fi>} d={c11(F_RD, <>{k11("e", "L")}<FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + {fb(<>{k11("d")}(1 − {t})<FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} /></>)}</>)} /> = <FFrac n={<Fi>FCFF</Fi>} d={<Fi>WACC</Fi>} />
            <br />
            &nbsp;&nbsp;➡ 세후 타인자본비용을 사용하여 가중평균 자본비용 계산
          </div>
          <div style={F_P}>③ 이자비용 절세효과로 기업가치가 상승하는 효과를 {fy("기업잉여현금흐름에 이자비용 절세효과를 가산하는 조달자본현금흐름을 이용")}하여 기업의 가치를 구할 수 있다.</div>
          <div style={F_EQ}>
            • <Fi>V<sub>L</sub></Fi> = <FFrac n={c11(F_RD, <><Fi>FCFF</Fi> + {fb(<Fi>It</Fi>)}</>)} d={<>{k11("e", "L")}<FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + {fb(<>{k11("d")}<FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} /></>)}</>} /> = <FFrac n={<Fi>CCF</Fi>} d={<>세전 <Fi>WACC</Fi></>} />
            <br />
            &nbsp;&nbsp;➡ 세전 타인자본비용을 사용하여 가중평균 자본비용 계산
          </div>
          <div style={F_P}>④ 자기자본가치는 주주의 현금흐름을 자기자본비용으로 할인하여 구할 수 있다.</div>
          <div style={F_EQ}>
            • <Fi>S<sub>L</sub></Fi> = <FFrac n={<>({EBIT} − {I})(1 − {t})</>} d={k11("e", "L")} /> = <FFrac n={<>주주<Fi>CF</Fi></>} d={k11("e", "L")} /> &nbsp;&nbsp;<span style={F_NOTE}>(무성장 현금흐름 가정시)</span>
          </div>
          <div style={F_P}>⑤ 부채가치는 채권자의 현금흐름을 타인자본비용으로 할인하여 구할 수 있다.</div>
          <div style={F_EQ}>
            • <Fi>B</Fi> = <FFrac n={I} d={k11("d")} /> = <FFrac n={<>채권자<Fi>CF</Fi></>} d={k11("d")} /> &nbsp;&nbsp;<span style={F_NOTE}>(무성장 현금흐름 가정시)</span>
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fin11-cf" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 자본구조이론의 기초 ---------- */
function Fin11TheoryContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const tc = { ...F_TDC, fontSize: 12.5, padding: "4px 8px" };
  const flow = (a, l1, m, l2, z) => (
    <div style={{ ...F_MATH, fontStyle: "normal", fontSize: 12.5, whiteSpace: "nowrap", margin: "4px 0" }}>
      <Fi>{a}</Fi> <span style={{ color: F_OR }}>—{l1}→</span> <Fi>{m}</Fi> <span style={{ color: F_OR }}>—{l2}→</span> <Fi>{z}</Fi>
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F11_EYE} title={F11_TITLE("제4절 자본구조이론의 기초")} />

        <ContentBox accent={ACCENT} label="1. 자본구조이론의 의의">
          <div style={F_P}>
            ① 기업가치를 극대화시키기 위해서는 영업이익을 증가시키거나 가중평균자본비용을 감소시켜야 한다. {fy("자본구조이론에서는 자본구조의 변경을 통해서 기업가치를 증가시킬 수 있는가에 초점을 맞추고 있으므로 기업잉여현금흐름은 무성장 영구현금흐름을 가정하")}는 것이 일반적이다. <FMe><Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</FMe>
            <br />② 자본구조를 변경하면 자기자본비용과 타인자본비용의 가중치가 달라져 가중평균자본비용이 변할 수 있으며, 만약 가중평균자본비용이 감소한다면 기업가치가 증가한다.
          </div>
          <div style={F_EQ}>
            • <Fi>V<sub>0</sub></Fi>
            {c11(F_RD, "↑")} = <FFrac n={<Fi>FCFF</Fi>} d={<>{k11("0", "L")}{c11(F_RD, "↓")}</>} /> &nbsp;&nbsp;&nbsp;단, {k11("0", "L")} = {k11("e", "L")}<FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + {k11("d")}(1 − <Fi>t</Fi>)<FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} />
          </div>
          <div style={F_P}>
            <b>(1) 부채사용의 유리한 점</b>
            <br />① 채권자는 주주에 비해 기업자산에 대한 우선권이 있으므로 위험부담이 작아 타인자본비용은 자기자본비용보다 작다.
            <br />② {fy("타인자본비용 저렴효과")}: 부채를 사용할수록 상대적으로 저렴한 타인자본비용의 비율이 높아져 가중평균자본비용이 감소하는 효과
            <br />③ {fy("이자비용 절세효과")}: 법인세가 존재하는 경우 이자비용에 따른 법인세 감소효과를 고려한 세후 타인자본비용으로 인해 가중평균자본비용이 감소하는 효과
            <br />④ 타인자본비용 저렴효과와 이자비용 절세효과로 인해 가중평균자본비용이 감소하여 기업의 가치는 증가한다.
            <br />
            <br />
            <b>(2) 부채사용의 불리한 점</b>
            <br />① 부채사용기업의 주주는 무부채기업의 주주가 부담하는 {fy("영업위험에 추가로 재무위험도 부담하게 되므로 자기자본비용이 증가")}하게 됨에 따라 가중평균자본비용이 증가하여 기업가치는 감소하게 된다.
            <br />② 일정수준 이상 사용하면 채무불이행 가능성이 커져 파산시 발생하는 파산비용의 증가로 인해서 기업가치는 감소할 수 있다.
            <br />
            <br />
            <b>(3) 부채사용과 기업가치</b>
            <br />① {fy("상충관계(trade-off relationship): 부채사용이 기업가치에 유리한 점과 불리한 점이 동시에 존재하는 것")}
            <br />② 부채사용의 유리한 점이 더 크다면 부채를 증가시킬수록 기업가치가 증가하며, 부채사용의 불리한 점이 더 크다면 부채를 감소시킬수록 기업가치가 증가한다.
          </div>
          <FFig title="• 그림 05  부채사용효과" minWidth={560}>
            <div style={{ textAlign: "center", fontSize: 12.5, color: "#C7C2B4" }}>
              <span style={{ border: "1px solid #6B9E5A", borderRadius: 6, padding: "3px 18px" }}>부 채 사 용</span>
              <div style={{ display: "flex", gap: 14, marginTop: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ border: `1px solid ${F_BL}`, borderRadius: 6, padding: 8, background: "rgba(111,168,199,0.08)" }}>
                    타인자본비용의 저렴효과
                    <br />({k11("d")} &lt; {k11("e")})
                    <br />이자비용의 절세효과
                    <br />({k11("d")}(1 − <Fi>t</Fi>))
                  </div>
                  <div style={{ color: F_BL }}>↓</div>
                  <div style={{ border: `1px solid ${F_BL}`, borderRadius: 6, padding: 6, background: "rgba(111,168,199,0.08)" }}>
                    <Fi>WACC</Fi> 감소
                    <br />➡ 기업가치 증가
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ border: `1px solid ${F_OR}`, borderRadius: 6, padding: 8, background: "rgba(224,160,80,0.08)" }}>
                    재무위험의 증가
                    <br />({k11("e")} 증가)
                    <br />기대파산비용의 증가
                    <br />&nbsp;
                  </div>
                  <div style={{ color: F_OR }}>↓</div>
                  <div style={{ border: `1px solid ${F_OR}`, borderRadius: 6, padding: 6, background: "rgba(224,160,80,0.08)" }}>
                    <Fi>WACC</Fi> 증가
                    <br />➡ 기업가치 감소
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 12, flexWrap: "wrap" }}>
              <table style={{ ...F_TBL, width: "auto" }}>
                <thead>
                  <tr>
                    <th style={F_TH} colSpan={2}></th>
                    <th style={F_TH}>유리한 효과<br />(저렴효과)</th>
                    <th style={F_TH}></th>
                    <th style={F_TH}>불리한 효과<br />(재무위험)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={tc} colSpan={2}><Fi>NI</Fi>접근</td>
                    <td style={tc}>고려함</td>
                    <td style={{ ...tc, color: F_RD }}>&gt;</td>
                    <td style={tc}>고려안함</td>
                  </tr>
                  <tr>
                    <td style={tc} colSpan={2}><Fi>NOI</Fi>접근</td>
                    <td style={tc}>고려함</td>
                    <td style={{ ...tc, color: F_RD }}>=</td>
                    <td style={tc}>고려함</td>
                  </tr>
                  <tr>
                    <td style={tc} rowSpan={3}>전통적<br />접근</td>
                    <td style={tc}>부채 小</td>
                    <td style={tc}>이자율 낮음</td>
                    <td style={{ ...tc, color: F_RD }}>&gt;</td>
                    <td style={tc}>재무위험 小</td>
                  </tr>
                  <tr>
                    <td style={tc}>적정부채</td>
                    <td style={tc}>이자율 중간</td>
                    <td style={{ ...tc, color: F_RD }}>=</td>
                    <td style={tc}>재무위험 中</td>
                  </tr>
                  <tr>
                    <td style={tc}>부채 大</td>
                    <td style={tc}>이자율 높음</td>
                    <td style={{ ...tc, color: F_RD }}>&lt;</td>
                    <td style={tc}>재무위험 大</td>
                  </tr>
                </tbody>
              </table>
              <div>
                {flow("NI", <> {k11("e")} 할인 </>, "S", " +B ", "V")}
                {flow("EBIT", <> {k11("0")} 할인 </>, "V", " −B ", "S")}
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. MM 이전의 자본구조이론">
          <div style={F_P}>
            <b>(1) 순이익 접근법</b>(net income approach)
            <br />① 자기자본비용과 타인자본비용이 부채사용효과와 무관하다고 가정하여 부채를 많이 사용할수록 타인자본비용 저렴효과로 가중평균자본비용은 감소하여 기업가치를 증가시킬 수 있다고 주장한다.
            <br />② 부채사용에 따른 불리한 효과를 고려하지 않았다.
            <br />③ 자기자본비용이 부채비율과 관계없이 일정하므로 주주가 받게 되는 순이익을 자기자본비용으로 할인하여 자기자본가치를 구한 후 부채가치를 더해서 기업가치를 구한다.
            <br />
            &nbsp;&nbsp;• <Fi>S</Fi> + <Fi>B</Fi> = <Fi>V</Fi>
          </div>
          <FFig title="• 그림 06  순이익(NI) 접근법" minWidth={520}>
            <FGRow>
              <FG w={240} h={170} xl="B/V" yl="자본비용" ox={false} items={[
                { t: "line", pts: [[0, 7], [8.5, 7]], c: F_BL, label: "ke" },
                { t: "line", pts: [[0, 7], [8.5, 4.4]], c: F_RD, label: "k0" },
                { t: "line", pts: [[0, 3.6], [8.5, 3.6]], c: F_GR },
                { t: "txt", x: 8.7, y: 3.0, s: "kd", c: F_GR, size: 10 },
              ]} />
              <FG w={240} h={170} xl="B/V" yl="기업가치" ox={false} items={[
                { t: "line", pts: [[0, 4], [8.5, 8.4]], c: F_RD, label: "VL" },
                { t: "txt", x: 0.2, y: 3.2, s: "VU", c: "#C7C2B4", size: 10 },
              ]} />
            </FGRow>
          </FFig>
          <div style={F_P}>
            <b>(2) 순영업이익 접근법</b>(net operating income approach)
            <br />① 부채를 많이 사용하는 경우 타인자본비용 저렴효과를 재무위험 증가로 인한 자기자본비용 증가효과가 완전히 상쇄한다. 따라서 가중평균자본비용은 부채비율과 관계없이 일정하므로 부채비율을 조정하여 기업가치를 변화시킬 수 없다고 주장한다.
            <br />② 부채비율과 관계없이 타인자본비용이 일정함을 가정하여 부채비율 증가에 따른 채무불이행 위험의 증가를 고려하지 않았다.
            <br />③ 가중평균자본비용이 부채비율과 관계없이 일정하므로 순영업이익(<Fi>EBIT</Fi>)을 가중평균자본비용으로 할인하여 기업가치를 구한 후 부채가치를 차감하여 자기자본가치를 구한다.
            <br />
            &nbsp;&nbsp;• <Fi>V</Fi> − <Fi>B</Fi> = <Fi>S</Fi>
          </div>
          <FFig title="• 그림 07  순영업이익(NOI) 접근법" minWidth={520}>
            <FGRow>
              <FG w={240} h={170} xl="부채비율" yl="자본비용" ox={false} items={[
                { t: "line", pts: [[0, 6], [8.5, 9]], c: F_BL, label: "ke" },
                { t: "line", pts: [[0, 6], [8.5, 6]], c: F_RD, label: "k0" },
                { t: "line", pts: [[0, 3.2], [8.5, 3.2]], c: F_GR, label: "kd" },
              ]} />
              <FG w={240} h={170} xl="부채비율" yl="기업가치" ox={false} items={[
                { t: "line", pts: [[0, 5], [8.5, 5]], c: F_RD, label: "VL" },
                { t: "txt", x: 0.2, y: 5.6, s: "VU", c: "#C7C2B4", size: 10 },
              ]} />
            </FGRow>
          </FFig>
          <div style={F_P}>
            <b>(3) 전통적 접근법</b>(traditional approach)
            <br />① 부채비율이 증가하는 경우 재무위험의 증가로 인한 자기자본비용의 상승뿐만 아니라 채무불이행위험의 증가로 인한 타인자본비용의 상승을 고려한다.
            <br />② 부채비율이 낮은 경우 타인자본비용이 저렴할 뿐만 아니라 이자비용도 작아 재무위험으로 인한 자기자본비용의 증가도 작아 부채비율을 증가시킬 때 가중평균자본비용이 감소하여 기업가치를 증가시킬 수 있다.
            <br />③ 부채비율이 높은 경우 타인자본비용이 저렴하지도 않고, 이자비용도 크기 때문에 재무위험으로 인한 자기자본비용도 커서 부채비율을 증가시킬 때 가중평균자본비용이 증가하여 기업가치를 감소시킬 수 있다.
            <br />④ 가중평균자본비용이 최소화되는 수준 또는 기업가치를 극대화시키는 수준의 부채비율에 따른 최적자본구조가 존재함을 주장하였다.
          </div>
          <FFig title="• 그림 08  전통적 접근법" minWidth={520}>
            <FGRow>
              <FG w={240} h={170} xl="부채비율" yl="자본비용" ox={false} items={[
                { t: "area", pts: [[0, 0], [4.2, 0], [4.2, 1.4], [0, 1.4]], c: "rgba(230,200,70,0.15)" },
                { t: "area", pts: [[4.2, 0], [8.5, 0], [8.5, 1.4], [4.2, 1.4]], c: "rgba(200,120,180,0.15)" },
                { t: "fn", f: (x) => 5.6 + 0.045 * x * x, from: 0, to: 8.5, c: F_BL, label: "ke" },
                { t: "fn", f: (x) => 5.6 - 0.55 * x + 0.068 * x * x, from: 0, to: 8.5, c: F_RD, label: "k0" },
                { t: "fn", f: (x) => 2.6 + (x > 5 ? 0.09 * (x - 5) * (x - 5) : 0), from: 0, to: 8.5, c: F_GR, label: "kd" },
                { t: "line", pts: [[4.2, 0], [4.2, 4.5]], c: F_OR, dash: true },
                { t: "yt", y: 2.6, s: "Rf", line: false },
                { t: "txt", x: 0.4, y: 0.4, s: "무위험부채", c: "#E3CF7A", size: 9.5 },
                { t: "txt", x: 4.6, y: 0.4, s: "위험부채", c: "#D9A3C9", size: 9.5 },
                { t: "xt", x: 4.2, s: "최적" },
              ]} />
              <FG w={240} h={170} xl="부채비율" yl="기업가치" ox={false} items={[
                { t: "fn", f: (x) => 5 + 0.6 * x - 0.075 * x * x, from: 0, to: 8.5, c: F_RD, label: "VL" },
                { t: "line", pts: [[4, 0], [4, 6.2]], c: F_OR, dash: true },
                { t: "txt", x: 0.2, y: 4.3, s: "VU", c: "#C7C2B4", size: 10 },
                { t: "xt", x: 4, s: "최적" },
              ]} />
            </FGRow>
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin11-theory" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   재무관리 CH.12 MM의 자본구조이론 (강의노트 12-1 ~ 12-48, 교재 Chapter 7)
   =================================================== */
const F12_EYE = "재무관리 · CH.12 MM의 자본구조이론";
const F12_TITLE = (t) => (
  <>
    {t} <span style={{ color: CRITICAL_COLOR, fontSize: "0.8em" }}>★★★★★</span>
  </>
);
const c12 = (col, t) => <span style={{ color: col }}>{t}</span>;
const k12 = (s, L) => (
  <Fi>
    k
    <sub>{s}</sub>
    {L && <sup>{L}</sup>}
  </Fi>
);
const V12 = (s) => (
  <Fi>
    V<sub>{s}</sub>
  </Fi>
);
const S12 = (s) => (
  <Fi>
    S<sub>{s}</sub>
  </Fi>
);
const rho = <Fi>ρ</Fi>;
const B12 = <Fi>B</Fi>;
const EBIT12 = <Fi>EBIT</Fi>;
const t12 = <Fi>t</Fi>;
const fr12 = (n, d) => <FFrac n={n} d={d} />;
const BS12 = fr12(B12, S12("L"));
const BV12 = fr12(B12, V12("L"));
const SV12 = fr12(S12("L"), V12("L"));
const F12_BOXT = { ...F_MATH, fontStyle: "normal", fontSize: 12.5, padding: "4px 8px", textAlign: "center", border: "1px solid #3A424C" };
/* 그림용 작은 재무상태표 */
const BS12box = (title, left, right) => (
  <div style={{ display: "inline-block", minWidth: 150, margin: "0 10px", verticalAlign: "top", ...F_MATH, fontStyle: "normal", fontSize: 12.5 }}>
    <div style={{ textAlign: "center", borderBottom: "1px solid #8A8F98", paddingBottom: 2 }}>{title}</div>
    <div style={{ display: "flex" }}>
      <div style={{ flex: 1, borderRight: "1px solid #8A8F98", padding: "4px 8px", textAlign: "center" }}>{left}</div>
      <div style={{ flex: 1, padding: "4px 8px", textAlign: "center" }}>{right}</div>
    </div>
  </div>
);

/* ---------- 제1절 MM(1958)의 자본구조이론 ---------- */
/* 기출 표시 (객잼관 기출 개념문제에 나온 지문) — 분홍 물결 밑줄 + 문제번호 */
const GX_C = "#F07AA0";
const gx = (t, k) => (
  <>
    <span style={{ textDecorationLine: "underline", textDecorationStyle: "wavy", textDecorationColor: GX_C, textDecorationThickness: 1.5, textUnderlineOffset: 4 }}>{t}</span>
    <sup style={{ color: GX_C, fontSize: 9.5, fontWeight: 700, marginLeft: 2, whiteSpace: "nowrap" }}>기출 {k}</sup>
  </>
);
const GxLegend = () => (
  <div style={{ fontSize: 12, color: "#8A8F98", margin: "-6px 0 14px" }}>
    <span style={{ textDecorationLine: "underline", textDecorationStyle: "wavy", textDecorationColor: GX_C, textUnderlineOffset: 4, color: "#C7C2B4" }}>분홍 물결 밑줄</span>
    <sup style={{ color: GX_C, fontSize: 9.5, fontWeight: 700 }}> 기출 n</sup> = 객잼관 기출 · 실전 개념문제에 나온 지문 (n = 문제번호)
  </div>
);

const GxExtra = ({ items }) => (
  <div style={{ border: `1px dashed ${GX_C}`, borderRadius: 6, padding: "10px 14px", margin: "14px 0", background: "rgba(240,122,160,0.06)" }}>
    <div style={{ fontSize: 12.5, fontWeight: 700, color: GX_C, marginBottom: 6 }}>기출 보충 — 교재 본문에는 없지만 기출 해설에서 나온 포인트</div>
    {items.map(([k, t], i) => (
      <div key={i} style={{ fontSize: 13.5, lineHeight: 1.85, color: "#C7C2B4" }}>
        <span style={{ color: GX_C, fontWeight: 700, fontSize: 11.5, marginRight: 6 }}>기출 {k}</span>{t}
      </div>
    ))}
  </div>
);

function Fin12Mm58Content({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F12_EYE} title={F12_TITLE("제1절 MM(1958)의 자본구조이론")} />
        <GxLegend />
        <div style={{ ...F_P, marginBottom: 10 }}>
          <Fi>Modigliani</Fi>와 <Fi>Miller</Fi>(이하 <Fi>MM</Fi>)는 세금이 없는 완전자본시장의 가정하에 {gx("자본구조의 변화가 기업가치에 미치는 영향이 없음", "실19 가")}을 주장하였다.
        </div>

        <ContentBox accent={ACCENT} label="1. MM의 자본구조이론의 가정">
          <div style={F_P}>
            ① {fy("완전자본시장(perfect capital market)을 가정하므로 거래비용이나 세금과 같은 거래마찰적 요")}인이 없으며, 정보가 아무런 제한 없이 이용 가능하다.
            <br />② 기업은 주식과 채권만 발행하며, {gx(<>채{fy(<>권은 무위험채권({k12("d")} = <Fi>R<sub>f</sub></Fi>)</>)}</>, "12④")}{fy("이며 영구채권이다")}.
            <br />③ 기업가치와 자기자본비용의 관계를 분석하기 위해 현금흐름은 가장 단순한 형태인 무성장 영구현금흐름으로 가정한다. ➡ {fy(<><Fi>FCFF</Fi> = {EBIT12}(1 − {t12})</>)}
            <br />④ 개인투자자는 기업과 동일한 이자율로 차입 또는 대출이 가능하다.
            <br />⑤ 기업은 {fy("영업위험이 동일한 동질적 위험집단(homogeneous risk class)으로 구분 가능하다")}. 즉, 영업위험이 동일하면서 자본구조만 다른 기업들이 하나의 위험집단에 속한다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. MM의 제1명제">
          <div style={F_P}>{fy(c12(F_BL, <>{gx("기업의 가치는 그 기업의 자본구조와 무관", "44d")}하며, {gx("동일한 영업위험을 부담하는 기업집단의 가중평균자본비용은 서로 다르지 않으며", "12①")} 단 하나의 자본비용({rho})이 존재한다.</>))}</div>
          <div style={F_EQ}>➡ {fy(c12(F_RD, <>{k12("0", "L")} = {k12("0", "U")}</>))} ➡ {fy(c12(F_RD, <>{EBIT12}가 동일한 경우 {V12("L")} = {V12("U")}</>))}</div>
          <div style={F_P}>
            <b>(1) 자가레버리지와 차익거래</b>
            <br />① {fy("개인과 기업이 동일한 이자율로 차입과 대출이 가능한 시장에서 개인차입에 의한 자가레버리지(home−made leverage)로 기업차입을 대신할 수 있다고 주장하였다.")}
            <br />
            &nbsp;&nbsp;❶ 동일한 사업을 하여 영업위험 및 영업이익(<Fi>EBIT</Fi>)이 동일하지만 단지 자본구조만 다른 <Fi>U</Fi>기업(Unlevered firm)과 <Fi>L</Fi>기업(Levered firm)이 있다고 가정한다.
            <br />
            &nbsp;&nbsp;❷ 투자자가 <Fi>L</Fi>기업의 주식을 매입하는 경우 기업의 이자비용으로 인하여 재무레버리지 효과가 발생한다.
            <br />
            &nbsp;&nbsp;❸ 투자자가 <Fi>U</Fi>기업의 주식을 매입하면서 <Fi>L</Fi>기업이 발행한 부채만큼 개인차입하는 경우 주식자체에서는 재무레버리지 효과가 없으나 개인차입으로 인한 재무레버리지 효과가 발생한다.
            <br />
            &nbsp;&nbsp;❹ 기업이 채권자로부터 차입하는 조건과 개인이 채권자로부터 차입하는 조건에 아무런 차이가 없다면 두 전략의 경제적 실질은 전혀 차이가 없다. {fy(<>결국 투자자가 <Fi>L</Fi>기업의 주식을 매입하는 전략과 <Fi>U</Fi>기업의 주식을 매입하면서 개인차입하는 전략의 연간 현금흐름의 크기와 위험이 완벽히 동일하므로 두 전략의 현재가치는 동일해야 한다</>)}.
            <br />
            &nbsp;&nbsp;❺ 만약 두 전략의 현재가치가 다른 경우라면 차익거래가 발생할 수 있으며, 이러한 차익거래를 통해 두 전략의 현재가치는 다시 동일한 수준이 되어 균형상태를 유지한다.
            <br />② {fy("자본구조만 다른 기업의 가치는 차이가 없으므로, 자본구조의 변경은 기업가치에 아무런 도움이 되지 않는다")}.
          </div>
          <FFig title="• 그림 01  자가레버리지" minWidth={640}>
            <table style={{ ...F_TBL, tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th style={F_TH}></th>
                  <th style={F_TH}>(a) firm−made leverage : 부채기업(<Fi>L</Fi>)</th>
                  <th style={F_TH}>(b) home−made leverage : 무부채기업(<Fi>U</Fi>)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}>자금조달시점</td>
                  <td style={F_TDC}>
                    {BS12box(<Fi>BS</Fi>, "", <>{c12(F_GR, <><Fi>B</Fi> 5</>)}<br />{c12(F_BL, <><Fi>S</Fi> 5</>)}</>)}
                    <div style={{ fontSize: 12 }}>{c12(F_GR, "채권자 5")} · {c12(F_BL, "주주 5")} → 기업</div>
                  </td>
                  <td style={F_TDC}>
                    {BS12box(<Fi>BS</Fi>, "", c12(F_BL, <><Fi>S</Fi> 10</>))}
                    <div style={{ fontSize: 12 }}>{c12(F_GR, "채권자 5")} → 주주(개인차입) → {c12(F_BL, "주주 5 + 5")} → 기업</div>
                  </td>
                </tr>
                <tr>
                  <td style={F_TDC}>
                    조달대가지급
                    <br />
                    <span style={{ ...F_MATH }}>EBIT = 2, I = 0.5</span>
                  </td>
                  <td style={F_TDC}>
                    기업 → {c12(F_GR, "채권자 0.5")} · {c12(F_BL, "주주 2 − 0.5")}
                  </td>
                  <td style={F_TDC}>
                    기업 → {c12(F_BL, "주주 2")} → {c12(F_GR, "채권자 0.5")}
                  </td>
                </tr>
              </tbody>
            </table>
          </FFig>
          <FFig title="• 그림 02  MM58 1명제" minWidth={560}>
            <div style={{ textAlign: "center" }}>
              {BS12box(<><Fi>U</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("U")), c12(F_BL, S12("U")))}
              <span style={{ color: F_OR }}>=</span>
              {BS12box(<><Fi>L</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("L")), <>{c12(F_GR, B12)}<br />{c12(F_BL, S12("L"))}</>)}
            </div>
            <table style={{ ...F_TBL, width: "auto", margin: "10px auto" }}>
              <thead>
                <tr>
                  <th style={F_TH}>구분</th>
                  <th style={F_TH}><Fi>CF<sub>0</sub></Fi></th>
                  <th style={F_TH}><Fi>CF<sub>t</sub></Fi></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}><Fi>L</Fi>주식 매입</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_RD}` }}>−{S12("L")}</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>+<Fi>EBIT</Fi> &nbsp; −<Fi>I</Fi></td>
                </tr>
                <tr>
                  <td style={F_TDC}><Fi>U</Fi>주식 매입<br />(개인)차입</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_RD}` }}>−{S12("U")}<br />+{B12}</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>+<Fi>EBIT</Fi><br />−<Fi>I</Fi></td>
                </tr>
              </tbody>
            </table>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", textAlign: "center" }}>
              ➡ +{S12("L")} = +{S12("U")} − {B12}
              <br />
              {c12(F_OR, <>➡ +{S12("L")} + {B12} = +{S12("U")}</>)}
              <br />
              {c12(F_OR, <>➡ {V12("L")} = {V12("U")}</>)}
            </div>
          </FFig>
          <div style={F_P}>
            <b>(2) 동질적 위험집단과 가중평균자본비용</b>
            <br />① 자본구조 변경이 기업가치와 가중평균자본비용에 미치는 영향이 없으므로 영업위험이 동일한 기업들은 자본구조가 달라도 동일한 가중평균자본비용을 부담한다.
            <br />② {fy(<>자본화율(capitalization rate, {rho}): 자본구조와 관계없이 동질적 기업집단에 공통적으로 적용되는 자본비용 ➡ 무위험이자율에 영업위험프리미엄만 반영된 할인율</>)}
            <br />③ 무부채기업의 가중평균자본비용은 자기자본비용과 동일하며, 주주는 영업위험만을 부담하므로 영업위험에 대한 위험프리미엄(<Fi>BRP</Fi>; business risk premium)만을 요구한다.
          </div>
          <div style={F_EQ}>• {fy(c12(F_RD, <>{k12("0", "U")} = {k12("e", "U")} = <Fi>R<sub>f</sub></Fi> + <Fi>BRP</Fi> = {rho}</>))}</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. MM의 제2명제">
          <div style={F_P}>{fy(c12(F_BL, <>부채사용기업의 자기자본비용은 무부채기업의 자기자본비용에 {gx("재무위험프리미엄을 더한 것", "12③")}이며, 재무위험프리미엄은 부채비율(<Fi>B</Fi>/<Fi>S</Fi>)에 비례하여 증가한다.</>))}</div>
          <div style={F_EQ}>➡ {fy(c12(F_RD, <>{k12("e", "L")} = {rho} + ({rho} − {k12("d")}){BS12}</>))}</div>
          <div style={F_P}>① 자본구조가 다른 기업이라고 하더라도 가중평균자본비용은 동일하므로 이점을 이용하여 부채기업의 자기자본비용을 도출할 수 있다.</div>
          <div style={F_EQ}>
            • {k12("0", "U")} = {k12("0", "L")}
            <br />
            ➡ {k12("e", "U")} = {k12("e", "L")}{fr12(S12("L"), <>{S12("L")} + {B12}</>)} + {k12("d")}{fr12(B12, <>{S12("L")} + {B12}</>)} &nbsp;&nbsp;<span style={F_NOTE}>∵ {k12("0", "U")} = {k12("e", "U")}, {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}{BV12}, {V12("L")} = {S12("L")} + {B12}</span>
            <br />
            ➡ {k12("e", "L")} = {k12("e", "U")} + ({k12("e", "U")} − {k12("d")}){BS12}
            <br />
            ➡ {k12("e", "L")} = {c12(F_RD, <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span style={{ textDecoration: "underline wavy", textDecorationColor: F_OR }}>{rho}</span><span style={{ fontSize: 10.5 }}>R<sub>f</sub> + BRP</span></span>)} + {c12(F_RD, <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span style={{ textDecoration: "underline wavy", textDecorationColor: F_OR }}>({rho} − {k12("d")}){BS12}</span><span style={{ fontSize: 10.5 }}>FRP</span></span>)}
          </div>
          <div style={F_P}>
            ② {fy(<>부채기업의 주주는 영업위험에 추가하여 재무위험을 부담하므로 부채기업의 자기자본비용은 영업위험프리미엄(<Fi>BRP</Fi>)에 재무위험프리미엄(<Fi>FRP</Fi>; financial risk premium)을 추가로 반영하여 결정되는 것이다</>)}.
            <br />③ 재무위험프리미엄은 기업의 부채비율(<Fi>B</Fi>/<Fi>S</Fi>)이 증가함에 따라 비례적으로 커진다.
            <br />④ 부채를 일정수준이상 사용하는 경우 채무불이행 가능성이 존재할 수 있으며, 이러한 위험은 타인자본비용을 증가시키는 요인이 되는데 무위험이자율보다도 높은 이자율을 지급하는 위험부채인 경우에도 <Fi>MM</Fi>모형은 성립한다.
            <br />⑤ 타인자본비용이 상승하는 경우 부채비율 증가에 따른 자기자본비용의 상승률이 감소하게 된다. ➡ {fy("기업의 전체 위험을 주주와 채권자가 나눠 부담하는 것이며, 채권자가 기업의 위험 중 일부를 부담하여 타인자본비용이 상승하면 그만큼 주주의 위험부담이 감소함을 의미")}한다.
            <br />⑥ 자본구조의 변화는 영업위험이 주주와 채권자에게 어떻게 구분되어 귀속되는가의 문제일 뿐 {fy("투자자 전체가 부담해야 할 영업위험의 크기는 아무런 변화가 없으므로, 자본구조의 변화는 가중평균자본비용에 미치는 영향이 없다")}.
          </div>
          <FFig title="• 그림 03  MM58 2명제" minWidth={560}>
            <div style={{ textAlign: "center" }}>
              {BS12box(<><Fi>U</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("U")), c12(F_BL, S12("U")))}
              <span style={{ color: F_OR }}>=</span>
              {BS12box(<><Fi>L</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("L")), <>{c12(F_GR, B12)}<br />{c12(F_BL, S12("L"))}</>)}
            </div>
            <table style={{ ...F_TBL, width: "auto", margin: "10px auto" }}>
              <tbody>
                <tr>
                  <td style={{ ...F_TDC, border: 0 }}>{V12("U")} = {fr12(EBIT12, k12("0", "U"))}</td>
                  <td style={{ ...F_TDC, border: 0, color: "#C7C2B4" }}>{c12("#8B6BB5", "=")} (<Fi>EBIT</Fi> 동일) · {c12(F_RD, <>= {rho} =</>)}</td>
                  <td style={{ ...F_TDC, border: 0 }}>{V12("L")} = {fr12(EBIT12, k12("0", "L"))}</td>
                </tr>
                <tr>
                  <td style={{ ...F_TDC, border: 0 }}>{k12("0", "U")} = {k12("e", "U")}</td>
                  <td style={{ ...F_TDC, border: 0 }}></td>
                  <td style={{ ...F_TDC, border: 0 }}>{k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}{BV12}</td>
                </tr>
                <tr>
                  <td style={{ ...F_TDC, border: 0 }}>{k12("e", "U")} = <Fi>R<sub>f</sub></Fi> + <Fi>BRP</Fi><br />{c12(F_BL, rho)}</td>
                  <td style={{ ...F_TDC, border: 0 }}></td>
                  <td style={{ ...F_TDC, border: 0 }}>{k12("e", "L")} = <Fi>R<sub>f</sub></Fi> + <Fi>BRP</Fi> + <Fi>FRP</Fi><br />{c12(F_BL, rho)} &nbsp;{c12(F_GR, <>+({rho} − {k12("d")}){BS12}</>)}</td>
                </tr>
              </tbody>
            </table>
          </FFig>
          <FFig title="• 그림 04  MM58 자본비용과 기업가치" minWidth={520}>
            <FGRow>
              <FG w={250} h={180} xl="B/S" yl="" ox={false} items={[
                { t: "line", pts: [[0, 5.2], [8.5, 9.2]], c: F_BL, label: "ke^L" },
                { t: "line", pts: [[0, 5.2], [8.5, 5.2]], c: F_RD, label: "k0^L" },
                { t: "line", pts: [[0, 2.6], [8.5, 2.6]], c: F_GR, label: "kd" },
                { t: "line", pts: [[4.3, 0], [4.3, 7.2]], c: F_OR, dash: true },
                { t: "txt", x: 4.5, y: 6.3, s: "FRP=(ρ−kd)B/S", c: F_OR, size: 9.5 },
                { t: "txt", x: 4.5, y: 3.8, s: "BRP", c: F_OR, size: 9.5 },
                { t: "yt", y: 5.2, s: "ρ", line: false },
                { t: "yt", y: 2.6, s: "Rf", line: false },
              ]} />
              <FG w={250} h={180} xl="B/S" yl="" ox={false} items={[
                { t: "line", pts: [[0, 5], [8.5, 5]], c: F_RD, label: "VL" },
                { t: "yt", y: 5, s: "VU", line: false },
              ]} />
            </FGRow>
            <div style={{ ...F_NOTE, textAlign: "center" }}>(a) 자본비용 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (b) 기업가치</div>
          </FFig>
          <FFig title="• 그림 05  MM58 무위험부채 vs 위험부채" minWidth={520}>
            <FGRow>
              <FG w={250} h={180} xl="B/S" yl="" ox={false} items={[
                { t: "line", pts: [[0, 5.2], [8.5, 9.2]], c: F_BL, label: "ke^L" },
                { t: "line", pts: [[0, 5.2], [8.5, 5.2]], c: F_RD, label: "k0^L" },
                { t: "line", pts: [[0, 2.6], [8.5, 2.6]], c: F_GR, label: "kd" },
                { t: "yt", y: 5.2, s: "ρ", line: false },
                { t: "yt", y: 2.6, s: "Rf", line: false },
              ]} />
              <FG w={250} h={180} xl="B/S" yl="" ox={false} items={[
                { t: "area", pts: [[0, 0], [4.5, 0], [4.5, 1.6], [0, 1.6]], c: "rgba(230,200,70,0.15)" },
                { t: "area", pts: [[4.5, 0], [8.5, 0], [8.5, 1.6], [4.5, 1.6]], c: "rgba(200,120,180,0.15)" },
                { t: "fn", f: (x) => 5.2 + 0.62 * x - 0.022 * x * x, from: 0, to: 8.5, c: F_BL, label: "ke^L" },
                { t: "line", pts: [[0, 5.2], [8.5, 5.2]], c: F_RD, label: "k0^L" },
                { t: "fn", f: (x) => 2.6 + (x > 4.5 ? 0.11 * (x - 4.5) * (x - 4.5) : 0), from: 0, to: 8.5, c: F_GR, label: "kd" },
                { t: "txt", x: 0.4, y: 0.5, s: "무위험부채", c: "#E3CF7A", size: 9.5 },
                { t: "txt", x: 4.9, y: 0.5, s: "위험부채", c: "#D9A3C9", size: 9.5 },
                { t: "yt", y: 5.2, s: "ρ", line: false },
                { t: "yt", y: 2.6, s: "Rf", line: false },
              ]} />
            </FGRow>
            <div style={{ ...F_NOTE, textAlign: "center" }}>(a) 무위험부채 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (b) 위험부채 — 위험부채 구간에서 <Fi>k<sub>d</sub></Fi>가 오르면 <Fi>k<sub>e</sub><sup>L</sup></Fi> 상승률이 줄어든다</div>
          </FFig>
          <FFig title="• 그림 06  MM58에서의 위험부담" minWidth={640}>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal" }}>
              <Fi>EBIT</Fi> = 10,000, {rho} = 10%, {B12} = 50,000, {k12("d")} = 5%, <Fi>B</Fi>/<Fi>S</Fi> = 100%
            </div>
            <table style={{ ...F_TBL, tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th style={F_TH}></th>
                  <th style={F_TH}>위험(<Fi>BR</Fi>) 부담</th>
                  <th style={F_TH}><Fi>CF</Fi></th>
                  <th style={F_TH}><Fi>V</Fi></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}><Fi>U</Fi>기업<br /><Fi>EBIT</Fi> = 10,000<br />{c12(F_RD, "BR : 30,000 (1원당 3)")}</td>
                  <td style={F_TDC}>{c12(F_BL, "주주 BR : 30,000 (1원당 3)")}</td>
                  <td style={F_TDC}><Fi>CF<sub>S</sub></Fi> = 10,000</td>
                  <td style={F_TDC}>{S12("U")} = 100,000 = {V12("U")}</td>
                </tr>
                <tr>
                  <td style={F_TDC} rowSpan={2}><Fi>L</Fi>기업<br /><Fi>EBIT</Fi> = 10,000<br />{c12(F_RD, "BR : 30,000 (1원당 3)")}</td>
                  <td style={F_TDC}>
                    {c12(F_GR, <>채권자 : {k12("d")} = <Fi>R<sub>f</sub></Fi> → <Fi>BR</Fi> = 0 (1원당 0)</>)}
                    <br />
                    {c12(F_OR, <>{k12("d")} &gt; <Fi>R<sub>f</sub></Fi> → <Fi>BR</Fi> = 3,750 (1원당 1.5)</>)}
                  </td>
                  <td style={F_TDC}><Fi>CF<sub>B</sub></Fi> = 2,500 &nbsp;({k12("d")} = 5%)</td>
                  <td style={F_TDC}>{B12} = 50,000</td>
                </tr>
                <tr>
                  <td style={F_TDC}>
                    {c12(F_BL, <>주주 : <Fi>BR</Fi> = 30,000 (1원당 4) ➡ <Fi>FR</Fi> = 4 − 3 = 1</>)}
                    <br />
                    {c12(F_RD, <>위험부채면 <Fi>BR</Fi> = 26,250 (1원당 3.5) ➡ <Fi>FR</Fi> = 3.5 − 3 = 0.5</>)}
                  </td>
                  <td style={F_TDC}><Fi>CF<sub>S</sub></Fi> = 7,500</td>
                  <td style={F_TDC}>{S12("L")} = 50,000 &nbsp;({V12("L")} = 100,000)</td>
                </tr>
              </tbody>
            </table>
            <div style={{ ...F_NOTE, textAlign: "center", marginTop: 4 }}><Fi>EBIT</Fi> = 10,000을 {rho} = 10%로 할인 → <Fi>V</Fi> = 100,000 → {V12("U")} = {V12("L")}</div>
          </FFig>
          <div style={F_SCROLL}>
            <table style={{ ...F_TBL, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={F_TH}><Fi>MM58</Fi></th>
                  <th style={F_TH}>무부채기업(<Fi>U</Fi>)</th>
                  <th style={F_TH}>부채기업(<Fi>L</Fi>)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}>기업가치<br />(<Fi>V</Fi>)</td>
                  <td style={F_TDC}>{V12("U")} = {fr12(EBIT12, k12("0", "U"))} &nbsp;단, {k12("0", "U")} = {k12("e", "U")} = {rho}</td>
                  <td style={F_TDC}>{V12("L")} = {fr12(EBIT12, k12("0", "L"))} = {V12("U")} &nbsp;단, {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}{BV12} = {rho}</td>
                </tr>
                <tr>
                  <td style={F_TDC}>자기자본가치<br />(<Fi>S</Fi>)</td>
                  <td style={F_TDC}>{S12("U")} = {fr12(EBIT12, k12("e", "U"))} &nbsp;단, {k12("e", "U")} = {rho}</td>
                  <td style={F_TDC}>{S12("L")} = {fr12(<>{EBIT12} − <Fi>I</Fi></>, k12("e", "L"))} &nbsp;단, {k12("e", "L")} = {rho} + ({rho} − {k12("d")}){BS12}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>4. MM의 제3명제 &nbsp;<FMe>✕ (강의노트에 크게 X 표시)</FMe></>}>
          <div style={{ opacity: 0.72 }}>
            <div style={F_P}>{c12(F_BL, "투자안 의사결정에 사용되는 적절한 할인율은 기업의 자본조달방법과 무관하게 결정되며, 기업의 자본조달에 관한 의사결정과 투자안에 대한 의사결정은 무관하게 이루어진다.")}</div>
            <div style={{ ...F_P, border: "1px solid #3A424C", borderRadius: 6, padding: "6px 10px" }}>
              <b>• 사례 01 &nbsp;MM58 3명제</b>
              <br />A기업의 연간 영업이익은 1,375원으로 영구히 성장이 없다. A기업은 무부채기업이고, 총 100주의 보통주가 유통중이며, 자본비용은 12.5%이다. A기업은 3,000원을 투자하면 연간 800원의 추가적 영업이익을 영구히 얻을 수 있는 투자안을 가지고 있으며, 신규투자안은 기존기업보다 더 위험하여 투자안의 자본비용은 20%이다.
            </div>
            <div style={F_EQ}>
              ① 투자 전 : {V12("U")} = <FFrac n={EBIT12} d={<>{k12("0", "U")} = {k12("e", "U")} = {rho}</>} /> = <FFrac n="1,375" d="12.5%" /> = 11,000원 = {S12("U")}, &nbsp;<Fi>P<sub>0</sub></Fi> = <FFrac n="11,000원" d="100주" /> = 110원
              <br />② 투자 공시 후 : 투자안 <Fi>NPV</Fi> = <FFrac n={EBIT12} d={<>{c12(F_RD, <>{rho}<sub>투자안</sub></>)}</>} /> − <Fi>IC</Fi> = <FFrac n="800" d="20%" /> − 3,000 = 1,000원 → {V12("U")} = 11,000 + 1,000 = 12,000원, &nbsp;<Fi>P<sub>0</sub></Fi> = <FFrac n="(11,000 + 1,000)원" d="100주" /> = 120원
            </div>
            <div style={F_SCROLL}>
              <table style={{ ...F_TBL, minWidth: 620 }}>
                <thead>
                  <tr>
                    <th style={F_TH}>투자자금 조달</th>
                    <th style={F_TH}>③ 투자 후 (발행주식수)</th>
                    <th style={F_TH}>투자안 자기자본비용 · <Fi>WACC</Fi></th>
                    <th style={F_TH}>투자 후 주가</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={F_TDC}>(1) 전액 주식</td>
                    <td style={F_TDC}><Fi>n</Fi> = <FFrac n="3,000원" d="120원" /> = 25주</td>
                    <td style={F_TDC}>20%</td>
                    <td style={F_TDC}><FFrac n="(11,000 + 3,000 + 1,000)원" d="(100 + 25)주" /> = 120원</td>
                  </tr>
                  <tr>
                    <td style={F_TDC}>(2) 1,500 부채(5% 무위험) + 1,500 주식</td>
                    <td style={F_TDC}><Fi>n</Fi> = <FFrac n="1,500원" d="120원" /> = 12.5주</td>
                    <td style={F_TDC}>
                      {k12("e", "투자안")} = 20% + (20% − 5%) <FFrac n="1,500" d="2,500" /> = 29%
                      <br />
                      {k12("0", "투자안")} = 29% × <FFrac n="2,500" d="4,000" /> + 5% × <FFrac n="1,500" d="4,000" /> = 20%
                    </td>
                    <td style={F_TDC}><FFrac n="(11,000 + 1,500 + 1,000)원" d="(100 + 12.5)주" /> = 120원</td>
                  </tr>
                  <tr>
                    <td style={F_TDC}>(3) 전액 부채</td>
                    <td style={F_TDC}>주식 발행 없음 (100주)</td>
                    <td style={F_TDC}>
                      {k12("e", "투자안")} = 20% + (20% − 5%) <FFrac n="3,000" d="1,000" /> = 65%
                      <br />
                      {k12("0", "투자안")} = 65% × <FFrac n="1,000" d="4,000" /> + 5% × <FFrac n="3,000" d="4,000" /> = 20%
                    </td>
                    <td style={F_TDC}><FFrac n="(11,000 + 1,000)원" d="100주" /> = 120원</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div style={F_P}>
              • 투자안 <Fi>V</Fi> = <FFrac n={EBIT12} d={c12(F_RD, <>{rho}<sub>투자안</sub></>)} /> = 4,000원 ➡ 타인자본(<Fi>B</Fi>) + 자기자본(<Fi>S</Fi>) + <Fi>NPV</Fi>(<Fi>S</Fi>) 1,000으로 분류. 재무위험으로 자기자본비용이 증가하더라도 가중평균자본비용은 아무런 변화가 없으며, 투자안의 가중평균자본비용으로 평가해도 투자안 <Fi>V</Fi> = <FFrac n="800" d="20%" /> = 4,000원으로 동일 → 조달방법과 무관하게 주가 120원.
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. MM이론에 대한 비판">
          <div style={F_P}>
            ① 현실적으로 법인세가 존재한다.
            <br />② 파산비용, 대리비용, 정보의 비대칭성 등과 같은 시장불완전 요소를 고려하지 못하였다. <span style={F_NOTE}>(→ 제7~10절)</span>
            <br />③ 개인과 기업의 차입능력은 현실적으로 다르므로, 기업의 레버리지(firm−made leverage)를 개인의 자가레버리지(home−made leverage)로 완벽히 대체할 수 없다.
            <br />④ 현실적으로 거래비용 등의 거래마찰적 요인으로 차익거래 동기가 작을 수 있다.
          </div>
        </ContentBox>
        <GxExtra items={[
          ["12②", "순이익 = (EBIT − I) → 법인세가 없어도 이자비용(부채 크기)에 따라 순이익이 달라진다."],
          ["12⑤", "부채비율↑ → 이자비용(재무고정비)↑ → 재무레버리지(DFL)↑ → 순이익 · EPS 변동성↑."],
          ["12④", "MM은 무위험부채 가정 → 부채비율이 올라도 k_d = R_f로 일정 (k_e만 상승, WACC 일정)."],
        ]} />
        <NotesSection storageKey="notes-fin12-mm58" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 MM(1963)의 수정자본구조이론 — 1. 수정 제1명제 · 2. 수정 제2명제 ---------- */
function Fin12Mm63Content({ crumbItems }) {
  const ACCENT = F_ACC;
  const Bt = <><Fi>B</Fi><Fi>t</Fi></>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F12_EYE} title={<>제2절 MM(1963)의 수정자본구조이론 <span style={{ color: CRITICAL_COLOR, fontSize: "0.8em" }}>★★★</span></>} />
        <GxLegend />
        <div style={{ ...F_P, marginBottom: 10 }}>
          <Fi>MM</Fi>은 법인세가 존재할 때 기업이 차입하는 경우에는 이자비용이 법인세를 감소시키는 효과가 존재하나, 개인이 차입하는 자가레버리지를 이용하는 경우에는 세금감소효과가 존재하지 않아 {fy("부채기업과 무부채기업의 가치는 이러한 이자비용의 세금감소효과만큼 차이가 발생")}한다는 것으로 1958년의 연구를 일부 수정하였다.
        </div>

        <ContentBox accent={ACCENT} label="1. MM의 수정 제1명제">
          <div style={F_P}>{fy(c12(F_BL, <>법인세를 고려하는 경우 {gx(<>부채사용기업의 가치는 무부채기업의 가치보다 이자비용 절세효과의 현재가치(<Fi>Bt</Fi>)만큼 더 크다</>, "01① · 33① · 44a")}.</>))}</div>
          <div style={F_EQ}>➡ {fy(c12(F_RD, <>{V12("L")} = {V12("U")} + {Bt}</>))}</div>
          <div style={F_P}>
            <b>(1) 법인세와 수정 제1명제의 관계</b>
            <br />① 법인세는 기업이 벌어들인 소득에 대해서 과세하는 세금인데, 이자비용을 제외한 나머지 소득에 대해서 과세하므로 실질적으로 법인세는 주주의 소득에 대해서 과세되는 세금이다.
            <br />② 기업이 부채를 적게 사용하면 영업이익 중 주주에게 귀속되는 소득이 많아져 그만큼 더 많은 법인세를 지급해야 한다.
            <br />③ 기업이 부채를 많이 사용하면 채권자에게 지급하는 이자가 증가하여 주주에게 귀속되는 소득은 줄어 법인세 지급액이 감소한다.
            <br />④ {fy("기업의 가치는 부채가치와 자기자본가치를 합한 것으로 채권자와 주주가 아닌 정부에게 지급하는 법인세가 늘어날수록 기업의 가치는 감소하게 되며, 정부에게 지급하는 법인세가 감소할수록 기업의 가치는 증가하게 된다.")}
            <br />
            <br />
            <b>(2) 자가레버리지와 차익거래</b>
            <br />① 법인세가 존재할 때 개인차입에 의한 자가레버리지(home−made leverage)가 기업차입에 의한 레버리지(firm−made leverage)와 이자비용 절세효과만큼의 차이가 발생하는 것을 보임으로써, 부채사용기업의 가치가 무부채기업의 가치보다 이자비용 절세효과의 가치(<Fi>VTS</Fi>)만큼 더 큼을 무위험차익거래의 논리를 통하여 증명하였다.
            <br />
            &nbsp;&nbsp;❶ 동일한 사업을 하여 영업위험 및 영업이익(<Fi>EBIT</Fi>)이 동일하지만 단지 자본구조만 다른 <Fi>U</Fi>기업(Unlevered firm)과 <Fi>L</Fi>기업(Levered firm)이 있다고 가정한다.
            <br />
            &nbsp;&nbsp;❷ 투자자가 <Fi>L</Fi>기업의 주식을 매입하는 경우 기업의 이자비용으로 인하여 재무레버리지 효과가 발생한다. 또한 이자비용은 법인세를 감소시키며 이러한 이자비용 절세효과는 주주에게 귀속된다.
            <br />
            &nbsp;&nbsp;❸ 투자자가 <Fi>U</Fi>기업의 주식을 매입하면서 <Fi>L</Fi>기업이 발행한 부채만큼 개인차입하는 경우 주식자체에서는 재무레버리지 효과가 없으나 개인차입으로 인한 재무레버리지 효과가 발생한다. 그러나 이자비용에 따른 절세효과는 발생하지 않는다.
            <br />
            &nbsp;&nbsp;❹ {fy(<>투자자가 <Fi>L</Fi>기업의 주식을 매입하는 전략과 <Fi>U</Fi>기업의 주식을 매입하면서 개인차입하는 전략의 연간 현금흐름은 이자비용의 절세효과인 <Fi>It</Fi>만큼 차이가 발생하며, <Fi>It</Fi>의 현재가치인 레버리지이득만큼 차이가 발생한다.</>)}
          </div>
          <FFig title="• 그림 07  MM63 1명제" minWidth={600}>
            <div style={{ textAlign: "center" }}>
              {BS12box(<><Fi>U</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("U")), c12(F_BL, S12("U")))}
              <span style={{ color: F_OR }}>+ {Bt} →</span>
              {BS12box(<><Fi>L</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("L")), <>{c12(F_GR, B12)}<br />{c12(F_BL, S12("L"))}</>)}
            </div>
            <table style={{ ...F_TBL, width: "auto", margin: "10px auto" }}>
              <thead>
                <tr>
                  <th style={F_TH}>구분</th>
                  <th style={F_TH}><Fi>CF<sub>0</sub></Fi></th>
                  <th style={F_TH} colSpan={2}><Fi>CF<sub>t</sub></Fi></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}><Fi>L</Fi>주식 매입</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_RD}` }}>−{S12("L")}</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>+<Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>−<Fi>I</Fi>(1 − <Fi>t</Fi>) {c12(F_OR, <>= −<Fi>I</Fi> + <Fi>It</Fi></>)}</td>
                </tr>
                <tr>
                  <td style={F_TDC}><Fi>U</Fi>주식 매입</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_RD}` }}>−{S12("U")}</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>+<Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</td>
                  <td style={F_TDC}></td>
                </tr>
                <tr>
                  <td style={{ ...F_TDC, border: `1px solid ${F_GR}` }}>(개인)차입</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_RD}` }}>+{B12}</td>
                  <td style={F_TDC}></td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>−<Fi>I</Fi></td>
                </tr>
                <tr>
                  <td style={{ ...F_TDC, border: `1px solid ${F_GR}` }}>합계</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_RD}` }}>−{Bt}</td>
                  <td style={F_TDC}>0</td>
                  <td style={F_TDC}>+<Fi>It</Fi></td>
                </tr>
              </tbody>
            </table>
            <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap", ...F_MATH, fontStyle: "normal", fontSize: 12.5 }}>
              <div>
                {c12(F_GR, <>(개인)차입 = <Fi>B</Fi>(1 − <Fi>t</Fi>)</>)}
                <br />➡ +{S12("L")} = +{S12("U")} − {B12} + {Bt}
                <br />
                {c12(F_OR, <>➡ +{S12("L")} + {B12} = +{S12("U")} + {Bt}</>)}
                <br />
                {c12(F_OR, <>➡ {V12("L")} = {V12("U")} + {Bt}</>)}
              </div>
              <div>
                <Fi>I</Fi> —{k12("d")}→ <FFrac n={<Fi>I</Fi>} d={k12("d")} /> = {B12}
                <br />
                <Fi>It</Fi> —{k12("d")}→ <FFrac n={<Fi>It</Fi>} d={k12("d")} /> = {Bt}
                <br />
                {c12(F_RD, "➡ 이자비용 절세효과의 현가")}
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. MM의 수정 제2명제">
          <div style={F_P}>{fy(c12(F_BL, "법인세가 존재하는 경우 부채사용기업의 자기자본비용은 다음과 같다."))}</div>
          <div style={F_EQ}>➡ {fy(c12(F_RD, <>{k12("e", "L")} = {rho} + ({rho} − {k12("d")})(1 − {t12}){BS12}</>))}</div>
          <div style={F_P}>① <Fi>MM</Fi>수정 제2명제는 <Fi>MM</Fi>수정 제1명제를 이용하여 도출된다.</div>
          <div style={F_EQ}>
            • {V12("L")} = {V12("U")} + {Bt}
            <br />➡ {S12("L")} + {B12} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("e", "U")} /> + {Bt} &nbsp;&nbsp;<span style={F_NOTE}>∵ {V12("L")} = {S12("L")} + {B12}, {V12("U")} = {S12("U")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("e", "U")} /></span>
            <br />➡ {"{"}{S12("L")} + {B12}(1 − {t12}){"}"}{k12("e", "U")} = {V12("L")}{k12("0", "L")} &nbsp;&nbsp;<span style={F_NOTE}>∵ {V12("L")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("0", "L")} /> ➡ {EBIT12}(1 − {t12}) = {V12("L")}{k12("0", "L")}</span>
            <br />➡ {"{"}{S12("L")} + {B12}(1 − {t12}){"}"}{k12("e", "U")} = {k12("e", "L")}{S12("L")} + {k12("d")}(1 − {t12}){B12} &nbsp;&nbsp;<span style={F_NOTE}>∵ {k12("0", "L")} = <FFrac n={<>{k12("e", "L")}{S12("L")} + {k12("d")}(1 − {t12}){B12}</>} d={V12("L")} /></span>
            <br />➡ {k12("e", "L")} = <FFrac n={<>{"{"}{S12("L")} + {B12}(1 − {t12}){"}"}{k12("e", "U")} − {k12("d")}(1 − {t12}){B12}</>} d={S12("L")} />
            <br />➡ {k12("e", "L")} = <FFrac n={<>{k12("e", "U")}{S12("L")} + ({k12("e", "U")} − {k12("d")})(1 − {t12}){B12}</>} d={S12("L")} />
            <br />➡ {k12("e", "L")} = {k12("e", "U")} + ({k12("e", "U")} − {k12("d")})(1 − {t12}){BS12}
            <br />➡ {k12("e", "L")} = {c12(F_RD, <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span style={{ textDecoration: "underline wavy", textDecorationColor: F_OR }}>{rho}</span><span style={{ fontSize: 10.5 }}>R<sub>f</sub> + BRP</span></span>)} + {c12(F_RD, <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span style={{ textDecoration: "underline wavy", textDecorationColor: F_OR }}>({rho} − {k12("d")})(1 − {t12}){BS12}</span><span style={{ fontSize: 10.5 }}>FRP</span></span>)}
          </div>
          <div style={F_P}>
            ② {fy(<>부채기업의 주주는 영업위험에 추가하여 재무위험을 부담하므로 부채기업의 자기자본비용은 영업위험프리미엄(<Fi>BRP</Fi>)에 재무위험프리미엄(<Fi>FRP</Fi>)을 추가로 반영하지만 법인세로 인해서 재무위험이 감소하는 효과가 있다.</>)}
            <br />
            <span style={{ color: CRITICAL_COLOR }}>★</span> ③ {fy(<><Fi>MM</Fi>의 수정 제2명제를 이용하여 부채사용기업의 가중평균자본비용을 다음과 같이 구할 수 있다.</>)}
          </div>
          <div style={F_EQ}>
            • {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12}
            <br />➡ {k12("0", "L")} = {"{"}{c12(F_BL, <>{k12("e", "U")} + ({k12("e", "U")} − {k12("d")})(1 − {t12}){BS12}</>)}{"}"}{SV12} + {k12("d")}(1 − {t12}){BV12}
            <br />➡ {fy(k12("0", "L"))} = {k12("e", "U")}(1 − {t12}{BV12}) = {k12("0", "U")}(1 − {t12}{BV12}) ={" "}
            <span style={{ border: `2px solid ${HL_YELLOW}`, borderRadius: 4, padding: "2px 8px" }}>{c12(F_RD, <>{rho}(1 − {t12}{BV12}) = {rho} − {rho}{t12}{BV12}</>)}</span>
          </div>
          <div style={F_EQ}>
            • <FFrac n={B12} d={V12("L")} /> = 1 이라면 {k12("0", "L")} = {rho}(1 − {t12}{BV12}) = {rho}(1 − {t12} × 1) = {rho}(1 − {t12})
            <br />
            &nbsp;&nbsp;또는 {k12("0", "L")} = {k12("e", "L")} × 0 + {k12("d")}(1 − {t12}) × 1 = {k12("d")}(1 − {t12})
            <br />
            &nbsp;&nbsp;그러나 {rho}(1 − {t12}) ≠ {k12("d")}(1 − {t12}) &nbsp;&nbsp;&nbsp;{c12(F_RD, <>∵ {fy(<><Fi>R<sub>f</sub></Fi> = {k12("d")}</>)} ≠ {rho}</>)}
          </div>
          <div style={F_P}>• 기업에서 발생하는 모든 현금흐름이 채권자에게 귀속되면서 타인자본비용은 더이상 무위험이자율이 아니라 영업위험프리미엄이 더해진 자본화율({rho})이 된다. {fy("즉, 채권자가 영업위험을 부담하게 된다.")}</div>
          <FFig title="• 그림 08  MM63 2명제" minWidth={600}>
            <div style={{ textAlign: "center" }}>
              {BS12box(<><Fi>U</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("U")), c12(F_BL, S12("U")))}
              <span style={{ color: F_OR }}>+ {Bt} →</span>
              {BS12box(<><Fi>L</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("L")), <>{c12(F_GR, B12)}<br />{c12(F_BL, S12("L"))}</>)}
            </div>
            <table style={{ ...F_TBL, width: "auto", margin: "10px auto" }}>
              <tbody>
                <tr>
                  <td style={{ ...F_TDC, border: 0 }}>{V12("U")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("0", "U")} /></td>
                  <td style={{ ...F_TDC, border: 0 }}>{c12("#8B6BB5", "=")} &nbsp;{c12(F_OR, <>+{Bt} =</>)} &nbsp;{c12(F_RD, <>= {rho} ≠</>)}</td>
                  <td style={{ ...F_TDC, border: 0 }}>{V12("L")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("0", "L")} /></td>
                </tr>
                <tr>
                  <td style={{ ...F_TDC, border: 0 }}>{k12("0", "U")} = {k12("e", "U")}</td>
                  <td style={{ ...F_TDC, border: 0 }}>&gt;</td>
                  <td style={{ ...F_TDC, border: 0 }}>{k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12} = {rho}(1 − {t12}{BV12}) = {rho} − {rho}{t12}{BV12}</td>
                </tr>
                <tr>
                  <td style={{ ...F_TDC, border: 0 }}>{k12("e", "U")} = <Fi>R<sub>f</sub></Fi> + <Fi>BRP</Fi><br />{c12(F_BL, rho)}</td>
                  <td style={{ ...F_TDC, border: 0 }}></td>
                  <td style={{ ...F_TDC, border: 0 }}>{k12("e", "L")} = <Fi>R<sub>f</sub></Fi> + <Fi>BRP</Fi> + <Fi>FRP</Fi><br />{c12(F_BL, rho)} &nbsp;{c12(F_GR, <>+({rho} − {k12("d")})(1 − {t12}){BS12}</>)}</td>
                </tr>
              </tbody>
            </table>
          </FFig>
          <FFig title="• 그림 09  MM63 자본비용과 기업가치" minWidth={540}>
            <FGRow>
              <FG w={270} h={190} xl="B/S" yl="" ox={false} items={[
                { t: "line", pts: [[0, 6.4], [8.5, 9.6]], c: "#8A8F98", dash: true, label: "ke^L(MM58)" },
                { t: "line", pts: [[0, 6.4], [8.5, 8.6]], c: F_BL, label: "ke^L(MM63)" },
                { t: "line", pts: [[0, 6.4], [8.5, 6.4]], c: "#C98A7A", dash: true, label: "k0(MM58)" },
                { t: "fn", f: (x) => 5.0 + 1.4 * Math.exp(-0.45 * x), from: 0, to: 8.5, c: F_RD, label: "k0^L(MM63)" },
                { t: "line", pts: [[0, 3.6], [8.5, 3.6]], c: "#B9C46A", dash: true, label: "kd(MM58)" },
                { t: "line", pts: [[0, 2.2], [8.5, 2.2]], c: F_GR, label: "kd(1−t)" },
                { t: "yt", y: 6.4, s: "ρ", line: false },
                { t: "yt", y: 5.0, s: "ρ(1−t)", line: true },
                { t: "yt", y: 3.6, s: "Rf", line: false },
                { t: "yt", y: 2.2, s: "Rf(1−t)", line: false },
              ]} />
              <FG w={250} h={190} xl="B/S" yl="" ox={false} items={[
                { t: "line", pts: [[0, 3.6], [8.5, 9.2]], c: F_RD, label: "VL" },
                { t: "line", pts: [[0, 3.6], [8.5, 3.6]], c: "#8A8F98", dash: true },
                { t: "line", pts: [[4.6, 3.6], [4.6, 6.6]], c: F_OR },
                { t: "txt", x: 4.8, y: 5.0, s: "Bt", c: F_OR, size: 10 },
                { t: "txt", x: 4.8, y: 1.6, s: "VU", c: F_OR, size: 10 },
                { t: "yt", y: 3.6, s: "VU", line: false },
              ]} />
            </FGRow>
            <div style={{ ...F_NOTE, textAlign: "center" }}>(a) 자본비용 — FRP = (ρ − k<sub>d</sub>)(1 − t)B/S, k<sub>0</sub><sup>L</sup> = ρ(1 − tB/V<sub>L</sub>) &nbsp;&nbsp;&nbsp; (b) 기업가치 — V<sub>L</sub> = V<sub>U</sub> + Bt</div>
          </FFig>
          <FFig title="• 그림 10  MM63 투자자의 위험부담" minWidth={640}>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal" }}>
              <Fi>EBIT</Fi> = 10,000, {rho} = 10%, {B12} = 50,000, {k12("d")} = 5%, <Fi>t</Fi> = 40%
            </div>
            <table style={{ ...F_TBL, tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th style={F_TH}></th>
                  <th style={F_TH}>위험(<Fi>BR</Fi>) 부담</th>
                  <th style={F_TH}><Fi>CF</Fi></th>
                  <th style={F_TH}><Fi>V</Fi></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC} rowSpan={2}><Fi>U</Fi>기업<br /><Fi>EBIT</Fi> = 10,000<br />{c12(F_RD, "BR : 30,000 (1원당 3)")}</td>
                  <td style={F_TDC}>{c12(F_BL, "주주 60% : BR = 18,000 (1원당 3)")}</td>
                  <td style={F_TDC}><Fi>CF<sub>S</sub></Fi> = 6,000</td>
                  <td style={F_TDC}>{S12("U")} = 60,000 = {V12("U")}</td>
                </tr>
                <tr>
                  <td style={F_TDC}>{c12(F_OR, "정부 40% : BR = 12,000 (1원당 3)")}</td>
                  <td style={F_TDC}><Fi>CF<sub>T</sub></Fi> = 4,000</td>
                  <td style={F_TDC}><Fi>V<sub>T</sub></Fi> = 40,000</td>
                </tr>
                <tr>
                  <td style={F_TDC} rowSpan={3}><Fi>L</Fi>기업<br /><Fi>EBIT</Fi> = 10,000<br />{c12(F_RD, "BR : 30,000 (1원당 3)")}</td>
                  <td style={F_TDC}>{c12(F_GR, <>채권자 : {k12("d")} = <Fi>R<sub>f</sub></Fi> → <Fi>BR</Fi> = 0 (1원당 0)</>)}</td>
                  <td style={F_TDC}><Fi>CF<sub>B</sub></Fi> = 2,500 ({k12("d")} = 5%)</td>
                  <td style={F_TDC}>{B12} = 50,000</td>
                </tr>
                <tr>
                  <td style={F_TDC}>{c12(F_BL, <>주주 : <Fi>BR</Fi> = 18,000 (1원당 4) {c12(F_RD, "➡ FR = 4 − 3 = 1")}</>)}</td>
                  <td style={F_TDC}><Fi>CF<sub>S</sub></Fi> = 4,500</td>
                  <td style={F_TDC}>{S12("L")} = 30,000</td>
                </tr>
                <tr>
                  <td style={F_TDC}>{c12(F_OR, "정부 40% : BR = 12,000 (1원당 4)")}</td>
                  <td style={F_TDC}><Fi>CF<sub>T</sub></Fi> = 3,000</td>
                  <td style={F_TDC}><Fi>V<sub>T</sub></Fi> = 20,000</td>
                </tr>
              </tbody>
            </table>
            <div style={{ ...F_NOTE, textAlign: "center", marginTop: 4 }}><Fi>EBIT</Fi> = 10,000을 {rho} = 10%로 할인 → <Fi>V</Fi> = 100,000 &nbsp;·&nbsp; {V12("U")} = 60,000, {V12("L")} = 80,000 → {V12("L")} = {V12("U")} + {Bt}</div>
          </FFig>
          <div style={F_SCROLL}>
            <table style={{ ...F_TBL, minWidth: 620 }}>
              <thead>
                <tr>
                  <th style={F_TH}><Fi>MM63</Fi></th>
                  <th style={F_TH}>무부채기업(<Fi>U</Fi>)</th>
                  <th style={F_TH}>부채기업(<Fi>L</Fi>)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}>기업가치<br />(<Fi>V</Fi>)</td>
                  <td style={F_TDC}>{V12("U")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("0", "U")} /><br />단, {k12("0", "U")} = {k12("e", "U")} = {rho}</td>
                  <td style={F_TDC}>{V12("L")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("0", "L")} /> = {V12("U")} + {Bt}<br />단, {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12} = {rho}(1 − {t12}{BV12})</td>
                </tr>
                <tr>
                  <td style={F_TDC}>자기자본가치<br />(<Fi>S</Fi>)</td>
                  <td style={F_TDC}>{S12("U")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("e", "U")} /><br />단, {k12("e", "U")} = {rho}</td>
                  <td style={F_TDC}>{S12("L")} = <FFrac n={<>({EBIT12} − <Fi>I</Fi>)(1 − {t12})</>} d={k12("e", "L")} /><br />단, {k12("e", "L")} = {rho} + ({rho} − {k12("d")})(1 − {t12}){BS12}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>
        <GxExtra items={[
          ["40⑤", "B/V → 1이면 k_0^L = ρ(1 − tB/V) → ρ(1 − t)로 수렴한다. k_d(1 − t)가 아님 (k_d = R_f ≠ ρ)."],
          ["33①", "V_L = V_U + Bt → 부채를 최대한(100%) 사용하는 것이 최적자본구조."],
        ]} />
        <NotesSection storageKey="notes-fin12-mm63" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 3. 수정 제3명제 · 4. 법인세율의 변화 + 제3절 기업가치평가 방법 비교 ---------- */
function Fin12Mm63bContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const Bt = <><Fi>B</Fi><Fi>t</Fi></>;
  const up = c12(F_RD, "↑");
  const dn = c12(F_RD, "↓");
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F12_EYE} title={<>제2절 MM(1963) — 수정 제3명제 · 법인세율의 변화 / 제3절 기업가치평가 방법의 비교</>} />
        <GxLegend />

        <ContentBox accent={ACCENT} label="3. MM의 수정 제3명제">
          <div style={F_P}>{c12(F_BL, <>신{fy(<>규투자안에 대한 거부율은 {k12("0", "L")}이 되며, 이는 부채사용의 증가로 점차 감소한다</>)}.</>)}</div>
          <div style={F_EQ}>
            ➡ {c12(F_RD, <><FFrac n={<><Fi>ΔEBIT</Fi>(1 − {t12})</>} d={<Fi>ΔIC</Fi>} /> &gt; {k12("0", "L")}</>)} &nbsp;&nbsp;&nbsp; 단, {k12("0", "L")} = {rho}(1 − {t12}<FFrac n={<Fi>ΔB</Fi>} d={<Fi>ΔV<sub>L</sub></Fi>} />)
          </div>
          <div style={{ ...F_P, border: "1px solid #3A424C", borderRadius: 6, padding: "6px 10px", margin: "8px 0" }}>
            <b>• 사례 02 &nbsp;MM63 3명제</b>
            <br />A기업의 연간 영업이익은 1,375원으로 영구히 성장이 없다. A기업은 무부채기업이고, 총 100주의 보통주가 유통중이며, 자본비용은 12.5%, 법인세율은 40%이다. A기업은 1,800원을 투자하면 연간 800원의 추가적 영업이익을 영구히 얻을 수 있는 투자안을 가지고 있으며, 신규투자안은 기존기업보다 더 위험하여 투자안의 자본비용은 20%이다.
          </div>
          <div style={F_EQ}>
            ① 투자 전 (공통) : {V12("U")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={<>{k12("0", "U")} = {k12("e", "U")} = {rho}</>} /> = <FFrac n="1,375(1 − 0.4)" d="12.5%" /> = 6,600원 = {S12("U")}, &nbsp;<Fi>P<sub>0</sub></Fi> = <FFrac n="6,600원" d="100주" /> = 66원
          </div>
          <div style={F_P}>② 투자 관련 정보 공시 후 — 투자안의 가치는 세후 현금흐름을 투자안의 자본비용으로 할인. 법인세가 존재하는 경우 부채사용으로 레버리지 이득을 얻게 되어 투자안의 가치는 부채를 사용하지 않는 경우에 비해 레버리지이득만큼 더 크다.</div>
          <div style={F_SCROLL}>
            <table style={{ ...F_TBL, minWidth: 700 }}>
              <thead>
                <tr>
                  <th style={F_TH}></th>
                  <th style={F_TH}>(1) 전액 주식</th>
                  <th style={F_TH}>(2) 900 부채(무위험) + 900 주식</th>
                  <th style={F_TH}>(3) 전액 부채</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}>투자안 <Fi>NPV</Fi><br /><span style={F_NOTE}>{"{"}<FFrac n={<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</>} d={c12(F_RD, <>ρ<sub>투자안</sub></>)} /> + <Fi>Bt</Fi>{"}"} − <Fi>IC</Fi></span></td>
                  <td style={F_TDC}><FFrac n="800(1 − 0.4)" d="20%" /> − 1,800 = <b>600원</b></td>
                  <td style={F_TDC}>{"{"}<FFrac n="800(1 − 0.4)" d="20%" /> + 900 × 0.4{"}"} − 1,800 = <b>960원</b></td>
                  <td style={F_TDC}>{"{"}<FFrac n="800(1 − 0.4)" d="20%" /> + 1,800 × 0.4{"}"} − 1,800 = <b>1,320원</b></td>
                </tr>
                <tr>
                  <td style={F_TDC}>공시 후 <Fi>V<sub>U</sub></Fi> · 주가</td>
                  <td style={F_TDC}>6,600 + 600 = 7,200원<br /><Fi>P<sub>0</sub></Fi> = 72원</td>
                  <td style={F_TDC}>6,600 + 960 = 7,560원<br /><Fi>P<sub>0</sub></Fi> = 75.6원</td>
                  <td style={F_TDC}>6,600 + 1,320 = 7,920원<br /><Fi>P<sub>0</sub></Fi> = 79.2원</td>
                </tr>
                <tr>
                  <td style={F_TDC}>투자안 <Fi>V</Fi><br /><span style={F_NOTE}><FFrac n={<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</>} d={<>ρ<sub>투자안</sub></>} /> + <Fi>Bt</Fi></span></td>
                  <td style={F_TDC}>2,400원</td>
                  <td style={F_TDC}>2,400 + 900 × 0.4 = 2,760원<br />➡ <Fi>B</Fi> 900 + <Fi>S</Fi> 900 + <Fi>NPV</Fi>(<Fi>S</Fi>) 960</td>
                  <td style={F_TDC}>2,400 + 1,800 × 0.4 = 3,120원<br />➡ <Fi>B</Fi> 1,800 + <Fi>NPV</Fi>(<Fi>S</Fi>) 1,320</td>
                </tr>
                <tr>
                  <td style={F_TDC}>투자안 {k12("e", "투자안")}<br /><span style={F_NOTE}>ρ + (ρ − k<sub>d</sub>)(1 − t)B/S<sub>L</sub></span></td>
                  <td style={F_TDC}>20%</td>
                  <td style={F_TDC}>20% + (20% − 5%)(1 − 0.4)<FFrac n="900" d="1,860" /> = 24.35%</td>
                  <td style={F_TDC}>20% + (20% − 5%)(1 − 0.4)<FFrac n="1,800" d="1,320" /> = 32.27%</td>
                </tr>
                <tr>
                  <td style={F_TDC}>투자안 {k12("0", "투자안")}<br /><span style={F_NOTE}>ρ(1 − tB/V<sub>L</sub>)</span></td>
                  <td style={F_TDC}>20%</td>
                  <td style={F_TDC}>24.35% × <FFrac n="1,860" d="2,760" /> + 5% × (1 − 0.4) × <FFrac n="900" d="2,760" /> = 17.39%<br />= 20% × (1 − 0.4 × <FFrac n="900" d="2,760" />) = 17.39%</td>
                  <td style={F_TDC}>32.27% × <FFrac n="1,320" d="3,120" /> + 5% × (1 − 0.4) × <FFrac n="1,800" d="3,120" /> = 15.38%<br />= 20% × (1 − 0.4 × <FFrac n="1,800" d="3,120" />) = 15.38%</td>
                </tr>
                <tr>
                  <td style={F_TDC}>{k12("0", "투자안")}로 평가한 <Fi>V</Fi></td>
                  <td style={F_TDC}>—</td>
                  <td style={F_TDC}><FFrac n="800(1 − 0.4)" d="17.39%" /> = 2,760원</td>
                  <td style={F_TDC}><FFrac n="800(1 − 0.4)" d="15.38%" /> = 3,120원</td>
                </tr>
                <tr>
                  <td style={F_TDC}>③ 자본 조달 및 투자 후</td>
                  <td style={F_TDC}><Fi>n</Fi> = <FFrac n="1,800원" d="72원" /> = 25주<br /><FFrac n="(6,600 + 1,800 + 600)원" d="(100 + 25)주" /> = 72원</td>
                  <td style={F_TDC}><Fi>n</Fi> = <FFrac n="900원" d="75.6원" /> = 11.9주<br /><FFrac n="(6,600 + 900 + 960)원" d="(100 + 11.9)주" /> = 75.6원</td>
                  <td style={F_TDC}>주식 발행 없음<br /><FFrac n="(6,600 + 1,320)원" d="100주" /> = 79.2원</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ ...F_P, marginTop: 6 }}>
            ➡ 부채를 많이 쓸수록 레버리지이득(<Fi>Bt</Fi>)만큼 투자안 <Fi>NPV</Fi>와 주가가 커지고, 투자안의 거부율({k12("0", "L")})은 20% → 17.39% → 15.38%로 감소한다. 효율적 시장에 따라 투자 후 주가는 투자 공시 후 주가와 동일하다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>4. 법인세율의 변화 &nbsp;<FMe>법인세율이 상승하는 경우</FMe></>}>
          <div style={F_P}>
            <b>(1) 기업가치</b>
            <br />① {fy(<>법인세율이 증가하면 레버리지이득(<Fi>Bt</Fi>)은 증가하지만 <Fi>V<sub>U</sub></Fi>가 크게 감소하여 기업가치는 하락한다</>)}. 법인세율 증가에 따라 <Fi>Bt</Fi>가 증가하는 효과보다 <Fi>EBIT</Fi>(1 − <Fi>t</Fi>)가 감소하는 효과가 더 크다.
          </div>
          <div style={F_EQ}>
            • {V12("L")} = {V12("U")} + {Bt} = {c12(F_RD, <><FFrac n={<>{EBIT12}(1 − {t12})</>} d={rho} />↓</>)} + {c12(F_RD, <>{Bt}↑</>)} ➡ {EBIT12}(1 − {t12}){dn} &gt; {Bt}{up} ➡ {V12("L")}{dn}
          </div>
          <div style={F_P}>② <Fi>EBIT</Fi>는 채권자, 주주, 정부에게 귀속되는데 법인세율이 증가하면 정부에게 귀속되는 부분이 증가한다. 따라서 주주에게 귀속되는 현금흐름이 감소하여 자기자본가치와 기업가치는 감소한다.</div>
          <div style={F_EQ}>
            • {V12("L")} = <FFrac n={c12(F_RD, <>{EBIT12}(1 − {t12})↓</>)} d={k12("0", "L")} /> = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={<>{k12("e", "L")}{SV12} + {k12("d")}{c12(F_RD, <>(1 − {t12})</>)}{BV12}{dn}</>} />
            <br />➡ {EBIT12}(1 − {t12}){dn} &gt; {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12}{dn} ➡ {V12("L")}{dn}
          </div>
          <div style={F_P}>
            <b>(2) 자기자본비용</b>
            <br />① 법인세율이 증가하면 재무위험프리미엄이 감소한다.
          </div>
          <div style={F_EQ}>• <Fi>k<sub>e</sub></Fi> = {rho} + ({rho} − {k12("d")}){c12(F_RD, <>(1 − {t12})↓</>)}{BS12}</div>
          <div style={F_P}>② 법인세율이 증가함에 따라 기업가치가 감소하면서 자기자본가치가 감소하여 부채비율이 증가한다.</div>
          <div style={F_EQ}>• <Fi>k<sub>e</sub></Fi> = {rho} + ({rho} − {k12("d")})(1 − {t12}){c12(F_RD, <><FFrac n={B12} d={<>{S12("L")}↓</>} />↑</>)}</div>
          <div style={F_P}>③ {fy("재무위험프리미엄의 감소와 부채비율 증가가 상쇄되어 자기자본비용은 변화가 없다")}.</div>
          <div style={F_EQ}>• <Fi>k<sub>e</sub></Fi> = {rho} + ({rho} − {k12("d")})(1 − {t12}){BS12} ➡ (1 − {t12}){dn} = <FFrac n={B12} d={<>{S12("L")}{dn}</>} />{up} ➡ <Fi>k<sub>e</sub><sup>L</sup></Fi> 불변</div>
          <div style={F_P}>
            <b>(3) 가중평균자본비용</b>
            <br />① {fy(<>{gx("이자비용 절세효과가 커지는 효과로 인해", "실19 나")} 가중평균자본비용이 감소하게 된다</>)}.
          </div>
          <div style={F_EQ}>• {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}{c12(F_RD, <>(1 − {t12})↓</>)}{BV12} ➡ {k12("0", "L")}{dn}</div>
          <div style={F_P}>② 정부귀속분의 증가로 인해 {V12("L")}이 감소하므로 <FFrac n={B12} d={V12("L")} />이 증가하여 부채기업의 가중평균자본비용은 감소한다.</div>
          <div style={F_EQ}>• {k12("0", "L")} = {rho}(1 − {t12}{c12(F_RD, <><FFrac n={B12} d={<>{V12("L")}↓</>} />↑</>)}) ➡ {k12("0", "L")}{dn}</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제3절 MM의 수정명제와 기업가치평가 방법의 비교">
          <div style={F_P}>① <Fi>MM</Fi>모형: 이자비용 절세효과의 가치를 따로 가산하는 방법 ➡ ₩<Fi>B</Fi> 사용</div>
          <div style={F_EQ}>• {V12("L")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={rho} /> + {c12(F_BL, <FFrac n={<Fi>It</Fi>} d={k12("d")} />)} = {V12("U")} + {c12(F_BL, Bt)}</div>
          <div style={F_P}>② <Fi>CCF</Fi>법: 이자비용 절세효과를 현금흐름에 가산하는 방법 ➡ ₩<Fi>B</Fi> &amp; <Fi>B</Fi>/<Fi>S</Fi>(%) 사용</div>
          <div style={F_EQ}>• {V12("L")} = <FFrac n={<>{EBIT12}(1 − {t12}) + {c12(F_BL, <Fi>It</Fi>)}</>} d={<>세전{k12("0", "L")}</>} /> = <FFrac n={<>{EBIT12}(1 − {t12}) + {c12(F_BL, <Fi>It</Fi>)}</>} d={<>{k12("e", "L")}<FFrac n={<Fi>S</Fi>} d={V12("L")} /> + {k12("d")}{BV12}</>} /></div>
          <div style={F_P}>③ <Fi>FCF</Fi>법: 이자비용 절세효과를 할인율에서 차감하는 방법 ➡ <Fi>B</Fi>/<Fi>S</Fi>(%) 사용</div>
          <div style={F_EQ}>• {V12("L")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("0", "L")} /> = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={<>{k12("e", "L")}<FFrac n={<Fi>S</Fi>} d={V12("L")} /> + {k12("d")}{c12(F_BL, <>(1 − {t12})</>)}{BV12}</>} /> = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={<>{rho}(1 − {t12}{c12(F_BL, BV12)})</>} /></div>
        </ContentBox>
        <NotesSection storageKey="notes-fin12-mm63b" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 MM의 자본구조이론과 CAPM ---------- */
const b12 = (s, L) => (
  <Fi>
    β<sub>{s}</sub>
    {L && <sup>{L}</sup>}
  </Fi>
);
const RP12 = <Fi>(RP<sub>m</sub>)</Fi>;
const ERm12 = <>{"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}</>;
/* 기업가치 계산구조 그림 (책 그림 15·16 배치 그대로) — 좌표는 책 스캔 px 기준
   boxes: [cx, cy, w, h, color, content]   paths: [color, [[x,y],...], arrow?]   labels: [cx, cy, color, content] */
const fq12 = (n, d) => (
  <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", margin: "0 2px" }}>
    <span style={{ borderBottom: "1px solid currentColor", padding: "0 2px", lineHeight: 1.25 }}>{n}</span>
    <span style={{ padding: "0 2px", lineHeight: 1.25 }}>{d}</span>
  </span>
);
function Fin12Flow({ x0, y0, W, H, s = 0.72, boxes, paths, labels }) {
  const arrowHead = (pts, col, key) => {
    const [x1, y1] = pts[pts.length - 2], [x2, y2] = pts[pts.length - 1];
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, a = 15, w = 7;
    const bx = x2 - ux * a, by = y2 - uy * a;
    return <polygon key={key} points={`${x2},${y2} ${bx - uy * w},${by + ux * w} ${bx + uy * w},${by - ux * w}`} fill={col} />;
  };
  const pos = (x, y) => ({ position: "absolute", left: (x - x0) * s, top: (y - y0) * s, transform: "translate(-50%,-50%)", whiteSpace: "nowrap" });
  return (
    <div style={{ position: "relative", width: W * s, height: H * s, margin: "0 auto", ...F_MATH, fontStyle: "normal", fontSize: 12.5, color: "#EDE7D9" }}>
      <svg width={W * s} height={H * s} viewBox={`${x0} ${y0} ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {paths.map(([col, pts, arr], i) => (
          <g key={i}>
            <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={col} strokeWidth={2.6} strokeLinejoin="round" />
            {arr && arrowHead(pts, col, "a" + i)}
          </g>
        ))}
        {boxes.map(([cx, cy, w, h, col], i) => (
          <rect key={"b" + i} x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={14} fill="#161B21" stroke={col} strokeWidth={2.8} />
        ))}
      </svg>
      {boxes.map(([cx, cy, w, h, col, t], i) => (
        <div key={"bt" + i} style={{ ...pos(cx, cy), fontSize: 13.5 }}>{t}</div>
      ))}
      {labels.map(([cx, cy, col, t], i) => (
        <div key={"l" + i} style={{ ...pos(cx, cy), color: col }}>{t}</div>
      ))}
    </div>
  );
}
function Fin12CapmContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const Bt = <><Fi>B</Fi><Fi>t</Fi></>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F12_EYE} title="제4절 MM의 자본구조이론과 CAPM" />
        <GxLegend />

        <ContentBox accent={ACCENT} label="1. 법인세가 없는 경우의 하마다 모형">
          <div style={F_P}>
            ① <Fi>CAPM</Fi>에 의하면 체계적위험의 지표인 베타를 이용하여 금융자산의 기대수익률을 구할 수 있다.
            <br />② 무위험부채의 경우 위험이 없으므로 부채의 베타({b12("B")})는 0이다.
          </div>
          <div style={F_EQ}>• {fy(<>{k12("d")} = <Fi>E</Fi>(<Fi>R<sub>d</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("B")} = <Fi>R<sub>f</sub></Fi></>)}</div>
          <div style={F_P}>③ 부채를 사용하지 않는 기업의 주주는 영업위험만을 부담하므로, 무부채기업 주식베타({b12("S", "U")})에는 영업위험만 포함되어 있다.</div>
          <div style={F_EQ}>• {fy(<>{k12("e", "U")} = {rho} = <Fi>E</Fi>(<Fi>R<sub>S</sub><sup>U</sup></Fi>) = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("S", "U")}</>)}</div>
          <div style={F_P}>④ 부채를 사용하는 기업의 주주는 영업위험과 재무위험을 부담하므로 부채기업 주식베타({b12("S", "L")})에는 영업위험과 재무위험이 포함되어 있다.</div>
          <div style={F_EQ}>• {fy(<>{k12("e", "L")} = <Fi>E</Fi>(<Fi>R<sub>S</sub><sup>L</sup></Fi>) = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("S", "L")}</>)}</div>
          <div style={F_P}>⑤ <Fi>MM</Fi>58 2명제를 이용하여 베타의 관계를 도출할 수 있다. {ERm12} = {RP12}로 표기한다.</div>
          <div style={F_EQ}>
            • {fy(<>{k12("e", "L")} = {rho} + ({rho} − {k12("d")}){BS12}</>)}
            <br />➡ <Fi>R<sub>f</sub></Fi> + {RP12}{b12("S", "L")} = <Fi>R<sub>f</sub></Fi> + {RP12}{b12("S", "U")} + [{"{"}<Fi>R<sub>f</sub></Fi> + {RP12}{b12("S", "U")}{"}"} − {"{"}<Fi>R<sub>f</sub></Fi> + {RP12}{b12("B")}{"}"}]{BS12}
            <br />➡ {RP12}{b12("S", "L")} = {RP12}{b12("S", "U")} + [{RP12}{b12("S", "U")} − {RP12}{b12("B")}]{BS12}
            <br />
            <span style={{ display: "inline-block", border: `2px solid ${HL_YELLOW}`, borderRadius: 4, padding: "2px 8px", margin: "4px 0" }}>
              {c12(F_RD, <>➡ {b12("S", "L")} = <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span style={{ textDecoration: "underline wavy", textDecorationColor: F_OR }}>{b12("S", "U")}</span><span style={{ fontSize: 10.5 }}>BR</span></span> + <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span style={{ textDecoration: "underline wavy", textDecorationColor: F_OR }}>({b12("S", "U")} − {b12("B")}){BS12}</span><span style={{ fontSize: 10.5 }}>FR</span></span></>)}
            </span>
            <br />➡ {b12("S", "L")} = {b12("S", "U")}(1 + {BS12}) &nbsp;&nbsp;&nbsp;<span style={F_NOTE}>∵ {b12("B")} = 0</span>
          </div>
          <div style={F_P}>⑥ 자산베타란 자산의 위험을 의미하며 자산이 부채와 자기자본으로 구성되므로 부채의 위험과 자기자본의 위험으로 가중평균하여 구할 수 있다.</div>
          <div style={F_EQ}>
            • 무부채기업 : {b12("A", "U")} = {b12("S", "U")}
            <br />• 부채기업 : {b12("A", "L")} = {b12("S", "L")}{SV12} + {b12("B")}{BV12} = {b12("S", "L")}{SV12} &nbsp;&nbsp;<span style={F_NOTE}>∵ {b12("B")} = 0</span>
          </div>
          <div style={F_P}>⑦ <Fi>MM</Fi>58 1명제에 따르면 무부채기업과 부채기업의 영업위험과 기업가치가 동일하므로 무부채기업의 자산베타와 부채기업의 자산베타는 동일하다.</div>
          <div style={F_EQ}>• {b12("A", "U")} = {b12("A", "L")} ➡ {b12("S", "U")} = {b12("S", "L")}{SV12} ➡ {b12("S", "U")} = {b12("S", "L")}<FFrac n={S12("L")} d={<>{S12("L")} + {B12}</>} /> ➡ {b12("S", "L")} = {b12("S", "U")}(1 + {BS12})</div>
          <FFig title="• 그림 11  법인세가 없을 때의 자산베타" minWidth={560}>
            <div style={{ textAlign: "center" }}>
              {BS12box(<><Fi>U</Fi>기업</>, <>{c12(F_OR, b12("A", "U"))} ← {V12("U")}</>, <>{S12("U")} → {c12(F_BL, b12("S", "U"))}</>)}
              <span style={{ color: F_RD, fontSize: 18 }}>=</span>
              {BS12box(<><Fi>L</Fi>기업</>, <>{c12(F_OR, b12("A", "L"))} ← {V12("L")}</>, <>{B12} → {c12(F_GR, b12("B"))}<br />{S12("L")} → {c12(F_BL, b12("S", "L"))}</>)}
            </div>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", textAlign: "center", marginTop: 6 }}>
              {b12("A", "U")} = {b12("S", "U")} &nbsp;&nbsp;=&nbsp;&nbsp; {b12("A", "U")} = {b12("A", "L")} = {b12("S", "L")}{SV12} + {b12("B")}{BV12}
              <br />↓ {b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")}){BS12}
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 법인세가 있는 경우의 하마다 모형">
          <div style={F_P}>① <Fi>MM</Fi>63 2명제를 이용하여 베타의 관계를 도출할 수 있다. {ERm12} = {RP12}로 표기한다.</div>
          <div style={F_EQ}>
            • {k12("e", "L")} = {rho} + ({rho} − {k12("d")})(1 − {t12}){BS12}
            <br />➡ <Fi>R<sub>f</sub></Fi> + {RP12}{b12("S", "L")} = <Fi>R<sub>f</sub></Fi> + {RP12}{b12("S", "U")} + [{"{"}<Fi>R<sub>f</sub></Fi> + {RP12}{b12("S", "U")}{"}"} − {"{"}<Fi>R<sub>f</sub></Fi> + {RP12}{b12("B")}{"}"}](1 − {t12}){BS12}
            <br />➡ {RP12}{b12("S", "L")} = {RP12}{b12("S", "U")} + [{RP12}{b12("S", "U")} − {RP12}{b12("B")}](1 − {t12}){BS12}
            <br />
            <span style={{ display: "inline-block", border: `2px solid ${HL_YELLOW}`, borderRadius: 4, padding: "2px 8px", margin: "4px 0" }}>
              {c12(F_RD, <>➡ {b12("S", "L")} = <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span style={{ textDecoration: "underline wavy", textDecorationColor: F_OR }}>{b12("S", "U")}</span><span style={{ fontSize: 10.5 }}>BR</span></span> + <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}><span style={{ textDecoration: "underline wavy", textDecorationColor: F_OR }}>({b12("S", "U")} − {b12("B")})(1 − {t12}){BS12}</span><span style={{ fontSize: 10.5 }}>FR</span></span></>)}
            </span>
            <br />➡ {b12("S", "L")} = {b12("S", "U")}{"{"}1 + (1 − {t12}){BS12}{"}"} &nbsp;&nbsp;&nbsp;<span style={F_NOTE}>∵ {b12("B")} = 0</span>
          </div>
          <div style={F_P}>② 자산베타란 자산의 위험을 의미하며 자산이 부채와 자기자본으로 구성되므로 부채의 위험과 자기자본의 위험으로 가중평균하여 구할 수 있다.</div>
          <div style={F_EQ}>
            • 무부채기업 : {b12("A", "U")} = {b12("S", "U")}
            <br />• 부채기업 : {b12("A", "L")} = {b12("S", "L")}{SV12} + {b12("B")}{BV12} = {b12("S", "L")}{SV12} &nbsp;&nbsp;<span style={F_NOTE}>∵ {b12("B")} = 0</span>
          </div>
          <div style={F_P}>③ <Fi>MM</Fi>63 1명제에 따르면 부채기업의 가치는 무부채기업의 가치에 레버리지이득을 합한 것이므로 {b12("A", "L")}은 {b12("S", "U")}와 {b12("B")}를 무부채기업의 가치와 레버리지이득의 가치를 가중치로 가중평균하여 구할 수 있다.</div>
          <div style={F_EQ}>
            • {b12("A", "L")}<FFrac n={V12("L")} d={V12("L")} /> = {b12("A", "U")}<FFrac n={V12("U")} d={V12("L")} /> + {b12("B")}<FFrac n={Bt} d={V12("L")} />
            <br />➡ {b12("A", "L")}{V12("L")} = {b12("A", "U")}{V12("U")} &nbsp;&nbsp;<span style={F_NOTE}>∵ {b12("B")} = 0</span>
            <br />➡ {b12("A", "L")}{V12("L")} = {b12("A", "U")}({V12("L")} − {Bt}) &nbsp;&nbsp;<span style={F_NOTE}>∵ {V12("L")} = {V12("U")} + {Bt}</span>
            <br />➡ {b12("S", "L")}{SV12}{V12("L")} = {b12("S", "U")}({S12("L")} + {B12} − {Bt})
            <br />➡ {b12("S", "L")} = {b12("S", "U")}{"{"}1 + (1 − {t12}){BS12}{"}"}
          </div>
          <FFig title="• 그림 12  법인세가 있을 때의 자산베타" minWidth={600}>
            <div style={{ textAlign: "center" }}>
              {BS12box(<><Fi>U</Fi>기업</>, <>{c12(F_OR, b12("A", "U"))} ← {V12("U")}</>, <>{S12("U")} → {c12(F_BL, b12("S", "U"))}</>)}
              <span style={{ color: F_RD, fontSize: 18 }}>&gt;</span>
              {BS12box(<><Fi>L</Fi>기업</>, <>{c12(F_OR, b12("S", "U"))} ← {V12("U")}<br />{c12("#8B6BB5", b12("B"))} ← {Bt}</>, <>{B12} → {c12(F_GR, b12("B"))}<br />{S12("L")} → {c12(F_BL, b12("S", "L"))}</>)}
            </div>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", textAlign: "center", marginTop: 6 }}>
              {b12("A", "U")} = {b12("S", "U")} &nbsp;&nbsp;&gt;&nbsp;&nbsp; {b12("S", "U")}<FFrac n={V12("U")} d={V12("L")} /> + {b12("B")}<FFrac n={Bt} d={V12("L")} /> = {b12("A", "L")} = {b12("S", "L")}{SV12} + {b12("B")}{BV12}
              <br />↓ {b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")})(1 − {t12}){BS12}
            </div>
          </FFig>
          <FFig title="• 그림 13  자본구조이론과 CAPM" minWidth={600}>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", lineHeight: 2 }}>
              <Fi>E</Fi>(<Fi>R<sub>U</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + <u><Fi>RP<sub>m</sub></Fi> × {c12(F_BL, b12("S", "U"))}</u><sub>{c12(F_BL, "BRP")}</sub> = {k12("e", "U")} = {rho}
              <br />
              <Fi>E</Fi>(<Fi>R<sub>L</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + <u><Fi>RP<sub>m</sub></Fi> × {c12(F_BL, b12("S", "L"))}</u><sub>{c12(F_BL, "BRP + FRP")}</sub> = {k12("e", "L")} = {rho} + {c12(F_GR, <>({rho} − {k12("d")})(1 − {t12}){BS12}</>)}
            </div>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", lineHeight: 2, marginTop: 6 }}>
              {rho} = {k12("e", "U")} : &nbsp;|— <Fi>R<sub>f</sub></Fi> —|— {c12(F_OR, <><Fi>RP<sub>m</sub></Fi> × {b12("S", "U")}</>)} ({c12(F_BL, "영업Risk")}) —|
              <br />
              {k12("e", "L")} : &nbsp;|— <Fi>R<sub>f</sub></Fi> —|— {c12(F_OR, <><Fi>RP<sub>m</sub></Fi> × {b12("S", "U")}</>)} ({c12(F_BL, "영업Risk")}) —|— {c12(F_GR, <><Fi>RP<sub>m</sub></Fi> × ({b12("S", "L")} − {b12("S", "U")}) = ({k12("e", "U")} − {k12("d")})(1 − {t12})<FFrac n={B12} d={<Fi>S</Fi>} /></>)} ({c12(F_GR, "재무Risk")}) —|
              <br />
              <span style={F_NOTE}>전체 위험프리미엄 = <Fi>RP<sub>m</sub></Fi> × {b12("S", "L")}</span>
            </div>
          </FFig>
          <div style={{ border: `2px solid ${HL_YELLOW}`, borderRadius: 8, padding: 4, margin: "10px 0" }}>
            <FFig title="• 그림 14  MM모형과 하마다모형" minWidth={560}>
              <table style={{ ...F_TBL, tableLayout: "fixed" }}>
                <tbody>
                  <tr>
                    <td style={{ ...F_TDC, color: F_RD, width: 90 }}>하마다</td>
                    <td style={{ ...F_TDC, background: "rgba(224,160,80,0.10)" }}>
                      {c12(F_OR, b12("S", "L"))} = {c12(F_BL, b12("S", "U"))} + ({c12(F_BL, b12("S", "U"))} − {c12(F_GR, b12("B"))})(1 − {t12}){BS12}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ ...F_TDC, color: "#8B6BB5" }}><Fi>SML</Fi></td>
                    <td style={{ ...F_TDC, background: "rgba(200,120,180,0.08)", textAlign: "left" }}>
                      {c12(F_OR, "↓")} {k12("e", "L")} = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}{b12("S", "L")}
                      <br />
                      {c12(F_BL, "↓")} {rho} = {k12("e", "U")} = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}{b12("S", "U")}
                      <br />
                      {c12(F_GR, "↓")} {k12("d")} = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}{b12("B")}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ ...F_TDC, color: F_RD }}><Fi>MM</Fi>2</td>
                    <td style={{ ...F_TDC, background: "rgba(224,160,80,0.10)" }}>
                      {c12(F_OR, k12("e", "L"))} = {c12(F_BL, rho)} + ({c12(F_BL, rho)} − {c12(F_GR, k12("d"))})(1 − {t12})<FFrac n={B12} d={<Fi>S</Fi>} />
                    </td>
                  </tr>
                </tbody>
              </table>
            </FFig>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>3. 베타에 반영된 위험의 범위 <span style={{ border: `1px solid ${F_BL}`, borderRadius: 4, padding: "0 4px", fontSize: 11, color: F_BL }}>심화</span></>}>
          <div style={F_P}>① <Fi>CAPM</Fi>에 의한 개별주식의 체계적위험을 의미하는 베타는 다음과 같다.</div>
          <div style={F_EQ}>• <Fi>β<sub>i</sub></Fi> = <FFrac n={<><Fi>Cov</Fi>(<Fi>R<sub>i</sub></Fi>, <Fi>R<sub>m</sub></Fi>)</>} d={<><Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>)</>} /></div>
          <div style={F_P}>② 무부채기업의 수익률을 <Fi>R<sub>U</sub></Fi>, 부채기업의 수익률을 <Fi>R<sub>L</sub></Fi>이라고 하면 다음과 같다.</div>
          <div style={F_EQ}>
            • <Fi>R<sub>U</sub></Fi> = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={S12("U")} /> &nbsp;&nbsp;&nbsp; • <Fi>R<sub>L</sub></Fi> = <FFrac n={<>({EBIT12} − <Fi>I</Fi>)(1 − {t12})</>} d={S12("L")} />
          </div>
          <div style={F_P}>
            ③ 영업이익(<Fi>EBIT</Fi>)에서 이자비용(<Fi>I</Fi>)이 차감됨에 따라서 부채기업의 수익률(<Fi>R<sub>L</sub></Fi>)이 무부채기업의 수익률(<Fi>R<sub>U</sub></Fi>)보다 영업이익의 변동에 대해서 더 크게 변동하며, 이는 부채기업의 수익률(<Fi>R<sub>L</sub></Fi>)에 재무레버리지가 반영되어 있음을 의미한다.
            <br />④ <Fi>EBIT</Fi>의 변동가능성(영업위험)만 반영한 베타({b12("S", "U")})와 재무레버리지까지 반영한 베타({b12("S", "L")})는 다음과 같다.
          </div>
          <div style={F_EQ}>
            • {b12("S", "U")} = <FFrac n={<><Fi>Cov</Fi>(<Fi>R<sub>U</sub></Fi>, <Fi>R<sub>m</sub></Fi>)</>} d={<><Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>)</>} /> &nbsp;&nbsp;&nbsp; • {b12("S", "L")} = <FFrac n={<><Fi>Cov</Fi>(<Fi>R<sub>L</sub></Fi>, <Fi>R<sub>m</sub></Fi>)</>} d={<><Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>)</>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 부채베타를 고려한 모형">
          <div style={F_P}>채무불이행 상황이 발생할 수 있으면 채권자는 채무불이행위험을 부담하게 되며, 이 경우 타인자본비용은 무위험이자율보다 크며, 부채베타는 0보다 크다.</div>
          <div style={F_EQ}>• {fy(<>{k12("d")} = <Fi>E</Fi>(<Fi>R<sub>d</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("B")} &gt; <Fi>R<sub>f</sub></Fi></>)} &nbsp;&nbsp;&nbsp;&nbsp;∵ {b12("B")} &gt; 0</div>
          <div style={F_P}>
            <b>(1) 법인세가 없는 경우</b>
            <br />① 법인세가 없는 경우 영업위험이 동일한 무부채기업의 자산베타({b12("A", "U")})와 부채기업의 자산베타({b12("A", "L")})는 동일하다.
          </div>
          <div style={F_EQ}>
            • 무부채기업 : {b12("A", "U")} = {b12("S", "U")} &nbsp;&nbsp;&nbsp; • 부채기업 : {b12("A", "L")} = {b12("S", "L")}{SV12} + {b12("B")}{BV12}
            <br />• {b12("A", "U")} = {b12("A", "L")} ➡ {b12("S", "U")} = {b12("S", "L")}{SV12} + {b12("B")}{BV12} ➡ {b12("S", "U")} = {b12("S", "L")}<FFrac n={S12("L")} d={<>{S12("L")} + {B12}</>} /> + {b12("B")}<FFrac n={B12} d={<>{S12("L")} + {B12}</>} />
            <br />➡ ({S12("L")} + {B12}){b12("S", "U")} = {b12("S", "L")}{S12("L")} + {b12("B")}{B12} ➡ {b12("S", "L")} = <FFrac n={<>{b12("S", "U")}{S12("L")} + {b12("S", "U")}{B12} − {b12("B")}{B12}</>} d={S12("L")} />
            <br />➡ {c12(F_RD, <>{b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")}){BS12}</>)}
          </div>
          <div style={F_P}>
            <b>(2) 법인세가 있는 경우</b>
            <br />① 법인세가 있더라도 영업위험이 동일한 무부채기업의 자산베타({b12("A", "U")})와 무부채기업의 주식베타({b12("S", "U")})는 동일하다.
          </div>
          <div style={F_EQ}>• {b12("A", "U")} = {b12("S", "U")}</div>
          <div style={F_P}>② 부채기업의 자산베타({b12("A", "L")})는 차변측면({V12("L")} = {V12("U")} + {Bt})과 대변측면({V12("L")} = {S12("L")} + {B12})에서 각각 가중평균이 가능하다.</div>
          <div style={F_EQ}>
            • 차변측면 : {b12("A", "L")} = {b12("S", "U")}<FFrac n={V12("U")} d={V12("L")} /> + {b12("B")}<FFrac n={Bt} d={V12("L")} /> &nbsp;&nbsp;&nbsp; • 대변측면 : {b12("A", "L")} = {b12("S", "L")}{SV12} + {b12("B")}{BV12}
          </div>
          <div style={F_P}>③ 자산베타를 이용하여 부채기업의 주식베타를 구할 수 있다.</div>
          <div style={F_EQ}>
            • {b12("A", "L")} = {b12("S", "U")}<FFrac n={V12("U")} d={V12("L")} /> + {b12("B")}<FFrac n={Bt} d={V12("L")} /> = {b12("S", "L")}{SV12} + {b12("B")}{BV12}
            <br />➡ {b12("S", "U")}({S12("L")} + {B12} − {Bt}) + {b12("B")}{Bt} = {b12("S", "L")}{S12("L")} + {b12("B")}{B12}
            <br />➡ {b12("S", "L")} = <FFrac n={<>{b12("S", "U")}{S12("L")} + {b12("S", "U")}(1 − {t12}){B12} − {b12("B")}(1 − {t12}){B12}</>} d={S12("L")} />
            <br />➡ {c12(F_RD, <>{b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")})(1 − {t12}){BS12}</>)}
          </div>
          <div style={F_SCROLL}>
            <table style={{ ...F_TBL, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={F_TH}>구분</th>
                  <th style={F_TH}>법인세가 없는 경우(<Fi>t</Fi> = 0)</th>
                  <th style={F_TH}>법인세가 있는 경우(<Fi>t</Fi> &gt; 0)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}>무위험부채 ({b12("B")} = 0)</td>
                  <td style={F_TDC}>{b12("S", "L")} = {b12("S", "U")}(1 + {BS12})</td>
                  <td style={F_TDC}>{b12("S", "L")} = {b12("S", "U")}{"{"}1 + (1 − {t12}){BS12}{"}"}</td>
                </tr>
                <tr>
                  <td style={F_TDC}>위험부채 ({b12("B")} &gt; 0)</td>
                  <td style={F_TDC}>{b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")}){BS12}</td>
                  <td style={{ ...F_TDC, border: `2px solid ${HL_YELLOW}` }}>
                    <span style={{ color: CRITICAL_COLOR }}>★</span> {b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")})(1 − {t12}){BS12}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. CAPM, MM모형, 하마다모형 간의 관계">
          <FFig title="• 그림 15  기업가치 계산구조(법인세가 없을 때)" minWidth={760}>
            <Fin12Flow
              x0={200} y0={320} W={1060} H={770}
              boxes={[
                [290, 485, 115, 70, F_GR, <>{b12("A", "U")} = {b12("S", "U")}</>],
                [703, 485, 115, 70, F_GR, b12("S", "L")],
                [1118, 485, 115, 70, F_GR, b12("A", "L")],
                [290, 745, 115, 70, F_RD, <>{rho} = {k12("e", "U")}</>],
                [703, 745, 115, 70, F_RD, k12("e", "L")],
                [1118, 745, 115, 70, F_RD, k12("0", "L")],
                [703, 988, 115, 70, F_BL, S12("L")],
                [290, 1040, 115, 70, F_BL, V12("U")],
                [1118, 1040, 115, 70, F_BL, V12("L")],
              ]}
              paths={[
                [F_GR, [[310, 450], [310, 395], [335, 368], [1095, 368], [1118, 390], [1118, 448]], true],
                [F_GR, [[348, 481], [640, 481]], true],
                [F_GR, [[761, 481], [1058, 481]], true],
                ...[290, 703, 1118].flatMap((x) => [[F_OR, [[x, 522], [x, 572]]], [F_OR, [[x, 625], [x, 708]], true]]),
                [F_RD, [[348, 747], [640, 747]], true],
                [F_RD, [[761, 747], [1058, 747]], true],
                [F_RD, [[299, 781], [299, 825], [338, 862], [1068, 862], [1107, 832], [1107, 783]], true],
                [F_BL, [[290, 781], [290, 868]]],
                [F_BL, [[290, 942], [290, 1003]], true],
                [F_BL, [[703, 781], [703, 951]], true],
                [F_BL, [[1118, 781], [1118, 868]]],
                [F_BL, [[1118, 942], [1118, 1003]], true],
                [F_BL, [[761, 990], [1058, 1027]], true],
                [F_BL, [[348, 1040], [1058, 1040]], true],
              ]}
              labels={[
                [703, 346, F_GR, <>{b12("A", "U")} = {b12("S", "U")} = {b12("A", "L")}</>],
                [494, 446, F_GR, <>{b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")}){fq12(B12, S12("L"))}</>],
                [885, 446, F_GR, <>{b12("A", "L")} = {b12("S", "L")}{fq12(S12("L"), V12("L"))} + {b12("B")}{fq12(B12, V12("L"))}</>],
                [330, 600, F_OR, <>{rho} = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("S", "U")}</>],
                [703, 600, F_OR, <>{k12("e", "L")} = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("S", "L")}</>],
                [1078, 600, F_OR, <>{k12("0", "L")} = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("A", "L")}</>],
                [485, 712, F_RD, <>{k12("e", "L")} = {rho} + ({rho} − {k12("d")}){fq12(B12, S12("L"))}</>],
                [900, 712, F_RD, <>{k12("0", "L")} = {k12("e", "L")}{fq12(S12("L"), V12("L"))} + {k12("d")}{fq12(B12, V12("L"))}</>],
                [633, 843, F_RD, <>{rho} = {k12("0", "L")}</>],
                [292, 905, F_BL, <>{V12("U")} = {fq12(EBIT12, rho)}</>],
                [785, 903, F_BL, <>{S12("L")} = {fq12(<>{EBIT12} − <Fi>I</Fi></>, k12("e", "L"))}</>],
                [1118, 905, F_BL, <>{V12("L")} = {fq12(EBIT12, k12("0", "L"))}</>],
                [905, 985, F_BL, <>{V12("L")} = {S12("L")} + {B12}</>],
                [703, 1060, F_BL, <>{V12("L")} = {V12("U")}</>],
              ]}
            />
          </FFig>
          <div style={{ ...F_P, marginTop: 8 }}>
            <span style={{ color: CRITICAL_COLOR }}>★</span> <FMe>암기!!!!</FMe>
          </div>
          <FFig title="• 그림 16  기업가치 계산구조(법인세가 있을 때)" minWidth={800}>
            <Fin12Flow
              x0={180} y0={235} W={1110} H={800}
              boxes={[
                [307, 400, 115, 66, F_GR, <>{b12("A", "U")} = {b12("S", "U")}</>],
                [720, 400, 66, 66, F_GR, b12("S", "L")],
                [1135, 400, 115, 66, F_GR, b12("A", "L")],
                [307, 617, 115, 66, F_RD, <>{rho} = {k12("e", "U")}</>],
                [720, 617, 66, 66, F_RD, k12("e", "L")],
                [1135, 617, 115, 66, F_RD, <>세전{k12("0", "L")}</>],
                [1046, 745, 72, 62, F_RD, k12("0", "L")],
                [720, 913, 66, 62, F_BL, S12("L")],
                [307, 985, 115, 66, F_BL, V12("U")],
                [1043, 985, 113, 66, F_BL, V12("L")],
              ]}
              paths={[
                [F_GR, [[307, 367], [307, 330], [340, 298], [1107, 298], [1138, 325], [1138, 365]], true],
                [F_GR, [[365, 400], [685, 400]], true],
                [F_GR, [[753, 400], [1076, 400]], true],
                ...[307, 720, 1138].flatMap((x) => [[F_OR, [[x, 434], [x, 470]]], [F_OR, [[x, 518], [x, 582]], true]]),
                [F_RD, [[365, 617], [685, 617]], true],
                [F_RD, [[753, 617], [1076, 617]], true],
                [F_RD, [[722, 650], [722, 680], [1008, 738]], true],
                [F_RD, [[318, 650], [318, 718], [352, 752], [1008, 752]], true],
                [F_BL, [[307, 650], [307, 950]], true],
                [F_BL, [[713, 650], [713, 768]]],
                [F_BL, [[713, 834], [713, 880]], true],
                [F_BL, [[1046, 776], [1046, 950]], true],
                [F_BL, [[1138, 650], [1138, 805]]],
                [F_BL, [[1138, 880], [1138, 985], [1101, 985]], true],
                [F_BL, [[753, 913], [905, 913], [985, 950]], true],
                [F_BL, [[365, 985], [985, 985]], true],
              ]}
              labels={[
                [720, 263, F_GR, <>{b12("A", "L")} = {b12("S", "U")}{fq12(V12("U"), V12("L"))} + {b12("B")}{fq12(<>{B12}{t12}</>, V12("L"))}</>],
                [525, 362, F_GR, <>{b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")})(1 − {t12}){fq12(B12, S12("L"))}</>],
                [908, 362, F_GR, <>{b12("A", "L")} = {b12("S", "L")}{fq12(S12("L"), V12("L"))} + {b12("B")}{fq12(B12, V12("L"))}</>],
                [328, 494, F_OR, <>{rho} = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("S", "U")}</>],
                [720, 494, F_OR, <>{k12("e", "L")} = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("S", "L")}</>],
                [1120, 494, F_OR, <>세전{k12("0", "L")} = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("A", "L")}</>],
                [520, 580, F_RD, <>{k12("e", "L")} = {rho} + ({rho} − {k12("d")})(1 − {t12}){fq12(B12, S12("L"))}</>],
                [915, 580, F_RD, <>세전{k12("0", "L")} = {k12("e", "L")}{fq12(S12("L"), V12("L"))} + {k12("d")}{fq12(B12, V12("L"))}</>],
                [878, 664, F_RD, <>{k12("0", "L")} = {k12("e", "L")}{fq12(S12("L"), V12("L"))} + {k12("d")}(1 − {t12}){fq12(B12, V12("L"))}</>],
                [508, 712, F_RD, <>{k12("0", "L")} = {rho}(1 − {t12}{fq12(B12, V12("L"))})</>],
                [408, 840, F_BL, <>{V12("U")} = {fq12(<>{EBIT12}(1 − {t12})</>, rho)}</>],
                [712, 801, F_BL, <>{S12("L")} = {fq12(<>({EBIT12} − <Fi>I</Fi>)(1 − {t12})</>, k12("e", "L"))}</>],
                [946, 840, F_BL, <>{V12("L")} = {fq12(<>{EBIT12}(1 − {t12})</>, k12("0", "L"))}</>],
                [1166, 843, F_BL, <>{V12("L")} = {fq12(<>{EBIT12}(1 − {t12}) + <Fi>It</Fi></>, <>세전{k12("0", "L")}</>)}</>],
                [830, 933, F_BL, <>{V12("L")} = {S12("L")} + {B12}</>],
                [720, 1008, F_BL, <>{V12("L")} = {V12("U")} + {B12}{t12}</>],
              ]}
            />
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin12-capm" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제5절 Miller 균형부채이론 ---------- */
function Fin12MillerContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const tb = (
    <Fi>
      t<sub>b</sub>
    </Fi>
  );
  const ts = (
    <Fi>
      t<sub>s</sub>
    </Fi>
  );
  const ts_ = <Fi>t*</Fi>;
  const r0 = (
    <Fi>
      r<sub>0</sub>
    </Fi>
  );
  const I = <Fi>I</Fi>;
  const flow = (rows) => (
    <table style={{ ...F_TBL, width: "auto", margin: "6px auto" }}>
      <tbody>
        {rows.map(([from, t, to, col], i) => (
          <tr key={i}>
            <td style={{ ...F_TDC, border: 0 }}>{from}</td>
            <td style={{ ...F_TDC, border: 0, color: col }}>— {t} →</td>
            <td style={{ ...F_TDC, border: `1px solid ${col}`, background: "rgba(255,255,255,0.03)" }}>{to}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F12_EYE} title="제5절 Miller 균형부채이론" />
        <GxLegend />

        <ContentBox accent={ACCENT} label="1. 소득세의 과세구조">
          <div style={F_P}>① 이자소득세({tb}): 채권자의 소득인 이자에 대한 소득세</div>
          <div style={F_EQ}>• 채권자의 소득세 후 현금흐름: {I}(1 − {tb})</div>
          <div style={F_P}>② 주식소득세({ts}): 주주의 소득인 배당에 대한 소득세와 처분에 따른 자본이득세의 합</div>
          <div style={F_EQ}>• 주주의 소득세 후 현금흐름: ({EBIT12} − {I})(1 − {t12})(1 − {ts}) = ({EBIT12} − {I})(1 − {ts_})</div>
          <div style={F_P}>③ 주주의 총부담세금({ts_})은 법인세와 주식소득세의 합으로 구성되어 있다고 할 수 있다.</div>
          <div style={F_EQ}>• {ts_} = 1 − (1 − {t12})(1 − {ts})</div>
          <FFig title="• 그림 17  현금흐름의 귀속과 과세구조" minWidth={520}>
            <div style={F_NOTE}>(a) 이자소득세, 법인세, 주식소득세 — 영업활동 <Fi>EBIT</Fi></div>
            {flow([
              [I, <>{I}(1 − {tb})</>, "채권자", F_GR],
              [I, <>1 × {tb}</>, "정부", F_RD],
              [<>{EBIT12} − {I}</>, <>({EBIT12} − {I})(1 − {t12})(1 − {ts})</>, "주주", F_BL],
              [<>{EBIT12} − {I}</>, <>({EBIT12} − {I})(1 − {t12}) × {ts}</>, "정부", F_RD],
              [<>{EBIT12} − {I}</>, <>({EBIT12} − {I}) × {t12}</>, "정부", F_OR],
            ])}
            <div style={F_NOTE}>(b) 이자소득세, 주주총부담세 — 현금흐름 합계를 할인하면 기업가치</div>
            {flow([
              [I, <>{I}(1 − {tb})</>, "채권자", F_GR],
              [I, <>1 × {tb}</>, "정부", F_RD],
              [<>{EBIT12} − {I}</>, <>({EBIT12} − {I})(1 − {ts_})</>, "주주", F_BL],
              [<>{EBIT12} − {I}</>, <>({EBIT12} − {I}) × {ts_}</>, "정부", F_RD],
            ])}
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 개인소득세와 기업가치">
          <div style={F_P}>
            <b>(1) 이자소득세만 존재하는 경우</b>
            <br />① 동일한 사업을 하여 영업위험 및 영업이익(<Fi>EBIT</Fi>)이 동일하지만 단지 자본구조만 다른 <Fi>U</Fi>기업과 <Fi>L</Fi>기업이 있다고 가정한다.
            <br />② 투자자가 <Fi>L</Fi>기업의 주식을 매입하는 경우 기업의 이자비용으로 인하여 재무레버리지 효과가 발생한다. 또한 이자비용은 법인세를 감소시키며 이러한 이자비용 절세효과는 주주에게 귀속된다.
            <br />③ 투자자가 <Fi>U</Fi>기업의 주식을 매입하면서 <Fi>L</Fi>기업이 발행한 부채만큼 개인차입하는 경우 주식자체에서는 재무레버리지 효과가 없으나 개인차입으로 인한 재무레버리지효과가 발생한다. 또한 이자비용은 소득세를 감소시킨다.
            <br />④ 투자자가 <Fi>L</Fi>기업의 주식을 매입하는 전략과 <Fi>U</Fi>기업의 주식을 매입하면서 개인차입하는 전략의 연간 현금흐름은 <Fi>L</Fi>기업의 차입에서 발생하는 이자비용 절세효과인 <Fi>It</Fi>와 개인의 차입에서 발생하는 이자비용 절세효과인 <Fi>It<sub>b</sub></Fi>만큼 차이가 발생한다. (<Fi>It</Fi> − <Fi>It<sub>b</sub></Fi>)의 현재가치 차이를 레버리지이득이라 한다.
            <br />⑤ 세금효과로 인한 기업가치 증가분을 계산하려면 절세효과가 없는 경우와 비교해야 하므로 면세이자율이 기회비용이 된다. 따라서 레버리지이득에 적용할 할인율은 세금이 면제되는 면세이자율({r0})이다.
            <br />⑥ 채권자는 회사채 투자시 회사채의 세후 수익률({k12("d")}(1 − {tb}))이 최소한 면세이자율({r0})보다 같거나 커야 회사채에 투자하게 된다. 시장의 균형상태에서는 회사채의 세후 수익률({k12("d")}(1 − {tb}))이 면세이자율({r0})과 같아지게 된다.
            <br />⑦ 기업이 부채를 차입하여 이자비용이 발생하면 주주의 소득이 감소하여 법인세는 감소하지만 채권자의 소득 증가로 인해 이자소득세가 증가한다.
            <br />⑧ 이자소득세율이 법인세율보다 큰 경우에는 채권자에게 현금흐름을 귀속시키는 것이 더 많은 세금을 유출시키므로 부채사용을 줄여서 기업가치를 증가시킬 수 있다.
            <br />⑨ 이자소득세율이 법인세율보다 작은 경우에는 주주에게 현금흐름을 귀속시키는 것이 더 많은 세금을 유출시키므로 부채사용을 늘려서 기업가치를 증가시킬 수 있다.
            <br />⑩ 이자소득세율과 법인세율이 같은 경우에는 채권자에게 현금흐름을 귀속시키는 것과 주주에게 현금흐름을 귀속시키는 것이 무차별하므로 부채사용을 통해서 기업가치를 증가시킬 수 없다. 결국 이자소득세율과 법인세율이 같다면 자본구조를 변경해도 기업가치는 변하지 않는다.
            <br />
            &nbsp;&nbsp;➡ <Fi>MM</Fi>58과 동일한 결론
          </div>
          <div style={F_EQ}>⑪ {c12(F_RD, <>{V12("L")} = {V12("U")} + {B12}(<FFrac n={<>{t12} − {tb}</>} d={<>1 − {tb}</>} />)</>)}</div>
          <table style={{ ...F_TBL, width: "auto" }}>
            <thead>
              <tr>
                <th style={F_TH}>법인세율과 소득세율</th>
                <th style={F_TH}>세금감소효과</th>
                <th style={F_TH}>레버리지이득(<Fi>G</Fi>)</th>
                <th style={F_TH}>기업가치</th>
              </tr>
            </thead>
            <tbody>
              {[
                [">", ">", "G > 0", <>{V12("L")} &gt; {V12("U")}</>],
                ["=", "=", "G = 0", <>{V12("L")} = {V12("U")}</>],
                ["<", "<", "G < 0", <>{V12("L")} &lt; {V12("U")}</>],
              ].map(([a, b, g, v], i) => (
                <tr key={i}>
                  <td style={F_TDC}>{t12} {a} {tb}</td>
                  <td style={F_TDC}><Fi>It</Fi> {b} <Fi>It<sub>b</sub></Fi></td>
                  <td style={F_TDC}><Fi>{g}</Fi></td>
                  <td style={F_TDC}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <FFig title="• 그림 18  이자소득세가 존재하는 경우" minWidth={620}>
            <div style={{ textAlign: "center" }}>
              {BS12box(<><Fi>U</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("U")), c12(F_BL, S12("U")))}
              <span style={{ color: F_OR }}>+ {B12}(<FFrac n={<>{t12} − {tb}</>} d={<>1 − {tb}</>} />) →</span>
              {BS12box(<><Fi>L</Fi>기업 <Fi>BS</Fi></>, c12(F_OR, V12("L")), <>{c12(F_GR, B12)}<br />{c12(F_BL, S12("L"))}</>)}
            </div>
            <table style={{ ...F_TBL, width: "auto", margin: "10px auto" }}>
              <thead>
                <tr>
                  <th style={F_TH}>구분</th>
                  <th style={F_TH}><Fi>CF<sub>0</sub></Fi></th>
                  <th style={F_TH} colSpan={2}><Fi>CF<sub>t</sub></Fi></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}><Fi>L</Fi>주식 매입</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_RD}` }}>−{S12("L")}</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>+<Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>−{I}(1 − <Fi>t</Fi>) {c12(F_OR, <>= −{I} + <Fi>It</Fi></>)}</td>
                </tr>
                <tr>
                  <td style={F_TDC}><Fi>U</Fi>주식 매입<br />(개인)차입</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_RD}` }}>−{S12("U")}<br />+{B12}</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>+<Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</td>
                  <td style={{ ...F_TDC, border: `1px solid ${F_BL}` }}>−{I} + <Fi>It<sub>b</sub></Fi></td>
                </tr>
                <tr>
                  <td style={F_TDC}>합계</td>
                  <td style={F_TDC}><Fi>G</Fi></td>
                  <td style={F_TDC}>0</td>
                  <td style={F_TDC}>+<Fi>It</Fi> − <Fi>It<sub>b</sub></Fi></td>
                </tr>
              </tbody>
            </table>
            <div style={{ ...F_P, ...F_MATH, fontStyle: "normal", fontSize: 12.5 }}>
              {I} —{k12("d")}→ <FFrac n={I} d={k12("d")} /> = {B12} &nbsp;&nbsp; <Fi>It</Fi> —{k12("d")}→ <FFrac n={<Fi>It</Fi>} d={k12("d")} /> = <Fi>Bt</Fi> {c12(F_RD, "➡ 이자비용 절세효과의 현가")}
              <br />
              <Fi>It</Fi> − <Fi>It<sub>b</sub></Fi> —{k12("d")}(1 − {tb})→ <FFrac n={<><Fi>It</Fi> − <Fi>It<sub>b</sub></Fi></>} d={<>{k12("d")}(1 − {tb})</>} /> = {B12}<FFrac n={<>({t12} − {tb})</>} d={<>(1 − {tb})</>} /> {c12(F_RD, "➡ 레버리지이득")}
              <br />➡ +{S12("L")} = +{S12("U")} − {B12} + <FFrac n={<>(<Fi>It</Fi> − <Fi>It<sub>b</sub></Fi>)</>} d={<>{k12("d")}(1 − {tb})</>} /> = +{S12("U")} − {B12} + <FFrac n={<>{I}({t12} − {tb})</>} d={<>{k12("d")}(1 − {tb})</>} /> = +{S12("U")} − {B12} + {B12}<FFrac n={<>({t12} − {tb})</>} d={<>(1 − {tb})</>} />
              <br />
              {c12(F_OR, <>➡ +{S12("L")} + {B12} = +{S12("U")} + {B12}<FFrac n={<>({t12} − {tb})</>} d={<>(1 − {tb})</>} /> ➡ {V12("L")} = {V12("U")} + {B12}<FFrac n={<>({t12} − {tb})</>} d={<>(1 − {tb})</>} /></>)}
            </div>
          </FFig>
          <div style={F_P}>
            <b>(2) 이자소득세와 주식소득세가 존재하는 경우</b>
            <br />① 주식소득세가 존재하는 경우 법인세가 차감된 후의 이익이 주주의 개인소득이 되어 주식소득세 부담이 추가로 발생한다.
          </div>
          <div style={F_EQ}>
            ② {V12("L")} = {V12("U")} + {B12}(<FFrac n={<>{ts_} − {tb}</>} d={<>1 − {tb}</>} />)
            <br />➡ {V12("L")} = {V12("U")} + {B12}{"{"}<FFrac n={<>1 − (1 − {t12})(1 − {ts}) − {tb}</>} d={<>1 − {tb}</>} />{"}"}
            <br />➡ {V12("L")} = {V12("U")} + {B12}{"{"}1 − <FFrac n={<>(1 − {t12})(1 − {ts})</>} d={<>1 − {tb}</>} />{"}"}
          </div>
          <table style={{ ...F_TBL, width: "auto" }}>
            <thead>
              <tr>
                <th style={F_TH} colSpan={2}>법인세율과 소득세율</th>
                <th style={F_TH}>세금감소효과</th>
                <th style={F_TH}>레버리지이득(<Fi>G</Fi>)</th>
                <th style={F_TH}>기업가치</th>
              </tr>
            </thead>
            <tbody>
              {[
                [">", "<", ">", "G > 0", <>{V12("L")} &gt; {V12("U")}</>],
                ["=", "=", "=", "G = 0", <>{V12("L")} = {V12("U")}</>],
                ["<", ">", "<", "G < 0", <>{V12("L")} &lt; {V12("U")}</>],
              ].map(([a, b, c, g, v], i) => (
                <tr key={i}>
                  <td style={F_TDC}>{ts_} {a} {tb}</td>
                  <td style={F_TDC}>(1 − {t12})(1 − {ts}) {b} (1 − {tb})</td>
                  <td style={F_TDC}><Fi>It*</Fi> {c} <Fi>It<sub>b</sub></Fi></td>
                  <td style={F_TDC}><Fi>{g}</Fi></td>
                  <td style={F_TDC}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 회사채시장의 수요와 공급">
          <div style={F_P}>
            ① 회사채의 공급자(기업)
            <br />
            &nbsp;&nbsp;❶ 기업이 회사채를 발행하면 이자비용으로 인한 법인세 절감효과를 얻을 수 있으므로 자본조달에 따른 비용부담은 세후타인자본비용({k12("d")}(1 − {t12}))이 된다.
            <br />
            &nbsp;&nbsp;❷ 기업이 면세채를 발행하면 이자비용으로 인한 법인세 절감효과를 얻을 수 없으며, 자본조달에 따른 비용부담은 면세이자율({r0})이 된다.
            <br />
            &nbsp;&nbsp;❸ 기업은 면세채로 조달할 때보다 자금조달비용이 더 낮거나 같아야 회사채를 발행할 것이므로 공급가능한 회사채의 최대이자율은 면세이자율({r0})이다.
            <br />
            &nbsp;&nbsp;❹ 회사채의 공급곡선: {c12(F_BL, <>{k12("d")}(1 − {t12}) ≦ {r0} ➡ {k12("d")} ≦ <FFrac n={r0} d={<>(1 − {t12})</>} /></>)}
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;➡ 모든 기업에 적용되는 법인세율({t12})은 동일하므로 공급곡선은 수평선이 된다.
            <br />② 회사채의 수요자(개인)
            <br />
            &nbsp;&nbsp;❶ 개인이 회사채에 투자한 경우 이자수익에 대한 소득세 부담이 발생하여 세후 수익은 세후회사채이자율({k12("d")}(1 − {tb}))이 된다.
            <br />
            &nbsp;&nbsp;❷ 개인이 면세채에 투자한 경우 이자수익에 대한 소득세 부담이 없어 세후 수익은 면세이자율({r0})이 된다.
            <br />
            &nbsp;&nbsp;❸ 개인투자자는 면세채에 투자할 때 보다 더 높은 세후 수익을 얻을 수 있는 경우에만 회사채에 투자할 것이므로 개인이 요구하는 최소이자율은 면세이자율({r0})이다.
            <br />
            &nbsp;&nbsp;❹ 회사채의 수요곡선: {c12(F_BL, <>{k12("d")}(1 − {tb}) ≧ {r0} ➡ {k12("d")} ≧ <FFrac n={r0} d={<>(1 − {tb})</>} /></>)}
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;➡ 개인소득세는 차등세율이므로 소득세율에 따라 요구하는 회사채 이자율은 서로 다르므로 수요곡선은 우상향의 곡선이 된다.
          </div>
          <FFig title="• 그림 19  회사채 시장의 수요와 공급" minWidth={560}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, ...F_MATH, fontStyle: "normal", fontSize: 12.5, textAlign: "center" }}>
              <div>
                수요
                <div style={{ border: "1px solid #8A8F98", borderRadius: 8, padding: "6px 14px", margin: "4px 0" }}>개인</div>
                {c12(F_RD, <>{tb} = 차등세율</>)}
              </div>
              <div style={{ border: `1px dashed ${F_OR}`, borderRadius: 6, padding: 6 }}>
                {k12("d")}(1 − {tb})
                <br />≧
                <br />
                {r0}
                <div style={{ color: F_GR, marginTop: 4 }}>{k12("d")}(1 − {tb}) ≧ {r0}</div>
              </div>
              <div>
                <div style={{ border: "1px solid #8A8F98", borderRadius: 8, padding: "4px 8px", margin: 4 }}>회사채<br />(세전{k12("d")})</div>
                <div style={{ border: "1px solid #8A8F98", borderRadius: 8, padding: "4px 8px", margin: 4 }}>면세채<br />({r0})</div>
              </div>
              <div style={{ border: `1px dashed ${F_OR}`, borderRadius: 6, padding: 6 }}>
                {k12("d")}(1 − {t12})
                <br />≦
                <br />
                {r0}
                <div style={{ color: F_GR, marginTop: 4 }}>{k12("d")}(1 − {t12}) ≦ {r0}</div>
              </div>
              <div>
                공급
                <div style={{ border: "1px solid #8A8F98", borderRadius: 8, padding: "6px 14px", margin: "4px 0" }}>기업</div>
                {c12(F_RD, <>{t12} = 단일세율</>)}
              </div>
            </div>
            <div style={{ textAlign: "center", color: F_GR, marginTop: 8, ...F_MATH, fontStyle: "normal" }}>
              <FFrac n={r0} d={<>(1 − {tb})</>} /> ≦ {k12("d")} ≦ <FFrac n={r0} d={<>(1 − {t12})</>} />
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 회사채시장의 균형과 기업가치">
          <div style={F_P}>
            ① 밀러모형에서 법인세는 모든 기업에게 단일세율({t12})인 반면, 개인소득세는 개인의 소득수준에 따른 차등세율로 가정하였다. 또한 개인소득세는 채권의 이자소득세에 대한 이자소득세({tb})와 주식투자소득에 대한 주식소득세({ts})로 구분되는데 주식소득세는 0%로 가정하였다.
            <br />② {gx("회사채 시장에서 수요와 공급이 일치하는 균형상태에서는 법인세율과 개인소득세율이 같게 되며", "01③ · 40②")}, 회사채시장이 균형이 될 때까지 기업들이 발행한 부채량이 시장의 균형부채발행량이 된다.
          </div>
          <div style={F_EQ}>• 수요 = 공급 ➡ <FFrac n={r0} d={<>(1 − {tb})</>} /> = <FFrac n={r0} d={<>(1 − {t12})</>} /> ➡ {tb} = {t12}</div>
          <div style={F_P}>
            ③ 균형상태에서는 법인세율과 이자소득세율이 같아서 무부채기업과 부채기업의 가치에 차이가 나지 않는다.
            <br />④ 밀러모형에서는 {gx("경제전체의 최적 부채발행량만 존재할 뿐 개별기업의 최적 부채발행량 또는 최적자본구조는 존재하지 않는다", "33④")}.
          </div>
          <FFig title="• 그림 20  밀러의 균형부채이론" minWidth={460}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <FG w={400} h={220} xl="부채량" yl="kd" ox={false} items={[
                { t: "fn", f: (x) => 2 + 0.003 * Math.pow(x, 3.4), from: 0, to: 8.6, c: F_GR, label: "수요곡선" },
                { t: "line", pts: [[0, 5.5], [9.5, 5.5]], c: F_RD, label: "공급곡선" },
                { t: "line", pts: [[5.6, 0], [5.6, 5.5]], c: "#8A8F98", dash: true },
                { t: "pt", x: 5.6, y: 5.5 },
                { t: "yt", y: 2, s: "r0", line: false },
                { t: "txt", x: 0.4, y: 3.2, s: "t > tb → VL > VU", c: "#C7C2B4", size: 9.5 },
                { t: "txt", x: 6.6, y: 3.6, s: "t < tb → VL < VU", c: "#C7C2B4", size: 9.5 },
                { t: "txt", x: 1.2, y: 6.3, s: "균형: r0/(1−t) = r0/(1−tb) → t = tb → VL = VU", c: F_OR, size: 9.5 },
                { t: "xt", x: 5.6, s: "경제전체균형부채량" },
              ]} />
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="5. 세율의 변화와 시장균형">
          <div style={F_P}>
            ① 법인세율의 증가는 회사채 발행시 이자비용 절세효과를 증가시키므로 공급곡선을 수평 상승시킨다. 따라서 회사채의 전체 균형부채량이 증가하며 시장균형이자율도 상승한다.
            <br />② 소득세율의 증가는 특정 세율의 투자자가 회사채에 대해서 요구하는 수익률을 증가시키므로 수요곡선의 기울기를 가파르게 한다. 그러나 공급곡선의 변화가 없으므로 시장균형이자율은 변화가 없으나 회사채의 전체 균형부채량은 감소한다.
          </div>
          <FFig title="• 그림 21  세율의 변화와 회사채시장의 균형" minWidth={520}>
            <FGRow>
              <FG w={250} h={180} xl="B*" yl="kd" ox={false} items={[
                { t: "fn", f: (x) => 2 + 0.006 * Math.pow(x, 3.2), from: 0, to: 8.2, c: F_GR },
                { t: "line", pts: [[0, 4], [9, 4]], c: F_RD, label: "t Low" },
                { t: "line", pts: [[0, 7], [9, 7]], c: F_BL, label: "t High" },
                { t: "arrow", from: [6.9, 4.3], to: [6.9, 6.6], c: F_OR },
                { t: "pt", x: 4.9, y: 4 },
                { t: "pt", x: 6.4, y: 7 },
                { t: "yt", y: 2, s: "r0", line: false },
              ]} />
              <FG w={250} h={180} xl="B*" yl="kd" ox={false} items={[
                { t: "fn", f: (x) => 2 + 0.006 * Math.pow(x, 3.2), from: 0, to: 8.2, c: F_GR, label: "tb Low" },
                { t: "fn", f: (x) => 2 + 0.014 * Math.pow(x, 3.2), from: 0, to: 6.6, c: F_BL, label: "tb High" },
                { t: "line", pts: [[0, 5], [9, 5]], c: F_RD },
                { t: "pt", x: 4.6, y: 5 },
                { t: "pt", x: 5.8, y: 5 },
                { t: "yt", y: 2, s: "r0", line: false },
              ]} />
            </FGRow>
            <div style={{ ...F_NOTE, textAlign: "center" }}>(a) 법인세율의 상승 — 균형부채량 · 이자율 모두 증가 &nbsp;&nbsp;&nbsp; (b) 소득세율의 상승 — 이자율 불변, 균형부채량 감소</div>
          </FFig>
        </ContentBox>
        <ContentBox accent={ACCENT} label="6. DeAngelo & Masulis 모형">
          <div style={F_P}>
            ① {gx("비부채성감세효과", "실27④")}(감가상각비 절세효과, 투자세액공제 등)를 고려하여 단일법인세율하에서 각 기업의 유효법인세율은 달라질 수 있음을 가정하였다.
            <br />② 유효법인세율이 달라짐에 따라서 수평의 공급곡선이 우하향하는 형태로 변하여 경제전체의 균형부채량뿐만 아니라 {gx("개별기업의 최적부채량도 존재할 수 있다", "01④ · 33⑤")}.
          </div>
          <FFig title="• 그림 22  DeAngelo & Masulis 모형" minWidth={460}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <FG w={400} h={220} xl="부채량" yl="kd" ox={false} items={[
                { t: "fn", f: (x) => 2 + 0.003 * Math.pow(x, 3.4), from: 0, to: 8.6, c: F_GR, label: "수요곡선" },
                { t: "line", pts: [[0, 5.5], [9.5, 5.5]], c: F_RD, label: "Miller 공급" },
                { t: "fn", f: (x) => 8 - 0.08 * x * x, from: 0, to: 7.4, c: F_BL, label: "D&M 공급곡선" },
                { t: "line", pts: [[5.6, 0], [5.6, 5.5]], c: "#8A8F98", dash: true },
                { t: "pt", x: 5.6, y: 5.5 },
                { t: "yt", y: 2, s: "r0", line: false },
                { t: "txt", x: 0.4, y: 3.0, s: "t > tb → VL > VU", c: "#C7C2B4", size: 9.5 },
                { t: "xt", x: 5.6, s: "경제전체 · 개별기업 균형부채량" },
              ]} />
            </div>
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin12-miller" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제6절 레버리지이득의 가치 (2차) ---------- */
function Fin12GainContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const g = <Fi>g</Fi>;
  const It = <Fi>It</Fi>;
  const I1t = <><Fi>I<sub>1</sub></Fi><Fi>t</Fi></>;
  const kdt = <>{k12("d")}{t12}</>;
  const VU = (gr) => <>{V12("U")} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={gr ? <>{rho} − {g}</> : rho} /></>;
  const two = <span style={{ border: `1px solid ${F_RD}`, borderRadius: 4, padding: "0 4px", fontSize: 11, color: F_RD }}>2차</span>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F12_EYE} title={<>제6절 레버리지이득의 가치 {two}</>} />
        <GxLegend />

        <ContentBox accent={ACCENT} label="1. 이자비용 절세효과에 적용할 할인율">
          <div style={F_P}>
            <b>(1) MM모형 ({k12("d")}사용)</b>
            <br />① <Fi>MM</Fi>모형에서는 이자비용 절세효과의 위험이 이자비용의 위험과 동일하므로 미래에 발생할 이자비용 절세효과의 현재가치를 구할 때 적용할 할인율로 {k12("d")}를 가정하나, 향후 부채규모가 불확실한 경우 이자비용 절세효과의 위험에 관해 언급하지 않는다.
            <br />② 부채기업의 자본비용 및 기업가치는 다음과 같다.
          </div>
          <div style={F_EQ}>
            • {b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")})(1 − {t12}){BS12}
            <br />• {k12("e", "L")} = {rho} + ({rho} − {k12("d")})(1 − {t12}){BS12} = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("S", "L")}
            <br />• {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12} = {rho}(1 − {t12}{BV12}) = {rho} − {rho}{t12}{BV12}
            <br />• {VU(false)}
            <br />• {V12("L")} = {V12("U")} + {c12(F_RD, <FFrac n={It} d={k12("d")} />)} = {V12("U")} + <Fi>Bt</Fi> = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("0", "L")} />
          </div>
          <div style={F_P}>
            <b>(2) Harris and Pringle(1985) − HR모형 ({rho}사용)</b>
            <br />① 기업이 부채비율을 항상 일정한 수준으로 유지하는 경우 부채조달액과 이에 따른 이자비용 절세효과는 기업의 향후 영업이익이나 현금흐름에 따라 유사하게 변동할 것이라고 주장한다. 즉 미래 영업이익이 변동하면 기업가치가 변동하고 일정한 부채비율을 유지하기 위해서는 부채조달액이 변동하여 이자비용과 이자비용 절세효과도 변동할 것이므로, 이자비용 절세효과의 변동위험은 영업이익의 변동위험과 동일할 것이라는 것이다.
            <br />② 부채기업의 자본비용 및 기업가치는 다음과 같다.
          </div>
          <div style={F_EQ}>
            • {b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")}){BS12}
            <br />• {k12("e", "L")} = {rho} + ({rho} − {k12("d")}){BS12} = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("S", "L")}
            <br />• {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12} = {rho} − {kdt}{BV12}
            <br />• {VU(false)}
            <br />• {V12("L")} = {V12("U")} + {c12(F_RD, <FFrac n={It} d={rho} />)} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("0", "L")} />
            <br />• <Fi>G</Fi> = <FFrac n={<><Fi>Ī<sub>1</sub></Fi><Fi>t</Fi></>} d={<>(1 + {rho})<sup>1</sup></>} /> + <FFrac n={<><Fi>Ī<sub>2</sub></Fi><Fi>t</Fi></>} d={<>(1 + {rho})<sup>2</sup></>} /> + <FFrac n={<><Fi>Ī<sub>3</sub></Fi><Fi>t</Fi></>} d={<>(1 + {rho})<sup>3</sup></>} /> + ⋯ = <FFrac n={It} d={rho} />
          </div>
          <div style={F_P}>③ <Fi>MM</Fi>58에서는 이자비용 절세효과에 대한 적절한 할인율로 {rho}를 주장한 셈이고, <Fi>MM</Fi>63에서는 이자비용 절세효과에 대한 적절한 할인율을 {k12("d")}로 수정한 것으로 볼 수 있다.</div>
          <div style={F_P}>
            <b>(3) Miles and Ezzell(1980) − ME모형 ({rho}와 {k12("d")}혼용)</b>
            <br />① 첫해의 이자비용 절세효과는 현재 부채로 확인 가능하므로 {k12("d")}로 할인하고, 그 이후의 이자비용 절세효과는 향후 기업가치가 영업 현금흐름의 변동에 따라 변동할 것이므로, 부채비율을 일정하게 유지하기 위하여 부채조달액도 변하게 되므로 이자비용 절세효과의 위험을 {rho}로 보아 이를 할인할 수 있다. 즉 부채수준을 1년에 한번 조정하여 일정 부채비율을 유지하고자 하는 기업에서 첫해의 절세효과는 {k12("d")}로 이후의 절세효과는 {rho}로 할인하여야 한다고 주장하였다.
            <br />② 부채기업의 자본비용 및 기업가치는 다음과 같다.
          </div>
          <div style={F_EQ}>
            • {k12("e", "L")} = {rho} + ({rho} − {k12("d")})(1 − <FFrac n={kdt} d={<>1 + {k12("d")}</>} />){BS12}
            <br />• {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12} = {rho} − {kdt}{BV12}(<FFrac n={<>1 + {rho}</>} d={<>1 + {k12("d")}</>} />)
            <br />• {VU(false)}
            <br />• {V12("L")} = {V12("U")} + {c12(F_RD, <><FFrac n={It} d={rho} />(<FFrac n={<>1 + {rho}</>} d={<>1 + {k12("d")}</>} />)</>)} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={k12("0", "L")} />
            <br />• <Fi>G</Fi> = <FFrac n={<><Fi>Ī<sub>1</sub></Fi><Fi>t</Fi></>} d={<>(1 + {k12("d")})<sup>1</sup></>} /> + <FFrac n={<><Fi>Ī<sub>2</sub></Fi><Fi>t</Fi></>} d={<>(1 + {k12("d")})(1 + {rho})<sup>1</sup></>} /> + <FFrac n={<><Fi>Ī<sub>3</sub></Fi><Fi>t</Fi></>} d={<>(1 + {k12("d")})(1 + {rho})<sup>2</sup></>} /> + ⋯ = <FFrac n="1" d={<>(1 + {k12("d")})</>} />{"{"}<FFrac n={It} d={rho} />(1 + {rho}){"}"} = <FFrac n={It} d={rho} />(<FFrac n={<>1 + {rho}</>} d={<>1 + {k12("d")}</>} />)
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 현금흐름의 성장">
          <div style={F_P}>① <Fi>MM</Fi>모형은 무성장 영구현금흐름을 가정하여 도출된 모형이지만, 현금흐름은 매년 일정한 비율로 성장한다고 가정하는 것이 더 현실적인 경우도 있다.</div>
          <div style={F_P}>
            <b>(1) MM모형({k12("d")}사용)</b>
            <br />① 현금흐름이 영구히 <Fi>g</Fi>%씩 성장한다고 가정할 때 부채기업의 자본비용 및 기업가치는 다음과 같다.
          </div>
          <div style={F_EQ}>
            • {k12("e", "L")} = {rho} + ({rho} − {k12("d")}){"{"}1 − (<FFrac n={kdt} d={<>{k12("d")} − {g}</>} />){"}"}{BS12}
            <br />• {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12} = {rho} − {kdt}{BV12} − ({rho} − {k12("d")})(<FFrac n={kdt} d={<>{k12("d")} − {g}</>} />){BV12}
            <br />• {VU(true)}
            <br />• {V12("L")} = {V12("U")} + <FFrac n={I1t} d={<>{k12("d")} − {g}</>} /> = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={<>{k12("0", "L")} − {g}</>} />
          </div>
          <div style={F_P}>② 현금흐름의 성장여부에 따라 식이 달라진다.</div>
          <div style={F_P}>
            <b>(2) Harris and Pringle(1985) − HR모형 ({rho}사용)</b>
            <br />① 현금흐름이 영구히 <Fi>g</Fi>%씩 성장한다고 가정할 때 부채기업의 자본비용 및 기업가치는 다음과 같다.
          </div>
          <div style={F_EQ}>
            • {b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")}){BS12}
            <br />• {k12("e", "L")} = {rho} + ({rho} − {k12("d")}){BS12} = <Fi>R<sub>f</sub></Fi> + {ERm12}{b12("S", "L")}
            <br />• {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12} = {rho} − {kdt}{BV12}
            <br />• {VU(true)}
            <br />• {V12("L")} = {V12("U")} + {c12(F_RD, <FFrac n={I1t} d={<>{rho} − {g}</>} />)} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={<>{k12("0", "L")} − {g}</>} />
          </div>
          <div style={F_P}>② 현금흐름 성장여부와 관계없이 식이 동일하다.</div>
          <div style={F_P}>
            <b>(3) Miles and Ezzell(1980) − ME모형 ({rho}와 {k12("d")}혼용)</b>
            <br />① 현금흐름이 영구히 <Fi>g</Fi>%씩 성장한다고 가정할 때 부채기업의 자본비용 및 기업가치는 다음과 같다.
          </div>
          <div style={F_EQ}>
            • {k12("e", "L")} = {rho} + ({rho} − {k12("d")})(1 − <FFrac n={kdt} d={<>1 + {k12("d")}</>} />){BS12}
            <br />• {k12("0", "L")} = {k12("e", "L")}{SV12} + {k12("d")}(1 − {t12}){BV12} = {rho} − {kdt}{BV12}(<FFrac n={<>1 + {rho}</>} d={<>1 + {k12("d")}</>} />)
            <br />• {VU(true)}
            <br />• {V12("L")} = {V12("U")} + {c12(F_RD, <><FFrac n={I1t} d={<>{rho} − {g}</>} />(<FFrac n={<>1 + {rho}</>} d={<>1 + {k12("d")}</>} />)</>)} = <FFrac n={<>{EBIT12}(1 − {t12})</>} d={<>{k12("0", "L")} − {g}</>} />
          </div>
          <div style={F_P}>② 현금흐름 성장여부와 관계없이 식이 동일하다.</div>
          <div style={F_SCROLL}>
            <table style={{ ...F_TBL, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={F_TH}></th>
                  <th style={F_TH}>{k12("d")}로 할인(<Fi>MM</Fi>63)</th>
                  <th style={F_TH}>{rho}로 할인(<Fi>HP</Fi>)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_TDC}>무성장 영구 <Fi>CF</Fi></td>
                  <td style={F_TDC}>
                    {b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")})(1 − {t12}){BS12}
                    <br />{k12("e", "L")} = {rho} + ({rho} − {k12("d")})(1 − {t12}){BS12}
                    <br />{k12("0", "L")} = {rho}(1 − {t12}{BV12}) = {rho} − {rho}{t12}{BV12}
                  </td>
                  <td style={F_TDC}>
                    {b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")}){BS12}
                    <br />{k12("e", "L")} = {rho} + ({rho} − {k12("d")}){BS12}
                    <br />{k12("0", "L")} = {rho} − {kdt}{BV12}
                  </td>
                </tr>
                <tr>
                  <td style={F_TDC}>고정성장 영구 <Fi>CF</Fi></td>
                  <td style={F_TDC}>
                    {b12("S", "L")} : 공식도출이 어려움
                    <br />{k12("e", "L")} = {rho} + ({rho} − {k12("d")}){"{"}1 − (<FFrac n={kdt} d={<>{k12("d")} − {g}</>} />){"}"}{BS12}
                    <br />{k12("0", "L")} = {rho} − {kdt}{BV12} − ({rho} − {k12("d")})(<FFrac n={kdt} d={<>{k12("d")} − {g}</>} />){BV12}
                  </td>
                  <td style={F_TDC}>
                    {b12("S", "L")} = {b12("S", "U")} + ({b12("S", "U")} − {b12("B")}){BS12}
                    <br />{k12("e", "L")} = {rho} + ({rho} − {k12("d")}){BS12}
                    <br />{k12("0", "L")} = {rho} − {kdt}{BV12}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fin12-gain" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제7~10절 파산비용 · 대리비용 · 신호 · 자본조달순위 ---------- */
function Fin12OtherContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const Bt = <><Fi>B</Fi><Fi>t</Fi></>;
  const bv = <Fi>B/V</Fi>;
  const sec = (t) => <div style={{ ...F_P, fontWeight: 700, color: ACCENT, fontSize: 15, marginTop: 4 }}>{t}</div>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F12_EYE} title="제7~10절 MM 이후의 자본구조이론" />
        <GxLegend />

        <ContentBox accent={ACCENT} label="제7절 파산비용이론">
          <div style={F_P}>
            ① 기업이 부채를 발행할수록 레버리지이득(<Fi>G</Fi>)이 증가하여 기업가치를 상승시키는 측면도 있지만, 채무를 제대로 상환하지 못하는 재무적 곤경상황(financial distress)에 처하게 되어 직간접적인 파산비용이 발생할 확률이 증가하여 기업가치를 하락시키는 측면도 고려해야 한다.
            <br />② {gx("기업가치가 상승하는 측면과 기업가치가 하락하는 측면을 동시에 고려", "29① · 33③ · 44b")}하여 두 효과가 동일한 지점이 기업가치가 극대화되는 최적자본구조가 된다.
            <br />③ 파산비용으로 인한 기업가치 감소분은 효율적시장에서 주가하락 또는 자기자본가치의 하락이 발생하므로 파산비용은 주주가 부담한다.
          </div>
          <div style={F_EQ}>④ {V12("L")} = {V12("U")} + {Bt} − <Fi>PV</Fi>(기대파산비용)</div>
          <FFig title="• 그림 23  파산비용과 기업가치" minWidth={460}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <FG w={420} h={220} xl="B/V" yl="기업가치" ox={false} items={[
                { t: "line", pts: [[0, 2], [9, 8]], c: F_BL, label: "VL = VU + Bt" },
                { t: "fn", f: (x) => (x < 4 ? 2 + (6 / 9) * x : 2 + (6 / 9) * x - 0.16 * Math.pow(x - 4, 2.2)), from: 4, to: 9, c: F_RD, label: "VL − PV(파산비용)" },
                { t: "line", pts: [[0, 2], [9, 2]], c: F_GR, label: "VU" },
                { t: "line", pts: [[6, 2], [6, 6]], c: "#8A8F98", dash: true },
                { t: "txt", x: 6.15, y: 6.4, s: "PV(기대파산비용)", c: F_OR, size: 9.5 },
                { t: "txt", x: 6.15, y: 3.6, s: "Bt", c: F_OR, size: 9.5 },
                { t: "yt", y: 2, s: "VU", line: false },
                { t: "xt", x: 6, s: "최적자본구조" },
              ]} />
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제8절 대리비용이론">
          <div style={F_P}>
            정보비대칭 상황에서 다음과 같은 대리비용이 발생할 수 있다.
            <br />① {gx("감시비용", "44c")}: 투자자가 경영자를 감시(monitoring)하는데 드는 비용이나 경영자의 행동유인을 변경시키기 위한 비용
            <br />② {gx("확증비용(구속비용)", "44c")}: 경영자 스스로가 투자자의 이익에 반하는 의사결정을 하지 않는다는 것을 확신시키는데 드는 비용
            <br />③ 잔여손실: 감시비용과 확증비용 이외에 경영자가 투자자의 이익을 최대화시키지 못하여 발생할 수 있는 투자자의 기회비용
          </div>
          {sec("1. 자본조달과 대리비용")}
          <div style={F_P}>
            <b>(1) 자기자본의 대리비용</b>
            <br />① 외부주주와 소유경영자(또는 내부주주)간의 이해상충으로 인해 발생하는 대리비용이다.
            <br />② 소유경영자 자신의 이익이나 효용을 증대시키기 위해 {gx("특권적 소비", "실19 라")}를 하거나 업무를 태만이 하여 발생하는 기업가치의 손실을 말한다.
            <br />③ {gx("외부주주의 지분율이 높을수록(소유경영자의 지분율이 낮을수록) 또는 지분의 분산정도가 심화될수록 더 크게 발생", "14① · 29⑤ · 40①")}하는 경향이 있다.
            <br />④ 자기자본의 대리비용을 방지하기 위하여 경영자에게 주가와 연동된 보상금(스톡옵션)을 지급하거나 외부감사나 사외이사제도를 도입한다. 또는 적대적 <Fi>M&amp;A</Fi>가 활발하게 이루어지거나 경영자 노동시장이 활성화된 경우 자기자본의 대리비용은 감소한다.
          </div>
          <div style={F_P}>
            <b>(2) 부채의 대리비용</b>
            <br />① 채권자와 주주(또는 소유경영자)간의 이해상충으로 인해 발생하는 대리비용이다.
            <br />② {gx("부채비율이 높은 기업", "14 · 40④")}의 소유경영자가 {gx("수익성이 없더라도 위험한 투자안이라면 채택하고(위험선호유인)", "29③ · 실19 다")}, {gx("수익성이 있는 투자안이라고 하더라도 위험이 작다면 채택되지 않을 수 있으며(과소투자유인)", "29④ · 실19 다")}, 예상치 못한 갑작스러운 배당이나 자사주매입 등(재산도피유인)으로 채권자에게 손해를 끼치는 의사결정을 할 수 있다.
            <br />③ 효율적시장에서 채권자들은 자신들이 손해를 입지 않기 위해 좀더 높은 이자율 등을 요구하게 되어 기업의 자본비용이 상승한다.
            <br />④ 부채의 대리비용을 방지하기 위하여 채권자는 사채계약서를 작성하여 배당이나 투자, 추가적인 사채발행을 제한하거나 인적·물적 담보를 요구한다.
          </div>
          <table style={{ ...F_TBL }}>
            <thead>
              <tr>
                <th style={F_TH}>대리비용</th>
                <th style={F_TH}>자기자본대리비용</th>
                <th style={F_TH}>타인자본대리비용</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={F_TDC}>이해상충관계</td><td style={F_TDC}>소유경영자 vs 외부주주</td><td style={F_TDC}>주주 vs 채권자</td></tr>
              <tr><td style={F_TDC}>발생상황</td><td style={F_TDC}>소유경영자 지분이 낮거나<br />지분 분산정도가 심할 때</td><td style={F_TDC}>부채비율이 높을 때</td></tr>
              <tr><td style={F_TDC}>발생비용</td><td style={F_TDC}>특권적 소비<br />경영자 태만</td><td style={F_TDC}>위험선호유인(과다투자유인)<br />과소투자유인(수익 투자포기유인)<br />재산도피유인</td></tr>
              <tr><td style={F_TDC}>방지수단</td><td style={F_TDC}>스톡옵션, 외부감사제도,<br />사외이사제도, 적대적<Fi>M&amp;A</Fi>활성화</td><td style={F_TDC}>사채계약서 작성,<br />인적·물적 담보요구</td></tr>
            </tbody>
          </table>
          <FFig title="• 그림 24  과소투자유인과 위험선호유인" minWidth={560}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                ["과소투자유인", "+10", "+15", "−15", "−5", "수익성이 높은 투자안 ➡ 채무불이행위험 감소 ➡ 부채가치 증가 ➡ 주주 부의 감소 ➡ 수익성이 높은 투자안 기각"],
                ["위험선호유인", "−10", "−15", "+15", "+5", "위험이 높은 투자안 ➡ 채무불이행위험 증가 ➡ 부채가치 감소 ➡ 주주 부의 증가 ➡ 위험이 높은 투자안 채택"],
              ].map(([h, npv, db, ds, sn, cap]) => (
                <div key={h}>
                  <div style={{ textAlign: "center", ...F_P, fontWeight: 700 }}>{h}</div>
                  <table style={{ ...F_TBL, fontSize: 12.5 }}>
                    <tbody>
                      <tr><td style={F_TD}><Fi>V</Fi> 100</td><td style={F_TD}>{c12(F_GR, <><Fi>B</Fi> 80</>)}<br /><span style={{ border: `1px solid ${F_RD}`, padding: "0 4px" }}>{db}</span> {c12(F_RD, h === "과소투자유인" ? "위험감소" : "")}</td></tr>
                      <tr><td style={F_TD}>+<Fi>OA</Fi> +50<br />{c12(F_OR, <><Fi>NPV</Fi> {npv}</>)}</td><td style={F_TD}>{c12(F_BL, <><Fi>S</Fi> 20 · +<Fi>S</Fi> +50</>)}<br />{c12(F_OR, <><Fi>NPV</Fi> {npv}</>)} <span style={{ border: `1px solid ${F_RD}`, padding: "0 4px" }}>{ds}</span> {c12(F_RD, h === "위험선호유인" ? "위험감소" : "")}</td></tr>
                    </tbody>
                  </table>
                  <div style={{ textAlign: "center", color: F_BL, ...F_MATH, fontStyle: "normal" }}>주주<Fi>NPV</Fi> = {sn}</div>
                  <div style={{ ...F_NOTE, marginTop: 4 }}>{cap}</div>
                </div>
              ))}
            </div>
          </FFig>
          {sec("2. 대리비용과 최적자본구조")}
          <div style={F_P}>
            ① 대리비용으로 인해 기업가치는 감소하고, 효율적시장에서는 기업가치의 감소분만큼 자기자본가치가 감소하므로 대리비용의 최종적인 부담자는 주주가 된다.
            <br />② 기업이 부채를 더 사용하게 되면 부채의 대리비용은 증가하지만 자기자본의 대리비용이 감소하여 {gx("총대리비용이 최소화되어 기업가치가 극대화되는 최적자본구조", "01② · 33②")}가 존재하게 된다.
          </div>
          <FFig title="• 그림 25  대리비용과 최적자본구조" minWidth={460}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <FG w={420} h={210} xl="B/V" yl="대리비용" ox={false} items={[
                { t: "fn", f: (x) => 1.2 + 9 / (x + 1.4), from: 0.6, to: 9, c: F_BL, label: "자기자본대리비용" },
                { t: "fn", f: (x) => 1.2 + 0.012 * Math.pow(x, 3), from: 0.6, to: 8.4, c: F_GR, label: "부채대리비용" },
                { t: "fn", f: (x) => 2.4 + 9 / (x + 1.4) + 0.012 * Math.pow(x, 3), from: 1, to: 8.2, c: F_RD, label: "총대리비용" },
                { t: "line", pts: [[4.7, 0], [4.7, 6.4]], c: "#8A8F98", dash: true },
                { t: "xt", x: 4.7, s: "최적투자규모" },
              ]} />
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제9절 신호이론">
          <div style={F_P}>
            ① 경영자가 가진 정보에 기초한 기업의 가치가 시장가격보다 높을 때 기업은 과소평가된 것이고, 경영자는 기업의 진정한 가치를 외부투자자에게 알려 기업가치를 증가시키려 하며, 자본구조의 변경을 통해 외부투자자에게 기업가치에 관한 신호를 전달한다.
            <br />② {gx("기업의 전망이 양호한 경우", "실19 마")} 경영자는 이러한 사실을 알리기 위하여 부채발행에 따른 제반 비용에도 불구하고 {gx("부채비율을 증가시켜", "실19 마")} 기업가치에 관한 정보를 외부에 알리고자 노력한다.
            <br />③ 부채발행을 통해 기업의 긍정적 내부정보를 간접적으로 시장에 알리게 되며, 내부정보에 의한 가격과 시장가격이 동일한 상태(신호균형)에 도달할 때까지 발행한 부채가 기업의 최적자본구조가 된다.
            <br />④ 경영자가 잘못된 신호를 보내는 경우 엄중한 패널티가 적용된다고 가정한다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제10절 자본조달순위이론">
          <div style={F_P}>
            ① <Fi>Myers</Fi>는 정보비대칭이 존재하는 경우 기업의 자본조달은 {gx("내부유보자금, 부채발행, 신주발행의 순서", "10b · 29② · 실19 바")}로 이루어짐을 주장하였다.
            <br />② 기업은 내부자금 사용을 선호하며, 자신들의 투자기회에 맞춰서 목표배당성향을 조정한다.
            <br />③ 외부자금이 필요하다면 가장 먼저 정보비대칭이 적은 증권인 부채를 이용할 것이며, 그 다음으로 전환사채와 같은 혼성증권, 마지막으로 주식을 발행할 것이다.
            <br />④ 정보비대칭 상황하에서 기업에게 우호적인 내부정보가 있는 경우 부채를 발행하고, 비우호적인 내부정보가 있는 경우 신주를 발행하는 것이 기존주주에게 유리할 수 있다. 이러한 자금조달이 외부에 신호를 전달하여 기업이 부채를 발행하는 경우 외부주주는 이를 유리한 신호로 받아들여 기업가치는 상승할 수 있으며, 신주발행시는 외부주주들이 이를 외면하여 기업가치가 하락할 수 있으므로 기업은 자본조달순서를 따를 수밖에 없을 것이다.
            <br />⑤ 내부유보자금과 외부 신주발행은 자본조달순위의 처음과 마지막이기 때문에 {gx("기업의 최적부채비율이 어떤 것인지에 대한 결론을 내리기 어렵다", "01⑤ · 10c · 40③")}.
            <br />⑥ 현실적으로 수익성이 높은 기업들의 부채비율이 낮은데 이러한 기업들이 이자비용 절세효과를 확실히 얻을 수 있음에도 불구하고 부채를 사용하지 않는 사실은 {gx("상충이론(trade−off theory)으로 설명이 불가능", "10a")}하다. 하지만 자본조달순위이론에 의하면 {gx("수익성이 높은 기업들이 주로 유보자금을 투자자금으로 사용하기 때문에 부채비율이 낮음", "실19 바 · 실27⑤")}을 설명할 수 있다.
          </div>
        </ContentBox>
        <GxExtra items={[
          ["44e", "영업현금흐름이 불변이면 V = FCFF / WACC → 최적자본구조에서 WACC가 극소(= 기업가치 최대)."],
          ["14②④⑤", "부채비율이 높은 기업 : 위험선호 · 과소투자 · 재산도피 유인 → 채권자가 부담하는 부채 대리비용이 높다 (낮은 기업은 반대)."],
          ["실19 다", "파산가능성이 높은 기업은 NPV < 0이라도 충분히 위험하면 채권자 부를 빼앗아 주주 부가 증가할 수 있다(위험선호유인)."],
          ["실27①", "성장성이 큰 기업은 채권자가 위험(성장)투자를 막을 수 있어 낮은 부채비율을 유지한다."],
          ["실27②", "담보자산 가치가 작은 기업은 부채조달비용이 높아 부채비율을 낮게 유지한다."],
          ["실27③", "고도로 특화된 제품을 생산하는 기업은 파산시 자산 처분가치가 낮아 파산비용이 크므로 부채를 적게 쓴다."],
          ["실27⑤", "유보이익이 많은 기업은 부채를 적게 사용한다 (자본조달순위이론)."],
        ]} />
        <NotesSection storageKey="notes-fin12-other" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   재무관리 CH.00 공식 모음 (2026-12-01 사용자 지시)
   - 강의노트 챕터마다 블록 하나. 공식 · 쓰이는 곳 · 의미 · 기호
   - 넣는 기준 (사용자 지시 2026-12-01) : 강의노트에서 형광펜(공식 또는 그 정의 문장) · ★ 표시된 공식만
   - 새 강의노트 챕터를 넣을 때마다 여기에도 블록을 추가한다
   - 예외 (사용자 지시 2026-12-15) : CH.09 는 필기를 안 해서 중요 공식을 직접 골라 넣음 → pick 태그 「추가 · 필기 없음」
   - ⚠ 검수 대기 (사용자 지시 2026-12-01) : 뒤 챕터 내용을 미리 끌어다 쓴 설명 — 해당 챕터가 들어오면 맞는지 검수하고 고칠 것
       · CH.04 FCFF 「쓰이는 곳 : FCFF를 WACC로 할인」 → 교재 Ch.8 기업가치평가
       · (2026-12-03 CH.08 제5~7절 입력 후 검수 완료 : CH.08 CML 「(→ SML)」 · 젠센지수 「성과평가 · 과소/과대평가 판단 (SML과 비교)」 — 강의노트 8-16 ~ 8-19와 일치)
       · (2026-12-01 CH.08 CAPM 제1~4절 입력 후 검수 완료 : CH.07 공분산 「베타」 · n개 자산 분산 「체계적위험」 — 강의노트 8장과 일치)
=================================================== */
const F0_TAG = { fontSize: 10.5, color: "#12181F", background: "rgba(230,200,70,0.85)", borderRadius: 3, padding: "1px 6px", marginLeft: 8, fontWeight: 700, verticalAlign: "middle" };
function F0({ name, eq, hl, star, pick, ask, where, mean, sym }) {
  return (
    <div style={{ borderTop: "1px solid #22282F", padding: "12px 0 10px" }}>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: "#EDE7D9" }}>
        {star && <span style={{ color: CRITICAL_COLOR, marginRight: 4 }}>{star}</span>}
        {name}
        {hl && <span style={F0_TAG}>형광펜</span>}
        {pick && <span style={{ ...F0_TAG, background: "rgba(111,168,199,0.85)" }}>{pick === true ? "추가 · 필기 없음" : pick}</span>}
      </div>
      {ask && (
        <div style={{ ...F_P, margin: "6px 0 2px", padding: "5px 10px", borderLeft: `3px solid ${F_OR}`, background: "rgba(224,160,80,0.08)", borderRadius: 3 }}>
          <span style={{ color: F_OR, fontWeight: 700, marginRight: 8 }}>문제 표현</span>
          {ask}
        </div>
      )}
      <div style={{ ...F_EQ, border: hl ? `2px solid ${HL_YELLOW}` : F_EQ.border, color: "#EDE7D9" }}>{eq}</div>
      <div style={{ ...F_P, display: "grid", gridTemplateColumns: "64px 1fr", columnGap: 8, rowGap: 2 }}>
        {where && (
          <>
            <span style={{ color: F_BL }}>쓰이는 곳</span>
            <span>{where}</span>
          </>
        )}
        {mean && (
          <>
            <span style={{ color: F_BL }}>의미</span>
            <span>{mean}</span>
          </>
        )}
        {sym && (
          <>
            <span style={{ color: F_BL }}>기호</span>
            <span>
              {sym.map(([k, v], i) => (
                <span key={i} style={{ display: "inline-block", marginRight: 14 }}>
                  <Fi>{k}</Fi> : {v}
                </span>
              ))}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
const s2 = (x) => (
  <>
    <Fi>σ</Fi>
    <sub>{x}</sub>
    <sup>2</sup>
  </>
);
const sg0 = (x) => (
  <>
    <Fi>σ</Fi>
    <sub>{x}</sub>
  </>
);
const w0 = (x) => (
  <>
    <Fi>w</Fi>
    <sub>{x}</sub>
  </>
);

function Fin0FormulasContent({ crumbItems, only, title = "공식 모음" }) {
  const ACCENT = SUBJECT_COLOR["재무관리"];
  const show = (ch) => !only || only.includes(ch);
  const P = (t) => <div style={{ ...F_NOTE, marginBottom: 4 }}>{t}</div>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="재무관리 · CH.00 공식 모음" title={title} sub="강의노트에서 형광펜 · ★ 표시된 공식만 — 새 챕터가 들어올 때마다 추가 (필기 없는 CH.09는 중요 공식을 골라 「추가」 표시) · 「문제 표현」 = 문제에서 이렇게 물어보면 이 공식" />

        {show("CH.04") && (
        <ContentBox accent={ACCENT} label="CH.04 확실성하 자산의 가치평가 (교재 Chapter 2)">
          <F0
            name="내재가치 · 순현재가치(NPV)"
            ask="「주식(자산)의 내재가치는?」 「투자안의 NPV는?」 → 미래 현금흐름을 할인한 현재가치(내재가치), 거기서 투자액을 뺀 값(NPV)"
            hl
            eq={
              <>
                <Fi>V</Fi>
                <sub>0</sub> = Σ <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={<>(1 + <Fi>R</Fi>)<sup>t</sup></>} /> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>NPV</Fi> = 내재가치 − 투자액
              </>
            }
            where="소득접근법(현금흐름할인법, DCF) · 투자안 평가"
            mean="NPV > 0 ⇔ 투자수익률 > 시장이자율 ⇔ 투자금액 < 내재가치 (NPV = 0이면 시장균형)"
            sym={[["CFₜ", "t시점 현금흐름"]]}
          />
          <F0
            name="영업현금흐름 (OCF)"
            ask="「매년 영업현금흐름은?」 「감가상각비 절세효과는?」 → 세후 영업이익 + 감가상각비 (이자는 빼지 않음)"
            star="★"
            eq={
              <>
                <Fi>OCF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> = <Fi>EBITDA</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> × <Fi>t</Fi>
              </>
            }
            where="기업 현금흐름 · 투자안 현금흐름(감가상각비 절세효과) · 손익분기점"
            mean="영업에서 세후로 벌어들인 현금. 이자비용은 할인율(WACC)에 반영하므로 현금흐름에서 빼지 않음"
            sym={[
              ["EBIT", "영업이익(이자 · 세금 차감 전)"],
              ["Dep", "감가상각비"],
              ["t", "법인세율"],
              ["Dep × t", "감가상각비 감세효과"],
            ]}
          />
          <F0
            name="기업잉여현금흐름 (FCFF)"
            ask="「잉여현금흐름(FCF, FCFF)은?」 「기업(영업)잉여현금흐름은?」 → OCF에서 자본적지출 · 순운전자본 증가를 뺀, 채권자+주주 몫 현금"
            star="★★★"
            eq={
              <>
                <Fi>FCFF</Fi> = <Fi>OCF</Fi> − (자본적지출 + 추가순운전자본) = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − (<Fi>Dep</Fi> + Δ<Fi>FA</Fi> + Δ<Fi>NWC</Fi>)
              </>
            }
            where="기업가치평가(FCFF를 WACC로 할인) · 성장 기업의 가치"
            mean="영업현금흐름에서 재투자에 쓴 돈을 빼고 채권자 · 주주에게 돌려줄 수 있는 현금"
            sym={[
              ["ΔFA", "고정자산 순투자(기말 − 기초 장부가)"],
              ["ΔNWC", "순운전자본 증가액"],
            ]}
          />
          <F0
            name="투자안의 증분현금흐름"
            ask="「투자안의 증분현금흐름은?」 「0시점 · 매년 · 종료시점 현금흐름은?」 → 투자 · 영업 · 처분(잔존가치, 운전자본 회수) 단계별로 투자 때문에 늘어난 현금"
            hl
            eq={
              <>
                Δ<Fi>CF</Fi> = 투자 후 현금흐름 − 투자 전 현금흐름
              </>
            }
            where="자본예산(NPV · IRR) · 대체투자 분석"
            mean="투자안 때문에 「새로 생기는」 현금만 반영 (매몰원가 제외, 기회비용 · 부수효과 포함)"
          />
        </ContentBox>
        )}

        {show("CH.05") && (
        <ContentBox accent={ACCENT} label="CH.05 자본예산기법 (교재 Chapter 2)">
          <F0
            name="순현재가치 (NPV)"
            ask="「NPV는?」 「NPV법으로 채택할 투자안은?」 → 현금흐름 현가 − 투자액. NPV > 0이면 채택"
            hl
            eq={
              <>
                <Fi>NPV</Fi> = Σ<sub>t=0</sub> <FFrac n={<>Δ<Fi>CF<sub>t</sub></Fi></>} d={<>(1 + <Fi>k</Fi>)<sup>t</sup></>} /> − Δ<Fi>IC</Fi>
              </>
            }
            where="투자안 채택 기준(NPV > 0 채택), 상호배타적이면 NPV 큰 것"
            mean="투자로 늘어나는 기업가치(주주부). 가치가산원칙이 성립하고 재투자수익률은 자본비용으로 가정"
            sym={[
              ["k", "자본비용(가중평균자본비용 WACC)"],
              ["ΔIC", "투자금액"],
            ]}
          />
          <F0
            name="피셔효과 · 명목과 실질"
            ask="「실질할인율(실질이자율)은?」 「명목현금흐름으로 NPV를 구하면?」 → (1 + 명목) = (1 + 실질)(1 + 물가상승률). 명목CF ↔ 명목할인율, 실질CF ↔ 실질할인율"
            hl
            eq={
              <>
                (1 + 명목<Fi>R</Fi>) = (1 + 실질<Fi>R</Fi>)(1 + <Fi>inf</Fi>) &nbsp;&nbsp;/&nbsp;&nbsp; 명목<Fi>CF<sub>t</sub></Fi> = 실질<Fi>CF<sub>t</sub></Fi>(1 + <Fi>inf</Fi>)<sup>t</sup> &nbsp;⟹&nbsp; 명목<Fi>NPV</Fi> = 실질<Fi>NPV</Fi>
              </>
            }
            where="인플레이션이 있는 투자안 평가"
            mean="명목현금흐름은 명목이자율로, 실질현금흐름은 실질이자율로 할인하면 NPV가 같음 (섞어 쓰면 오류)"
            sym={[["inf", "물가상승률"]]}
          />
          <F0
            name="내부수익률 (IRR)"
            ask="「IRR은?」 「NPV를 0으로 만드는 할인율은?」 → 현금흐름 현가 = 투자액이 되는 할인율"
            hl
            eq={
              <>
                Σ<sub>t=0</sub> <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup>t</sup></>} /> = 0 &nbsp;(<Fi>NPV</Fi> = 0)
              </>
            }
            where="투자안 채택 기준(IRR > 자본비용 채택)"
            mean="순현가를 0으로 만드는 할인율. 재투자수익률을 IRR로 가정하고 투자규모 차이는 무시"
          />
          <F0
            name="수정내부수익률 (MIRR)"
            ask="「MIRR(수정내부수익률)은?」 「재투자수익률이 자본비용일 때 수익률은?」 → 유입을 끝시점으로 재투자해 모은 미래가치와 투자액을 같게 하는 수익률"
            hl
            eq={
              <>
                <Fi>IC</Fi>(1 + <Fi>MIRR</Fi>)<sup>n</sup> = <Fi>CF</Fi>
                <sub>1</sub>(1 + <Fi>k</Fi>)<sup>n−1</sup> + <Fi>CF</Fi>
                <sub>2</sub>(1 + <Fi>k</Fi>)<sup>n−2</sup> + ⋯ + <Fi>CF<sub>n</sub></Fi>
              </>
            }
            where="IRR의 재투자 가정 문제 보완"
            mean="중간 현금유입을 자본비용 k로 재투자한 종가와 투자액을 같게 하는 수익률"
          />
          <F0
            name="증분내부수익률 (IIRR) · 피셔수익률"
            ask="「증분IRR은?」 「두 투자안의 NPV가 같아지는 할인율(피셔수익률)은?」 → (A − B) 현금흐름의 IRR = NPV 곡선 교차점"
            hl
            eq={
              <>
                <Fi>NPV</Fi>
                <sub>A−B</sub> = 0 이 되는 할인율 ⟹ <Fi>NPV<sub>A</sub></Fi> = <Fi>NPV<sub>B</sub></Fi>
              </>
            }
            where="상호배타적 투자안에서 NPV법과 IRR법이 충돌할 때"
            mean="IIRR > k 면 투자규모 큰 안(A) 선택. NPV곡선이 교차하는 할인율"
          />
          <F0
            name="손익분기점 (회계적 · 현금 · 재무적)"
            ask="「회계적(현금, 재무적) 손익분기점 판매량은?」 → 순이익 = 0 / 현금흐름 = 0 / NPV = 0이 되는 판매량"
            hl
            eq={
              <>
                회계적 : <Fi>Q</Fi> = <FFrac n={<><Fi>CFC</Fi> + <Fi>Dep</Fi></>} d={<><Fi>p</Fi> − <Fi>v</Fi></>} /> &nbsp;&nbsp; 현금 : <Fi>Q</Fi> ={" "}
                <FFrac n={<><Fi>CFC</Fi> − <FFrac n={<><Fi>Dep</Fi> × <Fi>t</Fi></>} d={<>1 − <Fi>t</Fi></>} /></>} d={<><Fi>p</Fi> − <Fi>v</Fi></>} />
                <br />
                재무적 : [{"{"}(<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi> − <Fi>CFC</Fi> − <Fi>Dep</Fi>
                {"}"}(1 − <Fi>t</Fi>) + <Fi>Dep</Fi>] × <Fi>PVIFA</Fi> − <Fi>IC</Fi> = 0
              </>
            }
            where="매출량 민감도 분석"
            mean="회계적 BEP : EBIT = 0 / 현금 BEP : OCF = 0 / 재무적 BEP : NPV = 0 이 되는 판매량"
            sym={[
              ["p · v", "단위당 판매가격 · 변동비"],
              ["CFC", "현금고정비"],
              ["Q", "판매량"],
            ]}
          />
        </ContentBox>
        )}

        {show("CH.06") && (
        <ContentBox accent={ACCENT} label="CH.06 위험과 평균-분산 기준 (교재 Chapter 3)">
          <F0
            name="공정한게임 (fair game)"
            ask="「위험회피형 투자자는 이 게임에 참가하는가?」 「공정한 게임이 되는 참가비는?」 → 기대이득 = 0인 게임. 위험회피자는 거부"
            hl
            eq={
              <>
                <Fi>W</Fi>
                <sub>0</sub> = <Fi>E</Fi>(<Fi>W</Fi>) &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>RP</Fi> = <Fi>E</Fi>(<Fi>W</Fi>) − <Fi>CEQ</Fi>
              </>
            }
            where="위험에 대한 태도 구분(위험회피 · 중립 · 선호) · 위험프리미엄"
            mean="참가해도 손실이나 이득을 보지 못할 것으로 예상되는 게임 — 현재부 = 기대부. 위험회피자는 공정한게임에 참가하지 않음(RP > 0)"
            sym={[
              ["W₀", "현재부"],
              ["E(W)", "기대부"],
              ["CEQ", "확실성등가"],
              ["RP", "위험프리미엄"],
            ]}
          />
          <F0
            name="기대수익률 · 분산 · 표준편차"
            ask="「기대수익률(E(R))은?」 「분산 · 표준편차는?」 → 확률가중평균 / 편차제곱의 확률가중평균"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R</Fi>) = Σ<Fi>R<sub>i</sub>p<sub>i</sub></Fi> = <Fi>R<sub>f</sub></Fi> + <Fi>RP</Fi>% &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>σ</Fi>
                <sup>2</sup> = Σ{"{"}
                <Fi>R<sub>i</sub></Fi> − <Fi>E</Fi>(<Fi>R</Fi>){"}"}
                <sup>2</sup>
                <Fi>p<sub>i</sub></Fi> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>σ</Fi> = √<Fi>σ</Fi>
                <sup>2</sup>
              </>
            }
            where="평균-분산 기준 · 포트폴리오 이론 전반"
            mean="기대수익률 = 수익성, 표준편차(분산) = 위험(실현수익률이 기대수익률에서 벗어나는 정도)"
            sym={[
              ["Rᵢ", "상황 i의 수익률"],
              ["pᵢ", "상황 i의 확률"],
            ]}
          />
        </ContentBox>
        )}

        {show("CH.07") && (
        <ContentBox accent={ACCENT} label="CH.07 포트폴리오 선택이론 (교재 Chapter 3)">
          <F0
            name="공분산 · 상관계수"
            ask="「두 주식의 공분산(Cov)은?」 「상관계수(ρ)는?」 → 같이 움직이는 정도. ρ = Cov / (σA·σB)"
            hl
            eq={
              <>
                <Fi>σ<sub>AB</sub></Fi> = Σ{"{"}
                <Fi>R<sub>Ai</sub></Fi> − <Fi>E</Fi>(<Fi>R<sub>A</sub></Fi>){"}"}
                {"{"}
                <Fi>R<sub>Bi</sub></Fi> − <Fi>E</Fi>(<Fi>R<sub>B</sub></Fi>){"}"}
                <Fi>p<sub>i</sub></Fi> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>ρ<sub>AB</sub></Fi> = <FFrac n={<Fi>σ<sub>AB</sub></Fi>} d={<>{sg0("A")}{sg0("B")}</>} /> (−1 ≤ ρ ≤ 1)
              </>
            }
            where="포트폴리오 분산 · 분산투자효과 · 베타(CAPM)"
            mean="공분산 = 두 수익률이 같이 움직이는 방향, 상관계수 = 그것을 표준화한 정도"
          />
          <F0
            name="공분산 연산법칙"
            ask="「포트폴리오와 개별주식의 공분산은?」 「Cov(aX + bY, Z)는?」 → 공분산은 선형으로 쪼갤 수 있음"
            star="★"
            hl
            eq={
              <>
                <Fi>Cov</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>, <Fi>cX</Fi> + <Fi>dY</Fi>) = <Fi>ac Var</Fi>(<Fi>X</Fi>) + (<Fi>ad</Fi> + <Fi>bc</Fi>)<Fi>Cov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>) + <Fi>bd Var</Fi>(<Fi>Y</Fi>)
                <br />
                <Fi>Var</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>) = <Fi>a</Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>X</Fi>) + <Fi>b</Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>Y</Fi>) + 2<Fi>ab Cov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>)
              </>
            }
            where="포트폴리오 분산 · 개별자산과 포트폴리오의 공분산 · 베타 계산"
            mean="상수는 밖으로 빼고, 합은 나눠서 계산 (그림 그려서 풀기)"
          />
          <F0
            name="포트폴리오 기대수익률"
            ask="「포트폴리오 기대수익률은?」 → 투자비중 가중평균"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>p</sub></Fi>) = {w0("A")}<Fi>E</Fi>(<Fi>R<sub>A</sub></Fi>) + {w0("B")}<Fi>E</Fi>(<Fi>R<sub>B</sub></Fi>) &nbsp;&nbsp;({w0("A")} + {w0("B")} = 1)
              </>
            }
            where="포트폴리오 결합선 · 효율적 투자선"
            mean="개별 기대수익률의 가중평균 — 상관계수와 무관"
            sym={[["wᵢ", "투자비중"]]}
          />
          <F0
            name="포트폴리오 분산"
            ask="「포트폴리오 분산(표준편차)은?」 → w₁²σ₁² + w₂²σ₂² + 2w₁w₂Cov"
            hl
            eq={
              <>
                <Fi>σ<sub>p</sub></Fi>
                <sup>2</sup> = {w0("A")}
                <sup>2</sup>
                {s2("A")} + {w0("B")}
                <sup>2</sup>
                {s2("B")} + 2{w0("A")}
                {w0("B")}
                {sg0("A")}
                {sg0("B")}
                <Fi>ρ<sub>AB</sub></Fi> = {w0("A")}
                <Fi>σ<sub>Ap</sub></Fi> + {w0("B")}
                <Fi>σ<sub>Bp</sub></Fi>
              </>
            }
            where="분산투자효과 · 최소분산포트폴리오 · 공헌도(체계적위험의 출발)"
            mean="ρ가 작을수록 포트폴리오 위험이 줄어듦. 개별자산의 공헌도 = wᵢ × Cov(Rᵢ, Rp)"
            sym={[["σAp", "A와 포트폴리오의 공분산"]]}
          />
          <F0
            name="분산투자이득"
            ask="「분산투자효과(위험감소효과)는?」 → 가중평균 표준편차 − 포트폴리오 표준편차"
            hl
            eq={<>분산투자이득 = 상관계수가 1일 때의 표준편차 − 현재 상관계수에서의 표준편차</>}
            where="위험분산효과 측정"
            mean="ρ = 1이면 분산효과 0, ρ가 작을수록 이득이 커짐"
          />
          <F0
            name="최소분산포트폴리오 (MVP) 투자비중"
            ask="「최소분산포트폴리오(MVP)의 A주식 투자비중은?」 → 분산을 가장 작게 만드는 비중"
            star="★"
            hl
            eq={
              <>
                {w0("A")} = <FFrac n={<>{s2("B")} − <Fi>σ<sub>AB</sub></Fi></>} d={<>{s2("A")} + {s2("B")} − 2<Fi>σ<sub>AB</sub></Fi></>} /> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>Var</Fi>(<Fi>R<sub>MVP</sub></Fi>) = <Fi>Cov</Fi>(<Fi>R<sub>i</sub></Fi>, <Fi>R<sub>MVP</sub></Fi>)
              </>
            }
            where="최소분산포트폴리오 · 효율적 투자선의 시작점"
            mean="σp²를 wA로 미분해서 0으로 둔 해. 어떤 포트폴리오든 MVP와의 공분산 = MVP의 분산"
          />
          <F0
            name="MVP가 저위험자산 100%가 되는 상관계수"
            ask="「MVP가 A주식 100%가 되는 상관계수는?」 → ρ = σA / σB (σA < σB)"
            hl
            eq={
              <>
                <Fi>ρ<sub>AB</sub></Fi> = <FFrac n={sg0("B")} d={sg0("A")} /> &nbsp;&nbsp;(<Fi>σ<sub>A</sub></Fi> &gt; <Fi>σ<sub>B</sub></Fi>)
              </>
            }
            where="상관계수 범위 문제(분산투자효과가 나타나는 조건)"
            mean="ρ < σB/σA 이면 두 자산을 섞어야 위험이 줄어듦 (작은 표준편차 / 큰 표준편차)"
          />
          <F0
            name="n개 자산 동일비중 포트폴리오 분산"
            ask="「n개 주식에 동일비중 투자할 때 분산은?」 「n → ∞이면 남는 위험은?」 → 평균분산/n + (1 − 1/n)평균공분산 → 체계적위험(평균공분산)만 남음"
            hl
            eq={
              <>
                <Fi>σ<sub>p</sub></Fi>
                <sup>2</sup> = <FFrac n="1" d={<Fi>n</Fi>} />(<Fi>σ̄<sub>i</sub></Fi>
                <sup>2</sup> − <Fi>σ̄<sub>ij</sub></Fi>) + <Fi>σ̄<sub>ij</sub></Fi> &nbsp;⟹&nbsp; <Fi>n</Fi> → ∞ : <Fi>σ<sub>p</sub></Fi>
                <sup>2</sup> = <Fi>σ̄<sub>ij</sub></Fi>
              </>
            }
            where="체계적위험 · 비체계적위험 구분 (CAPM의 출발)"
            mean="자산 수를 늘리면 개별위험(분산평균)은 사라지고 공분산평균(체계적위험)만 남음"
            sym={[
              ["σ̄ᵢ²", "분산 평균"],
              ["σ̄ᵢⱼ", "공분산 평균"],
            ]}
          />
        </ContentBox>
        )}
        {show("CH.08") && (
        <ContentBox accent={ACCENT} label="CH.08 자본자산가격결정모형(CAPM) (교재 Chapter 4)">
          <F0
            name="자본배분선 (CAL)"
            ask="「무위험자산과 위험자산 결합 시 기대수익률은?」 「CAL의 기울기(보상변동성비율)는?」 → E(Rp) = Rf + [(E(R) − Rf)/σ]σp"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + {"{"}
                <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>A</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={sg0("A")} />
                {"}"}
                <Fi>σ<sub>p</sub></Fi> &nbsp;&nbsp;(<Fi>σ<sub>p</sub></Fi> = {w0("A")}{sg0("A")})
              </>
            }
            where="무위험자산 + 임의의 위험포트폴리오 A 결합 · 샤프지수(기울기) 비교"
            mean="무위험자산과 위험자산 A에 자금을 나눠 투자할 때의 위험-수익 직선. 기울기 = 샤프지수(RVAR, 표준편차 1단위당 위험프리미엄)"
            sym={[
              ["Rf", "무위험이자율"],
              ["wA", "위험자산 A 투자비중"],
              ["σp", "포트폴리오 표준편차"],
            ]}
          />
          <F0
            name="자본시장선 (CML)"
            ask="「CML상 포트폴리오의 기대수익률은?」 「시장포트폴리오 투자비중은?」 → 효율적 포트폴리오의 기대수익률 = Rf + 위험의 시장가격 × σp"
            star="★★"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + {"{"}
                <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={sg0("m")} />
                {"}"}
                <Fi>σ<sub>p</sub></Fi> &nbsp;&nbsp;(<Fi>σ<sub>p</sub></Fi> = {w0("m")}{sg0("m")})
              </>
            }
            where="효율적 포트폴리오(무위험자산 + 시장포트폴리오)의 기대수익률 · 최적포트폴리오 선택"
            mean="기울기가 가장 큰 CAL = 효율적 투자선. 효율적 포트폴리오만 설명하고 개별자산 · 비효율적 포트폴리오는 설명 못 함(→ SML)"
            sym={[
              ["E(Rm)", "시장포트폴리오 기대수익률"],
              ["σm", "시장포트폴리오 표준편차"],
              ["wm", "시장포트폴리오 투자비중"],
            ]}
          />
          <F0
            name="접점포트폴리오 조건"
            ask="「접점(최적위험)포트폴리오의 투자비중은?」 → 샤프비율(기울기)이 최대가 되는 위험자산 조합"
            star="★★★"
            hl
            eq={
              <>
                <FFrac n={<><Fi>E</Fi>(<Fi>R</Fi><sub>1</sub>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>σ<sub>1T</sub></Fi>} /> = ⋯ = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>n</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>σ<sub>nT</sub></Fi>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>T</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<><Fi>σ<sub>T</sub></Fi><sup>2</sup></>} />
              </>
            }
            where="접점(시장)포트폴리오 투자비중 구하기 (그림 02 : 연립방정식 후 비중 합 1로 재조정)"
            mean="위험 대비 수익률이 극대화되면 모든 자산의 위험(공분산) 1단위당 위험프리미엄이 같고, 접점포트폴리오의 분산 1단위당 위험프리미엄과 같음"
            sym={[["σiT", "자산 i와 접점포트폴리오의 공분산"]]}
          />
          <F0
            name="최적 시장포트폴리오 투자비중"
            ask="「효용을 극대화하는 위험자산(시장포트폴리오) 투자비중은?」 → y* = (E(Rm) − Rf) / (A·σm²)"
            eq={
              <>
                {w0("m")}
                <sup>*</sup> = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<>2<Fi>A</Fi>{sg0("m")}<sup>2</sup></>} />
              </>
            }
            where="CML 위 최적포트폴리오 선택 (무차별곡선 기울기 2Aσp = CML 기울기)"
            mean="E(Rm)↑ → 비중↑, 위험회피도 A↑ · σm↑ → 비중↓"
            sym={[["A", "위험회피계수"]]}
          />
          <F0
            name="베타 (β)"
            ask="「주식의 베타는?」 「체계적위험은?」 → β = Cov(Ri, Rm) / σm²"
            star="★"
            hl
            eq={
              <>
                <Fi>β<sub>i</sub></Fi> = <FFrac n={<><Fi>Cov</Fi>(<Fi>R<sub>i</sub></Fi>, <Fi>R<sub>m</sub></Fi>)</>} d={<><Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>)</>} /> = <FFrac n={<Fi>σ<sub>im</sub></Fi>} d={<>{sg0("m")}<sup>2</sup></>} /> = <FFrac n={sg0("i")} d={sg0("m")} />
                <Fi>ρ<sub>im</sub></Fi> &nbsp;&nbsp; (<Fi>β<sub>m</sub></Fi> = 1, <Fi>β<sub>p</sub></Fi> = Σ<Fi>w<sub>i</sub>β<sub>i</sub></Fi>)
              </>
            }
            where="CAPM · SML의 위험 척도 · 시장모형 기울기 · 포트폴리오 베타"
            mean="개별주식의 체계적위험을 시장포트폴리오 위험 기준으로 나타낸 상대적 크기 (β > 1 공격적, β < 1 방어적)"
            sym={[
              ["σim", "개별주식의 체계적위험(시장포트폴리오와의 공분산)"],
              ["ρim", "개별주식과 시장의 상관계수"],
            ]}
          />
          <F0
            name="시장모형 · 증권특성선 (SCL)"
            ask="「증권특성선(SCL)의 기울기 · 절편은?」 「시장모형에 의한 기대수익률은?」 → Ri = αi + βiRm + ei (기울기 = 베타)"
            hl
            eq={
              <>
                <Fi>R̃<sub>i</sub></Fi> = <Fi>α<sub>i</sub></Fi> + <Fi>β<sub>i</sub>R̃<sub>m</sub></Fi> + <Fi>ẽ<sub>i</sub></Fi> &nbsp;⟹&nbsp; <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>α<sub>i</sub></Fi> + <Fi>β<sub>i</sub></Fi>
                <Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>)
              </>
            }
            where="개별자산 위험 분해 · 베타 추정(회귀분석) · 젠센지수"
            mean="시장수익률(독립변수)과 개별자산 수익률(종속변수)의 단순선형회귀. 기울기 = β(체계적위험), 잔차 = 비체계적위험. 가정 : E(e) = 0, Cov(Rm, e) = 0, Cov(ei, ej) = 0"
            sym={[
              ["αi", "절편(E(Rm) = 0일 때의 E(Ri))"],
              ["ẽi", "잔차"],
            ]}
          />
          <F0
            name="젠센지수 (Jensen's α)"
            ask="「젠센의 알파는?」 「과소 · 과대평가 여부는?」 → 실제(기대)수익률 − SML 균형수익률. α > 0이면 과소평가(매수)"
            hl
            eq={
              <>
                <Fi>α<sub>i</sub></Fi>
                <sup>*</sup> = <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) − [<Fi>R<sub>f</sub></Fi> + <Fi>β<sub>i</sub></Fi>
                {"{"}
                <Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>
                {"}"}]
              </>
            }
            where="성과평가 · 주가의 과소/과대평가 판단 (SML과 비교)"
            mean="정상수익률을 넘는 비정상수익률. 시장균형이면 α* = 0 → SML 성립"
          />
          <F0
            name="개별자산 위험의 분해"
            ask="「체계적위험(분산)과 비체계적위험(분산)은?」 → σi² = βi²σm² + σe²"
            hl
            eq={
              <>
                <Fi>Var</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>β<sub>i</sub></Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>) + <Fi>Var</Fi>(<Fi>e<sub>i</sub></Fi>)
              </>
            }
            where="총위험 = 체계적위험 + 비체계적위험 · 결정계수"
            mean="Cov(Rm, e) = 0 이므로 분산이 체계적 부분(β²σm²)과 비체계적 부분(잔차분산)으로 나뉨"
          />
          <F0
            name="결정계수 (ℝ²)"
            ask="「결정계수(R²)는?」 「총위험 중 체계적위험 비율은?」 → R² = βi²σm² / σi² = ρim²"
            hl
            eq={
              <>
                ℝ<sup>2</sup> = <Fi>ρ<sub>im</sub></Fi>
                <sup>2</sup> = <FFrac n={<><Fi>β<sub>i</sub></Fi><sup>2</sup>{sg0("m")}<sup>2</sup></>} d={<>{sg0("i")}<sup>2</sup></>} /> = <FFrac n="체계적위험" d="총위험" />
              </>
            }
            where="시장모형의 설명력 · 체계적위험 비율 문제"
            mean="총위험 중 체계적위험이 차지하는 비율 (클수록 시장 변동으로 개별주식 변동을 잘 설명)"
          />
          <F0
            name="시장모형의 상관계수"
            ask="「시장모형하에서 두 주식의 상관계수는?」 → ρij = βiβjσm² / (σiσj)"
            eq={
              <>
                <Fi>ρ<sub>AB</sub></Fi> = <Fi>ρ<sub>Am</sub></Fi> × <Fi>ρ<sub>Bm</sub></Fi>
                <br />
                ∵ <Fi>ρ<sub>AB</sub></Fi> = <FFrac n={<Fi>σ<sub>AB</sub></Fi>} d={<>{sg0("A")}{sg0("B")}</>} /> = <FFrac n={<><Fi>β<sub>A</sub>β<sub>B</sub></Fi>{sg0("m")}<sup>2</sup></>} d={<>{sg0("A")}{sg0("B")}</>} /> = <FFrac n={<Fi>σ<sub>Am</sub></Fi>} d={<>{sg0("A")}{sg0("m")}</>} /> × <FFrac n={<Fi>σ<sub>Bm</sub></Fi>} d={<>{sg0("B")}{sg0("m")}</>} /> &nbsp;(<Fi>β<sub>i</sub></Fi> = <Fi>σ<sub>im</sub></Fi> / {sg0("m")}<sup>2</sup>)
              </>
            }
            where="두 자산의 상관계수를 시장과의 상관계수로 구할 때 (시장모형 공분산 βAβBσm²를 상관계수로 바꾼 것)"
            mean="자산끼리는 시장이라는 공통요인을 통해서만 같이 움직이므로, 두 자산의 상관계수 = 각자 시장과의 상관계수의 곱. 시장모형이 성립하면 추정값 = 정확한 값 (손글씨 메모)"
            sym={[
              ["ρAm · ρBm", "A · B와 시장포트폴리오의 상관계수"],
              ["σAB", "A와 B의 공분산"],
            ]}
          />
          <F0
            name="시장모형의 공분산 · 포트폴리오 분산"
            ask="「시장모형하 두 주식의 공분산은?」 「포트폴리오 분산은?」 → Cov = βiβjσm², 포트폴리오 = βp²σm² + Σw²σe²"
            hl
            eq={
              <>
                <Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>B</sub></Fi>) = <Fi>β<sub>A</sub>β<sub>B</sub></Fi>
                <Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>) &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>Var</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>β<sub>p</sub></Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>) + <Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>)
                <br />
                균등투자 <Fi>n</Fi> → ∞ : <Fi>Var</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>β<sub>p</sub></Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>)
              </>
            }
            where="시장모형으로 공분산 · 포트폴리오 분산 추정"
            mean="잔차 간 공분산이 0이므로 자산 간 공분산은 공통요인(시장)에서만 생김. 충분히 분산투자하면 비체계적위험(잔차분산)은 0 → 체계적위험만 남음"
          />
          <F0
            name="증권시장선 (SML)"
            ask="「CAPM에 의한 균형(요구)수익률은?」 「SML상 기대수익률은?」 → E(Ri) = Rf + [E(Rm) − Rf]βi"
            star="★★★★"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>i</sub></Fi>
              </>
            }
            where="모든 위험자산(개별자산 · 비효율적 포트폴리오 포함)의 균형기대수익률 · 투자안의 자본비용(투자의사결정) · 과대/과소평가 판단 · 젠센지수의 정상수익률"
            mean="기대수익률 = 시차보상(Rf) + 위험보상({E(Rm) − Rf}β). 투자자는 체계적위험(β)에 대해서만 위험프리미엄을 요구하므로 β가 같으면 기대수익률도 같음. SML 위쪽 = 과소평가(기대수익률 과대), 아래쪽 = 과대평가. 효율적 포트폴리오(ρpm = 1)는 CML과 SML이 동일"
            sym={[
              ["βi", "체계적위험(σim / σm²)"],
              ["E(Rm) − Rf", "시장위험프리미엄 = SML 기울기"],
            ]}
          />
          <F0
            name="시장균형조건"
            ask="「시장이 균형일 때 성립하는 관계는?」 → 모든 자산의 (E(Ri) − Rf)/βi가 같음"
            hl
            eq={
              <>
                <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>σ<sub>im</sub></Fi>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<>{sg0("m")}<sup>2</sup></>} /> &nbsp;⟹&nbsp; <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>A</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>β<sub>A</sub></Fi>} /> = ⋯ = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>β<sub>i</sub></Fi>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>β<sub>m</sub></Fi>} />
              </>
            }
            where="SML 도출 · 차익거래 문제 (베타 1단위당 위험프리미엄 비교)"
            mean="개별자산의 체계적위험 대비 위험프리미엄 = 시장포트폴리오의 위험 대비 위험프리미엄. 다르면 비율이 큰 자산 매수(가격↑ · 기대수익률↓) · 작은 자산 매도 → 차익거래로 같아질 때까지 조정"
          />
          <F0
            name="시장위험프리미엄"
            ask="「시장위험프리미엄은?」 → E(Rm) − Rf"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>
              </>
            }
            where="SML의 기울기 · CAPM 기대수익률 계산"
            mean="베타가 1단위 증가할 때마다 추가되는 위험보상. 인플레이션 예상(Rf↑) → SML 수평상승(기울기 불변), 위험회피도↑ → 기울기↑"
          />
          <F0
            name="샤프지수 · 트레이너지수 · 젠센지수 (투자성과 분석)"
            ask="「샤프지수(트레이너지수, 젠센지수)로 성과가 가장 좋은 펀드는?」 → 초과수익/σ, 초과수익/β, 실제 − SML 수익률"
            hl
            eq={
              <>
                Sharpe <FFrac n={<><Fi>R<sub>p</sub></Fi> − <Fi>R<sub>f</sub></Fi></>} d={sg0("p")} /> &nbsp;&nbsp;/&nbsp;&nbsp; Treynor <FFrac n={<><Fi>R<sub>p</sub></Fi> − <Fi>R<sub>f</sub></Fi></>} d={<Fi>β<sub>p</sub></Fi>} /> &nbsp;&nbsp;/&nbsp;&nbsp; Jensen <Fi>R<sub>p</sub></Fi> − [<Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>p</sub></Fi>]
              </>
            }
            where="포트폴리오 투자성과 평가 · 순위 비교"
            mean="샤프(RVAR) = 총위험 대비 위험프리미엄 · 트레이너(RVOL) = 체계적위험 대비 위험프리미엄 · 젠센(AR) = CAPM 정상수익률에 비해 더 얻은 수익률"
            sym={[
              ["Rp", "포트폴리오 실현수익률"],
              ["σp · βp", "포트폴리오 총위험 · 체계적위험"],
            ]}
          />
          <F0
            name="실증검증 1단계 — 회귀계수 추정"
            ask="「1단계 회귀(시계열)로 추정한 베타는?」 → 개별주식 수익률을 시장수익률에 회귀"
            hl
            eq={
              <>
                <Fi>α<sub>i</sub></Fi> = <span style={{ textDecoration: "overline" }}><Fi>R<sub>i</sub></Fi></span> − <Fi>β<sub>i</sub></Fi><span style={{ textDecoration: "overline" }}><Fi>R<sub>m</sub></Fi></span>, &nbsp;<Fi>β<sub>i</sub></Fi> = <FFrac n={<><Fi>Cov</Fi>(<Fi>R<sub>i</sub></Fi>, <Fi>R<sub>m</sub></Fi>)</>} d={<><Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>)</>} /> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>α<sub>i</sub></Fi><sup>*</sup> = 실제<Fi>R</Fi> − 정상<Fi>R</Fi>
              </>
            }
            where="CAPM 실증검증 1단계(시계열분석으로 SCL 추정 → 베타 추정) · 블랙젠센모형(초과수익률 이용)"
            mean="회귀선은 평균점(R̄m, R̄i)을 지나므로 절편 = 평균수익률 − β × 시장평균수익률. 초과수익률 모형의 절편 α* = 비체계적위험을 부담한 대가(비정상수익률), α* / σei = 정보비율"
            sym={[
              ["R̄i · R̄m", "과거 수익률의 평균"],
              ["σei", "잔차의 표준편차"],
            ]}
          />
          <F0
            name="실증검증 2단계 — 횡단면 회귀식"
            ask="「2단계 횡단면 회귀에서 CAPM이 성립하려면 γ0 · γ1은?」 → γ0 = Rf, γ1 = E(Rm) − Rf"
            hl
            eq={
              <>
                <Fi>R<sub>i</sub></Fi> = <Fi>γ</Fi><sub>0</sub> + <Fi>γ</Fi><sub>1</sub><Fi>β<sub>i</sub></Fi> + <Fi>μ<sub>i</sub></Fi> &nbsp;&nbsp;(검증 : <Fi>γ</Fi><sub>0</sub> = <Fi>R<sub>f</sub></Fi>, <Fi>γ</Fi><sub>1</sub> = <Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>, <Fi>μ<sub>i</sub></Fi> = 0)
              </>
            }
            where="CAPM 실증검증 2단계(1단계에서 구한 베타로 SML과 같은 형식의 회귀분석)"
            mean="실증 결과 절편(γ0) > 무위험수익률, 기울기(γ1) < 시장위험프리미엄 → CAPM은 현실과 맞지 않고 제로베타CAPM에 부합. 초과수익률 모형이면 γ0 = 0 검증"
            sym={[
              ["γ0 · γ1", "절편 · 기울기 추정치"],
              ["μi", "잔차"],
            ]}
          />
        </ContentBox>
        )}
        {show("CH.09") && (
        <ContentBox accent={ACCENT} label="CH.09 차익거래가격결정모형(APT) (교재 Chapter 5)">
          {P("CH.09는 필기가 없어 형광펜 공식 + 시험에 자주 쓰는 공식을 골라 넣음 (「추가 · 필기 없음」 표시)")}
          <F0
            name="단일요인모형 (요인모형)"
            ask="「요인모형에 의한 수익률(기대수익률)은?」 → Ri = E(Ri) + biF + ei"
            hl
            eq={
              <>
                {R9("i")} − {E9(R9("i"))} = {b9("i")}<Fi>F</Fi> + {e9()} &nbsp;➡&nbsp; {R9("i")} = {E9(R9("i"))} + {b9("i")}<Fi>F</Fi> + {e9()}
              </>
            }
            where="개별자산 수익률 분해 · 분산/공분산 계산 · APT 도출의 출발점"
            mean="실제수익률 = 기대수익률 + 공통요인의 예측오차(F = f − E(f))에 의한 변동 + 기업특성 변동. 가정 E(F) = 0, E(e) = 0, Cov(F, e) = 0, Cov(ei, ej) = 0"
            sym={[
              ["bi", "공통요인 민감도"],
              ["F", "공통요인 예측오차"],
              ["ei", "기업특성 변동"],
            ]}
          />
          <F0
            name="요인모형의 분산 · 공분산"
            ask="「요인모형하에서 분산 · 공분산은?」 → σi² = bi²σF² + σe², Cov = bibjσF²"
            hl
            eq={
              <>
                {V9(R9("i"))} = {b9("i", 2)}{V9(<Fi>F</Fi>)} + {V9(e9())} &nbsp;&nbsp;&nbsp; {C9(R9("i"), R9("j"))} = {b9("i")}{b9("j")}{V9(<Fi>F</Fi>)}
              </>
            }
            where="총위험 = 체계적위험 + 비체계적위험 분해 · 두 자산 공분산"
            mean="시장모형과 같은 구조 (βi 대신 bi, Var(Rm) 대신 Var(F)). 공분산은 공통요인을 통해서만 생김"
          />
          <F0
            name="다요인모형"
            ask="「2요인모형에서 기대수익률(분산)은?」 → 요인마다 민감도 × 요인값을 더함"
            pick
            eq={<>{R9("i")} = {E9(R9("i"))} + {b9("i1")}{F9(1)} + {b9("i2")}{F9(2)} + ⋯ + {b9("ik")}{F9("k")} + {e9()}</>}
            where="2요인 · 3요인 문제의 수익률 · 분산 계산 (요인간 공분산 0 가정)"
            mean="공통요인이 k개. 2요인이면 Var(Ri) = bi1²Var(F1) + bi2²Var(F2) + Var(ei)"
          />
          <F0
            name="APT 균형식"
            ask="「APT에 의한 균형기대수익률은?」 「요인위험프리미엄(λ)은?」 「과대/과소평가된 주식은?」 → E(Ri) = λ0 + bi1λ1 + bi2λ2"
            pick
            eq={<>{E9(R9("i"))} = {L9(0)} + {L9(1)}{b9("i1")} + {L9(2)}{b9("i2")} + ⋯ + {L9("k")}{b9("ik")}</>}
            where="균형기대수익률 계산 · 과대/과소평가 판단 · λ 연립방정식 풀이"
            mean="차익거래기회가 없는 시장균형에서 기대수익률은 각 요인민감도에 비례 (λ = 요인 1단위당 위험프리미엄)"
            sym={[
              ["λ0", "모든 민감도 0인 자산 수익률 = Rf"],
              ["λk", "k요인 위험프리미엄"],
            ]}
          />
          <F0
            name="λ0 · 요인위험프리미엄 (요인포트폴리오)"
            ask="「요인포트폴리오의 기대수익률은?」 「요인 1단위당 위험프리미엄은?」 → 민감도 1인 순수요인 포트폴리오의 초과수익 = λ"
            pick
            eq={
              <>
                {L9(0)} = {Rf9} &nbsp;&nbsp;&nbsp; {L9("k")} = {E9(R9("Fk"))} − {Rf9}
              </>
            }
            where="요인포트폴리오 기대수익률이 주어질 때 λ 구하기"
            mean="요인포트폴리오 = k요인 민감도만 1, 나머지 0 → E(RFk) = λ0 + λk"
            sym={[["E(RFk)", "k번째 요인포트폴리오 기대수익률"]]}
          />
          <F0
            name="차익거래 포트폴리오 (복제포트폴리오) 조건"
            ask="「차익거래 이익은?」 「복제포트폴리오 투자비중은?」 → 투자액 0 · 요인민감도 0으로 만들고 남는 수익"
            pick
            eq={
              <>
                Σ{w9("i")} = 1(= {w9("T")}) &nbsp;·&nbsp; Σ{w9("i")}{b9("ik")} = {b9("Tk")} &nbsp;·&nbsp; Σ{w9("i")}{E9(R9("i"))} = {E9(R9("T"))}
              </>
            }
            where="차익거래 가능 여부 판단 · 차익거래 전략(복제포트폴리오 매수/매도) 구성"
            mean="동일한 자금 · 동일한 위험(민감도) · 동일한 수익률 → 셋 다 만족하면 차익거래기회 없음(균형)"
          />
          <F0
            name="단위당 요인프리미엄 균형"
            ask="「균형이면 (E(R) − Rf)/b는?」 → 모든 자산에서 같음 (= λ)"
            pick
            eq={
              <>
                <FFrac n={<>{E9(R9("i"))} − {Rf9}</>} d={b9("i1")} /> = <FFrac n={<>{E9(R9("j"))} − {Rf9}</>} d={b9("j1")} /> = {L9(1)}
              </>
            }
            where="단일요인 APT 문제 — 두 자산 비교로 차익거래 여부 · λ 계산"
            mean="민감도 1단위당 위험프리미엄이 모든 자산에서 같아야 균형 (공통요인 = 시장포트폴리오면 CAPM의 SML)"
          />
          <F0
            name="CAPM과 APT의 연결"
            ask="「단일요인이 시장포트폴리오일 때 APT는?」 → APT = CAPM (λ = E(Rm) − Rf, b = β)"
            pick
            eq={
              <>
                {B9("i")} = {b9("i1")}{B9("F1")} + {b9("i2")}{B9("F2")} &nbsp;&nbsp;&nbsp; {L9("k")} = {MRP9}
                {B9("Fk")}
              </>
            }
            where="CAPM · APT 동시 성립 가정 문제 (λ와 요인베타 관계)"
            mean="요인위험프리미엄 = 시장위험프리미엄 × 요인의 베타(βFk = Cov(Fk, Rm)/σm²)"
          />
          <F0
            name="Fama-French 3요인모형"
            ask="「3요인모형에 의한 기대수익률은?」 → 시장 + SMB(규모) + HML(가치) 요인"
            pick
            eq={
              <>
                {R9("it")} = <Fi>α<sub>i</sub></Fi> + {B9("iM")}{R9("Mt")} + {B9("iSMB")}<Fi>SMB<sub>t</sub></Fi> + {B9("iHML")}<Fi>HML<sub>t</sub></Fi> + {e9("it")}
              </>
            }
            where="FF 3요인 기대(초과)수익률 계산 · 요인 해석 문제"
            mean="시장요인 + 규모(SMB: 소형 − 대형) + 가치(HML: 고B/M − 저B/M). 모멘텀요인 추가 시 4요인"
          />
        </ContentBox>
        )}
        {show("CH.10") && (
        <ContentBox accent={ACCENT} label="CH.10 효율적 자본시장과 자본조달 (교재 Chapter 6)">
          <F0
            name="무성장 배당평가모형"
            ask="「무성장 주식의 이론적 주가는?」 → P0 = D / ke"
            hl
            eq={
              <>
                <Fi>P<sub>0</sub></Fi> = <FFrac n={<Fi>EPS<sub>1</sub></Fi>} d={k10("e")} /> = <FFrac n={<Fi>d<sub>1</sub></Fi>} d={k10("e")} />
              </>
            }
            where="순이익 전액 배당(유보 없음) 주식의 내재가치 · 무성장주가 (NPVGO 계산)"
            mean="영구연금의 현재가치. 할인율 = 주주 요구수익률(자기자본비용 ke)"
            sym={[["ke", "자기자본비용 = Rf + {E(Rm) − Rf}βi"]]}
          />
          <F0
            name="무성장 주식의 PER"
            ask="「무성장 주식의 PER은?」 → P/E = 1/ke (배당성향 100%)"
            hl
            eq={
              <>
                <FFrac n="1" d={k10("e")} /> = <FFrac n={<Fi>P<sub>0</sub></Fi>} d={<Fi>EPS<sub>1</sub></Fi>} /> = <Fi>PER</Fi> = 회수기간
              </>
            }
            where="PER로 자기자본비용 역산 · 무성장 PER 비교"
            mean="할인율의 역수가 PER — 무성장 주식에서 PER는 회수기간 의미"
          />
          <F0
            name="고정성장률모형 (항상성장모형)"
            ask="「항상성장모형에 의한 주가는?」 → P0 = D1 / (ke − g) — D1은 다음해 배당"
            star="★"
            hl
            eq={
              <>
                <Fi>P<sub>0</sub></Fi> = <FFrac n={<Fi>d<sub>1</sub></Fi>} d={<>{k10("e")} − <Fi>g</Fi></>} /> &nbsp;&nbsp;(<Fi>d<sub>1</sub></Fi> = <Fi>EPS<sub>1</sub></Fi>(1 − <Fi>b</Fi>) = <Fi>d<sub>0</sub></Fi>(1 + <Fi>g</Fi>))
              </>
            }
            where="성장주 내재가치 · 주가 · 배당 · 성장률 역산 문제 전부"
            mean="순이익 일부(b)를 ROE로 재투자 → 배당 · 주가가 g로 성장. d1은 다음 기 배당 (d0 아님 주의)"
            sym={[
              ["b", "유보비율"],
              ["g", "성장률"],
            ]}
          />
          <F0
            name="성장률 g"
            ask="「배당성장률(g)은?」 「지속가능성장률은?」 → g = 유보율(b) × ROE"
            hl
            eq={<>순이익성장률 = 배당성장률(<Fi>g</Fi>) = 유보비율(<Fi>b</Fi>) × 재투자수익률(<Fi>ROE</Fi>)</>}
            where="고정성장모형의 g 구하기"
            mean="유보한 만큼 ROE로 재투자해서 늘어나는 이익의 비율"
          />
          <F0
            name="주식 보유수익률 (자기자본비용)"
            ask="「주주의 요구수익률(자기자본비용)은?」 「기대수익률은?」 → ke = D1/P0 + g (배당수익률 + 성장률)"
            hl
            eq={
              <>
                {k10("e")} = <FFrac n={<Fi>d<sub>1</sub></Fi>} d={<Fi>P<sub>0</sub></Fi>} /> + <Fi>g</Fi> &nbsp;(= 배당수익률 + 자본이득률) &nbsp;&nbsp;&nbsp; 무성장: {k10("e")} = <FFrac n={<Fi>d<sub>1</sub></Fi>} d={<Fi>P<sub>0</sub></Fi>} />
              </>
            }
            where="배당평가모형으로 자기자본비용 추정 (P0는 균형주가라는 가정 필요 — 손글씨)"
            mean="신주발행비 f가 있으면 P0 대신 P0 − f. 유보이익의 자본비용은 발행비용 없는 ke"
          />
          <F0
            name="성장기회의 순현재가치 (NPVGO)"
            ask="「성장기회의 현재가치(PVGO, NPVGO)는?」 → 현재주가 − 무성장 가치(EPS1/ke)"
            hl
            eq={
              <>
                <Fi>NPVGO</Fi> = <FFrac n={<Fi>d<sub>1</sub></Fi>} d={<>{k10("e")} − <Fi>g</Fi></>} /> − <FFrac n={<Fi>EPS<sub>1</sub></Fi>} d={k10("e")} /> &nbsp;(주식가치 = 무성장주가 + NPVGO)
              </>
            }
            where="성장기회 가치 계산 · 성장이 주가를 올리는지 판단"
            mean="ROE > ke ➡ NPVGO > 0, ROE = ke ➡ 0, ROE < ke ➡ NPVGO < 0 (유보할수록 주가 하락)"
          />
          <F0
            name="PER"
            ask="「적정 PER은?」 「PER로 구한 적정주가는?」 → P0/EPS1 = (1 − b)/(ke − g)"
            hl
            eq={
              <>
                <Fi>PER</Fi> = <FFrac n={<Fi>P<sub>0</sub></Fi>} d={<Fi>EPS<sub>1</sub></Fi>} /> = <FFrac n={<>1 − <Fi>b</Fi></>} d={<>{k10("e")} − <Fi>g</Fi></>} /> = <FFrac n="1" d={k10("e")} /> + <FFrac n={<Fi>NPVGO</Fi>} d={<Fi>EPS<sub>1</sub></Fi>} />
              </>
            }
            where="PER 결정요인 · 적정 PER로 주가 추정 · PER 이상현상"
            mean="ke ↓, g ↑ → PER ↑. 유보율이 커진다고 반드시 PER ↑ 아님 (ROE > ke일 때만)"
          />
          <F0
            name="PBR"
            ask="「PBR은?」 → 주가/주당순자산 = PER × ROE"
            hl
            eq={
              <>
                <Fi>PBR</Fi> = <FFrac n={<Fi>P<sub>0</sub></Fi>} d={<Fi>BPS<sub>0</sub></Fi>} /> = <FFrac n={<><Fi>ROE</Fi> − <Fi>g</Fi></>} d={<>{k10("e")} − <Fi>g</Fi></>} /> &nbsp;&nbsp;&nbsp; <Fi>PBR</Fi> = <Fi>ROE</Fi> × <Fi>PER</Fi>
              </>
            }
            where="PBR 결정요인 · 주가와 장부가 비교"
            mean="ROE > ke ➡ PBR > 1 (주가 > 주당순자산), ROE = ke ➡ 1, ROE < ke ➡ PBR < 1. BPS0 = EPS1/ROE"
          />
          <F0
            name="권리락주가 · 신주인수권 가치"
            ask="「권리락 주가는?」 「신주인수권(권리) 1개의 가치는?」 → 유상증자 후 희석된 주가와 그 차이"
            hl
            eq={
              <>
                권리락주가 = <FFrac n="증자 후 자기자본가치" d="증자 후 주식수" /> = <FFrac n="증자 전 자기자본가치 + 주당발행가격 × 증자주식수" d="증자 전 주식수 + 증자주식수" />
                <br />신주인수권의 가치 = 권리부주가 − 권리락주가
              </>
            }
            where="유상증자(주주배정) 후 주가 · 신주인수권 가치 계산"
            mean="권리부주가 = 행사 직전, 권리락주가 = 행사 직후 주가"
          />
          <F0
            name="타인자본비용"
            ask="「세후 타인자본비용은?」 「채권의 만기수익률(YTM)은?」 → kd = YTM, 세후 = kd(1 − t)"
            hl
            eq={
              <>
                <Fi>B<sub>0</sub></Fi> = <FFrac n={<Fi>I</Fi>} d={<Fi>YTM</Fi>} /> ➡ {k10("d")} = <Fi>YTM</Fi> &nbsp;&nbsp;&nbsp; 세후 : {k10("d")}(1 − <Fi>t</Fi>)
              </>
            }
            where="WACC의 부채비용 · 채권 시장가격으로 부채비용 추정"
            mean="타인자본비용 = 채권자 요구수익률 = 만기수익률(시장이자율, 액면이자율 아님). 이자 절세효과 때문에 세후로 사용"
          />
          <F0
            name="자기자본비용 (CAPM)"
            ask="「CAPM으로 자기자본비용(ke)은?」 → ke = Rf + [E(Rm) − Rf]β"
            hl
            eq={<>{k10("e")} = <Fi>E</Fi>({R10("i")}) = {R10("f")} + {"{"}<Fi>E</Fi>({R10("m")}) − {R10("f")}{"}"}<Fi>β<sub>i</sub></Fi></>}
            where="WACC의 자기자본비용 · 배당평가모형 할인율"
            mean="자기자본비용 = 주주 요구수익률"
          />
          <F0
            name="가중평균자본비용 (WACC)"
            ask="「가중평균자본비용(WACC, k0)은?」 → ke·S/V + kd(1 − t)·B/V (시장가치 비중)"
            star="★★"
            hl
            eq={
              <>
                <Fi>WACC</Fi> = {k10("0")} = {k10("e")}<FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + {k10("d")}(1 − <Fi>t</Fi>)<FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} /> &nbsp;&nbsp;(<Fi>V<sub>L</sub></Fi> = <Fi>S<sub>L</sub></Fi> + <Fi>B</Fi>)
              </>
            }
            where="투자안 · 기업가치 할인율 (투자자 요구수익률 — 손글씨)"
            mean="가중치는 이론적으로 목표자본구조 > 시장가치 > 장부가치 순 (우선주 항은 손글씨로 지움)"
          />
        </ContentBox>
        )}
        {show("CH.11") && (
        <ContentBox accent={ACCENT} label="CH.11 자본구조이론의 기초 (교재 Chapter 7)">
          <F0
            name="영업레버리지도 (DOL)"
            ask="「DOL은?」 「매출액이 10% 변할 때 영업이익 변화율은?」 → 공헌이익/EBIT"
            hl
            eq={
              <>
                <Fi>DOL</Fi> = <FFrac n="영업이익 변동률" d="매출액 변동률" /> = <FFrac n={<Fi>CM</Fi>} d={<><Fi>CM</Fi> − <Fi>FC</Fi></>} /> = <FFrac n={<Fi>CM</Fi>} d={<Fi>EBIT</Fi>} />
              </>
            }
            where="매출액 변동 → 영업이익 변동률 계산"
            mean="매출액 1% 변동 시 영업이익이 몇 배 변동하는지. 영업고정비(FC)가 클수록 DOL ↑"
            sym={[["CM", "공헌이익 = 매출액 − 변동비"], ["FC", "영업고정비"]]}
          />
          <F0
            name="재무레버리지도 (DFL)"
            ask="「DFL은?」 「영업이익 10% 변할 때 EPS 변화율은?」 → EBIT/(EBIT − I)"
            hl
            eq={
              <>
                <Fi>DFL</Fi> = <FFrac n="순이익 변동률" d="영업이익 변동률" /> = <FFrac n={<Fi>EBIT</Fi>} d={<><Fi>EBIT</Fi> − <Fi>I</Fi></>} /> &nbsp;&nbsp;우선주 있으면 <FFrac n={<Fi>EBIT</Fi>} d={<><Fi>EBIT</Fi> − <Fi>I</Fi> − <FFrac n={<Fi>d<sub>p</sub></Fi>} d={<>(1 − <Fi>t</Fi>)</>} /></>} />
              </>
            }
            where="영업이익 변동 → 순이익 · EPS 변동률 계산"
            mean="재무고정비(이자 · 세전 우선주배당)가 클수록 DFL ↑ (우선주 배당은 세전으로 환산)"
          />
          <F0
            name="결합레버리지도 (DCL)"
            ask="「DCL(결합레버리지도)은?」 「매출액 변화 시 EPS 변화율은?」 → DOL × DFL"
            hl
            eq={<><Fi>DCL</Fi> = <FFrac n="순이익 변동률" d="매출액 변동률" /> = <Fi>DOL</Fi> × <Fi>DFL</Fi> = <FFrac n={<Fi>CM</Fi>} d={<Fi>EBT</Fi>} /></>}
            where="매출액 변동 → EPS 변동률 한 번에"
            mean="매출액 1% 변동 시 순이익 · EPS가 몇 배 변동하는지"
          />
          <F0
            name="EPS 식 · 재무손익분기점 · 자본조달분기점"
            ask="「EPS는?」 「재무손익분기점(EPS = 0인 EBIT)은?」 「두 조달안의 EPS가 같아지는 EBIT(자본조달분기점)는?」"
            hl
            eq={
              <>
                <Fi>EPS</Fi> = <FFrac n={<>(<Fi>EBIT</Fi> − <Fi>I</Fi>)(1 − <Fi>t</Fi>) − <Fi>d<sub>p</sub></Fi></>} d={<Fi>n</Fi>} /> &nbsp;&nbsp; 재무손익분기점 : <Fi>EPS</Fi> = 0 &nbsp;·&nbsp; 자본조달분기점 : <Fi>EPS<sub>1</sub></Fi> = <Fi>EPS<sub>2</sub></Fi>
              </>
            }
            where="EBIT-EPS 분석"
            mean="재무손익분기점 = EPS를 0으로 하는 EBIT (= 이자비용) / 자본조달분기점 = 두 조달안의 EPS가 같아지는 EBIT. 예상 EBIT > 자본조달분기점이면 부채(주식수 적은 안)가 유리"
          />
          <F0
            name="기업잉여현금흐름의 배분"
            ask="「FCFF 중 주주(채권자) 몫은?」 → FCFF = 세후 채권자CF + FCFE"
            hl
            eq={<><Fi>FCFF</Fi> = 세후 채권자 현금흐름 + 주주잉여현금흐름(<Fi>FCFE</Fi>)</>}
            where="FCFF · FCFE · 채권자 CF 중 하나를 역산"
            mean="FCFF = EBIT(1 − t) + Dep − (Dep + ΔOA)"
          />
          <F0
            name="세후 채권자 현금흐름"
            ask="「세후 채권자 현금흐름은?」 → I(1 − t) − ΔB (이자 세후 − 순차입)"
            hl
            eq={<>세후 채권자 현금흐름 = <Fi>I</Fi>(1 − <Fi>t</Fi>) − Δ<Fi>B</Fi></>}
            where="FCFF 배분 · FCFE 계산"
            mean="기업 입장 : 이자 절세효과를 고려한 세후이자. ΔB = 차입액 − 상환액"
          />
          <F0
            name="주주잉여현금흐름 (FCFE)"
            ask="「FCFE(주주잉여현금흐름)는?」 「자기자본가치는?」 → FCFF − 세후 채권자CF = NI − ΔS"
            hl
            eq={<><Fi>FCFE</Fi> = (<Fi>EBIT</Fi> − <Fi>I</Fi>)(1 − <Fi>t</Fi>) − Δ<Fi>S</Fi> = <Fi>NI</Fi> − Δ<Fi>S</Fi> = 배당액 − 유상증자액 + 자사주매입액</>}
            where="주주에게 귀속되는 현금흐름 · 자기자본가치 계산"
            mean="채권자에게 지급되고 난 나머지 (잔여지분권자). ΔS = 유보액 + 유상증자 − 자사주매입"
          />
          <F0
            name="세전 채권자 현금흐름 · 조달자본현금흐름 (CCF)"
            ask="「CCF(자본현금흐름)는?」 → FCFF + It (FCFE + 세전 채권자CF)"
            hl
            eq={<>세전 채권자 현금흐름 = 세후 채권자 현금흐름 + <Fi>I</Fi> × <Fi>t</Fi> &nbsp;&nbsp;&nbsp; <Fi>CCF</Fi> = <Fi>FCFF</Fi> + <Fi>I</Fi> × <Fi>t</Fi></>}
            where="채권자 입장(세전) 현금흐름 · CCF로 기업가치 계산"
            mean="채권자는 이자 전액을 받음 → 차이는 이자비용 절세효과 It"
          />
          <F0
            name="법인세 있을 때 기업가치 (WACC법 · CCF법)"
            ask="「WACC법(CCF법)으로 기업가치는?」 → FCFF/WACC, CCF/세전WACC"
            hl
            eq={
              <>
                <Fi>V<sub>L</sub></Fi> = <FFrac n={<Fi>FCFF</Fi>} d={<Fi>WACC</Fi>} /> &nbsp;(<Fi>k<sub>d</sub></Fi>(1 − <Fi>t</Fi>) 사용) &nbsp;&nbsp; = <FFrac n={<><Fi>FCFF</Fi> + <Fi>It</Fi></>} d={<>세전 <Fi>WACC</Fi></>} /> &nbsp;(<Fi>k<sub>d</sub></Fi> 사용)
              </>
            }
            where="이자비용 절세효과를 할인율 또는 현금흐름에 반영해서 기업가치 계산"
            mean="절세효과를 WACC(세후 타인자본비용)에 넣거나, 현금흐름(CCF = FCFF + It)에 넣거나 — 둘 중 한 곳에만"
          />
        </ContentBox>
        )}
        {show("CH.12") && (
        <ContentBox accent={ACCENT} label="CH.12 MM의 자본구조이론 (교재 Chapter 7)">
          <F0
            name="MM(1958) 제1명제 · 제2명제 (법인세 없음)"
            ask="「법인세가 없을 때 부채기업의 가치(자기자본비용)는?」 → VL = VU, ke = ρ + (ρ − kd)B/S"
            hl
            eq={<><Fi>V<sub>L</sub></Fi> = <Fi>V<sub>U</sub></Fi> = <FFrac n={<Fi>EBIT</Fi>} d={<Fi>ρ</Fi>} /> &nbsp;&nbsp; <Fi>k<sub>e</sub><sup>L</sup></Fi> = <Fi>ρ</Fi> + (<Fi>ρ</Fi> − <Fi>k<sub>d</sub></Fi>)<FFrac n={<Fi>B</Fi>} d={<Fi>S<sub>L</sub></Fi>} /> &nbsp;&nbsp; <Fi>k<sub>0</sub><sup>L</sup></Fi> = <Fi>k<sub>0</sub><sup>U</sup></Fi> = <Fi>ρ</Fi></>}
            where="법인세 없는 완전자본시장에서 부채기업 · 무부채기업 비교"
            mean="자본구조와 무관하게 기업가치 · WACC 일정 (자가레버리지 · 차익거래). 부채를 쓰면 재무위험만큼 자기자본비용이 선형 증가"
            sym={[["ρ", "무부채기업 자기자본비용 = 영업위험만 반영한 할인율"]]}
          />
          <F0
            name="MM(1963) 수정 제1명제"
            ask="「법인세가 있을 때 부채기업 가치는?」 「레버리지이득(절세효과 현가)은?」 → VL = VU + Bt"
            hl
            eq={<><Fi>V<sub>L</sub></Fi> = <Fi>V<sub>U</sub></Fi> + <Fi>B</Fi><Fi>t</Fi> &nbsp;&nbsp; <Fi>V<sub>U</sub></Fi> = <FFrac n={<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</>} d={<Fi>ρ</Fi>} /></>}
            where="법인세가 있을 때 부채기업 가치"
            mean="이자비용 절세효과 It를 kd로 할인한 현가 Bt(레버리지이득)만큼 부채기업 가치가 큼 → 부채 100%가 최적"
          />
          <F0
            name="MM(1963) 수정 제2명제"
            ask="「부채기업의 자기자본비용(ke)은?」 → ke = ρ + (ρ − kd)(1 − t)B/S"
            hl
            eq={<><Fi>k<sub>e</sub><sup>L</sup></Fi> = <Fi>ρ</Fi> + (<Fi>ρ</Fi> − <Fi>k<sub>d</sub></Fi>)(1 − <Fi>t</Fi>)<FFrac n={<Fi>B</Fi>} d={<Fi>S<sub>L</sub></Fi>} /></>}
            where="법인세가 있을 때 부채기업 자기자본비용"
            mean="법인세 없을 때보다 (1 − t)만큼 재무위험 프리미엄이 작음"
          />
          <F0
            name="MM(1963) 부채기업 WACC"
            ask="「부채기업의 WACC(k0)는?」 → k0 = ρ(1 − tB/V)"
            hl
            star
            eq={<><Fi>k<sub>0</sub><sup>L</sup></Fi> = <Fi>ρ</Fi>(1 − <Fi>t</Fi><FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} />) = <Fi>ρ</Fi> − <Fi>ρ</Fi><Fi>t</Fi><FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} /> &nbsp;&nbsp; <Fi>V<sub>L</sub></Fi> = <FFrac n={<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</>} d={<Fi>k<sub>0</sub><sup>L</sup></Fi>} /></>}
            where="ρ와 부채비율(B/V)만으로 WACC · 기업가치 계산"
            mean="부채비율 ↑ → WACC ↓ → 기업가치 ↑. B/V = 1이면 k0 = ρ(1 − t)"
          />
          <F0
            name="하마다 모형 (무위험부채, βB = 0)"
            ask="「무부채기업 베타(βU, 영업위험베타)는?」 「목표부채비율일 때 주식베타는?」 「대용기업 베타로 자기자본비용은?」 → βL = βU{1 + (1 − t)B/S}"
            hl
            star
            eq={<>법인세 없음 : <Fi>β<sub>S</sub><sup>L</sup></Fi> = <Fi>β<sub>S</sub><sup>U</sup></Fi>(1 + <FFrac n={<Fi>B</Fi>} d={<Fi>S<sub>L</sub></Fi>} />) &nbsp;&nbsp; 법인세 있음 : <Fi>β<sub>S</sub><sup>L</sup></Fi> = <Fi>β<sub>S</sub><sup>U</sup></Fi>{"{"}1 + (1 − <Fi>t</Fi>)<FFrac n={<Fi>B</Fi>} d={<Fi>S<sub>L</sub></Fi>} />{"}"}</>}
            where="무부채 주식베타(영업위험) ↔ 부채기업 주식베타(영업 + 재무위험) 변환 · 대용기업 베타 조정"
            mean="언레버(βL → βU) 후 목표 부채비율로 리레버(βU → βL), 그다음 CAPM으로 ke 계산"
          />
          <F0
            name="위험부채 하마다 모형 (βB > 0)"
            ask="「부채베타가 주어질 때 부채기업 주식베타는?」 → βL = βU + (βU − βB)(1 − t)B/S"
            hl
            star
            eq={<><Fi>β<sub>S</sub><sup>L</sup></Fi> = <Fi>β<sub>S</sub><sup>U</sup></Fi> + (<Fi>β<sub>S</sub><sup>U</sup></Fi> − <Fi>β<sub>B</sub></Fi>)(1 − <Fi>t</Fi>)<FFrac n={<Fi>B</Fi>} d={<Fi>S<sub>L</sub></Fi>} /> &nbsp;&nbsp; <Fi>k<sub>d</sub></Fi> = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>B</sub></Fi></>}
            where="부채베타가 주어진 문제 (kd > Rf)"
            mean="MM2명제 ke 식의 ρ · kd 자리에 CAPM 식을 대입하면 그대로 도출. t = 0이면 (1 − t) 삭제"
          />
          <F0
            name="자산베타 (법인세 있을 때)"
            ask="「부채기업의 자산베타는?」 → βA = βS·S/V + βB·B/V = βU·VU/VL + βB·Bt/VL"
            hl
            eq={<><Fi>β<sub>A</sub><sup>L</sup></Fi> = <Fi>β<sub>S</sub><sup>U</sup></Fi><FFrac n={<Fi>V<sub>U</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + <Fi>β<sub>B</sub></Fi><FFrac n={<Fi>Bt</Fi>} d={<Fi>V<sub>L</sub></Fi>} /> = <Fi>β<sub>S</sub><sup>L</sup></Fi><FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + <Fi>β<sub>B</sub></Fi><FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} /></>}
            where="차변(VU + Bt) · 대변(S + B) 가중평균으로 부채기업 자산베타 계산"
            mean="법인세가 없으면 βAL = βAU = βSU (MM58 1명제)"
          />
          <F0
            name="법인세율 상승의 효과 (MM63)"
            ask="「법인세율이 오르면 기업가치 · WACC · ke는?」 (옳은 것 고르기)"
            hl
            eq={<>법인세율 ↑ ⇒ <Fi>V<sub>L</sub></Fi> ↓ (<Fi>V<sub>U</sub></Fi> ↓ 폭 &gt; <Fi>Bt</Fi> ↑ 폭) · <Fi>k<sub>e</sub><sup>L</sup></Fi> 불변 · <Fi>WACC</Fi> ↓</>}
            where="세율 변화가 기업가치 · 자본비용에 주는 영향 판단 (선지형)"
            mean="ke는 (1 − t)B/S에서 (1 − t)와 S가 같이 줄어 상쇄 → 불변"
          />
          <F0
            name="MM모형 · CCF법 · FCF법 기업가치"
            ask="「부채기업 가치를 MM모형 · CCF법 · FCF법으로 구하면?」 → 세 방법 결과 같음"
            hl
            eq={<><Fi>V<sub>L</sub></Fi> = <Fi>V<sub>U</sub></Fi> + <Fi>B</Fi><Fi>t</Fi> = <FFrac n={<><Fi>FCFF</Fi> + <Fi>It</Fi></>} d={<>세전 <Fi>k<sub>0</sub><sup>L</sup></Fi></>} /> = <FFrac n={<Fi>FCFF</Fi>} d={<Fi>k<sub>0</sub><sup>L</sup></Fi>} /></>}
            where="같은 기업가치를 세 가지 방식으로 계산"
            mean="세전 k0 = ke·S/V + kd·B/V (CCF법), k0 = ke·S/V + kd(1 − t)·B/V (FCF법)"
          />
          <F0
            name="밀러 균형부채 · 레버리지이득"
            ask="「개인소득세가 있을 때 레버리지이득은?」 「밀러모형에서 부채기업 가치는?」 → GL = [1 − (1 − t)(1 − ts)/(1 − tb)]B"
            hl
            eq={<><Fi>V<sub>L</sub></Fi> = <Fi>V<sub>U</sub></Fi> + <Fi>B</Fi>{"{"}1 − <FFrac n={<>(1 − <Fi>t</Fi>)(1 − <Fi>t<sub>s</sub></Fi>)</>} d={<>1 − <Fi>t<sub>b</sub></Fi></>} />{"}"} &nbsp;&nbsp; 이자소득세만 : <Fi>V<sub>L</sub></Fi> = <Fi>V<sub>U</sub></Fi> + <Fi>B</Fi><FFrac n={<><Fi>t</Fi> − <Fi>t<sub>b</sub></Fi></>} d={<>1 − <Fi>t<sub>b</sub></Fi></>} /></>}
            where="개인소득세(이자소득세 tb, 주식소득세 ts)를 고려한 기업가치"
            mean="회사채시장 균형 : r0/(1 − tb) = r0/(1 − t) → tb = t → VL = VU. 경제전체 균형부채량만 존재, 개별기업 최적자본구조 없음"
            sym={[["r0", "면세이자율"], ["t*", "주주 총부담세율 = 1 − (1 − t)(1 − ts)"]]}
          />
          <F0
            name="레버리지이득 할인율 (MM · HR · ME)"
            ask="「HR모형(ME모형)에 의한 자기자본비용 · 기업가치는?」 → 절세효과를 ρ로 할인(HR) vs kd로 할인(MM)"
            eq={<>MM : <FFrac n={<Fi>It</Fi>} d={<Fi>k<sub>d</sub></Fi>} /> &nbsp;&nbsp; HR : <FFrac n={<Fi>It</Fi>} d={<Fi>ρ</Fi>} /> &nbsp;&nbsp; ME : <FFrac n={<Fi>It</Fi>} d={<Fi>ρ</Fi>} />(<FFrac n={<>1 + <Fi>ρ</Fi></>} d={<>1 + <Fi>k<sub>d</sub></Fi></>} />)</>}
            where="절세효과 위험을 어떻게 보느냐에 따라 할인율 선택 (2차)"
            mean="HR(부채비율 일정 유지) : ke = ρ + (ρ − kd)B/S, k0 = ρ − kd·t·B/V. 성장 g가 있으면 분모를 ρ − g 등으로"
          />
          <F0
            name="파산비용이론"
            ask="「파산비용을 고려한 기업가치는?」 「최적자본구조는?」 → VU + Bt − PV(기대파산비용)"
            hl
            eq={<><Fi>V<sub>L</sub></Fi> = <Fi>V<sub>U</sub></Fi> + <Fi>B</Fi><Fi>t</Fi> − <Fi>PV</Fi>(기대파산비용)</>}
            where="절세효과와 파산비용의 상충 → 최적자본구조"
            mean="한계 절세효과 = 한계 기대파산비용인 지점이 최적. 파산비용은 주주가 부담"
          />
        </ContentBox>
        )}
        {show("CH.13") && (
        <ContentBox accent={ACCENT} label="CH.13 자본조달을 고려한 투자의사결정과 경영성과 분석 (교재 Chapter 8)">
          {P("형광펜 · ★ 공식 + 문제에 자주 나오는 평가방법(「추가」 표시)")}
          <F0
            name="WACC법 NPV"
            pick="추가 · 문제 용어"
            ask="「WACC법으로 투자안의 NPV를 구하시오」 → FCFF를 목표부채비율의 WACC로 할인 − 투자액 전체"
            eq={<><Fi>NPV</Fi> = Σ <FFrac n={<Fi>FCFF<sub>n</sub></Fi>} d={<>(1 + <Fi>k<sub>0</sub><sup>L</sup></Fi>)<sup>n</sup></>} /> − <Fi>IC</Fi> &nbsp;&nbsp;(<Fi>k<sub>0</sub><sup>L</sup></Fi> = <Fi>k<sub>e</sub><sup>L</sup></Fi><FFrac n={<Fi>S</Fi>} d={<Fi>V</Fi>} /> + <Fi>k<sub>d</sub></Fi>(1 − <Fi>t</Fi>)<FFrac n={<Fi>B</Fi>} d={<Fi>V</Fi>} />)</>}
            where="목표부채비율이 있고 FCFF 측정이 쉬울 때"
            mean="할인율 구하는 순서 : 대용기업 βL → 하마다로 βU (언레버) → 목표부채비율로 βL (리레버) → CAPM ke → WACC"
            sym={[["FCFF", "기업잉여현금흐름"], ["IC", "투자액 전체(주주 + 채권자 조달)"]]}
          />
          <F0
            name="FTE법 (주주잉여현금흐름법) NPV"
            pick="추가 · 문제 용어"
            ask="「FTE법(주주현금흐름법, 지분현금흐름법)으로 NPV를 구하시오」 → FCFE를 ke로 할인 − 주주가 낸 돈만"
            eq={<><Fi>NPV</Fi> = Σ <FFrac n={<Fi>FCFE<sub>n</sub></Fi>} d={<>(1 + <Fi>k<sub>e</sub><sup>L</sup></Fi>)<sup>n</sup></>} /> − <Fi>IC<sub>S</sub></Fi> &nbsp;&nbsp;(<Fi>FCFE</Fi> = <Fi>FCFF</Fi> − {"{"}<Fi>I</Fi>(1 − <Fi>t</Fi>) − Δ<Fi>B</Fi>{"}"})</>}
            where="목표부채비율이 있고 FCFE 측정이 쉬울 때"
            mean="FTE = Flow To Equity. 채권자 몫(세후이자 − 순차입)을 현금흐름에서 빼고, 투자액도 차입분을 뺀 주주 조달액만 차감"
            sym={[["FCFE", "주주잉여현금흐름"], ["ICₛ", "투자액 중 주주 조달분"]]}
          />
          <F0
            name="기본순현가 (base-case NPV)"
            pick="추가 · 문제 용어"
            ask="「기본순현가(NPVᵤ)를 구하시오」 「부채를 사용하지 않는다고 가정한 NPV는?」 → FCFF를 ρ(무부채 자기자본비용)로 할인 − 투자액 전체"
            eq={<><Fi>NPV<sub>U</sub></Fi> = Σ <FFrac n={<Fi>FCFF<sub>n</sub></Fi>} d={<>(1 + <Fi>ρ</Fi>)<sup>n</sup></>} /> − <Fi>IC</Fi> &nbsp;&nbsp;(<Fi>ρ</Fi> = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>S</sub><sup>U</sup></Fi>)</>}
            where="APV의 첫 단계"
            mean="실제로 일부를 빌렸어도 전액 자기자본으로 조달했다고 보고 계산 → 부채와 무관하게 같은 값"
            sym={[["ρ", "무부채기업 자기자본비용 (영업위험만)"]]}
          />
          <F0
            name="부채사용효과"
            pick="추가 · 문제 용어"
            ask="「부채사용효과(차입의 NPV)는?」 「이자비용 절세효과의 현재가치는?」 → 차입으로 추가로 생기는 NPV. 영구부채면 Bt"
            eq={<>부채사용효과 = 차입액 − Σ <FFrac n={<><Fi>I</Fi>(1 − <Fi>t</Fi>)</>} d={<>(1 + <Fi>k<sub>d</sub></Fi>)<sup>n</sup></>} /> − <FFrac n="상환액" d={<>(1 + <Fi>k<sub>d</sub></Fi>)<sup>N</sup></>} /> = Σ <FFrac n={<Fi>It</Fi>} d={<>(1 + <Fi>k<sub>d</sub></Fi>)<sup>n</sup></>} /> &nbsp;&nbsp;(영구채 = <Fi>Bt</Fi>)</>}
            where="APV의 둘째 단계"
            mean="원칙은 면세이자율 r₀로 할인, 이자소득세가 없으면 r₀ = kd. 적정가 사채면 모두 이자비용 절세효과. 특혜금융(시장보다 낮은 금리)이면 + 특혜효과, 사채발행비가 있으면 − 발행비"
            sym={[["kd", "세전 타인자본비용"], ["It", "이자비용 절세액"]]}
          />
          <F0
            name="수정현재가치 (APV)"
            hl
            ask="「APV(수정현재가치, 조정현가)를 구하시오」 「APV법으로 투자안의 가치는?」 → 기본순현가 + 부채사용효과"
            eq={<><Fi>APV</Fi> = 기본순현가(<Fi>NPV<sub>U</sub></Fi>) + 부채사용효과</>}
            where="목표부채비율이 없고 차입액 · 상환 스케줄이 정해진 경우 (특혜금융 · 발행비 문제)"
            mean="APV = Adjusted Present Value. 일단 부채 없다고 보고 NPV를 구한 다음, 부채 덕분에 생기는 가치를 따로 더함"
          />
          <F0
            name="확실성등가법 (CEQ)"
            pick="추가 · 문제 용어"
            ask="「확실성등가(CEQ)를 구하시오」 「확실성등가계수(α)는?」 「확실성등가법으로 NPV는?」 → 위험한 기대현금흐름에서 위험프리미엄을 뺀 '확실한 금액', 그걸 Rf로 할인"
            eq={<><Fi>CEQ<sub>t</sub></Fi> = <Fi>E</Fi>(<Fi>CF<sub>t</sub></Fi>) − <Fi>RP<sub>₩</sub></Fi> = <Fi>E</Fi>(<Fi>CF<sub>t</sub></Fi>) × <Fi>α<sub>t</sub></Fi>, &nbsp;<Fi>α<sub>t</sub></Fi> = (<FFrac n={<>1 + <Fi>R<sub>f</sub></Fi></>} d={<>1 + <Fi>k</Fi></>} />)<sup>t</sup> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>NPV</Fi> = Σ <FFrac n={<Fi>CEQ<sub>t</sub></Fi>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)<sup>t</sup></>} /> − <Fi>IC</Fi></>}
            where="위험을 할인율이 아니라 현금흐름에서 조정하는 방법"
            mean="CEQ = Certainty EQuivalent. 할인율 k로 E(CF)를 할인한 값 = CEQ를 Rf로 할인한 값 → 그래서 α = ((1 + Rf)/(1 + k))ᵗ"
            sym={[["RP₩", "위험프리미엄 금액"], ["αₜ", "확실성등가계수 (0 < α ≤ 1)"], ["k", "위험조정할인율"]]}
          />
          <F0
            name="리스 NPV · 균형리스료"
            pick="추가 · 문제 용어"
            ask="「리스이용자 입장의 NPV는?」 「균형리스료(리스회사 NPV = 0)는?」 → 리스로 아끼는 구입대가 − 세후리스료 · 포기한 감가상각 절세효과 현가"
            eq={<><Fi>NPV</Fi><sub>이용자</sub> = 구입대가 − Σ <FFrac n={<><Fi>L</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> × <Fi>t</Fi></>} d={<>{"{"}1 + <Fi>k<sub>d</sub></Fi>(1 − <Fi>t</Fi>){"}"}<sup>n</sup></>} /></>}
            where="리스 vs 차입구입 · 균형리스료"
            mean="할인율은 세후 타인자본비용 kd(1 − t) (리스의 대안 = 빌려서 사기). 리스회사 NPV는 부호만 반대 → 둘 다 0이 되는 L이 균형리스료"
            sym={[["L", "연간 리스료"], ["Dep × t", "감가상각비 절세효과"]]}
          />
          <F0
            name="경제적 부가가치 (EVA)"
            hl
            ask="「EVA(경제적 부가가치)는?」 「ROIC는?」 → 세후영업이익 − 투하자본 × WACC (주주 기회비용까지 뺀 초과이익)"
            eq={<><Fi>EVA</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) − <Fi>IC<sub>0</sub></Fi> × <Fi>WACC</Fi> = <Fi>IC<sub>0</sub></Fi> × (<Fi>ROIC</Fi> − <Fi>WACC</Fi>), &nbsp;<Fi>ROIC</Fi> = <FFrac n="세후영업이익" d="투하자본" /></>}
            where="경영성과 평가"
            mean="투하자본(IC) = 순운전자본 + 영업고정자산 (= 영업자산). 기초 투하자본을 씀"
            sym={[["IC₀", "기초 투하자본"], ["ROIC", "투하자본수익률"]]}
          />
          <F0
            name="시장부가가치 (MVA)"
            pick="추가 · 문제 용어"
            ask="「MVA(시장부가가치)는?」 → 미래 EVA의 현재가치 합 = 기업 시장가치 − 투하자본(장부)"
            eq={<><Fi>MVA</Fi> = Σ <FFrac n={<Fi>EVA<sub>t</sub></Fi>} d={<>(1 + <Fi>WACC</Fi>)<sup>t</sup></>} /> = 시장가치 − 투하자본</>}
            where="EVA와 기업가치 연결"
            mean="NPV와 같은 개념"
          />
          <F0
            name="자기자본이익률 (ROE) · 듀퐁분석"
            star="★"
            hl
            ask="「ROE는?」 「듀퐁분석으로 ROE를 분해하면?」 「자기자본승수(재무레버리지)는?」"
            eq={<><Fi>ROE</Fi> = <FFrac n="순이익" d="자기자본" /> = 매출액순이익률 × 총자산회전율 × 자기자본승수 = <FFrac n="순이익" d="매출액" /> × <FFrac n="매출액" d="총자산" /> × <FFrac n="총자산" d="자기자본" /></>}
            where="수익성비율 분석"
            mean="영업효율성 × 자산사용의 효율성 × 재무레버리지"
          />
        </ContentBox>
        )}
        {show("CH.14") && (
        <ContentBox accent={ACCENT} label="CH.14 배당정책 (교재 Chapter 9)">
          {P("형광펜 · 손글씨로 강조된 식 + 문제에 자주 나오는 계산식(「추가」 표시)")}
          <F0
            name="MM 배당무관련 — 자금원천 = 자금사용"
            pick="추가 · 손글씨"
            ask="「배당을 늘리면 유상증자는 얼마나 필요한가?」 「MM 이론에서 배당정책이 기업가치에 미치는 영향은?」 → 순이익 + 증자 = 투자 + 배당, 기업가치는 배당액과 무관"
            eq={<><Fi>EBIT<sub>1</sub></Fi> + <Fi>mP<sub>1</sub></Fi> = <Fi>I<sub>1</sub></Fi> + <Fi>nd<sub>1</sub></Fi> &nbsp;➡&nbsp; <Fi>nP<sub>0</sub></Fi> = <FFrac n={<>(<Fi>EBIT<sub>1</sub></Fi> − <Fi>I<sub>1</sub></Fi>) + <Fi>V<sub>1</sub></Fi></>} d={<>1 + <Fi>k<sub>e</sub></Fi></>} /></>}
            where="MM(1961) 배당무관련이론 — 투자정책이 정해진 완전자본시장"
            mean="배당 nd₁이 식에서 사라짐 → 0시점 기업가치는 배당액과 무관 (배당을 늘리면 그만큼 증자 mP₁가 늘어날 뿐)"
            sym={[["EBIT₁", "1기말 순이익(영업이익)"], ["mP₁", "1기말 유상증자액 (m주 × 주가)"], ["I₁", "1기말 투자액"], ["nd₁", "1기말 배당총액 (n주 × 주당배당)"], ["V₁", "1기말 기업가치"]]}
          />
          <F0
            name="Lintner 안정배당모형"
            hl
            ask="「Lintner 모형에 의한 당기 배당액은?」 「조정계수(ρ)는?」 「순이익이 급증(급감)하면 단기 배당성향은?」"
            eq={<><Fi>D<sub>t</sub></Fi> − <Fi>D<sub>t−1</sub></Fi> = <Fi>ρ</Fi>(<Fi>π</Fi> × <Fi>earning<sub>t</sub></Fi> − <Fi>D<sub>t−1</sub></Fi>) &nbsp;➡&nbsp; <Fi>D<sub>t</sub></Fi> = <Fi>D<sub>t−1</sub></Fi> + <Fi>ρ</Fi>(<Fi>π</Fi> × <Fi>E<sub>t</sub></Fi> − <Fi>D<sub>t−1</sub></Fi>)</>}
            where="안정배당정책 — 목표배당성향을 두고 배당을 조금씩 조정"
            mean="목표배당(π × 당기이익)과 전기배당의 차이 중 ρ만큼만 올해 반영. 이익 급증 → 배당성향 단기↓, 급감 → 단기↑ (전기 순이익은 안 씀)"
            sym={[["Dₜ, Dₜ₋₁", "당기 · 전기 배당액"], ["π", "목표배당성향"], ["ρ", "안정화 조정계수 (speed of adjustment, 형광펜)"], ["Eₜ", "당기순이익 (earning)"]]}
          />
          <F0
            name="잔여배당정책 배당액"
            pick="추가 · 문제 용어"
            ask="「잔여배당정책에 따른 배당액(배당성향)은?」 「투자하고 남은 돈을 배당하면 배당성향은?」"
            eq={<>배당액 = 순이익 − 투자액 × 자기자본비율 &nbsp;&nbsp;/&nbsp;&nbsp; 배당성향 = <FFrac n="배당액" d="순이익" /></>}
            where="잔여배당정책 — 신규투자 후의 잉여현금만 배당 (목표 자본구조 유지)"
            mean="투자안은 IRR &gt; WACC인 것만 채택. 투자액 중 부채비율만큼은 빌리므로 순이익에서는 자기자본 몫만 뺀다"
          />
        </ContentBox>
        )}
        {show("CH.15") && (
        <ContentBox accent={ACCENT} label="CH.15 합병 (교재 Chapter 10)">
          {P("형광펜 상자 공식 + 문제에 자주 나오는 계산식(「추가」 표시)")}
          <F0
            name="시너지 · 인수프리미엄 · 합병NPV"
            pick="추가 · 문제 용어"
            ask="「합병의 시너지는?」 「인수프리미엄은?」 「합병기업(인수기업) 입장의 NPV는?」 「합병 공시 시점에 인수기업 주가는 몇 % 오르나?」"
            eq={<>시너지 = <Fi>V<sub>AB</sub></Fi> − (<Fi>V<sub>A</sub></Fi> + <Fi>V<sub>B</sub></Fi>) &nbsp;/&nbsp; 인수프리미엄 = 인수대가 − <Fi>S<sub>B</sub></Fi> &nbsp;/&nbsp; 합병<Fi>NPV</Fi> = 시너지 − 인수프리미엄</>}
            where="합병가치평가의 기초 (제3절 · 제4절)"
            mean="시너지를 B 주주(인수프리미엄)와 A 주주(합병NPV)가 나눠 가짐. 인수대가 범위 : S_B ≤ 인수대가 ≤ S_B + 시너지. 효율적 시장이면 합병NPV가 공시 시점 A 주가에 반영"
            sym={[["V_AB", "합병 후 기업가치"], ["S_B", "피합병기업 합병 전 순자산가치 (V_B − B_B)"], ["인수대가", "A 주주가 B 주주에게 주는 대가 (현금 또는 주식)"]]}
          />
          <F0
            name="주식교환비율 · 주식교환 시 인수대가"
            pick="추가 · 문제 용어"
            ask="「주식교환비율(ER)은?」 「B주식 1주에 A주식 몇 주를 주어야 하나?」 「주식교환방식의 인수대가는?」"
            eq={<><Fi>ER</Fi> = <FFrac n="주당 인수대가" d={<Fi>P<sub>A</sub></Fi>} /> &nbsp;/&nbsp; 인수대가 = <Fi>S<sub>AB</sub></Fi> × <FFrac n={<><Fi>n<sub>B</sub></Fi> × <Fi>ER</Fi></>} d={<><Fi>n<sub>A</sub></Fi> + <Fi>n<sub>B</sub></Fi> × <Fi>ER</Fi></>} /></>}
            where="현금인수합병과 주식교환합병 (제5절)"
            mean="B 주주가 받는 건 합병 후 회사의 지분 → 인수대가 = 합병 후 자기자본가치 × B 주주 지분율"
            sym={[["ER", "Exchange Rate, 주식교환비율 (B주식 1주당 A주식 수)"], ["n_A, n_B", "합병 전 A · B 발행주식수"], ["S_AB", "합병 후 자기자본가치"]]}
          />
          <F0
            name="주당순이익 기준 주식교환비율"
            hl
            ask="「EPS 기준으로 A(합병기업) 주주가 제시할 수 있는 최대 교환비율은?」 「B 주주가 받아들일 최소 교환비율은?」"
            eq={<><Fi>EPS<sub>AB</sub></Fi> = <FFrac n={<Fi>NI<sub>AB</sub></Fi>} d={<Fi>n<sub>AB</sub></Fi>} /> = <FFrac n={<><Fi>NI<sub>A</sub></Fi> + <Fi>NI<sub>B</sub></Fi> + <Fi>ΔNI</Fi></>} d={<><Fi>n<sub>A</sub></Fi> + <Fi>n<sub>B</sub></Fi> × <Fi>ER</Fi></>} /> &nbsp;&nbsp; A : <Fi>EPS<sub>A</sub></Fi> ≤ <Fi>EPS<sub>AB</sub></Fi> (최대 <Fi>ER</Fi>) &nbsp; B : <Fi>EPS<sub>B</sub></Fi> ≤ <Fi>EPS<sub>AB</sub></Fi> × <Fi>ER</Fi> (최소 <Fi>ER</Fi>)</>}
            where="제6절 주식교환비율의 범위결정 — 「거의 여기서 문제 출제」"
            mean="각 주주는 합병 후 EPS가 합병 전보다 줄지 않아야 동의. B 주주는 A주식을 ER주 받으므로 ×ER"
            sym={[["ΔNI", "합병으로 늘어나는 순이익 (시너지)"], ["n_AB", "합병 후 주식수 = n_A + n_B × ER"]]}
          />
          <F0
            name="주가 기준 주식교환비율"
            hl
            ask="「주가 기준으로 최대(최소) 주식교환비율은?」 「합병 후 PER이 ○일 때 B 주주가 수용할 최소 교환비율은?」 「합병 후 PER은?」"
            eq={<><Fi>P<sub>AB</sub></Fi> = <Fi>EPS<sub>AB</sub></Fi> × <Fi>PER<sub>AB</sub></Fi> &nbsp;&nbsp; A : <Fi>P<sub>A</sub></Fi> ≤ <Fi>P<sub>AB</sub></Fi> (최대 <Fi>ER</Fi>) &nbsp; B : <Fi>P<sub>B</sub></Fi> ≤ <Fi>P<sub>AB</sub></Fi> × <Fi>ER</Fi> (최소 <Fi>ER</Fi>)</>}
            where="제6절 2. 주가기준"
            mean="합병 후 주가가 합병 전보다 떨어지지 않는 범위에서 동의. 시너지 없고 효율적 시장이면 합병 후 주가 = 합병 전 주가"
            sym={[["PER_AB", "합병 후 주가수익비율 (문제에서 줌)"], ["P_A, P_B", "합병 전 주가"]]}
          />
          <F0
            name="합병 후 영업위험 베타 (결합)"
            pick="추가 · 문제 용어"
            ask="「합병 후 자기자본비용은?」 「합병 후 부채비율을 ○로 할 때 주식베타는?」"
            eq={<><Fi>β<sub>S(AB)</sub><sup>U</sup></Fi> = <Fi>β<sub>S(A)</sub><sup>U</sup></Fi><FFrac n={<Fi>V<sub>U(A)</sub></Fi>} d={<><Fi>V<sub>U(A)</sub></Fi> + <Fi>V<sub>U(B)</sub></Fi></>} /> + <Fi>β<sub>S(B)</sub><sup>U</sup></Fi><FFrac n={<Fi>V<sub>U(B)</sub></Fi>} d={<><Fi>V<sub>U(A)</sub></Fi> + <Fi>V<sub>U(B)</sub></Fi></>} /> ➡ 하마다로 <Fi>β<sub>S(AB)</sub><sup>L</sup></Fi> ➡ CAPM <Fi>k<sub>e(AB)</sub><sup>L</sup></Fi></>}
            where="제4절 2. 기업간의 결합"
            mean="영업위험 베타를 무부채 가치 비중으로 가중평균 → 합병 후 목표부채비율로 재무위험을 얹음 (위험부채면 β_B 포함)"
          />
        </ContentBox>
        )}
      </div>
    </div>
  );
}

/* 교재 Chapter 별 소분류 (2026-12-01 사용자 지시) — 새 강의노트 챕터는 해당 교재 Chapter 에 CH 번호 추가 */
const FIN0_BOOK = {
  2: { title: "Chapter 2 확실성하 자산의 가치평가와 자본예산기법", only: ["CH.04", "CH.05"] },
  3: { title: "Chapter 3 포트폴리오 선택이론", only: ["CH.06", "CH.07"] },
  4: { title: "Chapter 4 자본자산가격결정모형 (CAPM)", only: ["CH.08"] },
  5: { title: "Chapter 5 차익거래가격결정모형 (APT)", only: ["CH.09"] },
  6: { title: "Chapter 6 효율적 자본시장과 자본조달", only: ["CH.10"] },
  7: { title: "Chapter 7 자본구조이론", only: ["CH.11", "CH.12"] },
  8: { title: "Chapter 8 자본조달을 고려한 투자의사결정과 경영성과 분석", only: ["CH.13"] },
  9: { title: "Chapter 9 배당정책", only: ["CH.14"] },
  10: { title: "Chapter 10 합병", only: ["CH.15"] },
};
const Fin0Book2Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[2]} />;
const Fin0Book3Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[3]} />;
const Fin0Book4Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[4]} />;
const Fin0Book5Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[5]} />;
const Fin0Book6Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[6]} />;
const Fin0Book7Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[7]} />;
const Fin0Book8Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[8]} />;
const Fin0Book9Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[9]} />;
const Fin0Book10Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[10]} />;


/* ===================================================
   재무관리 CH.13 자본조달을 고려한 투자의사결정과 경영성과 분석 (강의노트 13-1 ~ 13-22, 교재 Chapter 8)
   - 형광펜(노랑)은 교재 그대로 fy, 손글씨는 FMe (빨간 별 · ✗ · 「시험X」 · 「= 영업자산」), 빨간 별은 F_STAR
   - 인쇄 색글씨(빨강 EVA 식 · 파랑 성장률 식)는 F_RD · F_BL
=================================================== */
const F13_EYE = "재무관리 · CH.13 자본조달을 고려한 투자의사결정과 경영성과 분석";
const F13_TITLE = (t) => <>{t}</>;
const s13 = (b, sub, sup) => (
  <Fi>
    {b}
    {sub && <sub>{sub}</sub>}
    {sup && <sup>{sup}</sup>}
  </Fi>
);
const ke13 = s13("k", "e", "L");
const ko13 = s13("k", "0", "L");
const kd13 = s13("k", "d");
const bSL13 = (w) => s13("β", w ? <>S({w})</> : "S", "L");
const bSU13 = s13("β", "S", "U");
const bB13 = s13("β", "B");
const SL13 = s13("S", "L");
const VL13 = s13("V", "L");
const c13 = (col, t) => <span style={{ color: col }}>{t}</span>;
const X13 = <span style={{ color: CRITICAL_COLOR, fontWeight: 700, marginLeft: 6 }}>✗</span>;
const BR13 = { borderLeft: "3px solid rgba(232,208,90,0.75)", paddingLeft: 10 };
const T13 = { ...F_TDC, ...F_MATH, fontStyle: "normal", whiteSpace: "nowrap" };
const TH13 = { ...F_TH, background: "rgba(232,208,90,0.12)" };
const hama13 = (w) => (
  <>
    {bSL13(w)} = {bSU13} + ({bSU13} − {bB13})(1 − <Fi>t</Fi>)<FFrac n={<><Fi>B</Fi><sub>({w})</sub></>} d={<><Fi>S</Fi><sub>L({w})</sub></>} />
  </>
);

/* 그림 : 재무상태표 상자 비교 (WACC · FTE · APV) */
const BX13 = { IC: "rgba(224,160,80,0.30)", NPV: "rgba(150,110,200,0.32)", B: "rgba(125,187,106,0.30)", S: "rgba(111,168,199,0.30)" };
function F13Box({ label, bg, h, red }) {
  return (
    <div style={{ height: h, background: bg, display: "flex", alignItems: "center", justifyContent: "center", ...F_MATH, fontSize: 13, color: "#EDE7D9", outline: red ? `2px solid ${F_RD}` : "none", outlineOffset: -2, textAlign: "center", lineHeight: 1.3 }}>
      {label}
    </div>
  );
}
function F13BS({ title, left, right, redL, redR, disc, cf, cfSide = "L" }) {
  const col = (items, red) => (
    <div style={{ width: 120, outline: red ? `2px solid ${F_RD}` : "none", outlineOffset: 0 }}>
      {items.map((x, i) => (
        <F13Box key={i} {...x} />
      ))}
    </div>
  );
  return (
    <div style={{ display: "inline-block", verticalAlign: "top", margin: "0 18px", textAlign: "center" }}>
      <div style={{ ...F_MATH, fontSize: 13, color: "#C7C2B4", borderBottom: "1px solid #5B6470", paddingBottom: 4, marginBottom: 6 }}>{title}</div>
      <div style={{ display: "flex", gap: 10 }}>
        {col(left, redL)}
        <div style={{ width: 1, background: "#5B6470" }} />
        {col(right, redR)}
      </div>
      <div style={{ display: "flex", justifyContent: cfSide === "L" ? "flex-start" : "flex-end", marginTop: 6 }}>
        <div style={{ width: 120 }}>
          <div style={{ color: F_RD, fontSize: 12.5, margin: "2px 0 4px" }}>↑ {disc}로 할인</div>
          {cf}
        </div>
      </div>
    </div>
  );
}
const CF13 = (t, bg = BX13.IC) => <div style={{ background: bg, ...F_MATH, fontSize: 13, color: "#EDE7D9", padding: "6px 0" }}>{t}</div>;

/* ---------- 제1절 · 제2절 ---------- */
function Fin13WaccContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F13_EYE} title={F13_TITLE("제1절 가중평균자본비용법(WACC) · 제2절 주주현금흐름법(FTE)")} />
        <div style={{ ...F_NOTE, marginBottom: 10 }}>
          {F_STAR}
          {F_STAR}
          <span style={{ marginLeft: 2 }}>(챕터 제목 옆 손글씨 빨간 별 두 개)</span>
        </div>

        <ContentBox accent={ACCENT} label="제1절 1. 현금흐름">
          <div style={F_P}>① 영업활동을 통해 유입 또는 유출되는 영업현금흐름에 영업관련 투자금액을 차감한 기업잉여현금흐름(<Fi>FCFF</Fi>)을 이용한다.</div>
          <div style={F_EQ}>
            ② <Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − 영업자산 재투자
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − (<Fi>Dep</Fi> + <Fi>ΔOA</Fi>)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − (<Fi>Dep</Fi> + <Fi>ΔFA</Fi> + <Fi>ΔNWC</Fi>)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − (자본적지출 + 추가순운전자본)
          </div>
          <div style={F_P}>
            ③ 무성장 영구현금흐름을 가정 : <Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>)
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제1절 2. 할인율">
          <div style={F_P}>① 대용기업의 베타를 이용하여 영업위험을 계산한다. (하마다모형 이용)</div>
          <div style={F_EQ}>• {hama13("대용")} ➡ {bSU13} 도출</div>
          <div style={F_P}>② 영업위험 베타에 신규투자안의 목표부채비율을 고려하여 재무위험을 가산한다.</div>
          <div style={F_EQ}>• {hama13("목표")}</div>
          <div style={F_P}>③ 재무위험까지 고려된 베타를 이용하여 자기자본비용을 계산한다.</div>
          <div style={F_EQ}>
            • {ke13} = {s13("R", "f")} + {"{"}
            <Fi>E</Fi>({s13("R", "m")}) − {s13("R", "f")}
            {"}"}
            {bSL13()}
          </div>
          <div style={F_P}>④ 목표부채비율을 이용하여 가중평균자본비용을 계산한다.</div>
          <div style={F_EQ}>
            • {ko13} = {ke13}
            <FFrac n={SL13} d={VL13} /> + {kd13}(1 − <Fi>t</Fi>)
            <FFrac n={<Fi>B</Fi>} d={VL13} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제1절 3. NPV계산">
          <div style={F_P}>① 투자금액(<Fi>IC</Fi>; invested capital)은 주주와 채권자로부터 조달한 총 자본으로 <Fi>NPV</Fi>계산시 현금유출로 보아 차감하여야 한다.</div>
          <div style={F_EQ}>
            ② <Fi>NPV</Fi> = <FSum top="N" bot="n=1" />
            <FFrac n={s13("FCFF", "n")} d={<>(1 + {ko13})<sup>n</sup></>} /> − <Fi>IC</Fi>&nbsp;&nbsp;&nbsp;&nbsp;
            <span style={{ fontStyle: "normal", fontFamily: "inherit", fontSize: 12 }}>(유한 투자기간 가정시)</span>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2절 1. 현금흐름">
          <div style={F_P}>① 채권자와 관련된 부분은 현금흐름에 고려하지 않고, 주주관련 현금흐름(<Fi>FCFE</Fi>)만을 측정한다.</div>
          <div style={F_EQ}>
            ② <Fi>FCFE</Fi> = 기업잉여현금흐름(<Fi>FCFF</Fi>) − 세후 채권자 현금흐름
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= {"{"}
            <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − (<Fi>Dep</Fi> + <Fi>ΔOA</Fi>){"}"} − {"{"}
            <Fi>I</Fi>(1 − <Fi>t</Fi>) − <Fi>ΔB</Fi>
            {"}"}
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) − <Fi>I</Fi>(1 − <Fi>t</Fi>) − (<Fi>ΔOA</Fi> − <Fi>ΔB</Fi>)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= (<Fi>EBIT</Fi> − <Fi>I</Fi>)(1 − <Fi>t</Fi>) − <Fi>ΔS</Fi> = <Fi>NI</Fi> − <Fi>ΔS</Fi>
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 배당액 − 유상증자액 + 자사주매입액
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2절 2. 할인율">
          <div style={F_P}>① 대용기업의 베타를 이용하여 영업위험을 계산한다. (하마다모형 이용)</div>
          <div style={F_EQ}>• {hama13("대용")} ➡ {bSU13} 도출</div>
          <div style={F_P}>② 영업위험 베타에 신규투자안의 목표부채비율을 고려하여 재무위험을 가산한다.</div>
          <div style={F_EQ}>• {hama13("목표")}</div>
          <div style={F_P}>③ 재무위험까지 고려된 베타를 이용하여 자기자본비용을 계산한다.</div>
          <div style={F_EQ}>
            • {ke13} = {s13("R", "f")} + {"{"}
            <Fi>E</Fi>({s13("R", "m")}) − {s13("R", "f")}
            {"}"}
            {bSL13()}
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2절 3. NPV계산">
          <div style={F_P}>① 투자금액(<Fi>IC</Fi>; invested capital)중 채권자로부터 차입한 부분을 제외한 주주조달자금만을 <Fi>NPV</Fi>계산시 현금유출로 보아 차감하여야 한다.</div>
          <div style={F_EQ}>
            ② <Fi>NPV</Fi> = <FSum top="N" bot="n=1" />
            <FFrac n={s13("FCFE", "n")} d={<>(1 + {ke13})<sup>n</sup></>} /> − {s13("IC", "S")}&nbsp;&nbsp;&nbsp;&nbsp;
            <span style={{ fontStyle: "normal", fontFamily: "inherit", fontSize: 12 }}>(유한 투자기간 가정시)</span>
          </div>
          <FFig title="• 그림 01  WACC법과 FTE법의 비교" minWidth={620}>
            <div style={{ textAlign: "center", whiteSpace: "nowrap" }}>
              <F13BS
                title="WACC"
                left={[{ label: "IC", bg: BX13.IC, h: 70 }, { label: "NPV", bg: BX13.NPV, h: 36 }]}
                right={[{ label: "B", bg: BX13.B, h: 34 }, { label: SL13, bg: BX13.S, h: 36 }, { label: "NPV", bg: BX13.NPV, h: 36 }]}
                redL
                disc={ko13}
                cf={CF13("FCFF")}
              />
              <F13BS
                title="FTE"
                left={[{ label: "IC", bg: BX13.IC, h: 70 }, { label: "NPV", bg: BX13.NPV, h: 36 }]}
                right={[{ label: "B", bg: BX13.B, h: 34 }, { label: SL13, bg: BX13.S, h: 36, red: true }, { label: "NPV", bg: BX13.NPV, h: 36, red: true }]}
                disc={ke13}
                cfSide="R"
                cf={
                  <>
                    {CF13("세후채권자CF", BX13.B)}
                    {CF13("FCFE", BX13.S)}
                  </>
                }
              />
            </div>
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin13-wacc" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 · 제4절 ---------- */
function Fin13ApvContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const r0 = s13("r", "0");
  const rho = <Fi>ρ</Fi>;
  const cfRow = (cells, top) => (
    <tr>
      {cells.map((c, i) => (
        <td key={i} style={{ ...T13, ...(top ? { borderTop: "1px solid #5B6470" } : {}) }}>
          {c}
        </td>
      ))}
    </tr>
  );
  const head = ["구분", "0", "1", "2", "3"].map((h, i) => (
    <th key={i} style={{ ...F_TH, fontWeight: 600 }}>
      {h}
    </th>
  ));
  const I1t = (
    <>
      −<Fi>I</Fi>(1 − <Fi>t</Fi>)
    </>
  );
  const It = (
    <>
      +<Fi>It</Fi>
    </>
  );
  const node = (t, col) => <div style={{ ...F_NODE, borderColor: col, minWidth: 130 }}>{t}</div>;
  const line = (col) => <div style={{ width: 22, height: 1, background: col, alignSelf: "center" }} />;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F13_EYE} title={F13_TITLE("제3절 수정현재가치법(APV) · 제4절 WACC vs FTE vs APV")} />
        <div style={{ ...F_P, marginBottom: 10 }}>
          {fy(<>수정현재가치법 또는 조정현가법(<Fi>APV</Fi>; adjusted present value)은 부채사용이 없음을 가정하여 투자안의 순현재가치를 구한 후 부채사용효과를 가산하여 투자안의 가치를 평가하는 방법이다.</>)}
        </div>

        <ContentBox accent={ACCENT} label="제3절 1. 현금흐름">
          <div style={F_P}>① 영업활동을 통해 유입 또는 유출되는 영업현금흐름에 영업관련 투자금액을 차감한 기업잉여현금흐름(<Fi>FCFF</Fi>)을 이용한다.</div>
          <div style={F_EQ}>
            ② <Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − 영업자산 재투자
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − (<Fi>Dep</Fi> + <Fi>ΔOA</Fi>)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − (<Fi>Dep</Fi> + <Fi>ΔFA</Fi> + <Fi>ΔNWC</Fi>)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − (자본적지출 + 추가순운전자본)
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제3절 2. 할인율">
          <div style={F_P}>① 부채를 사용하지 않음을 가정하면 주주들은 영업위험만 부담하므로 재무위험을 고려하지 않은 자기자본비용을 할인율로 사용한다.</div>
          <div style={F_P}>② 대용기업의 베타를 이용하여 영업위험을 계산한다. (하마다모형 이용)</div>
          <div style={F_EQ}>• {hama13("대용")} ➡ {bSU13} 도출</div>
          <div style={F_P}>③ 영업위험만 고려된 베타를 이용하여 자기자본비용을 계산한다.</div>
          <div style={F_EQ}>
            • {s13("k", "e", "U")} = {rho} = {s13("R", "f")} + {"{"}
            <Fi>E</Fi>({s13("R", "m")}) − {s13("R", "f")}
            {"}"}
            {bSU13}
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제3절 3. 기본순현가">
          <div style={F_P}>① 기본순현가(base−case <Fi>NPV</Fi>) : 투자안에 투자될 총액을 자기자본만으로 조달하였다고 가정하여 구한 투자안의 순현재가치</div>
          <div style={F_P}>② {fy("투자금액 중 일부를 부채로 조달했다고 하더라도 전액을 자기자본만으로 조달하였다고 가정하므로 부채조달 여부와 관계없이 동일하게 계산된다.")}</div>
          <div style={F_EQ}>
            ③ {s13("NPV", "U")} = <FSum top="N" bot="n=1" />
            <FFrac n={s13("FCFF", "n")} d={<>(1 + {rho})<sup>n</sup></>} /> − <Fi>IC</Fi>&nbsp;&nbsp;&nbsp;&nbsp;
            <span style={{ fontStyle: "normal", fontFamily: "inherit", fontSize: 12 }}>(유한 투자기간 가정시)</span>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제3절 4. 부채사용효과">
          <div style={F_P}>① 부채사용효과는 기업이 부채를 사용하여 추가적으로 얻는 <Fi>NPV</Fi>를 말하며, 차입에 따른 법인세 후 현금흐름을 세전 타인자본비용({kd13})으로 할인하여 구할 수 있다.</div>
          <div style={{ ...F_P, ...BR13 }}>
            ② 부채사용효과의 대부분은 이자비용 절세효과인데 이를 구하기 위해서는 면세이자율({r0})로 할인하는 것이 원칙이다. 그러나 균형상태에서 면세이자율({r0})은 채권자의 세후 수익률({kd13}(1 − {s13("t", "b")}))과 같고, 이자소득세가 없는 경우를 가정한다면 세전 타인자본비용({kd13})으로 할인할 수 있다. 이자소득세가 있는 경우에는 면세이자율({r0})이나 세후 수익률({kd13}(1 − {s13("t", "b")}))로 할인해야 한다.
            <span style={{ ...F_NOTE, marginLeft: 6 }}>(왼쪽 노란 손글씨 괄호)</span>
          </div>
          <div style={F_EQ}>
            ③ 부채사용효과({s13("NPV", "부채")}) = <FFrac n="차입에 따른 기업의 법인세 후 현금흐름" d={kd13} />
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 차입액 − <FSum top="N" bot="n=1" />
            <FFrac n={<><Fi>I</Fi>(1 − <Fi>t</Fi>)</>} d={<>(1 + {r0})<sup>n</sup></>} /> − <FFrac n="상환액" d={<>(1 + {r0})<sup>N</sup></>} />
          </div>
          <div style={F_P}>
            ④ 적정가로 발행되는 회사채의 부채사용효과는 모두 이자비용 절세효과로 구성되어 있다.
            <br />⑤ 시장이자율보다 낮은 금리로 발행되는 특혜금융이나 사채발행경비가 발생하는 경우 부채사용효과는 이자비용 절세효과 이외에 특혜금융효과 및 사채발행경비의 효과도 반영된다.
          </div>
          <FFig title="• 그림 02  부채사용효과의 계산" minWidth={600}>
            <table style={{ ...F_TBL }}>
              <thead>
                <tr>{head}</tr>
              </thead>
              <tbody>
                {cfRow(["차입", <>+<Fi>B</Fi></>, "", "", ""])}
                {cfRow([I1t, "", I1t, I1t, I1t])}
                {cfRow(["상환", "", "", "", <>−<Fi>B</Fi></>])}
                {cfRow(["합계", <>+<Fi>B</Fi></>, I1t, I1t, <>{I1t} − <Fi>B</Fi></>], true)}
              </tbody>
            </table>
            <div style={{ ...F_EQ, border: "none", background: "transparent" }}>
              부채사용효과 = +<Fi>B</Fi> − <FFrac n={<><Fi>I</Fi>(1 − <Fi>t</Fi>)</>} d={<>(1 + {r0})<sup>1</sup></>} /> − <FFrac n={<><Fi>I</Fi>(1 − <Fi>t</Fi>)</>} d={<>(1 + {r0})<sup>2</sup></>} /> − <FFrac n={<>(<Fi>I</Fi>(1 − <Fi>t</Fi>) + <Fi>B</Fi>)</>} d={<>(1 + {r0})<sup>3</sup></>} />
              <br />
              영구채 = +<Fi>B</Fi> − <FFrac n={<><Fi>I</Fi>(1 − <Fi>t</Fi>)</>} d={r0} /> = +<Fi>B</Fi> − <Fi>B</Fi>(1 − <Fi>t</Fi>) = <Fi>Bt</Fi>
            </div>
            <div style={{ ...F_NOTE, textAlign: "center", marginBottom: 10 }}>(a) 차입에 따른 기업의 법인세 후 현금흐름</div>
            <table style={{ ...F_TBL }}>
              <thead>
                <tr>{head}</tr>
              </thead>
              <tbody>
                {cfRow([It, "", It, It, It])}
                {cfRow(["합계", "", It, It, It], true)}
              </tbody>
            </table>
            <div style={{ ...F_EQ, border: "none", background: "transparent" }}>
              부채사용효과 = +<FFrac n={<Fi>It</Fi>} d={<>(1 + {r0})<sup>1</sup></>} /> + <FFrac n={<Fi>It</Fi>} d={<>(1 + {r0})<sup>2</sup></>} /> + <FFrac n={<Fi>It</Fi>} d={<>(1 + {r0})<sup>3</sup></>} />
              <br />
              영구채 = +<FFrac n={<Fi>It</Fi>} d={r0} /> = <Fi>Bt</Fi>
            </div>
            <div style={{ ...F_NOTE, textAlign: "center" }}>(b) 이자비용 절세효과 현금흐름</div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제3절 5. 수정현재가치">
          <div style={F_P}>① 부채를 사용하지 않음을 가정하여 구한 기본순현가에 부채사용효과를 더하면 수정현재가치를 구할 수 있다.</div>
          <div style={F_EQ}>② {fy(<><Fi>APV</Fi> = 기본순현가({s13("NPV", "U")}) + 부채사용효과</>)}</div>
          <FFig title="• 그림 03  WACC법과 APV법의 비교" minWidth={620}>
            <div style={{ textAlign: "center", whiteSpace: "nowrap" }}>
              <F13BS
                title="WACC"
                left={[{ label: "IC", bg: BX13.IC, h: 70 }, { label: "NPV", bg: BX13.NPV, h: 36 }]}
                right={[{ label: "B", bg: BX13.B, h: 34 }, { label: SL13, bg: BX13.S, h: 36 }, { label: "NPV", bg: BX13.NPV, h: 36 }]}
                redL
                disc={ko13}
                cf={CF13("FCFF")}
              />
              <F13BS
                title="APV"
                left={[
                  { label: "IC", bg: BX13.IC, h: 62, red: true },
                  { label: s13("NPV", "U"), bg: BX13.NPV, h: 22, red: true },
                  { label: "부채사용효과", bg: BX13.NPV, h: 22 },
                ]}
                right={[{ label: "B", bg: BX13.B, h: 34 }, { label: SL13, bg: BX13.S, h: 36 }, { label: "NPV", bg: BX13.NPV, h: 36 }]}
                disc={rho}
                cf={CF13("FCFF")}
              />
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제4절 WACC vs FTE vs APV">
          <div style={F_P}>
            ① 이론적으로 어느 방법을 이용하여도 동일한 결과를 얻을 수 있다.
            <br />② 목표부채비율이 존재하여 부채비율이 안정적인 경우 자기자본비용과 가중평균자본비용이 안정적이다. 따라서 <Fi>FCFF</Fi>의 측정이 용이하다면 <Fi>WACC</Fi>법을 이용하는 것이 간편하고, <Fi>FCFE</Fi>의 측정이 용이하다면 <Fi>FTE</Fi>법을 이용하는 것이 간편하다. ➡ 부채비율은 변동이 없음을 가정하는 것이 일반적이다.
            <br />③ 부채비율을 유지하지 않거나 일정한 상환 스케쥴을 가지고 있는 경우, 또는 목표부채비율이 없으나 부채조달액을 알 수 있는 경우에는 <Fi>APV</Fi>법을 이용하는 것이 간편하다.
            <br />④ 가중평균자본비용(<Fi>WACC</Fi>)법을 사용하는 경우 하마다 모형이나 가중평균자본비용을 구할 때의 부채비율은 전부 시장가치기준이므로 <Fi>NPV</Fi>가 포함되어 있다. 즉, 목표부채비율을 유지하기 위한 부채조달액을 구할 경우에 <Fi>NPV</Fi>를 포함한 투자안의 가치를 이용해야 한다.
            <br />⑤ 주주잉여현금흐름(<Fi>FTE</Fi>)법을 사용하는 경우 부채비율이 투자기간동안 고정되어 있으므로 할인율의 측정은 매우 간단하나, 부채조달액에 <Fi>NPV</Fi>가 고려되어야 하므로 <Fi>NPV</Fi>를 구하기 위해서 <Fi>NPV</Fi>를 미리 알아야 하는 순환의 문제가 발생할 수 있다.
            <br />⑥ 수정현재가치(<Fi>APV</Fi>)법을 사용하는 경우 기본순현가를 구함에 있어 부채비율을 전혀 고려하지 않아도 되므로 목표부채비율이 존재하지 않아도 적용이 가능하다. 다만 목표부채비율이 주어진 경우 부채조달액을 구하기 위해서 <Fi>NPV</Fi>를 사전에 알아야 하는 문제가 발생할 수 있다.
          </div>
          <FFig title="• 그림 04  가치평가방법의 적용" minWidth={640}>
            <div style={{ display: "grid", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                {node(<>부채비율이 안정적<br />(목표부채비율 존재)</>, F_OR)}
                {line(F_OR)}
                {node(<>{ke13}, {ko13} 안정적</>, F_OR)}
                {line(F_OR)}
                <div style={{ display: "grid", gap: 8 }}>
                  <div style={{ display: "flex" }}>
                    {node(<><Fi>FCFF</Fi>측정 용이</>, F_OR)}
                    {line(F_OR)}
                    {node(<><Fi>WACC</Fi>법</>, F_OR)}
                  </div>
                  <div style={{ display: "flex" }}>
                    {node(<><Fi>FCFE</Fi>측정 용이</>, F_BL)}
                    {line(F_BL)}
                    {node(<><Fi>FTE</Fi>법</>, F_BL)}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center" }}>
                {node(<>부채비율이 불안정<br />(목표부채비율 없음)</>, F_GR)}
                {line(F_GR)}
                {node(<>{ke13}, {ko13} 변동</>, F_GR)}
                {line(F_GR)}
                {node(<>영업위험 안정적<br />({rho} 안정적)</>, F_GR)}
                {line(F_GR)}
                {node(<><Fi>APV</Fi>법</>, F_GR)}
              </div>
            </div>
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin13-apv" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제5절 확실성등가법 ---------- */
function Fin13CeqContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const Rf = s13("R", "f");
  const RP = c13(F_OR, <Fi>RP</Fi>);
  const at = s13("α", "t");
  const cell = { ...T13, padding: "6px 10px" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F13_EYE} title={F13_TITLE("제5절 확실성등가법(CEQ)")} />
        <div style={{ ...F_P, marginBottom: 10 }}>
          확실성등가법(<Fi>CEQ</Fi>; certainty equivalent method)은 불확실한 기대현금흐름에서 위험프리미엄 금액({s13("RP", "₩")})을 차감하여 확실한 현금흐름(확실성 등가 현금흐름)으로 조정한 후 이를 무위험이자율로 할인하여 투자안 가치를 평가하는 방법이다.
        </div>
        <ContentBox accent={ACCENT} label="1. 현금흐름">
          <div style={F_EQ}>
            ① {s13("CEQ", "t")} = <Fi>E</Fi>({s13("CF", "t")}) − {s13("RP", "₩")}
            <br />② {s13("CEQ", "t")} = <Fi>E</Fi>({s13("CF", "t")}) × {at} ➡ {at} = (<FFrac n={<>1 + {Rf}</>} d={<>1 + <Fi>k</Fi></>} />)<sup>t</sup>
          </div>
          <FFig title="• 그림 05  확실성등가계수의 가정" minWidth={600}>
            <table style={{ ...F_TBL }}>
              <thead>
                <tr>
                  {["", "0", "1", "2", "3"].map((h, i) => (
                    <th key={i} style={{ ...F_TH, fontWeight: 600 }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={cell}><Fi>E</Fi>(<Fi>CF</Fi>)</td>
                  <td style={cell} />
                  <td style={cell}>100</td>
                  <td style={cell}>100</td>
                  <td style={cell}>100</td>
                </tr>
                <tr>
                  <td style={{ ...cell, color: F_OR }}>할인 (<Fi>RP</Fi> 포함)</td>
                  <td style={cell} />
                  <td style={cell}>÷(1 + {Rf} + {RP})</td>
                  <td style={cell}>÷(1 + {Rf} + {RP})<sup>2</sup></td>
                  <td style={cell}>÷(1 + {Rf} + {RP})<sup>3</sup></td>
                </tr>
                <tr>
                  <td style={cell}>
                    {at} = (<FFrac n={<>1 + {Rf}</>} d={<>1 + <Fi>k</Fi></>} />)<sup>n</sup>
                  </td>
                  <td style={cell} />
                  <td style={cell}>×0.9</td>
                  <td style={cell}>×0.9<sup>2</sup></td>
                  <td style={cell}>×0.9<sup>3</sup></td>
                </tr>
                <tr>
                  <td style={{ ...cell, borderTop: "1px solid #5B6470" }}><Fi>CEQ</Fi></td>
                  <td style={{ ...cell, borderTop: "1px solid #5B6470" }} />
                  <td style={{ ...cell, borderTop: "1px solid #5B6470" }}>90</td>
                  <td style={{ ...cell, borderTop: "1px solid #5B6470" }}>81</td>
                  <td style={{ ...cell, borderTop: "1px solid #5B6470" }}>73</td>
                </tr>
              </tbody>
            </table>
            <div style={{ ...F_NOTE, marginTop: 6 }}>※ 교재 그림 : 위험프리미엄({RP}) 만큼 매기 일정 비율(× 0.9)로 깎인 금액이 확실성등가 현금흐름 — 녹색 화살표(기대현금흐름 할인) · 빨간 화살표(<Fi>CEQ</Fi>를 무위험이자율로 할인)</div>
          </FFig>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 할인율">
          <div style={F_P}>① 확실성 등가 현금흐름은 이미 위험이 조정된 무위험 현금흐름이므로 이를 할인할 적절한 할인율은 무위험이자율({Rf})이다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. NPV계산">
          <div style={F_P}>① 확실성 등가 현금흐름을 무위험이자율로 할인한 투자안의 가치에 투자금액을 차감하여 순현재가치를 구할 수 있다.</div>
          <div style={F_EQ}>
            ② <Fi>NPV</Fi> = <FSum top="N" bot="t=1" />
            <FFrac n={s13("CEQ", "t")} d={<>(1 + {Rf})<sup>t</sup></>} /> − <Fi>IC</Fi>&nbsp;&nbsp;&nbsp;&nbsp;
            <span style={{ fontStyle: "normal", fontFamily: "inherit", fontSize: 12 }}>(유한 투자기간 가정시)</span>
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fin13-ceq" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제6절 리스 ---------- */
function Fin13LeaseContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const kdt = <>{kd13}(1 − <Fi>t</Fi>)</>;
  const tbl = (rows, total) => (
    <table style={{ ...F_TBL, marginTop: 6 }}>
      <thead>
        <tr>
          <th style={TH13}>구분</th>
          <th style={TH13}><Fi>t</Fi> = 0</th>
          <th style={TH13}>매년</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style={{ ...F_TD }}>{rows.map((r, i) => <div key={i}>{r[0]}</div>)}</td>
          <td style={{ ...T13 }}>{total[1]}</td>
          <td style={{ ...T13 }}>{rows.map((r, i) => <div key={i}>{r[2] || "\u00a0"}</div>)}</td>
        </tr>
        <tr>
          <td style={{ ...F_TDC }}>증분현금흐름</td>
          <td style={T13}>{total[1]}</td>
          <td style={T13}>{total[2]}</td>
        </tr>
      </tbody>
    </table>
  );
  const npv = (sgn) => (
    <div style={F_EQ}>
      • <Fi>NPV</Fi> = {sgn}구입대가 {sgn === "+" ? "−" : "+"} <FSum top="N" bot="n=1" />
      <FFrac n={<><Fi>L</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> × <Fi>t</Fi></>} d={<>{"{"}1 + {kdt}{"}"}<sup>n</sup></>} />
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F13_EYE} title={F13_TITLE("제6절 리스")} />
        <div style={{ ...F_P, marginBottom: 10 }}>
          <span style={{ color: CRITICAL_COLOR, fontWeight: 700, marginRight: 6 }}>✗</span>
          <span style={{ textDecoration: `line-through ${CRITICAL_COLOR}` }}>리스의사결정은 투자시 자금을 차입하여 고정자산을 구입할 수도 있고, 리스회사로부터 운용리스의 형태로 빌릴 수도 있다. 여기서는 차입을 통한 구입과 리스를 비교하여 유리한 자본조달의사결정을 판단한다.</span>
          <div style={F_NOTE}>(절 제목 · 도입 문단 위에 손글씨 빨간 ✗ — 교재 그대로 표시)</div>
        </div>
        <ContentBox accent={ACCENT} label="1. 리스의 증분현금흐름">
          <div style={F_P}>① 리스이용자</div>
          {tbl(
            [["세후리스료지급", "", <>−<Fi>L</Fi>(1 − <Fi>t</Fi>)</>], ["고정자산구입포기", "", ""], ["감가상각비절세효과포기", "", <>−<Fi>Dep</Fi> × <Fi>t</Fi></>]],
            ["", "+구입대가", <>−<Fi>L</Fi>(1 − <Fi>t</Fi>) − <Fi>Dep</Fi> × <Fi>t</Fi></>]
          )}
          <div style={{ ...F_P, marginTop: 10 }}>② 리스회사</div>
          {tbl(
            [["세후리스료수입", "", <>+<Fi>L</Fi>(1 − <Fi>t</Fi>)</>], ["고정자산구입", "", ""], ["감가상각비절세효과", "", <>+<Fi>Dep</Fi> × <Fi>t</Fi></>]],
            ["", "−구입대가", <>+<Fi>L</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> × <Fi>t</Fi></>]
          )}
          <div style={{ ...F_P, marginTop: 8 }}>③ 리스회사의 현금흐름은 리스이용자의 증분현금흐름과 정반대이다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 균형 리스료의 계산">
          <div style={F_P}>① 리스이용자의 증분현금흐름을 할인할 적절한 할인율은 기업의 차입비용인 세후 타인자본비용({kdt})이 된다. 리스의 기회비용은 차입을 통한 구매이므로 리스이용자의 가중평균자본비용이 세후 타인자본비용임을 의미한다.</div>
          <div style={F_EQ}>
            ➡ {ko13} = {ke13}
            <FFrac n={SL13} d={VL13} /> + {kdt}
            <FFrac n={<Fi>B</Fi>} d={VL13} /> ➡ {ko13} = {ke13} × 0 + {kdt} × 1 ➡ {ko13} = {kdt}
          </div>
          <div style={F_P}>② 리스이용자 입장에서는 리스에 따른 <Fi>NPV</Fi>가 0보다 크다면 리스를 채택하고, 0보다 작다면 차입하여 자산을 구입하는 의사결정을 한다.</div>
          {npv("+")}
          <div style={F_P}>
            ③ 리스회사의 증분현금흐름을 할인할 적절한 할인율은 리스회사의 자금조달비용인 세후 타인자본비용이 된다.
            <br />④ 리스회사 입장에서는 리스에 따른 <Fi>NPV</Fi>가 0보다 크다면 리스를 채택하고, 0보다 작다면 기각하는 의사결정을 한다.
          </div>
          {npv("−")}
          <div style={F_P}>⑤ 리스이용자와 리스회사에 적용되는 이자율과 법인세율이 동일한 상황에서 리스이용자 입장의 <Fi>NPV</Fi>가 0보다 크면 리스회사입장의 <Fi>NPV</Fi>는 0보다 작아진다. 따라서 <Fi>NPV</Fi>를 0으로 만드는 리스료가 균형리스료가 된다. 만약 두 회사에 적용되는 이자율이나 법인세율에 차이가 있다면 균형리스료는 범위로 나타난다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>3. 리스의 부채등가액과 APV <FBadge>2차</FBadge></>}>
          <div style={F_P}>
            ① 리스로 인하여 유출되는 연간 현금흐름의 현재가치는 리스이용자 입장에서 사실상의 차입액이다. 따라서 이를 차입으로 간주하여 차입안의 순현가를 평가하는 것은 리스의 효과를 평가하는 것과 동일하다.
            <br />② 부채등가액(debt equivalent) : 리스로 인한 미래 증분현금유출액의 현재가치
            <br />③ 리스<Fi>NPV</Fi> = 차입의 <Fi>NPV</Fi> = 기계취득액 − 부채등가액
            <br />④ 리스를 부채차입으로 볼 수 있다면 결국 리스에 대한 의사결정은 차입액이 결정된 투자의사결정이 되어 이를 기본순현가에 부채사용효과를 합하는 방식의 수정현재가치법(<Fi>APV</Fi>)으로도 평가할 수 있다.
            <br />⑤ 기본순현가를 구함에 있어 리스로 인한 현금유출액을 세전이자율로 할인함에 주의해야 한다. 자기자본으로 자금을 조달한다고 가정하는 경우 이자비용 절세효과를 얻을 수 없으므로 세전이자율로 할인하게 된다.
            <br />⑥ 영업위험을 고려하지 않는 이유는 리스의 현금흐름이 증분기준이므로 영업위험과 관련된 부분은 이미 제거되어 있다.
            <br />⑦ 리스 이용시 부채등가액 만큼을 차입하지 못하여 이자비용 절세효과를 포기하는 것이 되므로 부채사용효과는 기본순현가에서 차감해야 한다.
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fin13-lease" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제7절 경제적 부가가치 ---------- */
function Fin13EvaContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const k0 = s13("k", "0");
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F13_EYE} title={F13_TITLE("제7절 경제적 부가가치")} />
        <div style={{ ...F_P, marginBottom: 10 }}>
          경제적 부가가치(<Fi>EVA</Fi>; economic value added)는 손익계산서상 순이익이 타인자본비용에 따른 기회비용(이자비용)은 고려하나 자기자본의 기회비용은 고려하지 못하는 단점이 있어 이를 보완하기 위하여 자기자본 기회비용까지도 고려한 경제적이익(economic profit)의 개념이다.
        </div>
        <ContentBox accent={ACCENT} label="1. 경제적 부가가치의 의미">
          <div style={F_P}>① 영업활동을 통해 벌어들인 이익에서 정상이익을 차감한 초과이익으로 구할 수 있으며, 채권자와 주주가 시장에 투자하지 않고 기업에 투자하여 얻을 수 있는 초과이익을 의미한다.</div>
          <div style={F_EQ}>
            • {fy(c13(F_RD, <><Fi>EVA</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) − 투하자본({s13("IC", "0")}) × <Fi>WACC</Fi> = 투하자본({s13("IC", "0")}) × (<Fi>ROIC</Fi> − <Fi>WACC</Fi>)</>))}
            <br />
            &nbsp;&nbsp;➡ 투하자본수익률(<Fi>ROIC</Fi>) = <FFrac n="세후영업이익" d="투하자본" />
          </div>
          <div style={F_P}>② {fy(<>투하자본(<Fi>IC</Fi>; invested capital) : 채권자와 주주가 기업에 투자한 자금</>)}</div>
          <div style={F_EQ}>
            • 투하자본 = 순운전자본 + 영업고정자산 <FMe>= 영업자산</FMe>
            <br />
            &nbsp;&nbsp;➡ 순운전자본 = 영업관련 유동자산 − 비이자발생부채
          </div>
          <div style={F_P}>
            ③ 세후영업이익(<Fi>NOPAT</Fi>; net operating profit after tax) : 채권자와 주주가 기업에 투자한 자금을 운용하여 벌어들인 이익
            <br />④ {fy(<>가중평균자본비용(<Fi>WACC</Fi>)은 채권자와 주주의 기회비용을 의미한다.</>)}
            <br />⑤ (<Fi>ROIC</Fi> − <Fi>WACC</Fi>)는 정상수익률을 넘어서는 비정상수익률을 의미하는 것으로 이익의 질을 나타내고, 투하자본은 양적인 지표로서의 의미를 갖고 있어 <Fi>EVA</Fi>는 이익의 양적인 측면과 질적인 측면을 동시에 고려한 이익의 개념이라 할 수 있다.
          </div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 투하자본의 측정">
          <div style={{ ...F_P, fontWeight: 600 }}>(1) 운용접근법</div>
          <div style={F_P}>① 조달된 자금의 운용(차변)에 중점을 두어 투하자본을 측정하는 방법</div>
          <div style={F_EQ}>• 투하자본 = (총자산 − 비이자발생부채) − 비영업자산</div>
          <div style={{ ...F_P, fontWeight: 600, marginTop: 8 }}>(2) 조달접근법</div>
          <div style={F_P}>① 자금의 조달원천을 중점(대변)에 두고 투하자본을 산출하는 방법</div>
          <div style={F_EQ}>
            • 투하자본 = (이자발생부채 + 자기자본) − 비영업자산
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= (타인자본조달액 + 자기자본조달액) − 비영업자산
          </div>
          <div style={{ ...F_P, fontWeight: 600, marginTop: 8 }}>(3) 비영업자산</div>
          <div style={F_P}>① 비영업자산은 고유 영업활동목적이 아닌 투자목적으로 운용된 자산을 의미한다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. 시장 부가가치">
          <div style={F_P}>① {fy(<>시장부가가치(<Fi>MVA</Fi>; market value added) : 미래 발생할 <Fi>EVA</Fi>의 현재가치를 합한 것으로 <Fi>NPV</Fi>와 동일한 개념이며, 투자원금을 나타내는 장부가액과 시장가치의 차이가 된다.</>)}</div>
          <div style={F_EQ}>
            ② <Fi>MVA</Fi> = <FSum top="N" bot="t=1" />
            <FFrac n={s13("EVA", "t")} d={<>(1 + <Fi>WACC</Fi>)<sup>t</sup></>} />&nbsp;&nbsp;➡&nbsp;
            <FFrac n={<Fi>EVA</Fi>} d={k0} /> = <FFrac n={<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</>} d={k0} /> − <FFrac n={<><Fi>IC</Fi> × {k0}</>} d={k0} /> ➡ <Fi>MVA</Fi> = <Fi>V</Fi> − <Fi>IC</Fi> = <Fi>NPV</Fi>
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 영업자산 시장가치 − 영업자산 장부가치
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= 자기자본 시장가치 − 자기자본 장부가치
          </div>
          <div style={F_EQ}>
            ③ 기업가치 = 영업자산의 가치 + 비영업자산의 가치
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= (투하자본 + <Fi>MVA</Fi>) + 비영업자산의 가치
          </div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="4. EVA 기준에 의한 성과평가시 발생할 수 있는 문제점">
          <div style={{ ...F_P, fontWeight: 600 }}>(1) 부외자산의 이용</div>
          <div style={F_P}>① 투하자본을 줄여 <Fi>EVA</Fi>를 증가시키고자 할 수 있다.</div>
          <div style={{ ...F_P, fontWeight: 600, marginTop: 8 }}>(2) 단기성과중시</div>
          <div style={F_P}>① 경영자의 성과를 현존하는 자산으로부터의 <Fi>EVA</Fi>로 평가하는 경우 미래의 투자안을 포기하는 대신 당장 <Fi>EVA</Fi>를 창출하는 투자안을 선택하도록 강요할 수 있다.</div>
          <div style={{ ...F_P, fontWeight: 600, marginTop: 8 }}>(3) 위험투자유인</div>
          <div style={F_P}>① 위험한투자안 선택으로 인해 투자자들의 요구수익률이 상승하여 <Fi>EVA</Fi>는 증가하나 <Fi>EVA</Fi>들의 현재가치 합인 <Fi>MVA</Fi>는 오히려 하락하여 기업가치가 하락할 수 있다.</div>
        </ContentBox>
        <NotesSection storageKey="notes-fin13-eva" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제8절 재무비율분석 ---------- */
function Fin13RatioContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const SBV = s13("S", "BV");
  const VBV = s13("V", "BV");
  const SMV = s13("S", "MV");
  const P0 = s13("P", "0");
  const H = ({ children }) => <div style={{ ...F_P, fontWeight: 600, marginTop: 8 }}>{children}</div>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F13_EYE} title={F13_TITLE("제8절 재무비율분석")} />
        <ContentBox accent={ACCENT} label="1. 유동성비율 (단기지급능력에 관한 정보)">
          <H>(1) 유동비율</H>
          <div style={F_EQ}>유동비율 = <FFrac n="유동자산" d="유동부채" /></div>
          <H>(2) 당좌비율</H>
          <div style={F_EQ}>당좌비율 = <FFrac n="유동자산 − 재고자산" d="유동부채" /></div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 안정성비율 (장기지급능력에 관한 정보)">
          <H>(1) 부채비율</H>
          <div style={F_EQ}>부채비율 = <FFrac n="부채총액" d="자기자본총액" /></div>
          <H>(2) 이자보상비율</H>
          <div style={F_EQ}>
            ① 이자보상비율 = <FFrac n={<>영업이익(<Fi>EBIT</Fi>)</>} d="이자비용" />
            <br />② 이자보상비율 = <FFrac n={<>상각비 차감전 영업이익(<Fi>EBITDA</Fi>)</>} d="이자비용" />
          </div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. 수익성비율">
          <H>(1) 매출총이익률</H>
          <div style={F_EQ}>
            ① 매출총이익률 = <FFrac n="매출총이익" d="매출" /> = <FFrac n="매출 − 매출원가" d="매출" />
            <br />② 매출영업이익률 = <FFrac n="영업이익" d="매출" /> = <FFrac n="매출총이익 − 판매관리비" d="매출" /> = <FFrac n={<Fi>EBIT</Fi>} d={<Fi>R</Fi>} />
            <br />③ 매출순이익률 = <FFrac n="순이익" d="매출" /> = <FFrac n={<Fi>NI</Fi>} d={<Fi>R</Fi>} />
          </div>
          <H>(2) 총자산순이익률</H>
          <div style={F_EQ}>
            ① 총자산순이익률(<Fi>ROI</Fi>) = <FFrac n="순이익" d="총자산(평균)" /> = <FFrac n={<Fi>NI</Fi>} d={VBV} />
            <br />② 투하자본수익률(<Fi>ROIC</Fi>) = <FFrac n="세후영업이익" d="투하자본" /> = <FFrac n={<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</>} d={<Fi>IC</Fi>} />
            <br />③ 총자산영업이익률(<Fi>ROC</Fi>) = <FFrac n="세전영업이익" d="총자산(평균)" /> = <FFrac n={<Fi>EBIT</Fi>} d={VBV} />
          </div>
          <H>
            {F_STAR}(3) 자기자본이익률
          </H>
          <div style={F_EQ}>
            ① {fy(<>자기자본이익률(<Fi>ROE</Fi>)</>)} = <FFrac n="순이익" d="자기자본" /> = <FFrac n={<Fi>NI</Fi>} d={SBV} />
            <br />② <Fi>ROE</Fi> = <FFrac n={<>순이익(<Fi>NI</Fi>)</>} d={<>자기자본({SBV})</>} /> = <FFrac n={<>순이익(<Fi>NI</Fi>)</>} d={<>자기자본({SBV})</>} /> × <FFrac n={<>매출액(<Fi>R</Fi>)</>} d={<>매출액(<Fi>R</Fi>)</>} /> × <FFrac n={<>총자산({VBV})</>} d={<>총자산({VBV})</>} />
            <br />
            &nbsp;&nbsp;&nbsp;➡{" "}
            <span style={{ border: "2px solid rgba(232,208,90,0.8)", borderRadius: 4, padding: "2px 6px", display: "inline-block" }}>
              <Fi>ROE</Fi> = <FFrac n={<>순이익(<Fi>NI</Fi>)</>} d={<>매출액(<Fi>R</Fi>)</>} /> × <FFrac n={<>매출액(<Fi>R</Fi>)</>} d={<>총자산({VBV})</>} /> × <FFrac n={<>총자산({VBV})</>} d={<>자기자본({SBV})</>} />
            </span>
            <br />
            &nbsp;&nbsp;&nbsp;➡ {fy(<><Fi>ROE</Fi> = </>)}
            <FUnder cap="(영업효율성)">{fy("매출액순이익률")}</FUnder> {fy("×")} <FUnder cap="(자산사용의 효율성)">{fy("총자산회전율")}</FUnder> {fy("×")} <FUnder cap="(재무레버리지)">{fy("자기자본승수")}</FUnder>
            <br />③ <Fi>ROE</Fi> = {"{"}
            <Fi>ROE</Fi> + (<Fi>ROC</Fi> − {kd13})
            <FFrac n={<Fi>B</Fi>} d={<Fi>S</Fi>} />
            {"}"}(1 − <Fi>t</Fi>)
          </div>
          <div style={F_NOTE}>※ (3) 앞 빨간 별 · 박스(노란 테두리)는 교재 손글씨 그대로 · ③ 식은 교재 인쇄 그대로 옮김</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="4. 활동성비율">
          <H>(1) 매출채권회전율</H>
          <div style={F_EQ}>
            ① 매출채권회전율 = <FFrac n="매출액" d="매출채권(평균)" />
            <br />② 매출채권회수기간 = <FFrac n="365" d="매출채권회전율" />
          </div>
          <H>(2) 재고자산회전율</H>
          <div style={F_EQ}>
            ① 재고자산회전율 = <FFrac n="매출원가" d="재고자산(평균)" />
            <br />② 재고자산회수기간 = <FFrac n="365" d="재고자산회전율" />
          </div>
          <H>(3) 총자산회전율</H>
          <div style={F_EQ}>① 총자산회전율 = <FFrac n="매출액" d="총자산(평균)" /> = <FFrac n={<Fi>R</Fi>} d={VBV} /></div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="5. 시장가치비율">
          <H>(1) 주가수익비율</H>
          <div style={F_EQ}>
            주가수익비율(<Fi>PER</Fi>) = <FFrac n={<>주가({P0})</>} d={<>주당순이익({s13("EPS", "1")})</>} /> = <FFrac n={<>주가({P0})</>} d={<>주당순이익({s13("EPS", "1")})</>} /> × <FFrac n={<Fi>n</Fi>} d={<Fi>n</Fi>} /> = <FFrac n={SMV} d={s13("NI", "1")} />
          </div>
          <H>(2) 주가장부가치비율</H>
          <div style={F_EQ}>
            주가장부가치비율(<Fi>PBR</Fi>) = <FFrac n={<>주가({P0})</>} d={<>주당장부가치({s13("BPS", "0")})</>} /> = <FFrac n={<>주가({P0})</>} d={<>주당장부가치({s13("BPS", "0")})</>} /> × <FFrac n={<Fi>n</Fi>} d={<Fi>n</Fi>} /> = <FFrac n={SMV} d={SBV} />
          </div>
          <H>(3) 토빈의 q비율</H>
          <div style={F_EQ}>
            ① <Fi>q</Fi>비율 = <FFrac n="자산 시장가치" d="자산 대체원가" /> = <FFrac n="부채 + 자기자본의 시장가치" d="총자산의 대체원가" />
          </div>
          <div style={F_P}>
            ② <Fi>q</Fi>비율이 1보다 크면 기업은 적은 비용으로 더 큰 시장가치를 만들어 낼 수 있으므로 실물자산에 대한 투자를 더할 가능성이 높다.
            <br />③ <Fi>q</Fi>비율이 1보다 작으면 기업은 신규투자에 대한 유인이 없는 것으로 볼 수 있다.
          </div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="6. 재무비율분석의 한계점">
          <div style={F_P}>
            ① 이론적 근거 없음
            <br />② 상이한 회계처리기준
            <br />③ 규제환경의 차이
            <br />④ 회계연도의 차이
            <br />⑤ 일회성 사건의 발생
            <br />⑥ 과거 자료 사용
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fin13-ratio" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제9절 외부자금조달과 성장 ---------- */
function F13BSFig({ sus }) {
  const W = 650, y0 = sus ? 70 : 40;
  const H = y0 + 300;
  const OR = F_OR, BL = F_BL, RD = F_RD, GR = F_GR, TX = "#C7C2B4";
  const box = (x, y, t, c) => (
    <g>
      <rect x={x - 14} y={y - 13} width={28} height={22} fill="none" stroke={c} strokeWidth={1.4} />
      <text x={x} y={y + 3} fill={c} fontSize={13} fontStyle="italic" textAnchor="middle" fontFamily="Times New Roman, serif">{t}</text>
    </g>
  );
  const T = (x, y, s, c = TX, a = "start", it) => (
    <text x={x} y={y} fill={c} fontSize={12.5} textAnchor={a} fontStyle={it ? "italic" : "normal"} fontFamily={it ? "Times New Roman, serif" : "inherit"}>{s}</text>
  );
  return (
    <svg width={W} height={H} style={{ display: "block", margin: "0 auto" }}>
      <defs>
        {[["o", OR], ["b", BL], ["g", GR]].map(([k, c]) => (
          <marker key={k} id={`f13a${k}${sus ? 1 : 0}`} markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill={c} />
          </marker>
        ))}
      </defs>
      {/* 기초 재무상태표 */}
      {T(170, y0, "기초 재무상태표", TX, "middle")}
      <line x1={40} y1={y0 + 10} x2={300} y2={y0 + 10} stroke="#5B6470" />
      <line x1={170} y1={y0 + 10} x2={170} y2={y0 + 80} stroke="#5B6470" />
      {T(50, y0 + 38, "자산")}
      {box(150, y0 + 34, "V₀", OR)}
      {T(182, y0 + 38, "부채")}
      {sus ? box(270, y0 + 34, "B₀", GR) : T(270, y0 + 38, "B₀", TX, "middle", true)}
      {T(182, y0 + 66, "자본")}
      {T(270, y0 + 66, "S₀", TX, "middle", true)}
      {/* 기말 재무상태표 */}
      {T(470, y0, "기말 재무상태표", TX, "middle")}
      <line x1={340} y1={y0 + 10} x2={600} y2={y0 + 10} stroke="#5B6470" />
      <line x1={470} y1={y0 + 10} x2={470} y2={y0 + 80} stroke="#5B6470" />
      {T(350, y0 + 38, "자산")}
      {box(450, y0 + 34, "V₁", OR)}
      {T(482, y0 + 38, "부채")}
      {sus ? box(580, y0 + 34, "B₁", GR) : T(580, y0 + 38, "B₁", TX, "middle", true)}
      {T(482, y0 + 66, "자본")}
      {box(580, y0 + 62, "S₁", BL)}
      {/* 자산 증가 */}
      <polyline points={`150,${y0 + 45} 150,${y0 + 100} 450,${y0 + 100} 450,${y0 + 50}`} fill="none" stroke={OR} strokeWidth={1.4} markerEnd={`url(#f13ao${sus ? 1 : 0})`} />
      {T(260, y0 + 118, "+V₀ × g", OR, "middle", true)}
      {T(370, y0 + 118, "=", OR, "middle")}
      {T(520, y0 + 118, "NI₀ × (1 + g) × b", BL, "middle", true)}
      {/* 손익계산서 */}
      {T(320, y0 + 150, "손익계산서", TX, "middle")}
      <line x1={220} y1={y0 + 160} x2={420} y2={y0 + 160} stroke="#5B6470" />
      {T(250, y0 + 182, "매출액")}
      {T(375, y0 + 182, "R", TX, "middle", true)}
      {T(375, y0 + 200, "⋮", TX, "middle")}
      <line x1={220} y1={y0 + 212} x2={420} y2={y0 + 212} stroke="#5B6470" />
      {T(250, y0 + 236, "순이익")}
      {box(375, y0 + 232, "NI₁", BL)}
      {T(205, y0 + 236, "NI₀ × (1 + g) = NI₁", RD, "end", true)}
      <line x1={375} y1={y0 + 244} x2={375} y2={y0 + 262} stroke={BL} strokeWidth={1.4} markerEnd={`url(#f13ab${sus ? 1 : 0})`} />
      <rect x={356} y={y0 + 266} width={38} height={22} fill="none" stroke={BL} />
      {T(375, y0 + 282, "배당", BL, "middle")}
      <polyline points={`390,${y0 + 232} 600,${y0 + 232} 600,${y0 + 78}`} fill="none" stroke={BL} strokeWidth={1.4} markerEnd={`url(#f13ab${sus ? 1 : 0})`} />
      {sus && (
        <g>
          <polyline points={`270,${y0 + 22} 270,${y0 - 20} 580,${y0 - 20} 580,${y0 + 18}`} fill="none" stroke={GR} strokeWidth={1.4} markerEnd={`url(#f13ag1)`} />
          {T(430, y0 - 30, "NI₀ × (1 + g) × b × B₀/S₀", GR, "middle", true)}
          <polyline points={`560,${y0 - 40} 625,${y0 - 40} 625,${y0 + 118} 605,${y0 + 118}`} fill="none" stroke={RD} strokeWidth={1.2} />
          {T(632, y0 + 36, "+", RD)}
        </g>
      )}
    </svg>
  );
}
function Fin13GrowthContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const V0 = s13("V", "0");
  const V1 = s13("V", "1");
  const NI0 = s13("NI", "0");
  const NI1 = s13("NI", "1");
  const S0 = s13("S", "0");
  const S1 = s13("S", "1");
  const B0 = s13("B", "0");
  const g = <Fi>g</Fi>;
  const b = <Fi>b</Fi>;
  const BLc = (t) => c13(F_BL, t);
  const base = BLc(<>{V0} × {g} = {NI0} × (1 + {g}) × {b}</>);
  const sbase = BLc(<>{V0} × {g} = {NI0} × (1 + {g}) × {b} + {NI0} × (1 + {g}) × {b} × <FFrac n={B0} d={S0} /></>);
  const N = (n) => <b style={{ color: "#EDE7D9", marginRight: 4 }}>{["❶", "❷", "❸"][n - 1]}</b>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F13_EYE} title={F13_TITLE(<>제9절 외부자금조달과 성장 <FMe>시험X</FMe></>)} />
        <div style={{ ...F_NOTE, marginBottom: 8 }}>(절 제목 옆 손글씨 「시험X」 — 교재 그대로)</div>
        <ContentBox accent={ACCENT} label="1. 내부성장률">
          <div style={F_P}>
            ① 내부성장률(internal growth rate) : 외부로부터 자금조달을 하지 않고 달성할 수 있는 최대성장률
            <br />② 기업의 모든 비용이 매출증가율({g})에 비례하여 증가한다고 가정할 때 순이익 역시 매출이 증가하는 비율만큼 증가한다. 또한 기업은 일정한 비율만큼 유보({b})한다고 가정한다.
          </div>
          <div style={F_EQ}>
            ② 자산필요액(<Fi>ΔV</Fi>) = {V0} × {g}
            <br />③ 내부유보액 = {NI0} × (1 + {g}) × {b}
          </div>
          <div style={F_P}>④ 외부로부터 자금을 조달하지 않으므로 필요외부자금(<Fi>EFN</Fi>; external financing needed)은 0이 되어야 한다.</div>
          <div style={F_EQ}>
            ⑤ 필요외부자금 = 자산필요액 − 내부유보액 = 0 ➡ 자산필요액 = 내부유보액
            <br />
            &nbsp;&nbsp;➡ {base}
          </div>
          <div style={F_P}>⑥ 내부성장률은 <Fi>ROA</Fi>(return on asset)를 계산하는 방식에 따라 식이 달라진다</div>
          <div style={F_EQ}>
            {N(1)}<Fi>ROA</Fi> = <FFrac n={NI0} d={V0} />
            <br />
            &nbsp;&nbsp;{base} ➡ {g} = <FFrac n={NI0} d={V0} /> × (1 + {g}) × {b} ➡ {g} = <Fi>ROA</Fi> × (1 + {g}) × {b}
            <br />
            &nbsp;&nbsp;➡ {g} = <FFrac n={<><Fi>ROA</Fi> × {b}</>} d={<>1 − <Fi>ROA</Fi> × {b}</>} />
          </div>
          <div style={F_EQ}>
            {N(2)}<Fi>ROA</Fi> = <FFrac n={NI1} d={V0} />
            <br />
            &nbsp;&nbsp;{base} ➡ {g} = <FFrac n={NI1} d={V0} /> × {b}
            <br />
            &nbsp;&nbsp;➡ {g} = <Fi>ROA</Fi> × {g}
          </div>
          <div style={F_EQ}>
            {N(3)}<Fi>ROA</Fi> = <FFrac n={NI1} d={<>({V0} + {V1}) / 2</>} />
            <br />
            &nbsp;&nbsp;{base} ➡ {g} = <FFrac n={NI1} d={V0} /> × {b} ➡ {g} = <FFrac n={NI1} d={<>({V0} + {V1}) / 2</>} /> × <FFrac n={<>({V0} + {V1}) / 2</>} d={V0} /> × {b}
            <br />
            &nbsp;&nbsp;➡ {g} = <Fi>ROA</Fi> × (2 + {g}) × <FFrac n={b} d="2" /> ➡ {g} = <Fi>ROA</Fi> × {b} + {g} × <Fi>ROA</Fi> × <FFrac n={b} d="2" />
            <br />
            &nbsp;&nbsp;➡ {g}(1 − <Fi>ROA</Fi> × <FFrac n={b} d="2" />) = <Fi>ROA</Fi> × {b} ➡ {g} = <FFrac n={<><Fi>ROA</Fi> × {b}</>} d={<>(1 − <Fi>ROA</Fi> × <FFrac n={b} d="2" />)</>} />
            <br />
            &nbsp;&nbsp;➡ {g} = <FFrac n={<>2 × <Fi>ROA</Fi> × {g}</>} d={<>2 − <Fi>ROA</Fi> × {g}</>} />
          </div>
          <div style={F_NOTE}>※ ❷ · ❸ 마지막 줄의 「× g」는 교재 인쇄 그대로 (앞 줄 흐름상 「× b」)</div>
          <FFig title="• 그림 06  내부성장률" minWidth={640}>
            <F13BSFig />
          </FFig>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 지속가능성장률">
          <div style={F_P}>
            ① 지속가능성장률(sustainable growth rate) : 기업이 자기자본 조달 없이 부채비율을 일정하게 유지하면서 달성할 수 있는 최대성장률
            <br />② 부채비율의 유지를 위해서는 내부유보액이 증가할 때 부채비율만큼의 추가차입액이 필요하다.
          </div>
          <div style={F_EQ}>
            • 추가차입액 = 내부유보액 × <FFrac n={B0} d={S0} /> = {NI0} × (1 + {g}) × {b} × <FFrac n={B0} d={S0} />
            <br />③ 필요외부자금 = 자산필요액 − 내부유보액 = 추가차입액
            <br />
            &nbsp;&nbsp;➡ 자산필요액 = 내부유보액 + 추가차입액
            <br />
            &nbsp;&nbsp;➡ {sbase}
          </div>
          <div style={F_P}>④ 내부성장률은 <Fi>ROE</Fi>(return on equity)를 계산하는 방식에 따라 식이 달라진다</div>
          <div style={F_EQ}>
            {N(1)}<Fi>ROE</Fi> = <FFrac n={NI0} d={S0} />
            <br />
            &nbsp;&nbsp;{sbase}
            <br />
            &nbsp;&nbsp;➡ {V0} × {g} = {NI0} × (1 + {g}) × {b} × (1 + <FFrac n={B0} d={S0} />) ➡ {V0} × {g} = {NI0} × (1 + {g}) × {b} × (<FFrac n={V0} d={S0} />)
            <br />
            &nbsp;&nbsp;➡ {g} = <FFrac n={NI0} d={S0} /> × (1 + {g}) × {b} ➡ {g} = <Fi>ROE</Fi> × (1 + {g}) × {b}
            <br />
            &nbsp;&nbsp;➡ {g} = <FFrac n={<><Fi>ROE</Fi> × {b}</>} d={<>1 − <Fi>ROE</Fi> × {b}</>} />
          </div>
          <div style={F_EQ}>
            {N(2)}<Fi>ROE</Fi> = <FFrac n={NI1} d={S0} />
            <br />
            &nbsp;&nbsp;{sbase}
            <br />
            &nbsp;&nbsp;➡ {V0} × {g} = {NI0} × (1 + {g}) × {b} × (1 + <FFrac n={B0} d={S0} />) ➡ {V0} × {g} = {NI1} × {b} × (<FFrac n={V0} d={S0} />)
            <br />
            &nbsp;&nbsp;➡ {g} = <FFrac n={NI1} d={S0} /> × {b} ➡ {g} = <Fi>ROE</Fi> × {b}
          </div>
          <div style={F_P}>• 고정성장배당평가모형에서 사용하는 성장률과 동일한데 이는 고정성장배당평가모형은 내부유보자금과 장부가 부채비율을 일정하게 유지할 정도의 부채만으로 성장함을 가정하고 있음을 확인할 수 있다.</div>
          <div style={F_EQ}>
            {N(3)}<Fi>ROE</Fi> = <FFrac n={NI1} d={<>({S0} + {S1}) / 2</>} />
            <br />
            &nbsp;&nbsp;{sbase}
            <br />
            &nbsp;&nbsp;➡ {V0} × {g} = {NI0} × (1 + {g}) × {b} × (1 + <FFrac n={B0} d={S0} />) ➡ {V0} × {g} = {NI1} × {b} × (<FFrac n={V0} d={S0} />)
            <br />
            &nbsp;&nbsp;➡ {g} = <FFrac n={NI1} d={S0} /> × {b} ➡ {g} = <FFrac n={NI1} d={<>({S0} + {S1}) / 2</>} /> × <FFrac n={<>({S0} + {S1}) / 2</>} d={S0} /> × {b}
            <br />
            &nbsp;&nbsp;➡ {g} = <Fi>ROE</Fi> × (2 + {g}) × <FFrac n={b} d="2" /> ➡ {g} = <Fi>ROE</Fi> × {b} + {g} × <Fi>ROE</Fi> × <FFrac n={b} d="2" />
            <br />
            &nbsp;&nbsp;➡ {g}(1 − <Fi>ROE</Fi> × <FFrac n={b} d="2" />) = <Fi>ROE</Fi> × {b} ➡ {g} = <FFrac n={<><Fi>ROE</Fi> × {b}</>} d={<>(1 − <Fi>ROE</Fi> × <FFrac n={b} d="2" />)</>} />
            <br />
            &nbsp;&nbsp;➡ {g} = <FFrac n={<>2 × <Fi>ROE</Fi> × {b}</>} d={<>2 − <Fi>ROE</Fi> × {b}</>} />
          </div>
          <FFig title="• 그림 07  지속가능성장률" minWidth={660}>
            <F13BSFig sus />
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin13-growth" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제10절 운전자본관리 ---------- */
function F13CycleFig() {
  const OR = F_OR, BL = F_BL, RD = F_RD, GR = F_GR, PU = "#A888D0", TX = "#C7C2B4";
  const W = 640, ax = 170;
  const x1 = 120, x2 = 300, x3 = 260, x4 = 480;
  const arrowH = (a, b, y, c, label) => (
    <g>
      <line x1={a + 6} y1={y} x2={b - 6} y2={y} stroke={c} strokeWidth={1.3} />
      <polygon points={`${a},${y} ${a + 8},${y - 4} ${a + 8},${y + 4}`} fill={c} />
      <polygon points={`${b},${y} ${b - 8},${y - 4} ${b - 8},${y + 4}`} fill={c} />
      {label && <text x={(a + b) / 2} y={y - 6} fill={c} fontSize={12.5} textAnchor="middle">{label}</text>}
    </g>
  );
  const nodeBox = (x, y, lines) => (
    <g>
      <rect x={x - 46} y={y} width={92} height={lines.length * 18 + 10} rx={4} fill="#1A2027" stroke="#5B6470" />
      {lines.map((l, i) => (
        <text key={i} x={x} y={y + 20 + i * 18} fill="#EDE7D9" fontSize={12} textAnchor="middle">{l}</text>
      ))}
    </g>
  );
  return (
    <svg width={W} height={330} style={{ display: "block", margin: "0 auto" }}>
      <defs>
        <marker id="f13ax" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={TX} /></marker>
      </defs>
      <text x={x1} y={22} fontSize={12} textAnchor="middle"><tspan fill={RD}>재고자산</tspan><tspan fill={TX}>/</tspan><tspan fill={OR}>매입채무</tspan></text>
      <text x={x2} y={10} fontSize={12} textAnchor="middle"><tspan fill={BL}>매출채권</tspan><tspan fill={TX}>/매출</tspan></text>
      <text x={x2} y={26} fontSize={12} textAnchor="middle"><tspan fill={RD}>매출원가</tspan><tspan fill={TX}>/</tspan><tspan fill={RD}>재고자산</tspan></text>
      {nodeBox(x1, 34, ["재고구입"])}
      {nodeBox(x2, 34, ["재고판매"])}
      <line x1={x1} y1={62} x2={x1} y2={ax - 4} stroke={TX} markerEnd="url(#f13ax)" />
      <line x1={x2} y1={62} x2={x2} y2={ax - 4} stroke={TX} markerEnd="url(#f13ax)" />
      {arrowH(x1, x2, 132, RD, "재고기간")}
      {arrowH(x2, x4, 132, BL, "외상매출금기간")}
      <line x1={60} y1={ax} x2={580} y2={ax} stroke={TX} strokeWidth={1.4} markerEnd="url(#f13ax)" />
      <line x1={x3} y1={240} x2={x3} y2={ax + 4} stroke={TX} markerEnd="url(#f13ax)" />
      <line x1={x4} y1={240} x2={x4} y2={ax + 4} stroke={TX} markerEnd="url(#f13ax)" />
      {arrowH(x1, x3, 206, OR, "외상매입금기간")}
      {arrowH(x3, x4, 206, GR, "현금주기")}
      {nodeBox(x3, 240, ["매입대금", "현금지불"])}
      {nodeBox(x4, 240, ["매출채권", "현금회수"])}
      <text x={x3} y={300} fontSize={12} textAnchor="middle"><tspan fill={OR}>매입채무</tspan><tspan fill={TX}>/</tspan><tspan fill={GR}>현금</tspan></text>
      <text x={x4} y={300} fontSize={12} textAnchor="middle"><tspan fill={GR}>현금</tspan><tspan fill={TX}>/</tspan><tspan fill={BL}>매출채권</tspan></text>
      {arrowH(x1, x4, 322, PU, "")}
      <rect x={(x1 + x4) / 2 - 30} y={312} width={60} height={16} fill="#151B22" />
      <text x={(x1 + x4) / 2} y={325} fill={PU} fontSize={12.5} textAnchor="middle">영업주기</text>
    </svg>
  );
}
function Fin13WcContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const Q = <Fi>Q</Fi>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F13_EYE} title={F13_TITLE("제10절 운전자본관리")} />
        <ContentBox accent={ACCENT} label="1. 영업주기와 현금주기">
          <div style={F_P}>
            ① 영업주기(operating cycle) : 재고를 구입한 시점부터 판매대금을 회수하는데까지 걸리는 시간
            <br />② 현금주기(cash cycle) : 재고 구입대금을 현금으로 지급한 날로부터 판매대금을 현금으로 회수할 때까지 걸리는 시간
          </div>
          <div style={F_EQ}>
            ③ 재고기간 = <FFrac n="365" d="재고자산회전율" />&nbsp;&nbsp;&nbsp;&nbsp;(재고자산회전율 = <FFrac n="매출원가" d="평균재고자산" />)
            <br />④ 외상매출금기간 = <FFrac n="365" d="외상매출금회전율" />&nbsp;&nbsp;&nbsp;&nbsp;(외상매출금회전율 = <FFrac n="매출액" d="평균외상매출금" />)
            <br />⑤ 영업주기 = 재고기간 + 외상매출금기간
            <br />⑥ 외상매입금기간 = <FFrac n="365" d="외상매입금회전율" />&nbsp;&nbsp;&nbsp;&nbsp;(외상매입금회전율 = <FFrac n="매출원가" d="평균외상매입금" />)
            <br />⑦ 현금주기 = 영업주기 − 외상매입금기간
          </div>
          <FFig title="• 그림 08  영업주기와 현금주기" minWidth={640}>
            <F13CycleFig />
          </FFig>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 매출채권 관리">
          <div style={F_P}>
            매출채권과 관련된 정책을 수립함에 있어 고려해야 할 요소
            <br />① 판매조건(terms of sales)
            <br />② 신용분석(credit analysis)
            <br />③ 회수정책(collection policy)
          </div>
          <div style={{ ...F_P, fontWeight: 600, marginTop: 8 }}>(1) 신용기간의 결정</div>
          <div style={F_P}>
            ① 외상매출시 고객에게 주어지는 신용의 기간을 신용기간(credit period)이라고 하며, 판매자의 신용기간은 구매자의 외상매입금 기간이 되므로 신용기간을 늘린다는 것은 구매자의 현금주기를 감소시킨다.
            <br />② 판매자의 신용기간 &gt; 구매자의 재고기간 : 판매자는 재고구입을 위한 자금을 제공할 뿐만 아니라 구매자의 외상매출금도 일부 지원하는 셈이 된다.
            <br />③ 판매자의 신용기간 &gt; 구매자의 영업주기 : 판매자는 구매자의 구매와 판매를 지원하는 것을 넘어서 사업 자체에 대한 자금을 제공하는 셈이 된다. 신용기간의 최대치는 구매자의 영업주기가 된다.
            <br />④ 기타 고려사항 : 소멸성과 담보가치, 소비자 수요, 비용, 수익성, 표준화, 신용위험, 거래규모, 경쟁, 고객의 유형
          </div>
          <div style={{ ...F_P, fontWeight: 600, marginTop: 8 }}>(2) 신용분석</div>
          <div style={F_P}>① 성격, 능력, 자본, 담보, 상황에 따라 구매자에게 신용을 제공할 것인지 여부를 결정하는 것을 말한다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>3. 재고자산 관리 <FMe>✗</FMe></>}>
          <div style={{ ...F_NOTE, marginBottom: 4 }}>(소제목 위 손글씨 ✗ — 교재 그대로)</div>
          <div style={F_P}>
            ① 경제적 주문량모형(<Fi>EOQ</Fi>; economic order quantity) : 유지비용과 주문비용의 합이 최소화가 되는 1회 주문량으로 최소점은 유지비용과 주문비용이 일치하는 수준에서 결정된다.
          </div>
          <div style={F_EQ}>
            ② 유지비용 = 평균재고량({Q}/2) × 재고 단위당 연간 유지비용
            <br />③ 주문비용 = 1회주문비용 × 주문횟수(연간필요량/{Q})
            <br />④ 유지비용 = 주문비용 ➡ {Q}
            <sup>*</sup> = √<span style={{ borderTop: "1px solid #C7C2B4", display: "inline-block", paddingTop: 2 }}>
              <FFrac n="2 × 연간필요량 × 1회 주문비용" d="재고 단위당 연간 유지비용" />
            </span>
          </div>
          <FFig title="• 그림 09  재고비용과 최적주문량" minWidth={420}>
            <FGRow>
              <FG
                w={380}
                h={240}
                xl="재고주문량Q"
                yl=""
                items={[
                  { t: "fn", f: (x) => 1.2 + 9 / x, from: 1, to: 9, c: F_BL, w: 2 },
                  { t: "fn", f: (x) => 1.2 + 0.9 * x, from: 1, to: 9, c: F_GR, w: 2 },
                  { t: "fn", f: (x) => 1.4 + 9 / x + 0.9 * x, from: 1, to: 9, c: F_RD, w: 2 },
                  { t: "xt", x: 3.16, s: "최적재고주문량Q*" },
                  { t: "txt", x: 9.1, y: 1.4 + 1 + 8.1 + 0.3, s: "총비용", c: F_RD, a: "start" },
                  { t: "txt", x: 9.1, y: 1.2 + 8.1, s: "유지비용", c: F_GR, a: "start" },
                  { t: "txt", x: 9.1, y: 2.2, s: "주문비용", c: F_BL, a: "start" },
                ]}
                xM={11}
                yM={13}
              />
            </FGRow>
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin13-wc" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   재무관리 CH.14 배당정책 (강의노트 14-1 ~ 14-12, 교재 Chapter 9)
   - 형광펜(노랑)은 교재 그대로 fy, 손글씨는 FMe, 빨간 ✗(제목 위)는 취소선 + ✗
   - 그림 01 ~ 05 는 책 배치 그대로 (스캔 px 좌표를 그대로 SVG 좌표로 사용)
=================================================== */
const F14_EYE = "재무관리 · CH.14 배당정책";
const c14 = (col, t) => <span style={{ color: col }}>{t}</span>;
const YEL14 = "#E8D05A";
const X14 = <span style={{ color: CRITICAL_COLOR, fontWeight: 700, marginRight: 6 }}>✗</span>;
const STK14 = { textDecoration: `line-through ${CRITICAL_COLOR}` };
const YU14 = (
  <span style={{ display: "inline-block", border: `1px solid ${F_OR}`, color: F_OR, borderRadius: 3, fontSize: 11, padding: "0 5px", marginLeft: 6, lineHeight: 1.5 }}>유예</span>
);
const T14 = { ...F_TDC, lineHeight: 1.9 };
const TH14 = { ...F_TH, background: "rgba(232,208,90,0.12)" };
const TL14 = { ...F_TDC, textAlign: "left" };

/* 그림 도우미 : 책 좌표(px) 그대로 — svg 는 선 · 곡선 · 상자, labels 는 [x, y, 색, 내용, 정렬] */
function F14Fig({ x0, y0, W, H, s = 0.8, svg, labels = [] }) {
  const pos = (x, y, al) => ({
    position: "absolute",
    left: (x - x0) * s,
    top: (y - y0) * s,
    transform: al === "l" ? "translate(0,-50%)" : al === "r" ? "translate(-100%,-50%)" : "translate(-50%,-50%)",
    whiteSpace: "nowrap",
  });
  return (
    <div style={{ position: "relative", width: W * s, height: H * s, margin: "0 auto", fontSize: 13, color: "#EDE7D9" }}>
      <svg width={W * s} height={H * s} viewBox={`${x0} ${y0} ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {svg}
      </svg>
      {labels.map(([x, y, col, t, al], i) => (
        <div key={i} style={{ ...pos(x, y, al), color: col || "#EDE7D9" }}>
          {t}
        </div>
      ))}
    </div>
  );
}
/* 가는 화살표 (끝에 삼각형) */
const arr14 = (x1, y1, x2, y2, col = "#C7C2B4", w = 1.6, key) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, a = 11, h = 5;
  const bx = x2 - ux * a, by = y2 - uy * a;
  return (
    <g key={key}>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={col} strokeWidth={w} />
      <polygon points={`${x2},${y2} ${bx - uy * h},${by + ux * h} ${bx + uy * h},${by - ux * h}`} fill={col} />
    </g>
  );
};
/* 굵은 블록 화살표 (그림 05) : cx, cy = 가운데, len = 길이, up = 위쪽 */
const barr14 = (cx, cy, len, up, col, key) => {
  const hw = 12, sw = 5.5, hl = 15;
  const t = cy - len / 2, b = cy + len / 2;
  const pts = up
    ? [[cx, t], [cx + hw, t + hl], [cx + sw, t + hl], [cx + sw, b], [cx - sw, b], [cx - sw, t + hl], [cx - hw, t + hl]]
    : [[cx, b], [cx + hw, b - hl], [cx + sw, b - hl], [cx + sw, t], [cx - sw, t], [cx - sw, b - hl], [cx - hw, b - hl]];
  return <polygon key={key} points={pts.map((p) => p.join(",")).join(" ")} fill={col} />;
};
const box14 = (cx, cy, w, h, col = "#8A93A0", key) => (
  <rect key={key} x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={10} fill="#161B21" stroke={col} strokeWidth={1.6} />
);

/* 그림 01 배당과 유보 */
function F14Fig01() {
  const G = F_GR, B = F_BL;
  return (
    <F14Fig
      x0={140} y0={595} W={800} H={360}
      svg={
        <>
          <line x1={235} y1={632} x2={612} y2={632} stroke="#C7C2B4" strokeWidth={1.4} />
          {[235, 345, 455, 562].map((x) => (
            <line key={x} x1={x} y1={x === 235 ? 622 : 625} x2={x} y2={x === 235 ? 642 : 640} stroke="#C7C2B4" strokeWidth={1.4} />
          ))}
          {arr14(270, 716, 318, 680, "#8A93A0", 1.2, "a1")}
          {arr14(346, 701, 346, 738, "#8A93A0", 1.4, "a2")}
          {box14(218, 807, 96, 34, "#8A93A0", "b1")}
          {arr14(250, 866, 322, 837, "#8A93A0", 1.3, "a3")}
          {arr14(250, 870, 322, 900, "#8A93A0", 1.3, "a4")}
          {arr14(368, 834, 436, 834, "#8A93A0", 1.3, "a5")}
          {arr14(368, 902, 436, 902, "#8A93A0", 1.3, "a6")}
          <rect x={443} y={818} width={84} height={100} rx={10} fill="rgba(224,160,80,0.06)" stroke={F_OR} strokeWidth={1.4} />
          <polyline points="585,895 577,895 577,938 585,938" fill="none" stroke="#C7C2B4" strokeWidth={1.2} />
        </>
      }
      labels={[
        [235, 613, null, "0"], [345, 613, null, "1"], [455, 613, null, "2"], [562, 613, null, "3"],
        [345, 654, null, "100"], [455, 654, null, "100"], [562, 654, null, "100"],
        [190, 634, null, <><Fi>k<sub>e</sub></Fi> = 10%</>],
        [218, 718, null, "주가: 1,000"],
        [346, 684, G, "1,100"],
        [390, 684, null, <>{fy("배당부 주가")} : 배당안하고 {c14(G, "유보")}하면 ➡ {c14(G, "자본이득 100")}, 배당소득 0</>, "l"],
        [356, 718, null, "100배당", "l"],
        [346, 751, B, "1,000"],
        [390, 751, null, <>{fy("배당락 주가")} : {c14(B, "배당")}하고 유보안하면 ➡ 자본이득 0, {c14(B, "배당소득 100")}</>, "l"],
        [218, 808, null, "배당정책"],
        [218, 869, null, "순이익"],
        [346, 835, null, "배당"], [346, 869, null, <i>vs</i>], [346, 903, null, "유보"],
        [485, 835, null, "배당소득"], [485, 869, null, <i>vs</i>], [485, 903, null, "자본이득"],
        [565, 835, null, "기업은 배당을 하는 것이 유리한가?", "l"],
        [565, 869, null, "➡ 주주는 배당소득을 선호하는가?", "l"],
        [592, 903, null, "Yes: 고배당 유리", "l"],
        [592, 937, null, "No: 저배당 유리", "l"],
      ]}
    />
  );
}

/* 그림 02 배당과 유보 (순이익 · 목표배당 · 안정배당) */
function F14Fig02() {
  return (
    <F14Fig
      x0={200} y0={180} W={640} H={320}
      svg={
        <>
          <polyline points="238,195 238,417 746,417" fill="none" stroke="#C7C2B4" strokeWidth={1.4} />
          <line x1={370} y1={228} x2={370} y2={417} stroke="#8A93A0" strokeWidth={1} strokeDasharray="2 3" />
          <line x1={588} y1={358} x2={588} y2={417} stroke="#8A93A0" strokeWidth={1} strokeDasharray="2 3" />
          <path d="M238,323 C290,265 330,228 370,228 C430,228 520,358 588,358 C640,358 680,300 706,240" fill="none" stroke={F_BL} strokeWidth={2.4} />
          <path d="M238,383 C290,348 330,325 370,325 C430,325 530,392 588,391 C640,390 690,350 716,328" fill="none" stroke={F_GR} strokeWidth={2.2} />
          <path d="M238,383 C280,362 330,354 370,354 C450,354 530,376 588,376 C640,376 690,360 722,350" fill="none" stroke={F_OR} strokeWidth={2.2} />
          <circle cx={370} cy={354} r={5} fill="#161B21" stroke={F_OR} strokeWidth={1.8} />
          <circle cx={588} cy={376} r={5} fill="#161B21" stroke={F_OR} strokeWidth={1.8} />
          {arr14(368, 446, 368, 470, F_RD, 1.4, "d1")}
          {arr14(588, 446, 588, 470, F_RD, 1.4, "d2")}
        </>
      }
      labels={[
        [712, 238, F_BL, "순이익", "l"],
        [724, 325, F_GR, "목표배당", "l"],
        [732, 351, F_OR, "안정배당", "l"],
        [368, 432, null, "순이익 급증"], [368, 481, null, "단기배당성향 감소"],
        [588, 432, null, "순이익 급감"], [588, 481, null, "단기배당성향 증가"],
      ]}
    />
  );
}

/* 그림 03 배당 고객 균형상태 */
function F14Fig03() {
  return (
    <F14Fig
      x0={225} y0={435} W={670} H={175}
      svg={
        <>
          {box14(290, 520, 106, 62, "#C7C2B4", "s")}
          {box14(560, 466, 106, 62, "#C7C2B4", "h")}
          {box14(560, 573, 106, 62, "#C7C2B4", "l")}
          {box14(830, 520, 106, 62, "#C7C2B4", "f")}
          {arr14(507, 471, 346, 516, "#C7C2B4", 1.4, "a1")}
          {arr14(507, 569, 346, 524, "#C7C2B4", 1.4, "a2")}
          {arr14(777, 516, 615, 471, "#C7C2B4", 1.4, "a3")}
          {arr14(777, 524, 615, 569, "#C7C2B4", 1.4, "a4")}
        </>
      }
      labels={[
        [290, 520, null, <div style={{ textAlign: "center", lineHeight: 1.5 }}>주주<br />(수요)</div>],
        [560, 466, null, "고배당주"], [560, 573, null, "저배당주"],
        [830, 520, null, <div style={{ textAlign: "center", lineHeight: 1.5 }}>기업<br />(공급)</div>],
        [290, 466, F_BL, "저소득자"], [421, 466, F_BL, "고배당주 선호"], [700, 466, F_BL, "고배당 정책"],
        [290, 576, F_GR, "고소득자"], [421, 576, F_GR, "저배당주 선호"], [700, 576, F_GR, "저배당 정책"],
        [560, 520, F_RD, "균형: 수요공급 완전대응"],
      ]}
    />
  );
}

/* 그림 04 대리비용과 배당정책 */
function F14Fig04() {
  return (
    <F14Fig
      x0={190} y0={780} W={720} H={300}
      svg={
        <>
          <polyline points="202,795 202,1007 465,1007" fill="none" stroke="#C7C2B4" strokeWidth={1.4} />
          <line x1={372} y1={898} x2={372} y2={1007} stroke="#8A93A0" strokeWidth={1} strokeDasharray="2 3" />
          <path d="M232,822 C280,860 330,898 372,898 C405,898 430,860 447,822" fill="none" stroke={F_RD} strokeWidth={2.2} />
          <path d="M230,846 C280,885 330,925 372,930 C405,935 430,940 447,940" fill="none" stroke={F_BL} strokeWidth={2.2} />
          <path d="M232,978 C290,972 340,950 372,930 C405,908 430,875 447,848" fill="none" stroke={F_GR} strokeWidth={2.2} />
          <polyline points="582,795 582,1007 880,1007" fill="none" stroke="#C7C2B4" strokeWidth={1.4} />
          <line x1={685} y1={912} x2={685} y2={1007} stroke="#8A93A0" strokeWidth={1} strokeDasharray="2 3" />
          <path d="M612,840 C640,880 660,912 685,912 C740,912 790,870 827,832" fill="none" stroke={F_RD} strokeWidth={2.2} />
          <path d="M610,927 C640,945 660,958 685,963 C740,975 790,988 830,992" fill="none" stroke={F_BL} strokeWidth={2.2} />
          <path d="M612,978 C640,976 665,970 685,963 C740,940 790,890 830,846" fill="none" stroke={F_GR} strokeWidth={2.2} />
        </>
      }
      labels={[
        [455, 822, F_RD, "총비용", "l"], [455, 848, F_GR, "거래비용", "l"], [455, 939, F_BL, "대리비용", "l"],
        [326, 1022, null, "최적배당수준 高"], [465, 1022, null, "배당수준"], [350, 1058, null, "(a) 대규모기업 (내부지분율 小)"],
        [835, 822, F_RD, "총비용", "l"], [835, 848, F_GR, "거래비용", "l"], [835, 990, F_BL, "대리비용", "l"],
        [685, 1022, null, "최적배당수준 低"], [845, 1022, null, "배당수준"], [730, 1058, null, "(b) 소규모기업 (내부지분율 大)"],
      ]}
    />
  );
}

/* 그림 05 유상증자와 자사주매입이 주가에 미치는 영향 */
function F14Fig05() {
  const cells = [375, 563, 748];
  const NUM = [50, 36, 26], DEN = [24, 36, 50];
  const row = (y, up, key) =>
    cells.map((x, i) => (
      <g key={key + i}>
        {barr14(x, y - 30, NUM[i], up, F_BL)}
        <line x1={x - 33} y1={y} x2={x + 33} y2={y} stroke="#C7C2B4" strokeWidth={1.2} />
        {barr14(x, y + 30, DEN[i], up, F_GR)}
        {i === 1 ? <rect x={x + 63} y={y - 3} width={18} height={6} fill={F_OR} /> : barr14(x + 73, y, 36, i === 0 ? up : !up, F_OR)}
      </g>
    ));
  return (
    <F14Fig
      x0={180} y0={555} W={700} H={395}
      svg={
        <>
          <line x1={432} y1={585} x2={560} y2={585} stroke="#C7C2B4" strokeWidth={1.1} />
          {[628, 664, 800, 937].map((y) => (
            <line key={y} x1={188} y1={y} x2={866} y2={y} stroke="#8A93A0" strokeWidth={1.1} />
          ))}
          {row(733, true, "u")}
          {row(870, false, "d")}
        </>
      }
      labels={[
        [496, 573, F_BL, "자기자본시장가"], [496, 598, F_GR, "주식수"], [575, 585, null, "="], [602, 585, F_OR, "주가"],
        [400, 646, null, "고가"], [588, 646, null, "시가"], [773, 646, null, "저가"],
        [248, 733, null, "유상증자"], [248, 870, null, "자사주매입"],
        ...cells.flatMap((x, i) => [[x + 47, 733, null, "="], [x + 47, 870, null, "="]]),
      ]}
    />
  );
}

/* ---------- 제1절 전통적인 견해 ---------- */
function Fin14TradContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F14_EYE} title="제1절 전통적인 견해" />
        <div style={{ ...F_P, marginBottom: 10 }}>
          <FMe>말문제 나옴.</FMe>
          <span style={{ ...F_NOTE, marginLeft: 8 }}>(챕터 제목 옆 손글씨)</span>
        </div>
        <ContentBox accent={ACCENT} label="1. 전통적인 견해">
          <div style={F_P}>① {fy("손안에 새(bird in hand argument)모형")}: 이익을 유보하여 얻을 수 있는 자본이득이 배당에 비하여 불확실하므로, 이러한 불확실에 대하여 주주의 요구수익률이 상승하여 배당성향이 낮은 기업의 주가는 하락한다고 주장하였다.</div>
          <div style={F_P}>② <Fi>MM</Fi>의 비판: 영업위험이나 자본구조가 바뀌지 않는 한 자기자본비용의 변화는 없으며, 배당정책의 변화에도 기업의 영업현금흐름에 아무런 변화가 없으므로 배당정책과 주가는 무관하다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 배당과 유보">
          <FFig title="• 그림 01  배당과 유보" minWidth={660}>
            <F14Fig01 />
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin14-trad" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 MM의 배당이론 ---------- */
function Fin14MmContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const P0 = s13("P", "0"), P1 = s13("P", "1"), d1 = s13("d", "1"), ke = s13("k", "e"), V1 = s13("V", "1"), S0 = s13("S", "0"), V0 = s13("V", "0"), E1 = s13("EBIT", "1"), I1 = s13("I", "1");
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F14_EYE} title="제2절 MM의 배당이론" />
        <ContentBox accent={ACCENT} label="1. MM의 배당이론">
          <div style={F_P}>배당이나 신규투자에 대한 재원은 유보이익이나 외부자금조달을 통하여 아무런 비용 없이 마련할 수 있고, {fy("투자자들은 배당소득과 자본이득을 동일하게 생각하기 때문에 완전자본시장하에서 배당정책의 변경은 기업의 가치와 관련이 없음을 주장하였다")}.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. MM의 배당이론의 가정">
          <div style={F_P}>① 완전자본시장: 충분히 많은 투자자가 거래하므로 어느 한 투자자가 주가에 영향을 미치지 못하며, 모든 투자자는 비용 없이 주가와 관계 있는 정보에 접근 가능하며, 거래수수료나 거래세가 없고, 배당소득과 자본이득에 대해서 차별 없이 과세된다.</div>
          <div style={F_P}>② 합리적 투자자: 투자자는 부의 증가를 선호하며, 부의 증가가 현금지급의 형태(배당소득)로 발생하거나 보유 주식의 시가상승(시세차익)에 의한 것임에 대해 무차별하다.</div>
          <div style={F_P}>③ 완전한 확실성: 투자자는 모든 기업의 미래 투자계획과 이익에 관한 완전한 예상을 한다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. 배당과 기업가치의 무관련성">
          <div style={F_P}>① 현재 주가({P0})는 1년 후 주당배당액({d1})과 1년 후 배당락 주가({P1})의 현재가치이다.</div>
          <div style={F_EQ}>• {P0} = <FFrac n={<>{d1} + {P1}</>} d={<>1 + {ke}</>} /></div>
          <div style={F_P}>② 양변에 현재 주식수를 곱하면 무부채기업의 가치를 구할 수 있다.</div>
          <div style={F_EQ}>• <Fi>n</Fi>{P0} = <FFrac n={<><Fi>n</Fi>{d1} + <Fi>n</Fi>{P1}</>} d={<>1 + {ke}</>} /> = {S0} = {V0}</div>
          <div style={F_P}>③ 1기말에 <Fi>m</Fi>주만큼의 신주를 발행해 자금을 조달한다면 1기말 기업가치는 다음과 같다.</div>
          <div style={F_EQ}>• {V1} = <Fi>n</Fi>{P1} + <Fi>m</Fi>{P1} ➡ <Fi>n</Fi>{P1} = {V1} − <Fi>m</Fi>{P1}</div>
          <div style={F_P}>④ ②와 ③을 정리하면 다음과 같다.</div>
          <div style={F_EQ}>• <Fi>n</Fi>{P0} = <FFrac n={<><Fi>n</Fi>{d1} + ({V1} − <Fi>m</Fi>{P1})</>} d={<>1 + {ke}</>} /> = {S0} = {V0}</div>
          <div style={F_P}>⑤ 1기말 기업의 자금유입과 자금유출은 다음과 같다.</div>
          <div style={F_EQ}>• {E1}(순이익) + <Fi>m</Fi>{P1}(유상증자) = {I1}(투자) + <Fi>n</Fi>{d1}(배당액) ➡ <Fi>n</Fi>{d1} − <Fi>m</Fi>{P1} = {E1} − {I1}</div>
          <div style={F_P}>⑥ ④와 ⑤를 정리하면 다음과 같다.</div>
          <div style={F_EQ}>• <Fi>n</Fi>{P0} = <FFrac n={<>({E1} − {I1}) + {V1}</>} d={<>1 + {ke}</>} /> = {S0} = {V0}</div>
          <div style={F_P}>⑦ {fy("0시점의 기업가치는 배당액과 무관한 변수로 기업이 배당정책을 바꾸더라도 현재 기업가치나 자기자본가치에 미치는 영향이 없다")}.</div>
          <div style={F_P}>⑧ <Fi>MM</Fi>은 기업의 투자금액이 정해진 상황에서 배당의 증가는 더 많은 외부자금조달을 유발한다고 주장하였으며, 이성적이고 완전한 경제환경하에서 “금융환상(financial illusions)”은 없기 때문에 가치는 기업의 수익력이나 투자정책과 같은 진정한 요소에 의하여 결정되는 것이지 부의 배분이 어떠한 형태로 이루어지는 것인지와는 관계가 없다고 주장하였다.</div>
          <div style={F_P}>⑨ {fy("자사주매입이 기업가치와 관련이 없다는 논의로 확장할 수 있으며, 결국 기업이 투자정책을 바꾸지 않는 한 배당정책이나 자사주매입액의 변화가 주주의 부에 미치는 영향이 없음을 확인할 수 있다")}.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>4. 자가배당과 기업가치의 무관련성 <span style={{ marginLeft: 10 }}><FMe>EBIT₁(영업이익) + mP₁(유상증자) = I₁(투자) + nd₁(배당액)</FMe></span></>}>
          <div style={F_P}>① {fy("기업이 배당액을 증가시키면 순이익과 투자액이 결정된 상태에서 배당을 위해 부족한 자금은 유상증자를 통해 조달")}된다. 이때 기존주주가 유상증자에 참여하지 않는다면 다른 투자자에게 증자된다. {fy("결국 증자를 통한 배당으로 인해 기존주주는 배당으로 인해 보유 현금이 증가하게 되나, 증자에 따른 지분율 감소가 발생한다")}.</div>
          <div style={F_P}>② {fy("기업의 증자를 통한 배당의 증가는 기존주주가 보유주식의 일부를 처분하는 것과 동일한 효과가 있다")}. 따라서 <Fi>MM</Fi>은 주주의 일부 주식을 매각하는 것이 주가에 미치는 영향이 없듯이, 증자를 통한 배당의 증가로도 현재 주가에 미치는 영향이 없음을 주장하였다.</div>
          <div style={F_P}>③ 주주는 원하는 배당보다 더 많은 배당을 지급받는 경우 차액을 이용하여 주식을 재취득하는 데 사용하고, 더 적은 배당을 지급받는 경우에는 차액만큼 주식의 일부를 처분하는 {fy("자가배당(home-made dividend)을 이용하여 기업의 배당정책과는 관계없이 원하는 수준의 배당을 받은 것과 동일한 효과를 얻을 수 있다")}.</div>
        </ContentBox>
        <NotesSection storageKey="notes-fin14-mm" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 배당과 이익 ---------- */
function Fin14EarnContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const Dt = s13("D", "t"), Dt1 = s13("D", "t−1"), ear = <><Fi>π</Fi> × <Fi>earning<sub>t</sub></Fi></>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F14_EYE} title="제3절 배당과 이익(earnings)" />
        <ContentBox accent={ACCENT} label="1. 잔여배당정책">
          <div style={F_P}>① 배당은 미래 투자기회에 사용될 내부유보자금을 줄이며, 새로운 투자기회에 직면할 경우 증자를 할 가능성을 높이고, 기업의 레버리지를 증가시킨다. 이러한 효과는 기업의 배당수준을 크게 변동시킬 가능성이 있다.</div>
          <div style={F_P}>② 수익성이 있는 미래 투자기회는 그 시점에 따라 상당한 변동이 있을 수 있으며, 배당을 하지 않았다면 피할 수 있었던 외부자금조달에 큰 비용이 따를 수 있다.</div>
          <div style={F_P}>③ {fy("따라서 기업은 신규투자 후의 잉여현금만을 가지고 배당을 하는 잔여배당정책(residual dividend payout policy)을 사용해야 할 것이다")}.</div>
          <div style={F_P}>④ 잔여배당정책을 사용하는 기업의 경우 투자기회의 유무에 따라 배당액의 변화가 매우 심하게 나타나 현실의 기업이 안정적인 배당을 하는 현상을 설명하지 못하는 단점이 있다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 안정배당정책">
          <div style={{ ...F_P, ...BR13 }}>① <Fi>Lintner</Fi>(1956)은 기업은 장기적인 목표배당성향(<Fi>π</Fi>)을 가지고 있으며, 이러한 수준에 도달하기 위해서 배당액을 조정하기는 하지만 단기에 크게 배당액을 변화시키지 않으며 조금씩 배당액을 조정하여 장기적으로 목표수준에 도달하도록 배당정책을 운영한다는 안정배당정책 이론을 주장하였다.<span style={{ ...F_NOTE, marginLeft: 6 }}>(① 왼쪽 세로 형광펜)</span></div>
          <div style={F_P}>② 주주는 자금 사용계획의 수립을 위해서 안정적인 현금배당소득을 요구하며, 경영자는 배당 감소로 인한 불필요한 정보전달효과를 회피하기 위해 배당을 ‘평활화(smoothing)’하고자 한다.</div>
          <div style={F_EQ}>③ {Dt} − {Dt1} = <Fi>ΔD<sub>t</sub></Fi> = <Fi>ρ</Fi>({ear} − {Dt1})</div>
          <div style={{ ...F_P, paddingLeft: 18 }}>➡ {fy(<><Fi>ρ</Fi>는 안정화 조정계수(speed of adjustment coefficient)로</>)} <Fi>ρ</Fi>가 1이면 항상 그 당시 이익의 <Fi>π</Fi>만큼의 비율을 배당한다는 것이며, <Fi>ρ</Fi>가 1보다 작으면 기업은 일정 부분만을 당기 배당에서 조정한다는 것이다.</div>
          <div style={F_P}>④ 안정 배당정책을 사용하는 기업은 순이익이 급증할 때 배당성향이 단기적으로 감소하며, 순이익이 급감할 때 배당성향이 단기적으로 증가하게 된다.</div>
          <div style={F_P}>⑤ 회귀모형은 배당의 변화율을 알려주며, <Fi>ρ</Fi>와 <Fi>π</Fi>에 대한 추정이 가능하다. 당기 목표배당액인({ear})이 전기 배당액인 {Dt1}와 같다면 배당의 변화는 없으나, 당기 목표배당액이 전기 배당액보다 크다면 배당은 증가하게 된다.</div>
          <div style={F_EQ}>• <FFrac n={<>{Dt} − {Dt1}</>} d={Dt1} /> = −<Fi>ρ</Fi> + <Fi>ρ</Fi>[<FFrac n={ear} d={Dt1} />]</div>
          <FFig title="• 그림 02  배당과 유보" minWidth={540}>
            <F14Fig02 />
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin14-earn" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 배당과 세금, 거래비용 ---------- */
function Fin14TaxContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const Pb = <Fi>P<sub>배당전</sub></Fi>, Pa = <Fi>P<sub>배당후</sub></Fi>, Pc = <Fi>P<sub>취득</sub></Fi>, tpc = <Fi>t<sub>Pc</sub></Fi>, tpd = <Fi>t<sub>Pd</sub></Fi>;
  const wav = (t, lab) => (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "top" }}>
      <span style={{ textDecoration: "underline wavy #8A93A0", textUnderlineOffset: 4 }}>{t}</span>
      <span style={{ fontSize: 11, color: "#A9A498", fontStyle: "normal", lineHeight: 1.3, marginTop: 2, textAlign: "center" }}>{lab}</span>
    </span>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F14_EYE} title="제4절 배당과 세금, 거래비용" />
        <ContentBox accent={ACCENT} label="1. 배당과 세금, 거래비용">
          <div style={F_P}>① {fy("일반적으로 배당소득세율은 자본이득세율에 비해 높다")}. 따라서 모든 투자에게 동일한 세율이 적용되는 단순한 세상을 가정한다면 주주가 당장 소비할 수 있는 현금유입이 필요할 때 {fy("배당을 받는 것보다는 자사주 매입에 응하는 것이 더 낮은 자본이득세율에 노출되기 때문에 최적배당정책은 배당을 하지 않는 것이 된다")}.</div>
          <div style={F_P}>② 기업이 배당을 감소시키는 경우 투자자는 현금소득을 필요로 할 때 주식의 매각이 필요하다. 주식 매각 시 발생하는 거래비용(매매수수료)은 주주의 부를 감소시키므로 주주는 기업에 배당을 요구하게 된다. ➡ {fy("거래비용(매매수수료)는 배당에 유리한 요인으로 작용한다")}.</div>
          <div style={F_P}>③ 기업이 배당을 증가시키는 경우 내부유보자금이 감소하게 되어 신규 투자 시 투자자금을 외부에서 조달해야 하며, 이때 현금유출효과가 있는 신주발행비가 발생하게 되어 주주의 부를 감소시키는 효과가 있다. ➡ {fy("신주발행비는 배당에 불리한 요인으로 작용한다")}.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 배당의 고객효과(dividend clienteles)">
          <div style={F_P}>① 낮은 세율의 투자자는 현금소득을 원하여 배당을 선호할 수 있다. 반면 세율이 높은 투자자들은 현재의 소득수준이 높은 상태이므로 배당으로 인한 추가적인 현금소득을 원치 않을 수 있다.</div>
          <div style={F_P}>② {fy("배당의 고객효과: 각자가 선호하는 배당정책을 유지하는 기업의 주식에 이끌리는 투자자 집단으로 구분되는 현상")}</div>
          <div style={F_P}>③ {fy("배당 고객 균형상태")}(dividend clientele equilibrium): 고객효과에 의하면 어떤 특정기업이 현재 다른 투자기업에 만족하지 못하는 투자자들에게 어필할 수 있는 배당정책을 취한다면 주가를 높일 수 있겠지만, 현재의 기업들이 각각의 모든 투자자 집단을 만족시키고 있는 상황이라면 어떤 기업도 배당정책의 변경을 통해서 주가를 변화시키지 못하는 상황을 말한다.</div>
          <div style={F_P}>④ 배당고객균형상태에서는 수요와 공급의 완전한 대응관계가 달성되어 배당정책의 변경이 주가의 변화를 가져오지 못하며 단지 주주 구성원의 변화만이 발생한다.</div>
          <FFig title="• 그림 03  배당 고객 균형상태" minWidth={560}>
            <F14Fig03 />
          </FFig>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>{X14}<span style={STK14}>3. 세금과 배당락주가</span>{YU14}</>}>
          <div style={F_NOTE}>(제목 · ① 위에 손글씨 빨간 ✗ — 교재 그대로 표시)</div>
          <div style={{ ...F_P, ...STK14 }}>① <Fi>Elton</Fi>과 <Fi>Gruber</Fi>(1970)는 배당 전후의 주가의 차이와 주당배당액(<Fi>D</Fi>)의 관계를 정형화된 식으로 도출하였다. 주주는 세후 부를 극대화할 것이므로 주식을 배당 전에 매각하든 배당을 받고나서 매각을 하든 아무런 차이가 나지 않아야 한다는 조건을 이용하였다.</div>
          <div style={{ ...F_EQ, lineHeight: 2.4 }}>
            ② {Pb} − {wav(<>({Pb} − {Pc}){tpc}</>, <>배당 전 처분시<br />자본이득세</>)} = {Pa} − {wav(<>({Pa} − {Pc}){tpc}</>, <>배당 후 처분시<br />자본이득세</>)} + <Fi>D</Fi> − {wav(<><Fi>D</Fi>{tpd}</>, "배당소득세")}
            <br />➡ <FFrac n={<>{Pb} − {Pa}</>} d={<Fi>D</Fi>} /> = [<FFrac n={<>1 − {tpd}</>} d={<>1 − {tpc}</>} />]
          </div>
          <div style={F_P}>③ 배당소득세율({tpd})이 자본이득세율({tpc})보다 크다면 주당배당액 대비 주가변화비율이 1보다 작아져서 주가변화는 주당배당액보다 작게 되며, 이는 배당소득세 부담이 더 큰 경우이다. 반대로 비율이 1보다 크다면 자본이득세 부담이 더 큰 경우이다. ➡ 주당배당액 대비 주가변화비율은 배당수익률과 정의 관계에 있음이 확인된다.</div>
          <div style={F_P}>④ 배당수익률이 높은 주식의 경우 주당배당액 대비 주가변화비율이 높다는 것으로 자본이득세 부담이 큰 투자자는 고배당주식을 선호하는 것을 의미한다. 이는 투자자의 세율에 따라 선호하는 주식이 다르다는 배당고객효과를 지지하는 결과를 의미한다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>{X14}<span style={STK14}>4. 배당과 자기자본비용</span>{YU14}</>}>
          <div style={F_NOTE}>(제목 · ① · 식 위에 손글씨 빨간 ✗ — 교재 그대로 표시)</div>
          <div style={{ ...F_P, ...STK14 }}>① <Fi>Brennan</Fi>(1970), <Fi>Litzenberger</Fi>와 <Fi>Ramaswamy</Fi>(1979,1980,1982)는 <Fi>CAPM</Fi>의 식을 배당의 세금 관련 효과를 반영하여 다음과 같이 수정하였다.</div>
          <div style={{ ...F_EQ, ...STK14 }}>• <Fi>E</Fi>({s13("R", "i")}) = {s13("R", "f")} + {"{"}<Fi>E</Fi>({s13("R", "m")}) − {s13("R", "f")}{"}"}{s13("β", "i")} + {"{"}{s13("dy", "1")} − {s13("R", "f")}{"}"}<Fi>δ</Fi></div>
          <div style={{ ...F_P, paddingLeft: 18 }}>➡ {s13("dy", "1")}: 배당수익률, <Fi>δ</Fi>: 무위험수익률을 초과하는 배당수익률 단위당 균형 세금 프리미엄(tax premium)</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="5. 배당과 세금회피전략">
          <div style={F_P}>① <Fi>Miller</Fi>와 <Fi>Scholes</Fi>(1978)는 배당소득만큼 이자비용이 발생하도록 차입하여 그 차입액으로 면세채권에 투자하면 차입에서 발생하는 이자비용 절세효과로 배당소득을 회피할 수 있는 전략을 주장하였다.</div>
          <div style={F_P}>② 세금을 피하기 위한 전략을 사용하더라도 실질적인 부의 감소분이 발생할 수 있는데 이러한 부의 감소분을 암묵적 세금(implicit tax)이라 한다.</div>
        </ContentBox>
        <NotesSection storageKey="notes-fin14-tax" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제5절 배당과 대리문제 ---------- */
function Fin14AgencyContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F14_EYE} title="제5절 배당과 대리문제" />
        <ContentBox accent={ACCENT} label="1. 배당과 자기자본 대리비용">
          <div style={F_P}>① 경영권 고착유인(entrenchment incentive): 해임이나 교체를 어렵게 만들어 자신의 위치를 견고하게 하려는 현 경영진의 유인. 경영권 견고화 유인.</div>
          <div style={F_P}>② {fy("경영자가 크고 복잡한 기업을 만들기 위하여 배당을 지급하지 않고 잉여현금을 이용하여 수익성이 없는 투자안이나 합병을 추진하려는 유인이 있다")}. 그러나 배당을 지급하지 않는 것에 대해서 불만을 가진 주주가 경영진의 경영방식에 대해 이의를 제기할 수 있으므로 이러한 외부의 간섭을 방지하기 위하여 기업은 세금과 같은 불리한 효과에도 불구하고 배당을 지급하게 될 것이다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 배당과 부채 대리비용">
          <div style={F_P}>① {fy("배당을 증가시켜 기업의 자산을 줄이는 것은 결국 채권자의 자산에 대한 청구권이 줄어드는 셈이다")}.</div>
          <div style={F_P}>② 부채를 많이 발행한 기업의 경우 과소투자유인이 존재하며, 이 경우 수익성 있는 투자안에 투자를 하는 대신 배당을 할 수 있다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. 자기자본 대리비용과 부채 대리비용 간의 관계">
          <div style={F_P}>① <Fi>Jensen</Fi>, <Fi>Solberg</Fi>, <Fi>Zorn</Fi>(1992)은 경영진과 채권자가 저배당정책과 저레버리지 정책을 선호하는 반면, 이사진 및 주주는 고배당정책과 고레버리지 정책을 선호하게 된다고 주장한다.</div>
          <div style={F_P}>② {fy("주주는 잉여현금을 자신 쪽으로 향하도록 고배당을 원하는 대신, 경영자는 잉여현금으로 기업의 규모를 키우기 위해서 저배당을 선호하며, 채권자는 배당을 줄이고 과도한 투자를 제한함으로써 잉여현금을 채권자 자신에게 향하도록 하고자 하는 유인이 있을 수 있다")}.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="4. 배당과 대리비용, 그리고 거래비용">
          <div style={F_P}>① {fy(<><Fi>Rozeff</Fi>(1982)는 대리비용과 거래비용의 합을 최소화시키는 배당비율을 선택하는 모형을 개발하였으며</>)}, 이 모형에 따르면 내부주주의 비율이 높을수록 대리비용은 감소하며, 배당비율이 높을수록 거래비용은 증가한다. 따라서 내부주주의 비율이 높은 기업일수록 최적배당비율은 낮은 수준이 될 것이다.</div>
          <div style={F_P}>② 소규모 기업은 내부주주 비율이 높고, 일반적으로 배당수준이 낮으며, 대규모 기업의 경우 내부주주의 비율이 낮으며 비교적으로 높은 수준의 배당을 하는 일반적으로 관측되는 사실과도 일치한다.</div>
          <FFig title="• 그림 04  대리비용과 배당정책" minWidth={600}>
            <F14Fig04 />
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin14-agency" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제6절 배당의 신호효과 ---------- */
function Fin14SignalContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F14_EYE} title="제6절 배당의 신호효과" />
        <ContentBox accent={ACCENT} label="1. 외부자금조달비용과 신호효과">
          <div style={F_P}>① {fy(<><Fi>Bhattacharya</Fi>(1979)는 배당이 미래 기업의 현금흐름에 대한 경영정보를 전달하는 효과가 있음을 주장하였다</>)}.</div>
          <div style={F_P}>② 경영진은 기업의 미래 기대현금흐름에 관하여 정확히 알 수 있으나, 시장은 좋은 기업과 나쁜 기업을 구별하지 못하는 정보비대칭 상황일 때 외부자금조달은 내부자금조달보다 조달비용이 비싸며, 기업은 항상 약속한 배당을 지급하며, 경영진의 부는 기업의 주가와 연동된다고 가정한다.</div>
          <div style={F_P}>③ 오직 좋은 기업만이 배당지급을 약속하며, 배당액의 크기는 정확히 나쁜 기업이 흉내내지 못할 수준일 것이라고 주장한다.</div>
          <div style={F_P}>④ 배당지급에 따른 효익은 동일하지만 그 비용은 나쁜 기업에게 더 높아, 나쁜 기업이 배당을 약속한 경우 미래에 약속한 수준의 배당에 미치지 못하는 현금흐름으로 인해 조달비용이 비싼 외부자금을 사용할 가능성이 높다. 이러한 이유로 나쁜 기업은 배당을 약속하길 꺼려하게 된다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 투자기회의 포기와 신호효과">
          <div style={F_P}>① <Fi>Miller</Fi>와 <Fi>Rock</Fi>(1985)은 배당, 자사주매입, 부채상환 등과 같은 현금지불능력이 기업의 이익량과 기업의 가치에 관한 강력한 신호전달의 역할을 한다고 주장한다.</div>
          <div style={F_P}>② 어떠한 형태의 현금지불도 기업이 향후 높은 수준의 현금유입을 발생시킬 것이라는 신호전달효과가 있으며, 나쁜 기업이 좋은 기업의 현금지불정책을 따라하는 경우 기업의 내부자금 부족으로 인하여 추후 좋은 투자기회가 생긴 경우에도 이를 포기할 가능성이 높다.</div>
          <div style={F_P}>③ 이 모형은 현실의 기업이 배당증가를 발표할 때 일반적으로 주가가 상승하나 배당감소 또는 신주의 발행을 공표할 때 주가가 하락하는 현상을 잘 설명한다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. 배당소득세와 신호효과">
          <div style={F_P}>① <Fi>John</Fi>과 <Fi>William</Fi>(1985)은 신호전달에 대한 비용으로 자본이득보다 높은 배당의 세금효과를 언급하였다.</div>
          <div style={F_P}>② 시장의 주가가 진정한 주가보다 낮게 평가된 기업의 주주는 현금성 자산이 필요할 때 자신이 보유한 주식을 처분할 수 있으나 시장에서의 주가가 낮으므로 주식을 처분하는 것보다는 배당소득세를 지급하고서라도 배당을 받는 것이 더 나을 수 있다. 이렇게 배당을 지급하는 것이 기업의 주가가 시장에서 저평가되어 있다는 신호를 전달한다.</div>
        </ContentBox>
        <NotesSection storageKey="notes-fin14-signal" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제7절 배당과 자사주매입 ---------- */
function Fin14BuybackContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const rows = [["발행주식수", "불변", "감소"], ["주가", "감소", "불변(시가매입)"], [<>주당순이익(<Fi>EPS</Fi>)</>, "불변", "증가"], [<>주가이익비율(<Fi>PER</Fi>)</>, "감소", "감소"], ["자기자본가치", "감소", "감소"]];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F14_EYE} title="제7절 배당과 자사주매입" />
        <ContentBox accent={ACCENT} label="1. 배당과 자사주매입">
          <div style={F_P}>① {fy("배당과 자사주매입은 모두 기업의 현금성 자산이 주주에게 이전되는 공통점이 있다")}.</div>
          <div style={F_P}>② 배당은 모든 주주에게 동일하게 적용되며, 주당 배당액만큼의 주가하락을 발생시킬 수 있으나, 자사주 매입은 주식을 매도하려는 주주들로부터 주식을 매입하여 기업의 발행주식수를 감소시킨다는 차이점이 있다.</div>
          <div style={F_P}>③ 주주는 배당으로 인해 배당소득세를 부담하게 되나, 자사주매입을 통해서는 자본이득을 실현하게 되므로 자본이득세를 부담하게 된다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 자사주매입의 동기">
          <div style={F_P}>① 신호가설(signaling hypothesis): 정보비대칭 상황에서 기업 경영진은 내부적으로 자사의 주식이 시장에서 저평가된 경우 이를 외부에 알리기 위해 자사주매입을 할 수 있다.</div>
          <div style={F_P}>② 잉여현금가설(free cash flow hypothesis): 자사주 매입을 통해 기업의 경영진이 내부자금을 유용할 수 없도록 하여 자기자본 대리비용을 감소시켜 주가를 높일 수 있다.</div>
          <div style={F_P}>③ 부채의 대리비용 가설(expropriation hypothesis): 부채를 사용하는 기업에서 자사주매입을 통해 채권자의 부를 주주에게 이전하여 주가가 높아진다는 가설이다. 배당에 비하여 자사주매입의 신호효과가 강하므로 경영자는 기업의 가치가 조금 저평가된 경우에는 배당을, 많이 저평가된 경우에는 자사주매입을 신호전달의 수단으로 이용한다.</div>
          <div style={F_P}>④ 유연성가설(flexibility hypothesis): 기업의 현금흐름이 지속적이고 잘 변하지 않는 경우 배당을 지급하고, 기업의 현금흐름이 지속적이지 않고 변동이 큰 경우 자사주매입을 한다는 가설이다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>3. {fy("자사주매입과 현금배당의 비교")}</>}>
          <table style={{ ...F_TBL, maxWidth: 560 }}>
            <thead>
              <tr>
                <th style={{ ...F_TH, textAlign: "left" }}><span style={{ color: YEL14, fontSize: 18 }}>★</span></th>
                <th style={F_TH}>{fy("현금배당")}</th>
                <th style={F_TH}>{fy("자사주매입")}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={TL14}>{rows.map((r, i) => <div key={i}>{r[0]}</div>)}</td>
                <td style={T14}>{rows.map((r, i) => <div key={i}>{r[1]}</div>)}</td>
                <td style={T14}>{rows.map((r, i) => <div key={i}>{r[2]}</div>)}</td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...F_NOTE, marginTop: 6 }}>(표 머리 손글씨 노란 별 · 머리 줄 형광펜)</div>
        </ContentBox>
        <NotesSection storageKey="notes-fin14-buyback" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제8절 증자와 자사주매입에 의한 주주간 부의 이전 ---------- */
function Fin14TransferContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F14_EYE} title="제8절 증자와 자사주매입에 의한 주주간 부의 이전" />
        <ContentBox accent={ACCENT} label="1. 주주간 부의 이전">
          <div style={F_P}>① 주주간의 부의 이전 현상이 발생하려면 지분비율과 달리 불균등하게 함과 동시에 시장주가보다 저가 또는 고가로 발행(또는 매입)하는 2가지 조건이 동시에 성립해야 한다.</div>
          <div style={F_P}>② 증자와 자사주매입이 주주부에 미치는 영향</div>
          <table style={{ ...F_TBL, maxWidth: 620, marginTop: 4 }}>
            <thead>
              <tr>
                <th style={TH14}>구분</th>
                <th style={TH14}>지분비율대로(균등)</th>
                <th style={TH14}>지분비율과 관계없이(불균등)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={T14}>저가<br />시가<br />고가</td>
                <td style={T14}>주주부의 이전 X<br />주주부의 이전 X<br />주주부의 이전 X</td>
                <td style={T14}>주주부의 이전 O<br />주주부의 이전 X<br />주주부의 이전 O</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 유상증자와 자사주매입이 주가에 미치는 영향">
          <FFig title="• 그림 05  유상증자와 자사주매입이 주가에 미치는 영향" minWidth={580}>
            <F14Fig05 />
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin14-transfer" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제9절 특수배당 ---------- */
function Fin14SpecialContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const L = ["결의기관", "재원", "발행주식수", "총자본금액", "주당순이익", "자본금", "잉여금", "주주의 부"];
  const C = [
    ["주주총회", "이익잉여금", "증가", "불변", "감소", "증가", "감소", "불변"],
    ["이사회", "자본잉여금, 이익준비금", "증가", "불변", "감소", "증가", "감소", "불변"],
    ["주주총회 특별결의", "없음", "증가", "불변", "감소", "불변", "불변", "불변"],
  ];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F14_EYE} title="제9절 특수배당" />
        <ContentBox accent={ACCENT} label="1. 주식배당">
          <div style={F_P}>① 주식배당이란 기업의 이익을 현금으로 배당하지 않고 미발행주식을 발행하여 기존 주주에게 교부해주는 것을 말한다.</div>
          <div style={F_P}>② 주식배당을 하게 되면 이익잉여금이 감소하면서 자본금 및 발행주식수가 증가하지만 자본총액의 변화는 없다.</div>
          <div style={F_P}>③ 주식배당은 이익을 영구자본화하여 기업 내부 자금의 사외유출을 방지할 수 있다.</div>
          <div style={F_P}>④ 자기자본가치의 변화 없이 주식수가 증가하여 주가가 하락하는 주가 희석효과가 발생하여 주식거래의 유동성을 높이는 효과가 있다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 무상증자">
          <div style={F_P}>① 무상증자란 회사의 자본잉여금이나 법정준비금(이익준비금) 등을 재원으로 하여 주식을 발행하는 것을 말한다.</div>
          <div style={F_P}>② 주주들의 지분율 변동 없이 주주 부의 이전이 없으며, 자본잉여금이나 이익준비금이 감소하며 법정자본금이 증가하는 자본의 구성항목만 변동되었을 뿐 자본총계의 변화가 전혀 없다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. 주식분할">
          <div style={F_P}>① 주식분할은 하나의 주식의 액면금액을 감소시켜 여러 개의 주식으로 분할하는 것을 말한다.</div>
          <div style={F_P}>② 주식분할의 경우에는 자본금, 잉여금에 변동 없이 액면금액이 감소하면서 발생주식수만 증가한다.</div>
          <table style={{ ...F_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={TH14}>구분</th>
                <th style={TH14}>주식배당</th>
                <th style={TH14}>무상증자</th>
                <th style={TH14}>주식분할</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={T14}>{L.map((x, i) => <div key={i}>{x}</div>)}</td>
                {C.map((col, j) => (
                  <td key={j} style={T14}>{col.map((x, i) => <div key={i}>{x}</div>)}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </ContentBox>
        <NotesSection storageKey="notes-fin14-special" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   재무관리 CH.15 합병 (강의노트 15-1 ~ 15-12, 교재 Chapter 10)
   - 형광펜(노랑) fy, 노란 형광펜 상자(식 테두리) BX15, 손글씨 FMe, 빨간 손글씨 · 별은 CRITICAL_COLOR / F_STAR
   - 인쇄 색 식(파랑 · 빨강)은 F_BL · F_RD, 그림 01 ~ 04 는 책 배치 그대로 (F14Fig 사용)
=================================================== */
const F15_EYE = "재무관리 · CH.15 합병";
const RED15 = (t) => <span style={{ color: CRITICAL_COLOR, fontFamily: "'Nanum Pen Script', cursive", fontSize: 15 }}>{t}</span>;
const BX15 = { border: `2.5px solid ${YEL14}`, borderRadius: 6, padding: "6px 10px", display: "inline-block" };
const SIM15 = (
  <span style={{ display: "inline-block", border: `1px solid ${F_BL}`, color: F_BL, borderRadius: 3, fontSize: 11, padding: "0 5px", marginLeft: 6, lineHeight: 1.5 }}>심화</span>
);
const v15 = (b, sub, sup) => s13(b, sub, sup);
const bL15 = (w) => v15("β", `S(${w})`, "L");
const bU15 = (w) => v15("β", `S(${w})`, "U");
const bB15 = (w) => v15("β", `B(${w})`);
const B15 = (w) => v15("B", `(${w})`);
const SL15 = (w) => v15("S", `L(${w})`);
const VL15 = (w) => v15("V", `L(${w})`);
const keL15 = (w) => v15("k", `e(${w})`, "L");
const k0L15 = (w) => v15("k", `0(${w})`, "L");
const Rf15 = v15("R", "f");
const Rm15 = v15("R", "m");
const sml15 = (w) => <>{keL15(w)} = {Rf15} + {"{"}<Fi>E</Fi>({Rm15}) − {Rf15}{"}"}{bL15(w)}</>;
const wacc15 = (w) => <>{k0L15(w)} = {keL15(w)}<FFrac n={SL15(w)} d={VL15(w)} /> + {v15("k", `d(${w})`)}(1 − <Fi>t</Fi>)<FFrac n={B15(w)} d={VL15(w)} /></>;
const hamL15 = (w, u = "B") => <>{bL15(w)} = {bU15(u)} + ({bU15(u)} − {bB15(u)})(1 − <Fi>t</Fi>)<FFrac n={B15(w)} d={SL15(w)} /></>;
const nA = v15("n", "A"), nB = v15("n", "B"), ER = <Fi>ER</Fi>, NIA = v15("NI", "A"), NIB = v15("NI", "B"), dNI = <Fi>ΔNI</Fi>, SAB = v15("S", "AB"), SB = v15("S", "B");
const epsAB15 = <FFrac n={<>{NIA} + {NIB} + {dNI}</>} d={<>{nA} + {nB} × {ER}</>} />;
const share15 = <FFrac n={<>{nB} × {ER}</>} d={<>{nA} + {nB} × {ER}</>} />;
const par15 = (t) => <>({t})</>;

/* 호 (책 그림의 반원 곡선) : 가운데 위로 볼록 */
const arc15 = (x1, x2, y, peak, col, w = 1.6, key) => (
  <path key={key} d={`M${x1},${y} Q${(x1 + x2) / 2},${2 * peak - y} ${x2},${y}`} fill="none" stroke={col} strokeWidth={w} />
);
const base15 = (x1, x2, y, ticks = [], key) => (
  <g key={key}>
    <line x1={x1} y1={y} x2={x2} y2={y} stroke="#C7C2B4" strokeWidth={1.3} />
    {[x1, ...ticks, x2].map((x) => (
      <line key={x} x1={x} y1={y - 7} x2={x} y2={y + 7} stroke="#C7C2B4" strokeWidth={1.3} />
    ))}
  </g>
);

/* 그림 01 합병가치평가 구조 */
function F15Fig01() {
  const PU = "#A58BD6";
  return (
    <F14Fig
      x0={215} y0={415} W={680} H={165}
      svg={
        <>
          {base15(232, 878, 519, [313, 393, 556, 717, 797])}
          {arc15(232, 878, 519, 440, "#C7C2B4")}
          {arc15(232, 393, 519, 488, F_BL)}
          {arc15(393, 717, 519, 482, "#C7C2B4")}
          {arc15(393, 556, 519, 500, F_GR)}
          {arc15(556, 717, 519, 500, F_OR)}
          {arc15(717, 878, 519, 488, F_RD)}
          {arr14(640, 521, 557, 521, PU, 2, "p1")}
          {arr14(700, 521, 796, 521, PU, 2, "p2")}
        </>
      }
      labels={[
        [555, 426, null, <Fi>V<sub>AB</sub></Fi>],
        [313, 472, F_BL, <Fi>V<sub>A</sub></Fi>],
        [555, 466, null, <i>synergy</i>],
        [798, 472, F_RD, <Fi>V<sub>B</sub></Fi>],
        [272, 538, F_BL, <Fi>B<sub>A</sub></Fi>], [352, 538, F_BL, <Fi>S<sub>A</sub></Fi>],
        [474, 563, F_GR, <Fi>NPV</Fi>],
        [670, 535, null, <span style={{ background: "#161B21", padding: "0 3px" }}>인수대가</span>],
        [636, 563, F_OR, "인수프리미엄"],
        [758, 538, F_RD, <Fi>S<sub>B</sub></Fi>], [838, 538, F_RD, <Fi>B<sub>B</sub></Fi>],
      ]}
    />
  );
}

/* 그림 02 기업의 인수 */
function F15Fig02() {
  const panel = (dx, right) => (
    <g key={dx}>
      {base15(200 + dx, 498 + dx, 973, [300 + dx, 400 + dx])}
      {arc15(300 + dx, 498 + dx, 973, 933, F_GR)}
      {arc15(300 + dx, 400 + dx, 973, 952, F_OR)}
      {arc15(400 + dx, 498 + dx, 973, 952, F_RD)}
      {base15(200 + dx, 498 + dx, 1133, [300 + dx, 400 + dx])}
      {!right && arc15(300 + dx, 498 + dx, 1133, 1093, F_GR)}
      {arc15(300 + dx, 400 + dx, 1133, 1112, F_OR)}
      {arc15(400 + dx, 498 + dx, 1133, 1112, F_RD)}
      {!right && arr14(400, 975, 400, 1066, F_GR, 1.4, "g")}
      {!right && arr14(449, 975, 449, 1102, F_RD, 1.4, "r")}
      {right && arr14(722, 975, 722, 1102, F_OR, 1.4, "o")}
    </g>
  );
  const k = (w) => <Fi>k<sub>0({w})</sub><sup>L</sup></Fi>;
  return (
    <F14Fig
      x0={185} y0={895} W={710} H={345}
      svg={<>{panel(0, false)}{panel(372, true)}</>}
      labels={[
        [400, 916, F_GR, <><Fi>CF<sub>B</sub></Fi>(합병후)</>], [348, 961, F_OR, <>추가<Fi>CF<sub>B</sub></Fi></>], [449, 961, F_RD, <Fi>CF<sub>B</sub></Fi>],
        [376, 1001, F_GR, k("B*")], [474, 1001, F_RD, k("B")],
        [392, 1078, F_GR, <><Fi>V<sub>L(B*)</sub></Fi>(합병후)</>], [449, 1121, F_RD, <Fi>V<sub>L(B)</sub></Fi>],
        [398, 1172, F_OR, <>시너지 = <Fi>V<sub>L(B*)</sub></Fi> − <Fi>V<sub>L(B)</sub></Fi></>],
        [350, 1223, null, "(a) 합병 전후의 가치 차이"],
        [772, 916, F_GR, "?"], [720, 961, F_OR, <>추가<Fi>CF<sub>B</sub></Fi></>], [822, 961, F_RD, "?"],
        [748, 1001, F_OR, k("B*")],
        [722, 1120, F_OR, "시너지"], [822, 1121, F_RD, <Fi>V<sub>L(B)</sub></Fi>],
        [766, 1172, F_OR, <>시너지 = <FFrac n="추가CF" d={k("B*")} /></>],
        [722, 1223, null, <>(b) 추가<Fi>CF</Fi>를 직접 할인</>],
      ]}
    />
  );
}

/* 그림 03 기업간의 결합 */
function F15Fig03() {
  const panel = (dx, right) => (
    <g key={dx}>
      {base15(186 + dx, 484 + dx, 597, [286 + dx, 386 + dx])}
      {arc15(186 + dx, 484 + dx, 597, 552, F_GR)}
      {arc15(186 + dx, 286 + dx, 597, 573, F_BL)}
      {arc15(286 + dx, 386 + dx, 597, 573, F_OR)}
      {arc15(386 + dx, 484 + dx, 597, 573, F_RD)}
      {base15(186 + dx, 484 + dx, 760, [286 + dx, 386 + dx])}
      {!right && arc15(186 + dx, 484 + dx, 760, 715, F_GR)}
      {arc15(186 + dx, 286 + dx, 760, 736, F_BL)}
      {arc15(286 + dx, 386 + dx, 760, 736, F_OR)}
      {arc15(386 + dx, 484 + dx, 760, 736, F_RD)}
      {!right && arr14(236, 599, 236, 724, F_BL, 1.4, "b")}
      {!right && arr14(338, 599, 338, 688, F_GR, 1.4, "g")}
      {!right && arr14(434, 599, 434, 724, F_RD, 1.4, "r")}
      {right && arr14(708, 599, 708, 724, F_OR, 1.4, "o")}
    </g>
  );
  const k = (w) => <Fi>k<sub>0({w})</sub><sup>L</sup></Fi>;
  return (
    <F14Fig
      x0={170} y0={525} W={710} H={340}
      svg={<>{panel(0, false)}{panel(372, true)}</>}
      labels={[
        [338, 540, F_GR, <Fi>CF<sub>AB</sub></Fi>], [236, 585, F_BL, <Fi>CF<sub>A</sub></Fi>], [336, 585, F_OR, "추가 CF"], [434, 585, F_RD, <Fi>CF<sub>B</sub></Fi>],
        [260, 627, F_BL, k("A")], [366, 627, F_GR, k("AB")], [458, 627, F_RD, k("B")],
        [338, 702, F_GR, <Fi>V<sub>L(AB)</sub></Fi>],
        [236, 746, F_BL, <Fi>V<sub>L(A)</sub></Fi>], [336, 746, F_OR, "시너지"], [434, 746, F_RD, <Fi>V<sub>L(B)</sub></Fi>],
        [338, 794, F_OR, <>시너지 = <Fi>V<sub>L(AB)</sub></Fi> − (<Fi>V<sub>L(A)</sub></Fi> + <Fi>V<sub>L(B)</sub></Fi>)</>],
        [336, 847, null, "(a) 합병 전후의 가치 차이"],
        [708, 539, F_GR, "?"], [608, 584, F_BL, "?"], [708, 584, F_OR, "추가 CF"], [806, 584, F_RD, "?"],
        [735, 627, F_OR, k("AB")],
        [608, 746, F_BL, <Fi>V<sub>L(A)</sub></Fi>], [708, 746, F_OR, "시너지"], [806, 746, F_RD, <Fi>V<sub>L(B)</sub></Fi>],
        [708, 793, F_OR, <>시너지 = <FFrac n="추가CF" d={k("AB")} /></>],
        [708, 847, null, <>(b) 추가<Fi>CF</Fi>를 직접 할인</>],
      ]}
    />
  );
}

/* 그림 04 주식교환합병과 인수대가 */
function F15Fig04() {
  return (
    <F14Fig
      x0={140} y0={180} W={760} H={190}
      svg={
        <>
          {box14(208, 222, 106, 64, "#C7C2B4", "a")}
          {box14(562, 222, 106, 64, "#C7C2B4", "b")}
          {arr14(508, 214, 266, 214, "#C7C2B4", 1.4, "l")}
          {arr14(264, 230, 506, 230, "#C7C2B4", 1.4, "r")}
        </>
      }
      labels={[
        [208, 222, null, <><Fi>A</Fi>기업</>], [562, 222, null, <><Fi>B</Fi>기업</>],
        [385, 196, null, <><Fi>B</Fi> 1주(1,000)</>], [385, 251, null, "현금 1,500"],
        [208, 286, null, <><Fi>A</Fi>주가 3,000</>], [208, 319, null, <><Fi>n<sub>A</sub></Fi> 150만주</>], [208, 353, F_RD, "지분율 75%"],
        [385, 286, null, <><Fi>A</Fi>주식 0.5주</>], [385, 319, null, <>주식교환비율 <Fi>ER</Fi></>], [385, 353, F_OR, <>➡ <Fi>B</Fi>주식 1주 기준</>],
        [562, 286, null, <><Fi>n<sub>B</sub></Fi> 100만주</>],
        [628, 220, F_GR, <>인수대가 = <Fi>S<sub>AB</sub></Fi> × (<FFrac n="50" d="150 + 50" />)</>, "l"],
        [628, 286, null, <>{c14(F_OR, "×0.5")} = 50만주지급</>, "l"],
        [628, 319, F_RD, <>➡ 합병후 <Fi>AB</Fi>기업의 지분율 25%</>, "l"],
      ]}
    />
  );
}

/* ---------- 제1절 합병의 구분 ---------- */
function Fin15TypeContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F15_EYE} title="제1절 합병의 구분" />
        <div style={{ ...F_P, marginBottom: 10 }}>
          {F_STAR}{F_STAR}
          <span style={{ ...F_NOTE, marginLeft: 2 }}>(챕터 제목 옆 손글씨 빨간 별 두 개)</span>
          <div style={{ marginTop: 4 }}>
            <FMe>합병기업 : 먹는 회사 / 피합병기업 = 먹히는 회사 / 결합기업 : 합병후 기업</FMe>
          </div>
        </div>
        <ContentBox accent={ACCENT} label="1. 거래형태에 따른 구분 (1) 기업합병">
          <div style={F_P}>① 합병(merger): 두 독립된 기업이 법률적, 실질적으로 하나의 기업실체로 통합되는 것이다.</div>
          <div style={F_P}>② 흡수합병(mergers): 한 회사는 존속하고 다른 회사의 주식이 소멸하는 형태의 합병</div>
          <div style={F_P}>③ 신설합병(consolidations): 두 기업이 모두 소멸하고 새로운 기업이 생기는 형태의 합병</div>
          <div style={F_P}>④ 3각합병(triangular merger): 모회사가 완전히 지배하는 자회사를 이용하여 자회사가 인수대상기업을 합병하면서 합병의 대가로 모회사의 주식을 지급하는 형태의 합병</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="1. 거래형태에 따른 구분 (2) 기업인수">
          <div style={F_P}>① 기업인수(acquisition): 한 기업이 다른 기업의 지배권을 획득하기 위하여 주식이나 자산을 취득하는 것이다.</div>
          <div style={F_P}>② 자산인수: 인수대상기업의 공장이나 영업용 자산 등의 전부 또는 일부를 취득하는 것</div>
          <div style={F_P}>③ 주식인수: 인수대상기업 주식의 전부 또는 일부를 취득하여 지배권을 획득하는 것</div>
          <div style={{ ...F_P, paddingLeft: 18 }}>❶ 시장매집(market sweep): 인수대상기업의 대주주가 눈치채지 못하도록 주식을 시장에서 취득하여 지분을 늘려가는 방법으로 공개매수에 비해 소요되는 기간이 길다.</div>
          <div style={{ ...F_P, paddingLeft: 18 }}>❷ 공개매수(<Fi>TBO</Fi>; takeover bid 또는 tender offer): 인수대상기업의 주주에게 일정한 조건에 주식의 매도를 권유하는 방식으로 공개적으로 대량의 주식을 단기간에 취득할 수 있는 장점이 있다.</div>
          <div style={{ ...F_P, paddingLeft: 36 }}>➡ 공개매수 제의 가격보다 합병 후 주식의 가치가 더 높을 것이라고 예측하는 경우 매수제의에 응하지 않는 무임승차의 문제(free rider problem)가 발생할 수 있다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="1. 거래형태에 따른 구분 (3) 기업매각">
          <div style={F_P}>① 분리설립(spin-off): 기존 기업의 사업부를 분리하여 독립된 새로운 기업을 설립하는 것이다. 설립된 기업의 주식을 기존 기업의 주주들에게 지분비율대로 배정하므로 인적분할의 성격을 갖는다.</div>
          <div style={{ ...F_P, paddingLeft: 18 }}>➡ 기존기업의 주주는 기존기업의 주식과 신설기업의 주식을 모두 갖는다.</div>
          <div style={F_P}>② 분할설립(split-off): 기존 기업의 사업부를 분리하여 독립된 새로운 기업을 설립하는 것이다. 설립된 기업의 주식 전부를 기존기업이 보유하게 되어 물적분할의 성격을 갖는다.</div>
          <div style={{ ...F_P, paddingLeft: 18 }}>➡ 기존기업의 주주는 기존기업의 주식만 갖는다.</div>
          <div style={F_P}>③ 분리공개(carve-out): 분리하여 설립된 기업에 대해 일반투자자에게 주식을 발행하는 방식으로서 기업이 사업부를 매각하여 일반투자자에게 자금을 조달하는 효과가 있다.</div>
          <div style={F_P}>④ 분리매각(sell-off): 분리된 사업부를 다른 기업에 매각하는 것을 말한다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 결합형태에 따른 구분">
          <div style={F_P}>① 수직적 합병(vertical <Fi>M&amp;A</Fi>): 기업의 생산이나 판매과정 전후에 있는 기업간의 합병</div>
          <div style={F_P}>② 수평적 합병(horizontal <Fi>M&amp;A</Fi>): 규모의 경제적 효과나 시장지배력을 높이기 위한 동종기업간의 합병</div>
          <div style={F_P}>③ 다각적 합병(conglomerate <Fi>M&amp;A</Fi>): 사업의 다각화나 자금조달 여력의 확보 등을 목적으로 생산 또는 판매에 있어 서로 무관한 기업간의 합병</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. 거래의사에 따른 구분">
          <div style={F_P}>① 우호적 <Fi>M&amp;A</Fi>: 인수기업과 인수대상기업의 경영진의 합의하에 이루어지는 합병</div>
          <div style={F_P}>② 적대적 <Fi>M&amp;A</Fi>: 인수대상기업의 저항 하에 이루어지는 합병(hostile takeover)</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. (1) 적대적 M&A의 방법">
          <div style={F_P}>① 곰의 포옹(bear hug): 사전 경고 없이 매수자가 목표기업의 경영진에 매력적인 매수제의를 함과 동시에 위협적으로 신속한 의사결정을 요구하는 전략</div>
          <div style={F_P}>② 새벽의 기습(dawn raid): 증권시장 개장 직후 인수대상기업의 주식을 상당량 매입한 후 기업인수의사를 대상기업의 경영진에게 알리는 전략</div>
          <div style={F_P}>③ {fy(<>차입매수(<Fi>LBO</Fi>; leveraged buyout)</>)}: 인수대상기업의 자산을 담보로 부채를 발행하여 이 자금으로 기업을 매수하는 전략</div>
          <div style={F_P}>④ 경영진인수(<Fi>MBO</Fi>; management buyout): 매수의 주체인 투자자그룹에 인수대상기업의 경영진이 참여하여 기업을 인수하는 전략</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>3. (2) {fy("적대적 M&A의 사전적 방어전략")}</>}>
          <div style={F_P}>① 독약조항(poison pill): 상당한 저가에 신주를 발행하는 것을 허용하여 적대적 합병 후 매수자에게 손실을 가하는 것</div>
          <div style={F_P}>② 독약 풋(poison put): 적대적 <Fi>M&amp;A</Fi>의 시도로 특정 조건이 충족되는 경우 채권자는 기업에게 미리 약정한 가격에 채권을 상환할 것을 청구할 수 있는 권리</div>
          <div style={F_P}>③ 우호적 주주관계유지(<Fi>IR</Fi>; investor relationship): 주주나 투자자를 대상으로 기업에 대한 경영상태 및 성장가능성 등에 관한 기업의 전반적인 정보를 알리는 것</div>
          <div style={F_P}>④ 이사진의 임기분리: 이사진의 임기를 분산하는 것으로 이를 통해 기업매수자가 이사회를 장악하기 위해서 상당한 시간이 필요하게 만들어 적대적 <Fi>M&amp;A</Fi>의 시도를 지연시키는 효과가 있음</div>
          <div style={F_P}>⑤ 초다수결조항: <Fi>M&amp;A</Fi>에 일반적인 필요한 조건보다 더 높은 다수결의 찬성이 필요하도록 정관을 수정하는 것</div>
          <div style={F_P}>⑥ 황금낙하산(gold parachute): 기업의 임원들이 경영권의 변동으로 인해 퇴사하는 경우 거액의 퇴직위로금을 지급받도록 하는 것</div>
          <div style={F_P}>⑦ 황금주 발행: 단 1주만으로도 주주총회 결의사항에 대해 거부권을 행사할 수 있는 권리를 가진 주식</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>3. (3) {fy("적대적 M&A의 사후적 방어전략")}</>}>
          <div style={F_P}>① 그린메일(green mail): 경영권이 취약한 기업의 지분을 매입한 후 대주주를 협박하여 장외에서 비싸게 되파는 것 ➡ 경영권방어를 위해 기업의 자금이 사용되므로 대주주는 경영권을 방어할 수 있으나 기타주주는 손실을 입는다.</div>
          <div style={F_P}>② 자사주매입: 자사주매입을 통한 주가상승으로 매수자의 비용부담을 증가시키는 것</div>
          <div style={F_P}>③ 왕관의 보석(crown jewel): 기업분할이나 분리설립 등을 통하여 기업의 핵심자산을 매각하는 것</div>
          <div style={F_P}>④ 역공개매수(Pac-man defense): 인수대상기업이 인수를 시도하는 기업에 대한 매수를 제안하는 것</div>
          <div style={F_P}>⑤ 백기사(white knight): 적대적 매수자를 대신하여 기업을 인수하거나 인수경쟁을 발생시키는 우호적 제3자</div>
          <div style={F_P}>⑥ 백지주(white squire): 경영권 인수에는 관심이 없으며 현재의 경영진에 대해 우호적인 투자자로서 경영진을 대신해서 발행되는 신주를 매입하거나 기존 시장에 유통되고 있는 지분을 매입해줄 투자자</div>
          <div style={F_P}>⑦ 차입자본재구축(leveraged recapitalization): 외부주주에게는 차입으로 조달된 자금으로 거액의 현금배당을, 내부주주나 경영진에게는 현금배당 대신 신주를 발행하여 지분율을 증가시키는 방법</div>
        </ContentBox>
        <NotesSection storageKey="notes-fin15-type" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 합병의 동기 ---------- */
function Fin15MotiveContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F15_EYE} title="제2절 합병의 동기" />
        <ContentBox accent={ACCENT} label="1. 운영시너지">
          <div style={F_P}>경영개선, 비용감소, 제품이나 유동구조의 개선, 시장지배력 개선 등으로 인해 현금흐름의 증가를 통한 가치증대를 말한다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 재무시너지">
          <div style={F_P}>① {fy("재무시너지(financial synergy): 합병시 재무적 구조나 구성의 변화로 인한 가치증가분")}</div>
          <div style={F_P}>② <Fi>MM</Fi>(1958)이론에 따르면 완전자본시장에서는 기업의 결합으로 현금흐름의 변동성이 감소되었다고 하더라도 가치증가분은 없기에 재무시너지는 발생하지 않는다. 이는 기업의 수준에서 뿐만 아니라 개인 수준에서의 분산투자를 통해 동일한 현금흐름의 변동성 감소효과를 얻을 수 있기 때문이다.</div>
          <div style={F_P}>③ 파산가능성이 높은 두 기업이 합병을 통해 위험을 감소시켜 파산비용의 감소효과로 가치를 증가시킬 수 있다. 또는 부채조달 능력(debt capacity)이 증가하거나 이자비용의 절세효과를 얻을 가능성이 높아지는 효과로 인해서 기업가치가 상승할 수 있다.</div>
          <div style={F_P}>④ {fy("공동보험효과")}(co-insurance effect): 합병을 통해 현금흐름의 위험이 감소하여 채권자의 채무불이행에 따른 손실가능성 감소로 인해 채권(부채)의 가치가 상승하고 자기자본가치가 하락하는 것</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="3. 자본조달순위이론">
          <div style={F_P}>외부자금조달에 따른 신호효과로 인한 비용이 큰 경우 수익성이 큰 투자안을 포기하는 대신 내부자금이 풍부하지만 투자기회가 부족한 기업을 합병함으로써 이러한 문제를 해결할 수 있다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="4. 경영자자만">
          <div style={F_P}>경영자 자만(hubris hypothesis): 합병기업의 경영진이 피합병기업을 운영하게 되었을 때의 가치증분을 과대평가함에 따라 발생한다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="5. 고용위험">
          <div style={F_P}>경영자 자신의 고용위험을 감소시키기 위하여 다각적 합병을 시도하게 되는 것을 말한다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="6. 저평가설">
          <div style={F_P}>① 새로운 사업에 진출하려는 기업은 신규로 회사를 설립하는 것보다 기존의 회사 중 저평가된 기업을 인수하는 것이 더 저렴할 수 있다.</div>
          <div style={F_P}>② <Fi>Tobin</Fi>의 <Fi>q</Fi>비율을 통해서 판단할 수 있는 것으로 <Fi>q</Fi>비율이 1보다 작은 기업은 저평가되어 기업인수(takeover)의 대상이 될 가능성이 높다.</div>
          <div style={F_EQ}>• <Fi>q</Fi>비율 = <FFrac n="자산 시장가치" d="자산 대체원가" /> &nbsp; <span style={{ fontStyle: "normal", fontSize: 12.5 }}>← 기존기업을 매입할 때 (분자) &nbsp;/&nbsp; ← 신규로 회사 설립시 (분모)</span></div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="7. 대리이론">
          <div style={F_P}>① 경영자가 비효율적인 운영으로 대리비용을 발생시키는 기업의 가치는 정상적인 기업에 비해 낮으므로 시장에서는 이러한 기업을 인수하여 경영의 비효율을 개선하여 기업가치를 증가시키려는 시도가 있을 수 있다. 이러한 적대적 기업인수의 시도는 경영자에게 위협이 되어 대리비용을 감소시키는 요인이 될 수 있다.</div>
          <div style={F_P}>② 경영자의 보수는 기업의 규모와 관계가 있으므로, 경영자는 자신의 보수를 높이기 위하여 주주에게 불리한 합병을 시도하여 기업의 규모를 확대하려는 경향이 있다.</div>
        </ContentBox>
        <NotesSection storageKey="notes-fin15-motive" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 합병가치평가의 기초 ---------- */
function Fin15BasicContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const VA = v15("V", "A"), VB = v15("V", "B"), VAB = v15("V", "AB");
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F15_EYE} title="제3절 합병가치평가의 기초" />
        <div style={{ ...F_P, marginBottom: 10 }}>{RED15("3절~5절에서 문제 잘 안나옴.")}<span style={{ ...F_NOTE, marginLeft: 8 }}>(절 제목 옆 빨간 손글씨)</span></div>
        <ContentBox accent={ACCENT} label="1. 시너지 · 인수대가 · 인수프리미엄 · 합병NPV">
          <div style={F_P}>① 시너지: 합병으로 인해 추가적으로 발생하는 기업가치 증가분 또는 합병으로 인한 추가적 현금흐름(<Fi>ΔCF<sub>t</sub></Fi>)의 현재가치</div>
          <div style={F_EQ}>• 시너지 = {VAB} − ({VA} + {VB})</div>
          <div style={F_EQ}>• 시너지 = <FSum top="n" bot="t=1" /><FFrac n={<Fi>ΔCF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup>t</sup></>} /> &nbsp;&nbsp;&nbsp; 단, <Fi>ΔCF<sub>t</sub></Fi> = <Fi>CF<sub>AB</sub></Fi> − (<Fi>CF<sub>A</sub></Fi> + <Fi>CF<sub>B</sub></Fi>)</div>
          <div style={F_P}>② 인수대가: 합병기업의 주주가 피합병기업의 주주에게 지급하는 합병의 대가</div>
          <div style={F_P}>③ 인수프리미엄: 인수대가 중 피합병기업의 순자산가치를 초과하여 지급한 부분으로 합병으로 발생하는 시너지 중 피합병기업의 주주에게 귀속되는 이득</div>
          <div style={F_EQ}>• 인수프리미엄 = 인수대가 − {SB}</div>
          <div style={F_P}>④ 합병<Fi>NPV</Fi>: 합병으로 인한 시너지 중 피합병기업의 주주에게 인수프리미엄을 지급하고 난 나머지 부분으로 합병기업의 주주가 얻는 이득</div>
          <div style={F_EQ}>• 합병<Fi>NPV</Fi> = 시너지 − 인수프리미엄</div>
          <div style={F_P}>⑤ 합병을 통한 시너지는 인수프리미엄이라는 형태로 피합병기업(<Fi>B</Fi>)의 주주에게 그리고 나머지는 합병<Fi>NPV</Fi>라는 형태로 합병기업(<Fi>A</Fi>)의 주주에게 그 이득이 분배된다.</div>
          <div style={F_P}>⑥ 피합병기업의 주주가 합병에 동의하기 위해서는 최소한 자신의 이득부분이 되는 인수프리미엄이 0보다 크게 되는 인수대가를 요구할 것이며, 합병기업의 주주는 합병<Fi>NPV</Fi>가 0보다 크게 되는 인수대가를 최대한도로 하여 인수대가를 지급할 수 있을 것이다.</div>
          <div style={F_EQ}>
            • 피합병기업주주(<Fi>B</Fi>): 인수프리미엄 ≥ 0 ➡ 인수대가 ≥ {SB}
            <br />• 합병기업주주(<Fi>A</Fi>): 합병<Fi>NPV</Fi> ≥ 0 ➡ 인수대가 ≤ {SB} + 시너지
            <br />• 인수대가의 범위: {SB} ≤ 인수대가 ≤ {SB} + 시너지
          </div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 합병가치평가 구조">
          <FFig title="• 그림 01  합병가치평가 구조" minWidth={560}>
            <F15Fig01 />
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin15-basic" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 합병의 가치평가 ---------- */
function Fin15ValContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const B = (t) => c14(F_BL, t), R = (t) => c14(F_RD, t);
  const ratioB = <FFrac n={B15("B*")} d={SL15("B*")} />;
  const CFB = v15("CF", "B*");
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F15_EYE} title="제4절 합병의 가치평가" />
        <ContentBox accent={ACCENT} label="1. 기업의 인수(Acquisition)">
          <div style={F_P}>① 하마다 모형을 이용하여 피합병기업의 주식베타({bL15("B")})에서 영업위험만을 반영한 베타({bU15("B")})를 산출한다. 만약 피합병기업이 무부채기업이라면 이 과정은 생략할 수 있다.</div>
          <div style={F_EQ}>• {B(<>{hamL15("B")} ➡ {bU15("B")} = <FFrac n={bL15("B")} d={<>{"{"}1 + (1 − <Fi>t</Fi>)<FFrac n={B15("B")} d={SL15("B")} />{"}"}</>} /></>)}</div>
          <div style={F_P}>② 인수 후 피합병기업에 대해 유지할 부채비율({ratioB})을 이용하여 재무위험을 반영한 주식베타({bL15("B*")})를 산출한다.</div>
          <div style={F_EQ}>• {B(<>{hamL15("B*")} ➡ {bL15("B*")} = {bU15("B")} × {"{"}1 + (1 − <Fi>t</Fi>){ratioB}{"}"}</>)}</div>
          <div style={F_P}>③ <Fi>SML</Fi>을 이용하여 인수 후의 피합병기업의 자기자본비용({keL15("B*")})을 구한다.</div>
          <div style={F_EQ}>• {B(sml15("B*"))}</div>
          <div style={F_P}>④ 인수 후 피합병기업의 목표부채비율({ratioB})를 반영한 가중평균자본비용({k0L15("B*")})을 구한다.</div>
          <div style={F_EQ}>• {B(wacc15("B*"))}</div>
          <div style={F_P}>⑤ 가중평균자본비용을 이용하여 인수 후 피합병기업의 가치를 구한다.</div>
          <div style={F_EQ}>• {B(<>{VL15("B*")} = <FFrac n={CFB} d={k0L15("B*")} /> = <FFrac n={<>{v15("CF", "B")} + <Fi>ΔCF</Fi></>} d={k0L15("B*")} /></>)} &nbsp;&nbsp;&nbsp; 단, <Fi>ΔCF</Fi> = {CFB} − {v15("CF", "B")}</div>
          <div style={{ ...F_P, paddingLeft: 18 }}>➡ <Fi>ΔCF</Fi>는 합병으로 인한 추가현금흐름으로 피합병기업의 경영 효율성 개선 등을 통해 피합병기업의 수익의 증가 또는 비용의 감소로 합병 전 현금흐름에 비해 추가로 더 유입되는 현금흐름을 말한다.</div>
          <div style={F_P}>⑥ 인수 후 기업가치를 이용하여 시너지를 구한다. 또는 합병으로 인한 추가현금흐름을 이용하여 직접 계산할 수도 있다.</div>
          <div style={F_EQ}>• {B(<>시너지 = {VL15("B*")} − {VL15("B")}</>)}<br />• {B(<>시너지 = <FFrac n={<Fi>ΔCF</Fi>} d={k0L15("B*")} /></>)}</div>
          <div style={{ ...F_P, paddingLeft: 18 }}>➡ 추가현금흐름만으로 시너지를 구하는 방법은 인수대상기업의 부채비율의 변화에 따른 가치변화를 고려하지 못할 수 있다. 합병 전후 부채비율의 변화가 없는 경우에는 차이가 없으나 부채비율의 변화가 있는 경우에는 차이가 발생한다.</div>
          <div style={F_P}>⑦ 인수대가와 피합병기업의 합병 전 순자산가치를 이용하여 인수프리미엄을 계산한다.</div>
          <div style={F_EQ}>• 합병전 피합병기업의 순자산가치({SB}) = {v15("V", "B")} − {v15("B", "B")}<br />• {R(<>인수프리미엄 = 인수대가 − {SB}</>)}</div>
          <div style={F_P}>⑧ 시너지와 인수프리미엄을 이용하여 합병의 <Fi>NPV</Fi>를 구한다.</div>
          <div style={F_EQ}>• {R(<>합병<Fi>NPV</Fi> = 시너지 − 인수프리미엄</>)}</div>
          <FFig title="• 그림 02  기업의 인수" minWidth={600}>
            <F15Fig02 />
          </FFig>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 기업간의 결합(True Consolidation)">
          <div style={F_P}>① 합병 후 영업위험만 반영된 베타({bU15("AB")})를 다음과 같이 구한다.</div>
          <div style={F_EQ}>
            • {B(<>{bL15("A+B")} = {bL15("A")} × <FFrac n={SL15("A")} d={<>{SL15("A")} + {SL15("B")}</>} /> + {bL15("B")} × <FFrac n={SL15("B")} d={<>{SL15("A")} + {SL15("B")}</>} /></>)}
            <br />• {B(<>{bL15("A+B")} = {bU15("AB")} + ({bU15("AB")} − {bB15("AB")})(1 − <Fi>t</Fi>)(<FFrac n={<>{B15("A")} + {B15("B")}</>} d={<>{SL15("A")} + {SL15("B")}</>} />)</>)}
            <br />➡ {B(<>{bU15("AB")} = <FFrac n={bL15("A+B")} d={<>{"{"}1 + (1 − <Fi>t</Fi>)(<FFrac n={<>{B15("A")} + {B15("B")}</>} d={<>{SL15("A")} + {SL15("B")}</>} />){"}"}</>} /></>)}
          </div>
          <div style={{ ...F_P, paddingLeft: 18 }}>➡ 합병 후 영업위험({bU15("AB")})만 반영된 베타는 합병기업({bU15("A")})과 피합병기업({bU15("B")})의 영업위험만 반영된 베타를 산출한 후 이를 가중평균하여 구할 수 있다. 다만, 무부채기업의 가치를 구해야하는 번거로움이 있다.</div>
          <div style={F_EQ}>
            • {B(<>{bU15("A")} = <FFrac n={bL15("A")} d={<>{"{"}1 + (1 − <Fi>t</Fi>)<FFrac n={B15("A")} d={SL15("A")} />{"}"}</>} />, &nbsp;{bU15("B")} = <FFrac n={bL15("B")} d={<>{"{"}1 + (1 − <Fi>t</Fi>)<FFrac n={B15("B")} d={SL15("B")} />{"}"}</>} /></>)}
            <br />• {B(<>{bU15("AB")} = {bU15("A")} × <FFrac n={v15("V", "U(A)")} d={<>{v15("V", "U(A)")} + {v15("V", "U(B)")}</>} /> + {bU15("B")} × <FFrac n={v15("V", "U(B)")} d={<>{v15("V", "U(A)")} + {v15("V", "U(B)")}</>} /></>)}
          </div>
          <div style={F_P}>② 합병 후 기업의 목표부채비율(<FFrac n={B15("AB")} d={SL15("AB")} />)을 이용하여 합병 후 재무위험을 반영한 주식베타({bL15("AB")})를 구한다.</div>
          <div style={F_EQ}>• {B(<>{hamL15("AB", "AB")} ➡ {bL15("AB")} = {bU15("AB")} × {"{"}1 + (1 − <Fi>t</Fi>)<FFrac n={B15("AB")} d={SL15("AB")} />{"}"}</>)}</div>
          <div style={F_P}>③ 합병 후 자기자본비용({keL15("AB")})을 구한다.</div>
          <div style={F_EQ}>• {B(sml15("AB"))}</div>
          <div style={F_P}>④ 합병 후 가중평균자본비용({k0L15("AB")})을 구한다.</div>
          <div style={F_EQ}>• {B(wacc15("AB"))}</div>
          <div style={F_P}>⑤ 합병 후 시너지 등의 현금흐름을 고려하여 결합기업의 가치(the value of the combined enterprise)를 구한다.</div>
          <div style={F_EQ}>• {R(<>{VL15("AB")} = <FFrac n={v15("CF", "AB")} d={k0L15("AB")} /> = <FFrac n={<>{v15("CF", "A")} + {v15("CF", "B")} + <Fi>ΔCF</Fi></>} d={k0L15("AB")} /></>)} &nbsp;&nbsp;&nbsp; 단, <Fi>ΔCF</Fi> = {v15("CF", "AB")} − ({v15("CF", "A")} + {v15("CF", "B")})</div>
          <div style={F_P}>⑥ 합병 후 결합기업의 가치를 이용하여 시너지를 구한다. 또는 합병으로 인한 추가현금흐름(<Fi>ΔCF</Fi>)을 이용하여 직접 계산할 수도 있다.</div>
          <div style={F_EQ}>• {B(<>시너지 = {VL15("AB")} − ({VL15("A")} + {VL15("B")})</>)}<br />• {B(<>시너지 = <FFrac n={<Fi>ΔCF</Fi>} d={k0L15("AB")} /></>)}</div>
          <div style={{ ...F_P, paddingLeft: 18 }}>➡ 추가현금흐름만으로 시너지를 구하는 방법은 인수대상기업의 부채비율의 변화에 따른 가치변화를 고려하지 못할 수 있다.</div>
          <div style={F_P}>⑦ 인수대가와 피합병기업의 합병 전 순자산가치를 이용하여 인수프리미엄을 계산한다.</div>
          <div style={F_EQ}>• 합병전 피합병기업의 순자산가치({SB}) = {v15("V", "B")} − {v15("B", "B")}<br />• {R(<>인수프리미엄 = 인수대가 − {SB}</>)}</div>
          <div style={F_P}>⑧ 시너지와 인수프리미엄을 이용하여 합병의 <Fi>NPV</Fi>를 구한다.</div>
          <div style={F_EQ}>• {R(<>합병<Fi>NPV</Fi> = 시너지 − 인수프리미엄</>)}</div>
          <FFig title="• 그림 03  기업간의 결합" minWidth={600}>
            <F15Fig03 />
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin15-val" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제5절 현금인수합병과 주식교환합병 ---------- */
function Fin15StockContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F15_EYE} title="제5절 현금인수합병과 주식교환합병" />
        <ContentBox accent={ACCENT} label="1. 주식교환비율">
          <div style={F_P}>① 합병기업은 피합병기업의 주식을 매입하는 대가로 현금 대신 합병기업의 주식을 인수대가로 지급할 수 있다. 이는 두 기업의 주식이 서로 교환되는 것으로 볼 수 있으며, 이 때 두 주식의 교환비율을 어떻게 정하는지에 따라 기업의 인수대가가 달라진다.</div>
          <div style={F_P}>② 주식교환비율(<Fi>ER</Fi>; exchange rate): 피합병기업의 주식 1주에 대해서 지급되는 합병기업의 주식수</div>
          <div style={F_EQ}>• 주식교환비율 = <FFrac n="주당 인수대가" d={v15("P", "A")} /> = <FFrac n={<>{v15("P", "B", "합병전")} + 주당 인수프리미엄</>} d={v15("P", "A")} /></div>
          <div style={F_P}>③ 피합병기업의 합병 전 주식수({nB})에 주식교환비율({ER})을 곱하여 피합병기업의 주주가 합병의 대가로 받게 되는 합병기업의 주식수를 구할 수 있다.</div>
          <div style={F_EQ}>• 피합병기업의 주주가 받은 합병기업의 주식수 = {nB} × {ER}</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 인수대가의 측정">
          <div style={F_P}>① 피합병기업의 주주의 합병 후 합병기업에 대한 지분율과 합병 후 합병기업의 주가는 다음과 같다.</div>
          <div style={F_EQ}>• 합병 후 피합병기업 주주의 지분율 = {share15}<br />• 합병 후 피합병기업의 주가 = <FFrac n="합병기업의 자기자본가치" d="합병후 합병기업의 주식수" /> = <FFrac n={SAB} d={<>{nA} + {nB} × {ER}</>} /></div>
          <div style={F_P}>② 주식교환의 경우 지급하는 합병기업의 주식가치가 인수대가가 되므로 합병 후 주가에 피합병기업의 주주가 받은 합병기업의 주식수를 곱하여 계산된다.</div>
          <div style={F_EQ}>• 인수대가 = (<FFrac n={SAB} d={<>{nA} + {nB} × {ER}</>} />) × ({nB} × {ER}) = {SAB} × ({share15})</div>
          <div style={F_P}>③ 시장이 효율적인 경우 합병 후 주가는 합병공시시점에서 합병에 따른 <Fi>NPV</Fi>가 반영된다. 따라서 효율적 시장에서 주식으로 인수대가를 지급할 때 이미 합병에 따른 <Fi>NPV</Fi>가 반영된 상태에서 인수대가가 계산되므로 주식교환에 따른 주가의 변화는 존재하지 않으며 현금으로 인수대가를 지급한 것과 동일한 효과가 발생한다.</div>
          <div style={F_P}>④ 합병에 따른 <Fi>NPV</Fi>가 반영되지 않거나 늦게 반영되는 비효율적 시장에서는 주식 지급전의 합병기업의 주가와 지급후의 주가가 다를 수 있으므로 인수대가를 현금으로 지급한 경우와 차이가 발생할 수 있다.</div>
          <FFig title="• 그림 04  주식교환합병과 인수대가" minWidth={600}>
            <F15Fig04 />
          </FFig>
        </ContentBox>
        <NotesSection storageKey="notes-fin15-stock" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제6절 주식교환비율의 범위결정 ---------- */
function Fin15ErContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const EA = v15("EPS", "A"), EB = v15("EPS", "B"), EAB = v15("EPS", "AB"), PA = v15("P", "A"), PB = v15("P", "B"), PAB = v15("P", "AB"), PER = v15("PER", "AB");
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F15_EYE} title="제6절 주식교환비율의 범위결정" />
        <div style={{ ...F_P, marginBottom: 10 }}>
          {F_STAR}
          <FMe>(합병에 찬성할 수 있는)</FMe>
          <span style={{ marginLeft: 10 }}>{RED15("거의 여기서 문제 출제")}</span>
          <div style={F_NOTE}>(절 제목 위 빨간 별 · 제목 옆 손글씨)</div>
        </div>
        <ContentBox accent={ACCENT} label={<>1. {fy("주당순이익 기준")}</>}>
          <div style={F_P}>{fy(<>합병 후 기업의 주당순이익({EAB})은 다음과 같이 합병 후 순이익({v15("NI", "AB")})을 합병 후 주식수({v15("n", "AB")})로 나누어 구할 수 있다</>)}.</div>
          <div style={F_EQ}>• <span style={BX15}>{EAB} = <FFrac n={v15("NI", "AB")} d={v15("n", "AB")} /> = {epsAB15}</span></div>
          <div style={{ ...F_P, paddingLeft: 18 }}>➡ 단, {dNI}는 합병으로 인해 추가적으로 발생하는 순이익의 증가분임</div>
          <div style={{ ...F_NOTE }}>(식 둘레 노란 형광펜 상자)</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="1. (1) 합병동의를 위한 주식교환비율">
          <div style={F_P}>① 합병 당사자인 두 기업의 주주가 각자의 입장에서 주당순이익이 합병 전보다 감소하지 않는 수준에서 합병에 동의하게 된다.</div>
          <div style={F_P}>② 합병기업(<Fi>A</Fi>)의 주주</div>
          <div style={F_EQ}>• {EA} ≤ {EAB} ➡ {EA} ≤ {epsAB15} ➡ {ER} ≤ 최대 주식교환비율</div>
          <div style={F_P}>③ 피합병기업(<Fi>B</Fi>)의 주주</div>
          <div style={F_EQ}>• {EB} ≤ {EAB} × {ER} ➡ {EB} ≤ ({epsAB15}) × {ER} ➡ {ER} ≥ 최소 주식교환비율</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>1. (2) 주당순이익 희석효과{SIM15}</>}>
          <div style={F_P}>① 피합병기업의 <Fi>PER</Fi>가 합병기업의 <Fi>PER</Fi>보다 크다면 합병으로 인하여 합병기업(<Fi>A</Fi>)의 주당순이익이 합병 전보다 낮아지는 주당순이익 희석효과(dilution effect)가 발생할 수 있으나 이러한 경우에도 합병은 정당화될 수 있다.</div>
          <div style={F_P}>② 장기적으로 피합병기업의 성장률이 높은 경우 합병 후 <Fi>EPS</Fi>는 높은 성장률로 인하여 합병 전보다 더 높은 수준의 <Fi>EPS</Fi>가 예상되기 때문에 짧은 기간내에 <Fi>EPS</Fi>가 성장할 것으로 기대되는 경우 합병기업의 주주는 희석효과에도 불구하고 합병에 동의할 가능성이 더 크다.</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>2. {fy("주가기준")}</>}>
          <div style={F_P}>{fy(<>합병 후 기업의 주가({PAB})는 다음과 같이 합병 후 주당순이익({EAB})과 합병 후 주가수익비율({PER})를 이용하여 구할 수 있다</>)}.</div>
          <div style={F_EQ}>• <span style={BX15}>{PAB} = {EAB} × {PER} = ({epsAB15}) × {PER}</span></div>
          <div style={{ ...F_NOTE }}>(식 둘레 노란 형광펜 상자)</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. (1) 합병후 PER를 이용한 방법">
          <div style={F_P}>① 합병 당사자인 두 기업의 주주는 각자의 입장에서 주가가 합병전보다 감소하지 않는 수준에서 합병에 동의할 것이다.</div>
          <div style={F_P}>② 합병기업(<Fi>A</Fi>)의 주주</div>
          <div style={F_EQ}>• {PA} ≤ {PAB} ➡ {PA} ≤ ({epsAB15}) × {PER} ➡ {ER} ≤ 최대 주식교환비율</div>
          <div style={F_P}>③ 피합병기업(<Fi>B</Fi>)의 주주</div>
          <div style={F_EQ}>• {PB} ≤ {PAB} × {ER} ➡ {PB} ≤ ({epsAB15}) × {PER} × {ER} ➡ {ER} ≥ 최소 주식교환비율</div>
        </ContentBox>
        <ContentBox accent={ACCENT} label={<>2. (2) 시너지를 이용하는 방법{YU14}</>}>
          <div style={F_P}>① 주식을 교환하는 경우에는 피합병기업(<Fi>B</Fi>)의 주주의 합병 후 기업에 대한 지분가치가 인수대가가 될 것이다. 따라서 각 주주의 입장에서 손해를 보지 않을 인수대가의 범위를 통해 각 주주가 요구하는 주식교환비율의 범위를 구할 수 있다.</div>
          <div style={F_EQ}>• 주식교환시 인수대가 = {SAB} × ({share15})</div>
          <div style={F_P}>② 합병기업(<Fi>A</Fi>)의 주주</div>
          <div style={F_EQ}>• 합병<Fi>NPV</Fi> ≥ 0 ➡ {SAB} × ({share15}) ≤ {SB} + 시너지 ➡ {ER} ≤ 최대 주식교환비율</div>
          <div style={F_P}>③ 피합병기업(<Fi>B</Fi>)의 주주</div>
          <div style={F_EQ}>• 인수프리미엄 ≥ 0 ➡ {SAB} × ({share15}) ≥ {SB} ➡ {ER} ≥ 최소 주식교환비율</div>
          <div style={F_P}>④ 합병의 당사자인 두 기업의 주주가 모두 합병에 동의할 주식교환비율</div>
          <div style={F_EQ}>• <FFrac n={SB} d={SAB} /> ≤ ({share15}) ≤ <FFrac n={<>{SB} + 시너지</>} d={SAB} /></div>
        </ContentBox>
        <NotesSection storageKey="notes-fin15-er" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   재무관리 소분류 구조
=================================================== */
export const FIN_SUBSECTIONS = {
  "재무관리-0": [
    { key: "book2", label: "Chapter 2 확실성하 자산의 가치평가와 자본예산기법", frame: "fin0-book2", frameBox: false },
    { key: "book3", label: "Chapter 3 포트폴리오 선택이론", frame: "fin0-book3", frameBox: false },
    { key: "book4", label: "Chapter 4 자본자산가격결정모형 (CAPM)", frame: "fin0-book4", frameBox: false },
    { key: "book5", label: "Chapter 5 차익거래가격결정모형 (APT)", frame: "fin0-book5", frameBox: false },
    { key: "book6", label: "Chapter 6 효율적 자본시장과 자본조달", frame: "fin0-book6", frameBox: false },
    { key: "book7", label: "Chapter 7 자본구조이론", frame: "fin0-book7", frameBox: false },
    { key: "book8", label: "Chapter 8 자본조달을 고려한 투자의사결정과 경영성과 분석", frame: "fin0-book8", frameBox: false },
    { key: "book9", label: "Chapter 9 배당정책", frame: "fin0-book9", frameBox: false },
    { key: "book10", label: "Chapter 10 합병", frame: "fin0-book10", frameBox: false },
  ],
  "재무관리-1": [{ key: "의의", label: "재무관리의 의의", frame: "fin1-meaning", frameBox: false }],
  "재무관리-2": [
    { key: "기초", label: "제1절 · 제2절 시간가치의 기초 · 한 시점의 현금흐름", frame: "fin2-basic", frameBox: false },
    { key: "여러시점", label: "제3절 여러시점의 현금흐름의 가치계산", frame: "fin2-multi", frameBox: false },
    { key: "이자율", label: "제4절 · 제5절 연표시이자율 · 연실효이자율 · 평균수익률", frame: "fin2-rate", frameBox: false },
  ],
  "재무관리-3": [{ key: "피셔", label: "피셔의 분리정리", frame: "fin3-fisher", frameBox: false }],
  "재무관리-4": [
    { key: "시장균형", label: "제1절 가치의 개념과 시장균형", frame: "fin4-market", frameBox: false },
    { key: "소득시장", label: "제2절 · 제3절 소득접근법 · 시장접근법", frame: "fin4-income", frameBox: false },
    { key: "기업CF", label: "제4절 기업의 현금흐름 측정", frame: "fin4-firmcf", frameBox: false },
    { key: "투자안CF", label: "제5절 투자안의 현금흐름 측정", frame: "fin4-project", frameBox: false },
  ],
  "재무관리-5": [
    { key: "NPV", label: "제1절 · 제2절 자본비용 · 순현재가치법", frame: "fin5-npv", frameBox: false },
    { key: "IRR", label: "제3절 내부수익률법", frame: "fin5-irr", frameBox: false },
    { key: "비교", label: "제4절 순현재가치법과 내부수익률법의 비교", frame: "fin5-compare", frameBox: false },
    { key: "기타", label: "제5절 ~ 제7절 회수기간법 · 회계적이익률법 · 수익성지수법", frame: "fin5-other", frameBox: false },
    { key: "반복", label: "제8절 반복투자안의 평가", frame: "fin5-repeat", frameBox: false },
    { key: "BEP", label: "제9절 손익분기점", frame: "fin5-bep", frameBox: false },
  ],
  "재무관리-6": [
    { key: "위험", label: "제1절 · 제2절 기대현금흐름과 위험 · 기대효용극대화와 위험프리미엄", frame: "fin6-risk", frameBox: false },
    { key: "가치평가", label: "제3절 수익률과 현금흐름, 그리고 위험", frame: "fin6-value", frameBox: false },
    { key: "평균분산", label: "제4절 최적자산의 선택과정", frame: "fin6-mv", frameBox: false },
  ],
  "재무관리-7": [
    { key: "공분산", label: "서론 · 제1절 주식수익률간의 관계", frame: "fin7-cov", frameBox: false },
    { key: "연산법칙", label: "제2절 기대값, 분산, 공분산의 연산법칙", frame: "fin7-rule", frameBox: false },
    { key: "기대수익률분산", label: "제3절 포트폴리오의 기대수익률과 분산", frame: "fin7-port", frameBox: false },
    { key: "위험분산", label: "제4절 1~2 위험분산효과", frame: "fin7-div", frameBox: false },
    { key: "MVP", label: "제4절 3 최소분산포트폴리오의 특징", frame: "fin7-mvp", frameBox: false },
    { key: "프런티어", label: "제4절 4~5 n개 자산 · 최적포트폴리오의 선택과정", frame: "fin7-frontier", frameBox: false },
  ],
  "재무관리-8": [
    { key: "CML도출", label: "제1절 CAPM의 가정과 자본시장선의 도출", frame: "fin8-cml", frameBox: false },
    { key: "CML이해", label: "제2절 자본시장선의 이해", frame: "fin8-cml2", frameBox: false },
    { key: "베타", label: "제3절 시장포트폴리오와 체계적위험", frame: "fin8-beta", frameBox: false },
    { key: "시장모형", label: "제4절 시장모형", frame: "fin8-market", frameBox: false },
    { key: "SML", label: "제5절 증권시장선 — 1. 도출 · 2. 차익거래 · 3. CML과 비교", frame: "fin8-sml", frameBox: false },
    { key: "SML이용", label: "제5절 증권시장선 — 4. 이용 · 5. 기타주제", frame: "fin8-smluse", frameBox: false },
    { key: "실증", label: "제6절 CAPM의 실증검증", frame: "fin8-test", frameBox: false },
    { key: "현실화", label: "제7절 CAPM의 현실화", frame: "fin8-real", frameBox: false },
  ],
  "재무관리-9": [
    { key: "요인모형", label: "제1절 요인모형", frame: "fin9-factor", frameBox: false },
    { key: "APT", label: "제2절 차익거래가격결정모형(APT)", frame: "fin9-apt", frameBox: false },
    { key: "비교", label: "제3절 ~ 제5절 CAPM과 APT의 비교 외", frame: "fin9-vs", frameBox: false },
    { key: "FF", label: "제6절 Fama-French 3요인모형", frame: "fin9-ff", frameBox: false },
  ],
  "재무관리-10": [
    { key: "EMH", label: "제1절 효율적 시장가설", frame: "fin10-emh", frameBox: false },
    { key: "주식", label: "제2절 주식의 가치평가", frame: "fin10-stock", frameBox: false },
    { key: "채권", label: "제3절 채권 가치평가의 기초", frame: "fin10-bond", frameBox: false },
    { key: "자본비용", label: "제4절 자본비용의 추정", frame: "fin10-cost", frameBox: false },
  ],
  "재무관리-11": [
    { key: "레버리지", label: "제1절 레버리지분석", frame: "fin11-lev", frameBox: false },
    { key: "위험", label: "제2절 레버리지와 위험", frame: "fin11-risk", frameBox: false },
    { key: "현금흐름", label: "제3절 현금흐름의 분석", frame: "fin11-cf", frameBox: false },
    { key: "자본구조", label: "제4절 자본구조이론의 기초", frame: "fin11-theory", frameBox: false },
  ],
  "재무관리-12": [
    { key: "MM58", label: "제1절 MM(1958)의 자본구조이론", frame: "fin12-mm58", frameBox: false },
    { key: "MM63", label: "제2절 MM(1963) 수정 제1·2명제", frame: "fin12-mm63", frameBox: false },
    { key: "MM63b", label: "제2절 수정 제3명제 · 제3절 가치평가 비교", frame: "fin12-mm63b", frameBox: false },
    { key: "CAPM", label: "제4절 MM의 자본구조이론과 CAPM", frame: "fin12-capm", frameBox: false },
    { key: "Miller", label: "제5절 Miller 균형부채이론", frame: "fin12-miller", frameBox: false },
    { key: "레버리지이득", label: "제6절 레버리지이득의 가치", frame: "fin12-gain", frameBox: false },
    { key: "기타", label: "제7~10절 파산비용·대리비용·신호·자본조달순위", frame: "fin12-other", frameBox: false },
  ],
  "재무관리-13": [
    { key: "WACC", label: "제1절 · 제2절 WACC법 · FTE법", frame: "fin13-wacc", frameBox: false },
    { key: "APV", label: "제3절 · 제4절 APV법 · 세 방법의 비교", frame: "fin13-apv", frameBox: false },
    { key: "CEQ", label: "제5절 확실성등가법(CEQ)", frame: "fin13-ceq", frameBox: false },
    { key: "리스", label: "제6절 리스", frame: "fin13-lease", frameBox: false },
    { key: "EVA", label: "제7절 경제적 부가가치(EVA · MVA)", frame: "fin13-eva", frameBox: false },
    { key: "비율", label: "제8절 재무비율분석", frame: "fin13-ratio", frameBox: false },
    { key: "성장", label: "제9절 외부자금조달과 성장", frame: "fin13-growth", frameBox: false },
    { key: "운전자본", label: "제10절 운전자본관리", frame: "fin13-wc", frameBox: false },
  ],
  "재무관리-14": [
    { key: "전통", label: "제1절 전통적인 견해", frame: "fin14-trad", frameBox: false },
    { key: "MM", label: "제2절 MM의 배당이론", frame: "fin14-mm", frameBox: false },
    { key: "이익", label: "제3절 배당과 이익(잔여 · 안정배당정책)", frame: "fin14-earn", frameBox: false },
    { key: "세금", label: "제4절 배당과 세금, 거래비용", frame: "fin14-tax", frameBox: false },
    { key: "대리", label: "제5절 배당과 대리문제", frame: "fin14-agency", frameBox: false },
    { key: "신호", label: "제6절 배당의 신호효과", frame: "fin14-signal", frameBox: false },
    { key: "자사주", label: "제7절 배당과 자사주매입", frame: "fin14-buyback", frameBox: false },
    { key: "부의이전", label: "제8절 증자와 자사주매입에 의한 주주간 부의 이전", frame: "fin14-transfer", frameBox: false },
    { key: "특수배당", label: "제9절 특수배당", frame: "fin14-special", frameBox: false },
  ],
  "재무관리-15": [
    { key: "구분", label: "제1절 합병의 구분 (적대적 M&A · 방어전략)", frame: "fin15-type", frameBox: false },
    { key: "동기", label: "제2절 합병의 동기", frame: "fin15-motive", frameBox: false },
    { key: "기초", label: "제3절 합병가치평가의 기초", frame: "fin15-basic", frameBox: false },
    { key: "가치평가", label: "제4절 합병의 가치평가 (인수 · 결합)", frame: "fin15-val", frameBox: false },
    { key: "주식교환", label: "제5절 현금인수합병과 주식교환합병", frame: "fin15-stock", frameBox: false },
    { key: "교환비율", label: "제6절 주식교환비율의 범위결정", frame: "fin15-er", frameBox: false, star: true },
  ],
};

export const FIN_SUBS_INTRO = {};

export const FIN_FRAMES = {
  "fin0-formulas": Fin0FormulasContent,
  "fin0-book2": Fin0Book2Content,
  "fin0-book3": Fin0Book3Content,
  "fin0-book4": Fin0Book4Content,
  "fin0-book5": Fin0Book5Content,
  "fin0-book6": Fin0Book6Content,
  "fin0-book7": Fin0Book7Content,
  "fin0-book8": Fin0Book8Content,
  "fin0-book9": Fin0Book9Content,
  "fin0-book10": Fin0Book10Content,
  "fin1-meaning": Fin1MeaningContent,
  "fin2-basic": Fin2BasicContent,
  "fin2-multi": Fin2MultiContent,
  "fin2-rate": Fin2RateContent,
  "fin3-fisher": Fin3FisherContent,
  "fin4-market": Fin4MarketContent,
  "fin4-income": Fin4IncomeContent,
  "fin4-firmcf": Fin4FirmCFContent,
  "fin4-project": Fin4ProjectContent,
  "fin5-npv": Fin5NpvContent,
  "fin5-irr": Fin5IrrContent,
  "fin5-compare": Fin5CompareContent,
  "fin5-other": Fin5OtherContent,
  "fin5-repeat": Fin5RepeatContent,
  "fin5-bep": Fin5BepContent,
  "fin6-risk": Fin6RiskContent,
  "fin6-value": Fin6ValueContent,
  "fin6-mv": Fin6MvContent,
  "fin7-cov": Fin7CovContent,
  "fin7-rule": Fin7RuleContent,
  "fin7-port": Fin7PortContent,
  "fin7-div": Fin7DivContent,
  "fin7-mvp": Fin7MvpContent,
  "fin7-frontier": Fin7FrontierContent,
  "fin8-cml": Fin8CmlContent,
  "fin8-cml2": Fin8CmlUnderstandContent,
  "fin8-beta": Fin8BetaContent,
  "fin8-market": Fin8MarketModelContent,
  "fin8-sml": Fin8SmlContent,
  "fin8-smluse": Fin8SmlUseContent,
  "fin8-test": Fin8TestContent,
  "fin8-real": Fin8RealContent,
  "fin9-factor": Fin9FactorContent,
  "fin9-apt": Fin9AptContent,
  "fin9-vs": Fin9VsContent,
  "fin9-ff": Fin9FfContent,
  "fin10-emh": Fin10EmhContent,
  "fin10-stock": Fin10StockContent,
  "fin10-bond": Fin10BondContent,
  "fin10-cost": Fin10CostContent,
  "fin11-lev": Fin11LevContent,
  "fin11-risk": Fin11RiskContent,
  "fin11-cf": Fin11CfContent,
  "fin11-theory": Fin11TheoryContent,
  "fin12-mm58": Fin12Mm58Content,
  "fin12-mm63": Fin12Mm63Content,
  "fin12-mm63b": Fin12Mm63bContent,
  "fin12-capm": Fin12CapmContent,
  "fin12-miller": Fin12MillerContent,
  "fin12-gain": Fin12GainContent,
  "fin12-other": Fin12OtherContent,
  "fin13-wacc": Fin13WaccContent,
  "fin13-apv": Fin13ApvContent,
  "fin13-ceq": Fin13CeqContent,
  "fin13-lease": Fin13LeaseContent,
  "fin13-eva": Fin13EvaContent,
  "fin13-ratio": Fin13RatioContent,
  "fin13-growth": Fin13GrowthContent,
  "fin13-wc": Fin13WcContent,
  "fin14-trad": Fin14TradContent,
  "fin14-mm": Fin14MmContent,
  "fin14-earn": Fin14EarnContent,
  "fin14-tax": Fin14TaxContent,
  "fin14-agency": Fin14AgencyContent,
  "fin14-signal": Fin14SignalContent,
  "fin14-buyback": Fin14BuybackContent,
  "fin14-transfer": Fin14TransferContent,
  "fin14-special": Fin14SpecialContent,
  "fin15-type": Fin15TypeContent,
  "fin15-motive": Fin15MotiveContent,
  "fin15-basic": Fin15BasicContent,
  "fin15-val": Fin15ValContent,
  "fin15-stock": Fin15StockContent,
  "fin15-er": Fin15ErContent,
};

export const FIN_START_AT = null;
