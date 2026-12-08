import React from "react";
import {
  SUBJECT_COLOR,
  CHAPTER_WORKSHEETS,
  pageWrap,
  inner,
  divider,
  mono,
  serif,
  Breadcrumb,
  K,
  VK,
  Mn,
  FrameBox,
  ContentBox,
  NotesSection,
  FrameHeader,
} from "./common.jsx";

/* ===================================================
   경영학 - 파트 / 챕터 구조
=================================================== */
const BUSINESS_PARTS = [
  {
    part: "Part 1",
    title: "서론",
    chapters: ["경영학의 기초", "경영이론의 역사"],
  },
  {
    part: "Part 2",
    title: "조직행동론",
    chapters: ["개인과 동기부여", "집단과 리더십", "조직구조와 설계"],
  },
  {
    part: "Part 3",
    title: "인적자원관리론",
    chapters: ["직무와 인력의 관리", "평가와 보상의 관리"],
  },
  {
    part: "Part 4",
    title: "전략과 글로벌경영",
    chapters: ["경영전략과 국제경영"],
  },
];

/* ===================================================
   화면: 경영학 챕터 목록
=================================================== */
function BusinessChapterScreen({ onHome, onOpen, search }) {
  const ACCENT = SUBJECT_COLOR["경영학"];
  let running = 0;

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={[{ label: "홈", onClick: onHome }, { label: "경영학" }]} />
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 8 }}>
            ACCT 202 · 경영학
          </div>
          <h1 style={{ fontFamily: serif, fontSize: 30, fontWeight: 700, margin: 0 }}>챕터를 선택하세요</h1>
          <div style={divider} />
        </div>

        {search}

        {BUSINESS_PARTS.map((p) => (
          <div key={p.part} style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8, paddingLeft: 2 }}>
              <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, letterSpacing: 1 }}>
                {p.part.toUpperCase()}
              </span>
              <span style={{ fontFamily: serif, fontSize: 15, fontWeight: 700, color: "#EDE7D9" }}>{p.title}</span>
            </div>
            <div style={{ border: "1px solid #2A3038", borderRadius: 4, overflow: "hidden" }}>
              {p.chapters.map((title, i) => {
                running += 1;
                const num = running;
                const has = !!CHAPTER_WORKSHEETS[`경영학-${num}`];
                return (
                  <button
                    key={num}
                    onClick={() => onOpen({ category: "경영학", num, title })}
                    style={{
                      width: "100%",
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
                    {has && <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT }}>틀 있음</span>}
                  </button>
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
   경영학 소분류 구조
   예) "경영학-1": [{ key: "기초", label: "경영학의 기초", frame: "biz-basic" }]
=================================================== */
export const BIZ_SUBSECTIONS = {};

export const BIZ_SUBS_INTRO = {};

/* frame 키 → 컴포넌트 */
export const BIZ_FRAMES = {};

export { BUSINESS_PARTS, BusinessChapterScreen };
