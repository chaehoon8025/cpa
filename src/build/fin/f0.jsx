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
      { no: 5, title: "차익거래가격결정모형 (APT)", nums: [] },
    ],
  },
  {
    part: 3,
    title: "자본구조와 기업가치평가",
    color: "#4F7FB0",
    chapters: [
      { no: 6, title: "효율적 자본시장과 자본조달", nums: [] },
      { no: 7, title: "자본구조이론", nums: [] },
      { no: 8, title: "자본조달을 고려한 투자의사결정과 경영성과 분석", nums: [] },
      { no: 9, title: "배당정책", nums: [] },
      { no: 10, title: "합병", nums: [] },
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
export function FinanceChapterScreen({ onHome, onOpen, search }) {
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
        <button
          onClick={() => onOpen({ category: "재무관리", num: 0, title: "공식 모음" })}
          style={{
            width: "100%",
            textAlign: "left",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 18px",
            marginBottom: 26,
            background: "#171D24",
            border: "1px solid #2A3038",
            borderLeft: `4px solid ${ACCENT}`,
            borderRadius: 4,
          }}
        >
          <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, border: `1px solid ${ACCENT}`, borderRadius: 3, padding: "1px 7px", flexShrink: 0 }}>Chapter 0</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#EDE7D9", flex: 1 }}>공식 모음</span>
          <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, flexShrink: 0 }}>챕터별 공식 · 의미 · 기호</span>
        </button>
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
                        <button
                          key={num}
                          onClick={() => onOpen({ category: "재무관리", num, title })}
                          style={{
                            width: "100%",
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

