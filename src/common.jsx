import React, { useState, useEffect, useRef, useLayoutEffect } from "react";


/* =====  과목 정의  ===== */

const SUBJECTS = [
  { code: "101", name: "재무회계", group: "회계학", color: "#1F5C4F", desc: "재무제표 작성과 회계기준" },
  { code: "102", name: "원가관리회계", group: "회계학", color: "#2E6B8A", desc: "원가계산과 관리회계 의사결정" },
  { code: "103", name: "세무회계", group: "세법", color: "#8A5A2B", desc: "법인세, 소득세, 부가가치세" },
  { code: "201", name: "재무관리", group: "경영학", color: "#6B4A8A", desc: "기업재무와 투자의사결정" },
  { code: "202", name: "경영학", group: "경영학", color: "#3D4F66", desc: "조직, 마케팅, 인사관리" },
  { code: "301", name: "상법", group: "법학", color: "#8A3F55", desc: "회사법과 상행위" },
  { code: "302", name: "외부감사법", group: "법학", color: "#7A4A6E", desc: "주식회사 등의 외부감사에 관한 법률" },
  { code: "303", name: "공인회계사법", group: "법학", color: "#5C4A7A", desc: "공인회계사의 자격 · 등록 · 직무" },
  { code: "401", name: "경제학", group: "경제학", color: "#5E7A2E", desc: "미시경제와 거시경제" },
];

// 과목명 → 색상 (과목별로 모두 다름)
const SUBJECT_COLOR = SUBJECTS.reduce((acc, s) => {
  acc[s.name] = s.color;
  return acc;
}, {});



const CATEGORY_SUBJECT = {
  법인세: { label: "세무회계", screen: "tax" },
  소득세: { label: "세무회계", screen: "tax" },
  부가가치세: { label: "세무회계", screen: "tax" },
  중급재무회계: { label: "재무회계", screen: "financial" },
  고급재무회계: { label: "재무회계", screen: "financial" },
  미시경제: { label: "경제학", screen: "economics" },
  거시경제: { label: "경제학", screen: "economics" },
  경영학: { label: "경영학", screen: "business" },
  총칙: { label: "상법", screen: "law" },
  회사편: { label: "상법", screen: "law" },
  상행위편: { label: "상법", screen: "law" },
  재무관리: { label: "재무관리", screen: "finance" },
  외감법: { label: "외부감사법", screen: "audit" },
  공회법: { label: "공인회계사법", screen: "cpalaw" },
};

const CHAPTER_WORKSHEETS = {
  "법인세-3": "has-subs",
  "법인세-4": "has-subs",
  "법인세-5": "has-subs",
  "법인세-6": "has-subs",
  "법인세-7": "has-subs",
  "법인세-8": "has-subs",
  "법인세-9": "has-subs",
  "법인세-10": "has-subs",
  "소득세-2": "has-subs",
  "소득세-3": "has-subs",
  "부가가치세-1": "has-subs",
  "미시경제-1": "has-subs",
  "미시경제-2": "has-subs",
  "미시경제-3": "has-subs",
  "미시경제-4": "has-subs",
  "미시경제-5": "has-subs",
  "미시경제-6": "has-subs",
  "미시경제-7": "has-subs",
  "미시경제-8": "has-subs",
  "미시경제-9": "has-subs",
  "거시경제-1": "has-subs",
  "거시경제-2": "has-subs",
  "중급재무회계-1": "has-subs",
  "중급재무회계-2": "has-subs",
  "중급재무회계-3": "has-subs",
  "중급재무회계-4": "has-subs",
  "중급재무회계-5": "has-subs",
  "중급재무회계-6": "has-subs",
  "중급재무회계-7": "has-subs",
  "중급재무회계-8": "has-subs",
  "중급재무회계-9": "has-subs",
  "중급재무회계-10": "has-subs",
  "중급재무회계-13": "has-subs",
  "중급재무회계-14": "has-subs",
  "중급재무회계-15": "has-subs",
  "중급재무회계-16": "has-subs",
  "중급재무회계-17": "has-subs",
  "중급재무회계-18": "has-subs",
  "부가가치세-2": "has-subs",
  "부가가치세-3": "has-subs",
  "부가가치세-4": "has-subs",
  "부가가치세-5": "has-subs",
  "부가가치세-6": "has-subs",
  "소득세-6": "has-subs",
  "소득세-7": "has-subs",
  "법인세-11": "has-subs",
  "법인세-12": "has-subs",
  "법인세-13": "has-subs",
  "회사편-0": "law-mnemonic",
  "회사편-1": "has-subs",
  "회사편-2": "has-subs",
  "재무관리-0": "has-subs",
  "재무관리-1": "has-subs",
  "재무관리-2": "has-subs",
  "재무관리-3": "has-subs",
  "재무관리-4": "has-subs",
  "재무관리-5": "has-subs",
  "재무관리-6": "has-subs",
  "재무관리-7": "has-subs",
  "재무관리-8": "has-subs",
  "재무관리-9": "has-subs",
  "재무관리-10": "has-subs",
  "재무관리-11": "has-subs",
  "재무관리-12": "has-subs",
  "재무관리-13": "has-subs",
  "재무관리-14": "has-subs",
  "재무관리-15": "has-subs",
};

// 챕터 안에서 다시 나뉘는 소분류

const pageWrap = {
  minHeight: "100vh",
  background: "#12181F",
  color: "#EDE7D9",
  fontFamily: "'Noto Sans KR', sans-serif",
  padding: "40px 20px",
};
const inner = { maxWidth: 900, margin: "0 auto" };
const divider = {
  height: 1,
  background:
    "repeating-linear-gradient(90deg, #3A4048 0, #3A4048 6px, transparent 6px, transparent 12px)",
  marginTop: 18,
};
const box = { background: "#171D24", border: "1px solid #2A3038", borderRadius: 4 };
const mono = "'IBM Plex Mono', monospace";
const serif = "'Noto Serif KR', serif";

const frameTh = {
  textAlign: "left",
  padding: "8px 10px",
  background: "#1A2129",
  color: "#8A8F98",
  fontFamily: mono,
  fontSize: 11.5,
  fontWeight: 400,
  border: "1px solid #2A3038",
  whiteSpace: "nowrap",
};
const frameTd = {
  verticalAlign: "top",
  padding: "10px",
  border: "1px solid #2A3038",
  color: "#C7C2B4",
  lineHeight: 1.6,
};
const frameTdLabel = {
  ...frameTd,
  color: "#EDE7D9",
  fontWeight: 700,
  background: "#171D24",
  whiteSpace: "nowrap",
};
const miniTh = {
  padding: "3px 7px",
  border: "1px solid #2A3038",
  color: "#8A8F98",
  fontWeight: 400,
  fontSize: 10.5,
  whiteSpace: "nowrap",
};
const miniTd = {
  padding: "3px 7px",
  border: "1px solid #2A3038",
  color: "#C7C2B4",
  whiteSpace: "nowrap",
};
const miniTdLabel = { ...miniTd, color: "#EDE7D9" };
const frameHeadStyle = {
  fontFamily: serif,
  fontSize: 14,
  fontWeight: 700,
  color: "#EDE7D9",
  marginBottom: 8,
  paddingBottom: 6,
  borderBottom: "1px solid #2A3038",
};
const noteInput = {
  width: "100%",
  boxSizing: "border-box",
  background: "#12181F",
  border: "1px solid #2A3038",
  borderRadius: 3,
  color: "#EDE7D9",
  fontSize: 13,
  padding: "6px 8px",
  outline: "none",
};

/* ===================================================
   공통 컴포넌트
=================================================== */
function Breadcrumb({ items }) {
  return (
    <div
      data-find-skip=""
      style={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 6,
        marginBottom: 18,
        fontFamily: mono,
        fontSize: 12,
      }}
    >
      {items.map((it, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && <span style={{ color: "#3A4048" }}>/</span>}
          {it.onClick ? (
            <button
              onClick={it.onClick}
              style={{
                cursor: "pointer",
                background: "transparent",
                border: "none",
                color: "#8A8F98",
                padding: 0,
                fontFamily: mono,
                fontSize: 12,
                textDecoration: "underline",
              }}
            >
              {it.label}
            </button>
          ) : (
            <span style={{ color: "#EDE7D9" }}>{it.label}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/* 빈칸 모드: FrameBox가 상태를 갖고, 내부의 <M> 이 자동으로 가려짐 */

const BlankContext = React.createContext(false);

/** 암기용 마스킹 — 빈칸 모드에서 글자가 사라지되 자리(높이/너비)는 유지 */
function M({ children }) {
  const blank = React.useContext(BlankContext);
  return (
    <span style={blank ? { visibility: "hidden" } : undefined}>{children}</span>
  );
}

/** 정리 내용 안의 핵심 용어 — 강조 표시되고, 빈칸 모드에서 가려짐 */
function K({ children, c }) {
  const blank = React.useContext(BlankContext);
  return (
    <b
      style={{
        color: c || "#EDE7D9",
        ...(blank ? { visibility: "hidden" } : null),
      }}
    >
      {children}
    </b>
  );
}

/** 아주 중요한 용어 (원본에서 빨강 하이라이트) — K보다 한 단계 더 강조, 빈칸 모드에서 가려짐 */
const CRITICAL_COLOR = "#C94F4F";
const CONNECTOR_COLOR = "#8B6BB5"; // 원본의 보라색 연결 화살표
function VK({ children }) {
  const blank = React.useContext(BlankContext);
  return (
    <b
      style={{
        color: CRITICAL_COLOR,
        ...(blank ? { visibility: "hidden" } : null),
      }}
    >
      {children}
    </b>
  );
}

/* 예외 표시 — 원본의 보라색 "예외" 손글씨 메모 */
function Ex({ children }) {
  return (
    <span
      style={{
        color: CONNECTOR_COLOR,
        fontFamily: mono,
        fontSize: 10.5,
        fontWeight: 700,
        border: `1px solid ${CONNECTOR_COLOR}`,
        borderRadius: 3,
        padding: "1px 5px",
        margin: "0 4px",
        whiteSpace: "nowrap",
      }}
    >
      {children || "예외"}
    </span>
  );
}

/** 파란 하이라이트 용어 — K/VK와 같은 계열, 빈칸 모드에서 가려짐 */
const BLUE_COLOR = "#6FA8C7";
function BK({ children }) {
  const blank = React.useContext(BlankContext);
  return (
    <b
      style={{
        color: BLUE_COLOR,
        ...(blank ? { visibility: "hidden" } : null),
      }}
    >
      {children}
    </b>
  );
}

/** 교재에서 색만 다른 글씨 — K와 같은 진한 흰색 굵게. 하이라이트가 아니므로 빈칸으로는 뚫지 않는다 */
function W({ children }) {
  return <b style={{ color: "#EDE7D9" }}>{children}</b>;
}

/** 원본 형광펜 색 그대로 (세무회계 2026-10~) — 배경색으로 칠함. 빈칸 모드에서 가려짐 */
const HL_GREEN = "rgba(92, 190, 100, 0.38)";
const HL_BLUE = "rgba(111, 168, 199, 0.38)";
const HL_YELLOW = "rgba(230, 200, 70, 0.38)";
const HL_PINK = "rgba(230, 110, 130, 0.38)";
const UL_GREEN = "#5DBB6A";
const UL_BLUE = "#6FA8C7";
const UL_RED = "#C94F4F";
const UL_BLACK = "#C7C2B4";
function Hl({ children, c = HL_YELLOW, keep }) {
  // keep : 번호(1. ① 등)처럼 칠해져 있어도 빈칸으로 뚫지 않을 것
  const blank = React.useContext(BlankContext) && !keep;
  return (
    <span
      style={{
        background: c,
        color: "#EDE7D9",
        borderRadius: 2,
        padding: "0 2px",
        ...(blank ? { visibility: "hidden" } : null),
      }}
    >
      {children}
    </span>
  );
}

/** 원본의 밑줄 — 원본 밑줄 색 그대로(c). 강조 표시이므로 빈칸 모드에서 가려짐 */
// 판정사례 O/X 빈칸 (모든 과목 공통)
// <OXCase> 로 감싼 영역 : 빈칸모드에서도 사례 문장(밑줄 · 형광펜 포함)은 그대로 보이고, <OX> ○/× 만 가린다
const OXBlankContext = React.createContext(null);
function OXCase({ children }) {
  const blank = React.useContext(BlankContext);
  return (
    <OXBlankContext.Provider value={blank}>
      <BlankContext.Provider value={false}>{children}</BlankContext.Provider>
    </OXBlankContext.Provider>
  );
}
function OX({ children }) {
  const ox = React.useContext(OXBlankContext);
  const b = React.useContext(BlankContext);
  const blank = ox === null ? b : ox;
  return (
    <span
      style={{
        display: "inline-block",
        minWidth: 22,
        textAlign: "center",
        fontWeight: 700,
        color: "#EDE7D9",
        borderBottom: blank ? "1px dashed #5B6470" : "none",
      }}
    >
      <span style={blank ? { visibility: "hidden" } : null}>{children}</span>
    </span>
  );
}

function U({ children, c = "#EDE7D9" }) {
  const blank = React.useContext(BlankContext);
  return (
    <span
      style={{
        textDecoration: "underline",
        textDecorationColor: c,
        textDecorationThickness: 1.5,
        textUnderlineOffset: 3,
        ...(blank ? { visibility: "hidden" } : null),
      }}
    >
      {children}
    </span>
  );
}

/** ★ 표시가 붙은 핵심 문장 — 별표는 빈칸 모드에서도 남는다(단서 역할) */
function Star({ children }) {
  return (
    <div style={{ display: "flex", gap: 7, alignItems: "flex-start" }}>
      <span style={{ color: CRITICAL_COLOR, fontSize: 12, lineHeight: 1.9, flexShrink: 0 }}>★</span>
      <span style={{ flex: 1 }}>{children}</span>
    </div>
  );
}

function FrameBox({ accent, children, label = "암기할 틀" }) {
  const [isBlank, setIsBlank] = useState(false);
  return (
    <div style={{ ...box, padding: "18px 18px 22px", marginBottom: 18, borderColor: accent }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1, color: accent }}>{label}</div>
        <button
          onClick={() => setIsBlank((v) => !v)}
          style={{
            cursor: "pointer",
            background: isBlank ? accent : "transparent",
            border: `1px solid ${isBlank ? accent : "#2A3038"}`,
            borderRadius: 4,
            color: isBlank ? "#12181F" : "#8A8F98",
            fontFamily: mono,
            fontSize: 12,
            padding: "5px 12px",
            fontWeight: isBlank ? 700 : 400,
          }}
        >
          {isBlank ? "다시 보기" : "빈칸"}
        </button>
      </div>
      <BlankContext.Provider value={isBlank}>{children}</BlankContext.Provider>
    </div>
  );
}

/** 정리 내용 박스 — 암기용 틀이 아닌 참고/정리 내용 (빈칸 기능 없음) */
function ContentBox({ accent, children, label = "정리 내용", badge }) {
  const [isBlank, setIsBlank] = useState(false);
  return (
    <div style={{ ...box, padding: "18px 18px 22px", marginBottom: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1, color: accent }}>{label}</div>
        {badge && (
          <span
            style={{
              fontFamily: mono,
              fontSize: 9.5,
              letterSpacing: 0.5,
              color: "#12181F",
              background: accent,
              borderRadius: 3,
              padding: "2px 6px",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {badge}
          </span>
        )}
        <button
          onClick={() => setIsBlank((v) => !v)}
          style={{
            marginLeft: "auto",
            cursor: "pointer",
            background: isBlank ? accent : "transparent",
            border: `1px solid ${isBlank ? accent : "#2A3038"}`,
            borderRadius: 4,
            color: isBlank ? "#12181F" : "#8A8F98",
            fontFamily: mono,
            fontSize: 12,
            padding: "5px 12px",
            fontWeight: isBlank ? 700 : 400,
            flexShrink: 0,
          }}
        >
          {isBlank ? "다시 보기" : "빈칸"}
        </button>
      </div>
      <BlankContext.Provider value={isBlank}>{children}</BlankContext.Provider>
    </div>
  );
}

/** 확인사항 · 개념 정리 (텍스트 메모, 저장 지원) */

function NotesSection({ storageKey, accent }) {
  const [notes, setNotes] = useState(["", "", ""]);
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState("");
  const available =
    typeof window !== "undefined" && window.storage && typeof window.storage.get === "function";

  useEffect(() => {
    if (!available) {
      setStatus("이 미리보기에서는 저장 미지원");
      setLoaded(true);
      return;
    }
    (async () => {
      try {
        const r = await window.storage.get(storageKey, false);
        if (r && r.value) setNotes(JSON.parse(r.value));
      } catch (e) {
        // 저장된 값 없음
      } finally {
        setLoaded(true);
      }
    })();
  }, [storageKey]);

  useEffect(() => {
    if (!loaded || !available) return;
    setStatus("저장중...");
    const t = setTimeout(async () => {
      try {
        const r = await window.storage.set(storageKey, JSON.stringify(notes), false);
        setStatus(r ? "저장됨" : "저장 실패");
      } catch (e) {
        setStatus("저장 실패");
      }
    }, 500);
    return () => clearTimeout(t);
  }, [notes, loaded]);

  return (
    <div style={{ ...box, padding: "16px 18px", marginTop: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ fontFamily: serif, fontSize: 15, fontWeight: 700, color: accent }}>
          확인사항 · 개념 정리
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontFamily: mono, fontSize: 11, color: "#5B6470" }}>{status}</span>
          <button
            onClick={() => setNotes((p) => [...p, ""])}
            style={{
              cursor: "pointer",
              background: "transparent",
              border: "1px solid #2A3038",
              borderRadius: 4,
              color: "#8A8F98",
              fontFamily: mono,
              fontSize: 12,
              padding: "5px 10px",
            }}
          >
            + 항목 추가
          </button>
        </div>
      </div>
      {notes.map((n, i) => (
        <div key={i} style={{ marginBottom: 10, display: "flex", gap: 8, alignItems: "flex-start" }}>
          <textarea
            value={n}
            rows={1}
            ref={(el) => {
              if (el) {
                el.style.height = "auto";
                el.style.height = el.scrollHeight + "px";
              }
            }}
            onChange={(e) => {
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
              setNotes((p) => p.map((x, j) => (j === i ? e.target.value : x)));
            }}
            placeholder="개념/주의사항을 나중에 입력하세요"
            style={{
              ...noteInput,
              flex: 1,
              resize: "none",
              overflow: "hidden",
              minHeight: 38,
              lineHeight: 1.6,
            }}
          />
          <button
            onClick={() => setNotes((p) => p.filter((_, j) => j !== i))}
            style={{
              cursor: "pointer",
              background: "transparent",
              border: "1px solid #2A3038",
              borderRadius: 4,
              color: "#5B6470",
              fontFamily: mono,
              fontSize: 12,
              padding: "6px 9px",
            }}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

function FrameHeader({ eyebrow, title, sub, badge }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div data-find-skip="" style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 8 }}>
        {eyebrow}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <h1 data-find-skip="" style={{ fontFamily: serif, fontSize: 26, fontWeight: 700, margin: 0 }}>{title}</h1>
        {badge && (
          <span
            style={{
              fontFamily: mono,
              fontSize: 11,
              color: "#FFFFFF",
              background: CRITICAL_COLOR,
              borderRadius: 3,
              padding: "3px 9px",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {badge}
          </span>
        )}
      </div>
      {sub && <div style={{ fontSize: 13, color: "#8A8F98", marginTop: 6 }}>{sub}</div>}
    </div>
  );
}

/* ===================================================
   화면 1: 과목 선택 (홈)
=================================================== */

/* CPA 1차 교시별 구성 · 시간 배분 · 풀이 전략 (2025 개편 기준, 사용자 제공 자료) */
const EXAM_PERIODS = [
  {
    no: 1, time: "10:00 ~ 11:40", min: 100, q: 64,
    parts: [
      { name: "경영학", q: 32, pt: 80, alloc: 45, subjects: ["경영학", "재무관리"] },
      { name: "경제원론", q: 32, pt: 80, alloc: 50, subjects: ["경제학"] },
    ],
    tips: [
      ["1교시 시간 잠식 주의", "문항당 평균 약 94초(1.56분)지만 재무관리 · 미시 · 거시 계산문제가 섞여 있어 방심하면 시간이 부족하다."],
      ["일반경영학 18~20분 컷", "인사 · 조직 · 마케팅 등 일반경영학을 18~20분 안에 빠르게 끊어야 재무관리와 경제원론 계산문제에 시간을 줄 수 있다."],
    ],
  },
  {
    no: 2, time: "13:40 ~ 15:40", min: 120, q: 80,
    parts: [
      { name: "기업법", q: 40, pt: 100, alloc: 35, subjects: ["상법", "외부감사법", "공인회계사법"], note: "최대 40분" },
      { name: "세법개론", q: 40, pt: 100, alloc: 80, subjects: ["세무회계"] },
    ],
    tips: [
      ["기업법 35분 컷", "상법(총칙 · 상행위 · 회사) + 공인회계사법 · 외부감사법 40문항 — 아는 지문은 즉시 고르고 헷갈리는 지문은 표시만 해두고 넘어가 35분(최대 40분) 안에 끝낸다. 기업법에서 10분을 더 쓰면 세법 계산문제 3~4개를 통째로 날리는 셈."],
      ["세법 풀이 순서 (국기 · 상증 · 말문제 우선)", "1번부터 순서대로 풀면 앞쪽 법인세 세무조정 · 소득세 · 부가세 계산에서 멘탈과 시간을 소진한다. ① 국세기본법 · 상증세법 · 지방세법 등 단문 · 말문제 ② 법인세 · 소득세 · 부가세 말문제를 20~25분 안에 훑어 기본 점수 확보 → 남은 55분여 동안 계산문제를 난이도 순으로."],
    ],
  },
  {
    no: 3, time: "16:30 ~ 18:00", min: 90, q: 50,
    parts: [
      { name: "회계학 — 재무 · 고급회계", q: 35, approx: true, pt: 150, alloc: 55, subjects: ["재무회계"] },
      { name: "회계학 — 원가 · 정부회계", q: 15, approx: true, alloc: 30, subjects: ["원가관리회계"], note: "원가 약 10 · 정부 약 5" },
    ],
    tips: [
      ["승부처", "총점 510점 중 150점(약 29.4%). 문항당 평균 108초(1.8분)뿐인 가장 가혹한 교시 — 과락 면하기를 넘어 105~120점(100점 환산 70~80점)을 확보해야 안정권."],
      ["1단계 — 정부회계 · 말문제 15~20분 선점", "시험지를 받으면 뒷부분 정부회계(5문항 내외)와 재무 · 원가 말문제부터 풀어 15~20분 안에 12~15문항 정답 확정."],
      ["2단계 — 원가 표준원가 · CVP 공략", "원가관리회계(약 10문항)는 자료 해석이 꼬인 종합문제를 빼면 정형화된 공식 문항이 많다 → 재무회계 고난도 계산보다 먼저."],
      ["3단계 — 재무 · 고급회계 단원별 선별", "지문 5줄 이하 · 자료가 단순한 단원(재고자산, 유형 · 무형자산, 금융부채, 주당이익 등)부터. 지배력 변동 연결 · 복합금융상품 · 파생상품처럼 자료가 방대한 문항은 마지막 20분에."],
    ],
  },
];

const EXAM_COMMON = {
  summary: [
    ["경영학", "32문항", "80점"], ["경제원론", "32문항", "80점"], ["기업법", "40문항", "100점"],
    ["세법개론", "40문항", "100점"], ["회계학", "50문항", "150점"], ["합계", "194문항", "510점"],
  ],
  facts: ["영어는 공인영어시험 성적으로 대체", "회계학 = 전체 배점의 약 29.4%", "회계학 + 세법개론 = 전체 배점의 약 49%"],
  omr: [
    ["OMR 마킹 마지노선", "종료 5분 전 알림이 울리기 전에 최소 1차 마킹을 끝낸다. 끝까지 붙잡던 미해결 문항은 종료 2분 전에 과감히 한 번호로 통일해 마킹."],
  ],
  skip: [
    ["<자료> 박스 조건이 5개 이상인 계산문제", "함정이 다층적이라 3분 안에 정확히 풀 확률이 낮고 검산도 어렵다."],
    ["'옳은 것을 모두 고른 것(ㄱ, ㄴ, ㄷ, ㄹ)' 조합형 말문제", "보기를 100% 알아야 답이 나온다. 확실히 아는 보기 1~2개로 소거되지 않으면 즉시 건너뛴다."],
    ["90초가 지나도 식의 방향이 안 잡히는 문제", "\"조금만 더 하면 나올 것 같은데\"라는 미련을 버리는 것이 1차 합격의 핵심."],
    ["중간 계산 숫자가 깔끔하지 않고 끝자리 오차가 생긴 문제", "이미 계산 실수가 난 문제를 처음부터 다시 풀면 최소 3분. 넘기고 새 문제 두 개를 푸는 편이 기대점수가 높다."],
  ],
  train: [
    ["실전 타임테이블 적응", "매주 1회 이상 실제 시간표(10:00 시작 · 18:00 회계학 종료)대로 OMR 마킹까지 포함해 모의고사."],
    ["과목별 풀이 순서 고정", "'먼저 풀 단원'과 '나중에 풀 단원' 순서를 고정해 시험장에서 고민하는 시간을 없앤다."],
    ["90초 손절 타이머 훈련", "계산문제를 풀다 90초가 지나면 미련 없이 별표(★) 치고 넘어가는 습관."],
    ["시간 낭비 오답 별도 관리", "맞힌 문제보다 '3분 이상 쓰고 틀린 문제'를 오답 노트에 따로 기록해 다음 회독에서 먼저 정리."],
  ],
};

const fmtSec = (min, q) => {
  const s = Math.round((min * 60) / q);
  return s >= 90 ? `${s}초 (${(s / 60).toFixed(1)}분)` : `${s}초`;
};

function TipList({ items, color }) {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {items.map(([h, b], i) => (
        <div key={i} style={{ fontSize: 13.5, lineHeight: 1.75, color: "#C7C2B4" }}>
          <span style={{ color: color || "#EDE7D9", fontWeight: 700 }}>✔ {h}</span>
          <span style={{ color: "#5B6470" }}> — </span>
          {b}
        </div>
      ))}
    </div>
  );
}

function Fold({ title, children, open: init = false, accent = "#8A8F98" }) {
  const [open, setOpen] = useState(init);
  return (
    <div style={{ border: "1px solid #2A3038", borderRadius: 4, background: "#151B22", marginTop: 10 }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{ width: "100%", textAlign: "left", cursor: "pointer", background: "transparent", border: "none", padding: "11px 14px", display: "flex", alignItems: "center", gap: 8, color: "#EDE7D9", fontSize: 13.5, fontWeight: 700 }}
      >
        <span style={{ color: accent, fontFamily: mono, width: 12 }}>{open ? "▾" : "▸"}</span>
        {title}
      </button>
      {open && <div style={{ padding: "0 14px 14px" }}>{children}</div>}
    </div>
  );
}

function SubjectCard({ s, onSelect }) {
  const accent = s.color;
  return (
    <button
      onClick={() => onSelect(s)}
      style={{ textAlign: "left", cursor: "pointer", background: "#171D24", border: "1px solid #2A3038", borderLeft: `4px solid ${accent}`, borderRadius: 4, padding: "14px 16px" }}
    >
      <div style={{ fontFamily: mono, fontSize: 11.5, color: accent, marginBottom: 5, letterSpacing: 1 }}>ACCT {s.code}</div>
      <div style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, color: "#EDE7D9", marginBottom: 3 }}>{s.name}</div>
      <div style={{ fontSize: 12.5, color: "#8A8F98", lineHeight: 1.5 }}>{s.desc}</div>
    </button>
  );
}

function SubjectScreen({ onSelect, top = null }) {
  const byName = Object.fromEntries(SUBJECTS.map((s) => [s.name, s]));
  const th = { padding: "7px 8px", fontSize: 12, color: "#8A8F98", fontWeight: 600, borderBottom: "1px solid #3A4048", textAlign: "center", whiteSpace: "nowrap" };
  const td = { padding: "8px 8px", fontSize: 13, color: "#EDE7D9", borderBottom: "1px solid #22282F", textAlign: "center" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <div style={{ marginBottom: 26 }}>
          <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 8 }}>
            ACCOUNTING STUDY APP · CPA 1차
          </div>
          <h1 style={{ fontFamily: serif, fontSize: 24, fontWeight: 700, margin: 0, letterSpacing: -0.3 }}>
            교시별 과목
          </h1>
          <div style={divider} />
        </div>

        {top}

        {EXAM_PERIODS.map((p) => {
          const marking = p.min - p.parts.reduce((a, x) => a + x.alloc, 0);
          const colorOf = byName[p.parts[0].subjects[0]].color;
          return (
            <section key={p.no} style={{ marginBottom: 30 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
                <span style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, color: "#EDE7D9" }}>{p.no}교시</span>
                <span style={{ fontFamily: mono, fontSize: 13, color: colorOf }}>{p.time}</span>
                <span style={{ fontSize: 12.5, color: "#8A8F98" }}>
                  {p.min}분 · {p.q}문항 · 문항당 평균 {fmtSec(p.min, p.q)}
                </span>
              </div>

              <div style={{ overflowX: "auto", border: "1px solid #2A3038", borderRadius: 4, background: "#151B22", marginBottom: 12 }}>
                <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 520 }}>
                  <thead>
                    <tr>
                      <th style={{ ...th, textAlign: "left" }}>과목</th>
                      <th style={th}>문항</th>
                      <th style={th}>배점</th>
                      <th style={th}>배분 시간</th>
                      <th style={th}>문항당</th>
                    </tr>
                  </thead>
                  <tbody>
                    {p.parts.map((x, i) => (
                      <tr key={i}>
                        <td style={{ ...td, textAlign: "left" }}>
                          {x.name}
                          {x.note && <span style={{ fontSize: 11.5, color: "#8A8F98" }}> ({x.note})</span>}
                        </td>
                        <td style={td}>{x.approx ? "약 " : ""}{x.q}</td>
                        {x.pt != null && <td style={td} rowSpan={p.parts.filter((y) => y.pt == null).length + 1}>{x.pt}점</td>}
                        <td style={{ ...td, color: "#E0A050", fontWeight: 700 }}>{x.alloc}분</td>
                        <td style={td}>{x.approx ? "약 " : ""}{fmtSec(x.alloc, x.q)}</td>
                      </tr>
                    ))}
                    <tr>
                      <td style={{ ...td, textAlign: "left", color: "#8A8F98" }}>OMR 마킹</td>
                      <td style={td}>—</td>
                      <td style={td}>—</td>
                      <td style={{ ...td, color: "#E0A050", fontWeight: 700 }}>{marking}분</td>
                      <td style={td}>—</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
                {p.parts.flatMap((x) => x.subjects).map((n) => byName[n] && <SubjectCard key={n} s={byName[n]} onSelect={onSelect} />)}
              </div>

              <Fold title={`${p.no}교시 풀이 꿀팁`} accent={colorOf}>
                <TipList items={p.tips} color={colorOf} />
              </Fold>
            </section>
          );
        })}

        <section style={{ marginBottom: 20 }}>
          <div style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, color: "#EDE7D9", marginBottom: 10 }}>시험 운영 전략</div>
          <Fold title="시험 구성 · 배점 (2025 개편)">
            <table style={{ borderCollapse: "collapse", width: "100%", maxWidth: 420 }}>
              <tbody>
                {EXAM_COMMON.summary.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} style={{ ...td, textAlign: j ? "center" : "left", fontWeight: i === EXAM_COMMON.summary.length - 1 ? 700 : 400 }}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 10, fontSize: 13, color: "#C7C2B4", lineHeight: 1.8 }}>
              {EXAM_COMMON.facts.map((f, i) => <div key={i}>· {f}</div>)}
            </div>
          </Fold>
          <Fold title="OMR 마킹 마지노선"><TipList items={EXAM_COMMON.omr} /></Fold>
          <Fold title="즉시 넘길 '버릴 문제' 4가지 기준 (별표 ★ 치고 다음 문제로)"><TipList items={EXAM_COMMON.skip} /></Fold>
          <Fold title="시험 전 실전 모의고사 훈련 체크포인트"><TipList items={EXAM_COMMON.train} /></Fold>
        </section>
      </div>
    </div>
  );
}

/* ===================================================
   화면 2-a: 세무회계 챕터 목록
=================================================== */


/** 소분류(또는 소분류 목록) 아래에 암기할 틀(FrameBox)이 하나라도 있는지 */
function hasFrameBox(x) {
  if (!x) return false;
  const list = Array.isArray(x) ? x : [x];
  return list.some((sub) => sub.frameBox === true || hasFrameBox(sub.subs));
}

/* ===================================================
   화면 2-e: 챕터 소분류
=================================================== */
function SubsectionScreen({ crumbItems, eyebrow, title, subsections, onSelect, intro, accent, search, find }) {
  const ACCENT = accent || SUBJECT_COLOR["세무회계"];
  const statusOf = (sub) => {
    if (sub.subs) return `${sub.subs.length}개 항목${hasFrameBox(sub.subs) ? " (암기할 틀)" : ""}`;
    if (!sub.frame) return "준비 중";
    // "틀 있음"은 화면에 FrameBox(암기할 틀)가 실제로 들어 있을 때만
    if ("frameBox" in sub) return sub.frameBox ? "틀 있음" : "내용 있음";
    return "틀 있음"; // 아직 frameBox 플래그를 쓰지 않는 과목 파일
  };
  const activeOf = (sub) => !!(sub.subs || sub.frame);

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <div style={{ marginBottom: 24 }}>
          {eyebrow && (
            <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 8 }}>
              {eyebrow}
            </div>
          )}
          <h1 style={{ fontFamily: serif, fontSize: 26, fontWeight: 700, margin: 0 }}>{title}</h1>
          <div style={divider} />
        </div>

        {search}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
          {subsections.map((sub) => (
            <button
              key={sub.key}
              onClick={() => onSelect(sub)}
              style={{
                textAlign: "left",
                cursor: "pointer",
                background: "#171D24",
                border: "1px solid #2A3038",
                borderLeft: `4px solid ${activeOf(sub) ? ACCENT : "#3A4048"}`,
                borderRadius: 4,
                padding: "18px",
              }}
            >
              <div
                style={{
                  fontFamily: serif,
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#EDE7D9",
                  marginBottom: 6,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                {sub.star && <span style={{ color: CRITICAL_COLOR, fontSize: 15 }}>★</span>}
                {sub.label}
                {sub.badge && (
                  <span
                    style={{
                      fontFamily: mono,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: 0.5,
                      color: "#FFFFFF",
                      background: CRITICAL_COLOR,
                      borderRadius: 3,
                      padding: "2px 6px",
                      flexShrink: 0,
                    }}
                  >
                    {sub.badge}
                  </span>
                )}
              </div>
              <div style={{ fontFamily: mono, fontSize: 11, color: activeOf(sub) ? ACCENT : "#5B6470" }}>
                {statusOf(sub)}
              </div>
            </button>
          ))}
        </div>

        {intro && <div style={{ marginTop: 24 }}>{intro}</div>}
      </div>
      {find}
    </div>
  );
}

/* ===================================================
   화면 3-a: 준비중
=================================================== */
function ComingSoonScreen({ crumbItems, title }) {
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <h1 style={{ fontFamily: serif, fontSize: 26, fontWeight: 700, margin: 0 }}>{title}</h1>
        <div style={divider} />
        <div style={{ ...box, marginTop: 20, padding: "18px 20px", fontFamily: mono, fontSize: 13, color: "#8A8F98" }}>
          이 항목의 틀은 아직 준비 중입니다
        </div>
      </div>
    </div>
  );
}

/* ===================================================
   틀 A: 기부금 한도시부인 (법인세 CH.06)
=================================================== */

function BulletList({ items }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 18, listStyle: "none" }}>
      {items.map((it, i) => (
        <li key={i} style={{ marginBottom: 6 }}>
          <span style={{ position: "relative", left: -14, color: "#5B6470" }}>•</span>
          {typeof it === "string" ? (
            <M>{it}</M>
          ) : (
            <>
              <M>{it.main}</M>
              <ul style={{ margin: "4px 0 0", paddingLeft: 16, listStyle: "none" }}>
                {it.sub.map((s, j) => (
                  <li key={j} style={{ marginBottom: 4 }}>
                    <span style={{ color: "#5B6470" }}>− </span>
                    <M>{s}</M>
                  </li>
                ))}
              </ul>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}


function CaseTimeline({ accent, title, events, note }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontFamily: serif, fontSize: 13.5, fontWeight: 700, color: "#EDE7D9", marginBottom: 10 }}>
        {title}
      </div>

      <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
        {events.map((e, i) => (
          <div
            key={i}
            style={{
              flex: "1 1 0",
              minWidth: 128,
              borderTop: `2px solid ${e.fail ? "#5B6470" : accent}`,
              paddingTop: 10,
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 10.5, color: "#8A8F98", marginBottom: 4 }}>{e.period}</div>
            <div style={{ fontSize: 12.5, color: "#EDE7D9", marginBottom: 2 }}>{e.label}</div>
            <div style={{ fontFamily: mono, fontSize: 12.5, color: "#C7C2B4", marginBottom: 8 }}>{e.amount}</div>
            <div style={{ fontSize: 11.5, color: "#8A8F98", lineHeight: 1.65 }}>{e.result}</div>
          </div>
        ))}
      </div>

      {note && (
        <div
          style={{
            marginTop: 10,
            padding: "10px 12px",
            background: "#12181F",
            border: "1px solid #2A3038",
            borderRadius: 4,
            fontSize: 12,
            color: "#C7C2B4",
            lineHeight: 1.75,
          }}
        >
          {note}
        </div>
      )}
    </div>
  );
}


const CIRCLED = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩", "⑪", "⑫"];

function CaseList({ items }) {
  return (
    <div>
      {items.map((it, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            gap: 10,
            padding: "10px 12px",
            marginBottom: 6,
            borderRadius: 4,
            background: it.mark ? "#1A2129" : "transparent",
            borderLeft: `3px solid ${it.mark ? "#EDE7D9" : "transparent"}`,
          }}
        >
          <span
            style={{
              flexShrink: 0,
              fontSize: 13,
              color: it.mark ? "#EDE7D9" : "#5B6470",
              fontWeight: it.mark ? 700 : 400,
            }}
          >
            {CIRCLED[i]}
          </span>
          <div
            style={{
              flex: 1,
              minWidth: 0,
              fontSize: 12.5,
              lineHeight: 1.75,
              color: it.mark ? "#EDE7D9" : "#8A8F98",
            }}
          >
            {it.mark ? <K>{it.text}</K> : it.text}
            {it.tag && (
              <span
                style={{
                  marginLeft: 6,
                  fontFamily: mono,
                  fontSize: 10.5,
                  color: "#8A8F98",
                  border: "1px solid #3A4048",
                  borderRadius: 3,
                  padding: "1px 5px",
                  whiteSpace: "nowrap",
                }}
              >
                {it.tag}
              </span>
            )}
            {it.why && <span style={{ color: "#5B6470" }}> (∵ {it.why})</span>}

            {it.subs && (
              <div style={{ marginTop: 6 }}>
                {it.subs.map((s, j) => (
                  <div
                    key={j}
                    style={{
                      display: "flex",
                      gap: 6,
                      marginBottom: 5,
                      color: "#8A8F98",
                      fontSize: 12,
                      lineHeight: 1.7,
                      fontWeight: 400,
                    }}
                  >
                    <span style={{ color: "#5B6470", flexShrink: 0 }}>•</span>
                    <span>
                      {s.t}
                      {s.compare && (
                        <span
                          style={{
                            marginLeft: 6,
                            fontFamily: mono,
                            fontSize: 10.5,
                            color: "#12181F",
                            background: "#B85C5C",
                            borderRadius: 3,
                            padding: "1px 5px",
                            whiteSpace: "nowrap",
                            fontWeight: 700,
                          }}
                        >
                          {s.compare}
                        </span>
                      )}
                      {s.example && (
                        <div style={{ marginTop: 4, color: "#5B6470", fontSize: 11.5 }}>{s.example}</div>
                      )}
                      {s.compareTable && (
                        <div
                          style={{
                            marginTop: 8,
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 8,
                          }}
                        >
                          {[s.compareTable.left, s.compareTable.right].map((side, k) => (
                            <div
                              key={k}
                              style={{
                                flex: "1 1 220px",
                                minWidth: 0,
                                padding: "10px 12px",
                                background: "#12181F",
                                border: "1px solid #2A3038",
                                borderTop: `2px solid ${side.positive ? "#EDE7D9" : "#B85C5C"}`,
                                borderRadius: 3,
                                fontSize: 11.5,
                                lineHeight: 1.7,
                              }}
                            >
                              <div style={{ color: "#EDE7D9", fontWeight: 700, marginBottom: 5 }}>
                                {side.title}
                              </div>
                              <div style={{ color: "#8A8F98", marginBottom: 5 }}>{side.body}</div>
                              <div style={{ color: "#5B6470", marginBottom: 6 }}>∵ {side.why}</div>
                              <div
                                style={{
                                  fontFamily: mono,
                                  fontSize: 11.5,
                                  fontWeight: 700,
                                  color: side.positive ? "#EDE7D9" : "#B85C5C",
                                }}
                              >
                                ⇒ {side.result}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {it.note && (
              <div style={{ marginTop: 6, color: "#8A8F98", fontSize: 12, lineHeight: 1.7, fontWeight: 400 }}>
                {it.note}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}


const MNEMONIC_BG = "#2F6B52";

/** 앞글자에 하이라이트를 준다 (암기용 두문자) */
function Mn({ children }) {
  const s = String(children);
  return (
    <>
      <span
        style={{
          background: MNEMONIC_BG,
          color: "#FFFFFF",
          borderRadius: 3,
          padding: "0 3px",
          fontWeight: 700,
        }}
      >
        {s.charAt(0)}
      </span>
      {s.slice(1)}
    </>
  );
}


/* ===================================================
   찾기 기능
   - ChapterSearch : 챕터 소분류 화면에서 챕터 전체를 검색 → 결과를 누르면 그 화면으로 이동
   - FindScope     : 내용 화면 안에서 찾기 (Ctrl+F 처럼 표시 · ▲▼ 이동)
   - data-find-skip 이 붙은 곳(브레드크럼, 화면 위 작은 제목)과 버튼 · 메모 입력칸은 검색하지 않는다
=================================================== */
const FIND_BLOCK_TAGS = new Set([
  "DIV", "P", "LI", "UL", "OL", "TD", "TH", "TR", "TABLE", "H1", "H2", "H3", "H4", "H5", "H6", "SECTION", "text", "tspan",
]);
const FIND_SKIP_TAGS = new Set(["TEXTAREA", "BUTTON", "INPUT", "SCRIPT", "STYLE", "defs"]);

/** root 안의 글자를 이어 붙인 문자열과, 글자 위치 → 텍스트 노드 대응표 */
function collectFindText(root) {
  const nodes = [];
  let text = "";
  let prevBlock = null;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      if (!n.nodeValue) return NodeFilter.FILTER_REJECT;
      for (let el = n.parentElement; el && el !== root; el = el.parentElement) {
        if (FIND_SKIP_TAGS.has(el.tagName) || el.hasAttribute("data-find-skip")) return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    let block = n.parentElement;
    while (block && block !== root && !FIND_BLOCK_TAGS.has(block.tagName)) block = block.parentElement;
    if (text && block !== prevBlock) text += " "; // 다른 칸·줄의 글자끼리 붙어서 검색되지 않게
    nodes.push({ node: n, start: text.length });
    text += n.nodeValue;
    prevBlock = block;
  }
  return { text, nodes };
}

function normFind(q) {
  return (q || "").trim().toLowerCase();
}

function findAll(text, q) {
  const out = [];
  if (!q) return out;
  const lower = text.toLowerCase();
  let p = lower.indexOf(q);
  while (p !== -1 && out.length < 999) {
    out.push(p);
    p = lower.indexOf(q, p + q.length);
  }
  return out;
}

function locateFind(nodes, pos, isEnd) {
  for (let i = 0; i < nodes.length; i++) {
    const { node, start } = nodes[i];
    const len = node.nodeValue.length;
    if (isEnd ? pos <= start + len : pos < start + len) {
      return { node, offset: Math.max(0, Math.min(len, pos - start)) };
    }
  }
  const last = nodes[nodes.length - 1];
  return { node: last.node, offset: last.node.nodeValue.length };
}

/** 렌더링 중 에러가 나는 화면이 있어도 검색 전체가 멈추지 않게 */
class FindErrorBoundary extends React.Component {
  constructor(p) {
    super(p);
    this.state = { err: false };
  }
  static getDerivedStateFromError() {
    return { err: true };
  }
  render() {
    return this.state.err ? null : this.props.children;
  }
}

const FIND_TEXT_CACHE = new Map(); // 내용 컴포넌트 → 화면 글자

const findMark = { background: "rgba(230, 200, 70, 0.38)", color: "#EDE7D9", borderRadius: 2, padding: "0 1px" };

/**
 * 챕터 전체 검색
 * entries : [{ key, label, Frame }]  (label = "소분류 › 소분류")
 * onOpen(entry, query, index) : 결과를 눌렀을 때 (index = 그 화면에서 몇 번째 일치)
 */
function ChapterSearch({ entries, accent, initialQuery = "", onQueryChange, onOpen, placeholder = "이 과목 전체에서 찾기" }) {
  const ACCENT = accent || "#8A8F98";
  const [q, setQ] = useState(initialQuery);
  const [dq, setDq] = useState(normFind(initialQuery));
  const [, setTick] = useState(0);
  const hiddenRef = useRef(null);

  useEffect(() => {
    if (onQueryChange) onQueryChange(q);
    const t = setTimeout(() => setDq(normFind(q)), 200);
    return () => clearTimeout(t);
  }, [q]);

  // 아직 글자를 모으지 않은 화면은 보이지 않게 한 번 그려서 글자만 모은다
  const missingAll = dq ? entries.filter((e) => !FIND_TEXT_CACHE.has(e.Frame)) : [];
  const missing = missingAll.slice(0, 8); // 화면이 많으면 8개씩 나눠서 (멈춤 방지)
  useLayoutEffect(() => {
    if (!missing.length || !hiddenRef.current) return;
    hiddenRef.current.querySelectorAll("[data-find-i]").forEach((el) => {
      const e = missing[Number(el.getAttribute("data-find-i"))];
      if (e) FIND_TEXT_CACHE.set(e.Frame, collectFindText(el).text);
    });
    const t = setTimeout(() => setTick((x) => x + 1), 0);
    return () => clearTimeout(t);
  });

  const results = [];
  let total = 0;
  if (dq) {
    entries.forEach((e) => {
      const t = FIND_TEXT_CACHE.get(e.Frame);
      if (t == null) return;
      const idx = findAll(t, dq);
      if (idx.length) {
        results.push({ e, t, idx });
        total += idx.length;
      }
    });
  }

  const snippet = (t, i) => {
    const a = Math.max(0, i - 28);
    const b = Math.min(t.length, i + dq.length + 40);
    return (
      <>
        {a > 0 && "…"}
        {t.slice(a, i)}
        <span style={findMark}>{t.slice(i, i + dq.length)}</span>
        {t.slice(i + dq.length, b)}
        {b < t.length && "…"}
      </>
    );
  };

  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ position: "relative" }}>
        <span
          style={{
            position: "absolute",
            left: 11,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#5B6470",
            fontSize: 13,
            pointerEvents: "none",
          }}
        >
          🔍
        </span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
          style={{
            ...noteInput,
            fontSize: 16,
            padding: "10px 12px 10px 34px",
            borderColor: q ? ACCENT : "#2A3038",
          }}
        />
      </div>

      {dq && (
        <div style={{ marginTop: 10 }}>
          <div style={{ fontFamily: mono, fontSize: 11.5, color: "#8A8F98", marginBottom: 8 }}>
            {missing.length
              ? `찾는 중… ${entries.length - missingAll.length}/${entries.length}`
              : results.length
              ? `${results.length}개 화면 · ${total}곳`
              : "찾는 내용이 없습니다"}
          </div>
          {results.map(({ e, t, idx }) => (
            <div key={e.key} style={{ ...box, marginBottom: 8, borderLeft: `3px solid ${ACCENT}` }}>
              <button
                onClick={() => onOpen(e, dq, 0)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  cursor: "pointer",
                  background: "transparent",
                  border: "none",
                  padding: "10px 12px 4px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ fontFamily: serif, fontSize: 14, fontWeight: 700, color: "#EDE7D9", flex: 1 }}>
                  {e.label}
                </span>
                <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, flexShrink: 0 }}>{idx.length}곳 ›</span>
              </button>
              <div style={{ padding: "0 4px 6px" }}>
                {idx.slice(0, 3).map((i, k) => (
                  <button
                    key={k}
                    onClick={() => onOpen(e, dq, k)}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      cursor: "pointer",
                      background: "transparent",
                      border: "none",
                      borderTop: "1px solid #22282F",
                      padding: "7px 8px",
                      fontSize: 12.5,
                      lineHeight: 1.7,
                      color: "#8A8F98",
                    }}
                  >
                    {snippet(t, i)}
                  </button>
                ))}
                {idx.length > 3 && (
                  <div style={{ fontFamily: mono, fontSize: 11, color: "#5B6470", padding: "2px 8px 4px" }}>
                    + {idx.length - 3}곳 더 (화면에서 ▼로 이동)
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {missing.length > 0 && (
        <div ref={hiddenRef} aria-hidden="true" style={{ display: "none" }}>
          {missing.map((e, i) => (
            <div key={e.key} data-find-i={i}>
              <FindErrorBoundary>
                <e.Frame crumbItems={[]} />
              </FindErrorBoundary>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * 챕터 안에서 찾기 — 챕터에 들어가면(소분류 목록 화면) 오른쪽 아래 돋보기
 * 누르면 아래에서 찾기 창이 열리고, 이 챕터의 내용 화면 전체에서 찾는다
 */
function ChapterFindButton({ entries, accent, onOpen, initialQuery = "", onQueryChange }) {
  const ACCENT = accent || "#8A8F98";
  const [open, setOpen] = useState(!!initialQuery);
  return open ? (
    <>
      <div style={{ height: "60vh" }} />
      <div
        data-find-skip=""
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          maxHeight: "60vh",
          overflowY: "auto",
          padding: "12px 12px calc(12px + env(safe-area-inset-bottom))",
          background: "rgba(18, 24, 31, 0.97)",
          borderTop: `1px solid ${ACCENT}`,
          zIndex: 50,
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontFamily: mono, fontSize: 11.5, color: ACCENT }}>이 챕터에서 찾기</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="닫기"
              style={{
                cursor: "pointer",
                background: "transparent",
                border: "1px solid #2A3038",
                borderRadius: 4,
                color: "#C7C2B4",
                fontSize: 13,
                width: 34,
                height: 34,
              }}
            >
              ✕
            </button>
          </div>
          <ChapterSearch
            entries={entries}
            accent={ACCENT}
            initialQuery={initialQuery}
            onQueryChange={onQueryChange}
            onOpen={onOpen}
            placeholder="이 챕터에서 찾기"
          />
        </div>
      </div>
    </>
  ) : (
    <button
      onClick={() => setOpen(true)}
      aria-label="이 챕터에서 찾기"
      style={{
        position: "fixed",
        right: 16,
        bottom: "calc(16px + env(safe-area-inset-bottom))",
        width: 46,
        height: 46,
        borderRadius: "50%",
        cursor: "pointer",
        background: "#171D24",
        border: `1px solid ${ACCENT}`,
        color: "#EDE7D9",
        fontSize: 18,
        zIndex: 50,
        boxShadow: "0 2px 10px rgba(0,0,0,0.4)",
      }}
    >
      🔍
    </button>
  );
}

/**
 * 화면 안에서 찾기 — 내용 화면을 감싼다
 * initialQuery 가 있으면 열리자마자 그 단어를 표시하고 initialIndex 번째로 이동
 */
function FindScope({ children, initialQuery = "", initialIndex = 0, accent }) {
  const ACCENT = accent || "#8A8F98";
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const firstRef = useRef(true);
  const lastQRef = useRef("");
  const wantJumpRef = useRef(false); // 검색어가 바뀌었을 때만 스크롤 (메모 입력 등으로 다시 찾을 땐 그대로)
  const lastCurRef = useRef(-1);
  const [open, setOpen] = useState(!!initialQuery);
  const [q, setQ] = useState(initialQuery);
  const [ranges, setRanges] = useState([]);
  const [cur, setCur] = useState(0);
  const [ver, setVer] = useState(0);
  const canHL = typeof CSS !== "undefined" && CSS.highlights && typeof Highlight !== "undefined";

  // 화면 글자가 바뀌면(빈칸 전환 등) 다시 찾기
  useEffect(() => {
    if (!open || !rootRef.current || typeof MutationObserver === "undefined") return;
    let t;
    const mo = new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => setVer((v) => v + 1), 150);
    });
    mo.observe(rootRef.current, { childList: true, subtree: true, characterData: true });
    return () => {
      clearTimeout(t);
      mo.disconnect();
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setRanges([]);
      return;
    }
    const t = setTimeout(
      () => {
        const qq = normFind(q);
        if (!qq || !rootRef.current) {
          setRanges([]);
          return;
        }
        const { text, nodes } = collectFindText(rootRef.current);
        const rs = findAll(text, qq).map((i) => {
          const a = locateFind(nodes, i, false);
          const b = locateFind(nodes, i + qq.length, true);
          const r = document.createRange();
          r.setStart(a.node, a.offset);
          r.setEnd(b.node, b.offset);
          return r;
        });
        setRanges(rs);
        if (firstRef.current || lastQRef.current !== qq) wantJumpRef.current = true;
        if (firstRef.current) {
          firstRef.current = false;
          setCur(Math.max(0, Math.min(initialIndex, rs.length - 1)));
        } else if (lastQRef.current !== qq) {
          setCur(0); // 검색어가 바뀌면 처음 결과부터
        } else {
          setCur((c) => Math.max(0, Math.min(c, rs.length - 1)));
        }
        lastQRef.current = qq;
      },
      firstRef.current ? 50 : 200
    );
    return () => clearTimeout(t);
  }, [q, open, ver]);

  // 표시 + 현재 결과로 스크롤
  useEffect(() => {
    if (canHL) {
      if (ranges.length) CSS.highlights.set("cpa-find", new Highlight(...ranges));
      else CSS.highlights.delete("cpa-find");
      if (ranges[cur]) CSS.highlights.set("cpa-find-cur", new Highlight(ranges[cur]));
      else CSS.highlights.delete("cpa-find-cur");
    }
    return () => {
      if (canHL) {
        CSS.highlights.delete("cpa-find");
        CSS.highlights.delete("cpa-find-cur");
      }
    };
  }, [ranges, cur]);

  const jumpTo = (i) => {
    const r = ranges[i];
    if (!r) return;
    const el = r.startContainer.parentElement;
    if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
    if (!canHL) {
      try {
        const s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
      } catch (e) {}
    }
  };
  useEffect(() => {
    if (wantJumpRef.current || lastCurRef.current !== cur) jumpTo(cur);
    wantJumpRef.current = false;
    lastCurRef.current = cur;
  }, [ranges, cur]);

  const step = (d) => {
    if (!ranges.length) return;
    setCur((c) => (c + d + ranges.length) % ranges.length);
  };

  const iconBtn = {
    cursor: "pointer",
    background: "transparent",
    border: "1px solid #2A3038",
    borderRadius: 4,
    color: "#C7C2B4",
    fontSize: 13,
    width: 34,
    height: 34,
    flexShrink: 0,
  };

  return (
    <>
      <style>{`::highlight(cpa-find){background-color:rgba(230,200,70,0.38);color:#EDE7D9}::highlight(cpa-find-cur){background-color:#E6A23C;color:#12181F}`}</style>
      <div ref={rootRef}>{children}</div>
      {open && <div style={{ height: 70 }} />}

      {open ? (
        <div
          data-find-skip=""
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            padding: "10px 12px calc(10px + env(safe-area-inset-bottom))",
            background: "rgba(18, 24, 31, 0.96)",
            borderTop: `1px solid ${ACCENT}`,
            zIndex: 50,
          }}
        >
          <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", gap: 6 }}>
            <input
              ref={inputRef}
              type="search"
              value={q}
              autoFocus={!initialQuery}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  step(e.shiftKey ? -1 : 1);
                } else if (e.key === "Escape") setOpen(false);
              }}
              placeholder="이 화면에서 찾기"
              style={{ ...noteInput, flex: 1, minWidth: 0, fontSize: 16, padding: "7px 10px" }}
            />
            <span
              style={{
                fontFamily: mono,
                fontSize: 12,
                color: normFind(q) && !ranges.length ? CRITICAL_COLOR : "#8A8F98",
                minWidth: 48,
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              {normFind(q) ? (ranges.length ? `${cur + 1}/${ranges.length}` : "0/0") : ""}
            </span>
            <button style={iconBtn} onClick={() => step(-1)} aria-label="이전">
              ▲
            </button>
            <button style={iconBtn} onClick={() => step(1)} aria-label="다음">
              ▼
            </button>
            <button style={iconBtn} onClick={() => setOpen(false)} aria-label="닫기">
              ✕
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="이 화면에서 찾기"
          style={{
            position: "fixed",
            right: 16,
            bottom: "calc(16px + env(safe-area-inset-bottom))",
            width: 46,
            height: 46,
            borderRadius: "50%",
            cursor: "pointer",
            background: "#171D24",
            border: `1px solid ${ACCENT}`,
            color: "#EDE7D9",
            fontSize: 18,
            zIndex: 50,
            boxShadow: "0 2px 10px rgba(0,0,0,0.4)",
          }}
        >
          🔍
        </button>
      )}
    </>
  );
}

/* ===================================================
   내보내기
=================================================== */
/* ── 공부 계획표 체크 공유 저장소 (타임테이블 · 경제 계획표가 같이 씀) ── */
const STUDY_KEY = "study-tt-2612";
const _study = { done: {}, loaded: false, subs: new Set() };
function _studyEmit() { _study.subs.forEach((f) => f(_study.done)); }
async function _studyLoad() {
  if (_study.loaded) return;
  _study.loaded = true;
  const ok = typeof window !== "undefined" && window.storage && typeof window.storage.get === "function";
  if (!ok) return;
  let d = {};
  try { const r = await window.storage.get(STUDY_KEY, false); if (r && r.value) d = JSON.parse(r.value); } catch (e) {}
  try { // 예전 경제 계획표 체크 합치기 (날짜 → 날짜|13:15)
    const r2 = await window.storage.get("econ-plan-2612", false);
    if (r2 && r2.value) { const o = JSON.parse(r2.value); Object.keys(o).forEach((iso) => { if (o[iso] && !(`${iso}|13:15` in d)) d[`${iso}|13:15`] = true; }); }
  } catch (e) {}
  _study.done = { ..._study.done, ...d };
  _studyEmit();
}
function useStudyDone() {
  const [done, setDone] = useState(_study.done);
  useEffect(() => {
    _study.subs.add(setDone);
    setDone(_study.done);
    _studyLoad();
    return () => _study.subs.delete(setDone);
  }, []);
  const toggle = (k) => {
    _study.done = { ..._study.done, [k]: !_study.done[k] };
    _studyEmit();
    const ok = typeof window !== "undefined" && window.storage && typeof window.storage.set === "function";
    if (ok) window.storage.set(STUDY_KEY, JSON.stringify(_study.done), false).catch(() => {});
  };
  return [done, toggle];
}

export {
  useStudyDone,
  SUBJECTS,
  SUBJECT_COLOR,
  CATEGORY_SUBJECT,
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
  miniTh,
  miniTd,
  miniTdLabel,
  frameHeadStyle,
  noteInput,
  Breadcrumb,
  BlankContext,
  M,
  K,
  CRITICAL_COLOR,
  CONNECTOR_COLOR,
  VK,
  Ex,
  BLUE_COLOR,
  BK,
  W,
  U,
  OX,
  OXCase,
  Hl,
  HL_GREEN,
  HL_BLUE,
  HL_YELLOW,
  HL_PINK,
  UL_GREEN,
  UL_BLUE,
  UL_RED,
  UL_BLACK,
  Star,
  FrameBox,
  ContentBox,
  NotesSection,
  FrameHeader,
  SubjectScreen,
  hasFrameBox,
  SubsectionScreen,
  ComingSoonScreen,
  BulletList,
  CaseTimeline,
  CIRCLED,
  CaseList,
  MNEMONIC_BG,
  Mn,
  ChapterSearch,
  ChapterFindButton,
  FindScope,
};
