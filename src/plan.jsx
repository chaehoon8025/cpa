import React, { useState, useEffect } from "react";
import { SUBJECT_COLOR, mono, serif } from "./common.jsx";
import { ECON_PLAN } from "./econ.jsx";

/* ===================================================
   전과목 공부 타임테이블 (2026-12-26 ~ 2027-01-20, 12/28 제외)
   06:30 ~ 22:00 · 원가관리회계 제외(앱 챕터 준비 전)
   배분 : 회계(재무) 2.5h · 세법 2.5h · 경제 2h · 경영(재무관리/일반) 2h · 기업법 2h + 저녁 순환 1h
=================================================== */
const C = {
  재무회계: SUBJECT_COLOR["재무회계"] || "#1F5C4F",
  세무회계: SUBJECT_COLOR["세무회계"] || "#8A5A2B",
  경제학: SUBJECT_COLOR["경제학"] || "#5E7A2E",
  재무관리: SUBJECT_COLOR["재무관리"] || "#6B4A8A",
  경영학: SUBJECT_COLOR["경영학"] || "#3D4F66",
  상법: SUBJECT_COLOR["상법"] || "#8A3F55",
  외부감사법: SUBJECT_COLOR["외부감사법"] || "#7A4A6E",
  공인회계사법: SUBJECT_COLOR["공인회계사법"] || "#5C4A7A",
  기타: "#5B6470",
};

// 요일(0=일 … 6=토)별 15:30 슬롯 · 20:45 슬롯
const AFTERNOON = { 0: "경영학", 1: "재무관리", 2: "재무관리", 3: "경영학", 4: "재무관리", 5: "재무관리", 6: "재무관리" };
const EVENING = {
  0: ["전과목", "앱 퀴즈 전과목 돌리기 (틀린 것만 다시)"],
  1: ["외부감사법", "외감법 조항 회독"],
  2: ["공인회계사법", "공회법 조항 회독"],
  3: ["외부감사법", "외감법 조항 회독"],
  4: ["재무관리", "재무관리 공식 모음(CH.0) · 영어 뜻"],
  5: ["공인회계사법", "공회법 조항 회독"],
  6: ["세무회계", "세법 암기 틀 · 숫자 회독"],
};

// 날짜별 범위 (회계 fa · 세법 tx · 상법 law · 재무관리 fin · 경영 biz · 외감 aud · 공회 cpa)
const DAY_PLAN = {"2026-12-26":{"fa":"중급1 개념체계 · 중급2 이익측정","tx":"법인1 총설 · 법인2 세무조정·소득처분","law":"총칙1 서론 · 총칙2 상인·상행위","fin":"CH1 의의 · CH2 화폐의 시간가치 · CH3 피셔의 분리정리"},"2026-12-27":{"fa":"중급3 재무제표 표시 · 중급4 현금·수취채권","tx":"법인3 익금 · 법인4 의제배당·수입배당금","law":"총칙3 상업사용인","biz":"1 경영학의 기초"},"2026-12-29":{"fa":"중급5 재고자산","tx":"법인5 손금 · 법인6 기업업무추진비·기부금","law":"총칙4 상호·상업장부·영업소","fin":"CH4 확실성하 가치평가","cpa":"공회법 제2~5조"},"2026-12-30":{"fa":"중급6 유형자산·투자부동산","tx":"법인7 감가상각비","law":"총칙5 상업등기","biz":"2 경영이론의 역사","aud":"외감법 제1~11조"},"2026-12-31":{"fa":"중급7 차입원가 · 중급8 무형자산","tx":"법인8 지급이자 · 법인9 손익귀속시기","law":"총칙6 영업양도","fin":"CH5 자본예산기법"},"2027-01-01":{"fa":"중급9 금융부채·사채","tx":"법인10 자산 취득·평가 · 법인11 퇴직급여충당금","law":"회사1 총설","fin":"CH6 위험과 평균-분산 · CH7 포트폴리오 선택","cpa":"공회법 제6~7조"},"2027-01-02":{"fa":"중급10 충당부채·종업원급여","tx":"법인12 대손충당금 · 법인13 일시상각충당금·준비금","law":"주식회사 설립","fin":"CH8 CAPM"},"2027-01-03":{"fa":"중급11 자본","tx":"법인14 부당행위계산부인 · 법인15 과세표준·세액","law":"주식회사 주주·주식(종류주식)","biz":"3 개인과 동기부여"},"2027-01-04":{"fa":"복습: 중급1 개념체계 ~ 중급11 자본","tx":"복습: 법인1 총설 ~ 법인15 과세표준·세액","law":"복습: 총칙1 서론 ~ 주식회사 주주·주식(종류주식)","fin":"복습: CH1 의의 ~ CH8 CAPM","biz":"복습: 1 경영학의 기초 ~ 3 개인과 동기부여"},"2027-01-05":{"fa":"중급12 수익인식","tx":"법인16 신고·납부 · 법인17 기업구조개편","law":"주식회사 주권·주식양도","fin":"CH9 APT · CH10 효율적 시장·자본조달","cpa":"공회법 제21~22조"},"2027-01-06":{"fa":"중급13 금융자산","tx":"법인18 연결납세 · 소득1 총설 · 소득2 이자·배당","law":"주식회사 주주총회","biz":"4 집단과 리더십","aud":"외감법 제12~21조"},"2027-01-07":{"fa":"중급14 복합금융상품","tx":"소득3 사업소득","law":"주식회사 이사·이사회·대표이사","fin":"CH11 자본구조 기초 · CH12 MM~자본조달순위"},"2027-01-08":{"fa":"중급15 주식기준보상 · 중급16 주당이익","tx":"소득4 근로·연금·기타 · 소득5 소득금액 계산특례","law":"주식회사 감사·감사위원회","fin":"교재8 자본조달 고려 투자결정·경영성과 분석","cpa":"공회법 제28조"},"2027-01-09":{"fa":"중급17 리스","tx":"소득6 종합소득 과세표준 · 소득7 종합소득세액","law":"주식회사 신주발행","fin":"교재9 배당정책 · 교재10 합병"},"2027-01-10":{"fa":"중급18 법인세회계","tx":"소득8 퇴직소득 · 소득9 양도소득","law":"주식회사 회계·자본금감소","biz":"5 조직구조와 설계"},"2027-01-11":{"fa":"복습: 중급12 수익인식 ~ 중급18 법인세회계","tx":"복습: 법인16 신고·납부 ~ 소득9 양도소득","law":"복습: 주식회사 주권·주식양도 ~ 주식회사 회계·자본금감소","fin":"복습: CH9 APT ~ 교재10 합병","biz":"복습: 4 집단과 리더십 ~ 5 조직구조와 설계"},"2027-01-12":{"fa":"중급19 회계변경·오류수정","tx":"소득10 신고·납부 · 소득11 동업기업 · 소득12 비거주자·외국법인","law":"주식회사 사채","fin":"교재11 옵션계약","cpa":"공회법 제33~37-2조"},"2027-01-13":{"fa":"중급20 현금흐름표 · 중급21 기타사항","tx":"부가1 총설 · 부가2 과세거래","law":"주식회사 해산·청산","biz":"6 직무와 인력 관리 · 7 평가와 보상","aud":"외감법 제22~35조"},"2027-01-14":{"fa":"고급1 환율·파생상품","tx":"부가3 영세율·면세 · 부가4 세금계산서","law":"회사3 그 밖의 회사","fin":"교재12 선물계약"},"2027-01-15":{"fa":"고급2 관계기업·공동기업","tx":"부가5 과세표준·매출세액","law":"회사4 기업구조조정(합병·분할)","fin":"교재13 채권·채권파생상품","cpa":"공회법 제40-2조"},"2027-01-16":{"fa":"고급3 사업결합·합병","tx":"부가6 매입세액·납부세액 · 부가7 겸영사업자","law":"상행위 총론","fin":"교재14 국제재무관리·기타"},"2027-01-17":{"fa":"고급4 연결회계","tx":"부가8 신고·납부 · 부가9 간이과세","law":"상행위 각론","biz":"8 경영전략·국제경영"},"2027-01-18":{"fa":"복습: 중급19 회계변경·오류수정 ~ 고급4 연결회계","tx":"복습: 소득10 신고·납부 ~ 부가9 간이과세","law":"복습: 주식회사 사채 ~ 상행위 각론","fin":"복습: 교재11 옵션계약 ~ 교재14 국제재무관리·기타","biz":"복습: 6 직무와 인력 관리 ~ 8 경영전략·국제경영"},"2027-01-19":{"fa":"최종: 전 범위 ★ · 오답 1회차","tx":"최종: 전 범위 ★ · 오답 1회차","law":"최종: 전 범위 ★ · 오답 1회차","fin":"최종: 전 범위 ★ · 오답 1회차","biz":"최종: 전 범위 ★ · 오답 1회차"},"2027-01-20":{"fa":"최종: 오답 2회차 · 앱 퀴즈","tx":"최종: 오답 2회차 · 앱 퀴즈","law":"최종: 오답 2회차 · 앱 퀴즈","fin":"최종: 오답 2회차 · 앱 퀴즈","biz":"최종: 오답 2회차 · 앱 퀴즈"}};

const dayList = (() => {
  const out = [];
  const d = new Date(2026, 11, 26);
  const end = new Date(2027, 0, 20);
  while (d <= end) {
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (iso !== "2026-12-28") out.push({ iso, dow: d.getDay() });
    d.setDate(d.getDate() + 1);
  }
  return out;
})();

const econOf = (iso) => {
  const r = ECON_PLAN.find((x) => x[0] === iso);
  if (!r) return "경제학";
  return /^\d+$/.test(r[3]) ? `${r[2]} (${r[3]}문제)` : r[2];
};

function blocksFor(iso, dow) {
  const P = DAY_PLAN[iso] || {};
  const review = ["2027-01-04", "2027-01-11", "2027-01-18"].includes(iso);
  const final = iso === "2027-01-19" || iso === "2027-01-20";
  const aft = AFTERNOON[dow];
  let eve = EVENING[dow];
  if (P.aud) eve = ["외부감사법", P.aud];
  else if (P.cpa) eve = ["공인회계사법", P.cpa];
  if (review || final) eve = ["전과목", final ? "앱 퀴즈 전과목 — 틀린 것만" : "앱 퀴즈 전과목 (이번 주 범위)"];
  const aftTxt = review || final
    ? `재무관리 ${P.fin || ""}${review ? " / 경영 " + (P.biz || "") : ""}`
    : aft === "재무관리" ? `재무관리 ${P.fin || ""}` : `경영학 ${P.biz || ""}`;
  return [
    { t: "06:30", e: "07:00", s: "기타", txt: "기상 · 전날 ★ / 오답 훑기", rest: true },
    { t: "07:00", e: "09:30", s: "재무회계", txt: `재무회계 ${P.fa || ""}` },
    { t: "09:30", e: "09:45", s: "기타", txt: "휴식", rest: true },
    { t: "09:45", e: "12:15", s: "세무회계", txt: `세법 ${P.tx || ""}` },
    { t: "12:15", e: "13:15", s: "기타", txt: "점심", rest: true },
    { t: "13:15", e: "15:15", s: "경제학", txt: `경제학 ${econOf(iso)}` },
    { t: "15:15", e: "15:30", s: "기타", txt: "휴식", rest: true },
    { t: "15:30", e: "17:30", s: review || final ? "재무관리" : aft, txt: aftTxt },
    { t: "17:30", e: "18:30", s: "기타", txt: "저녁", rest: true },
    { t: "18:30", e: "20:30", s: "상법", txt: `상법 ${P.law || ""}` },
    { t: "20:30", e: "20:45", s: "기타", txt: "휴식", rest: true },
    { t: "20:45", e: "21:40", s: eve[0] === "전과목" ? "기타" : eve[0], txt: eve[1] },
    { t: "21:40", e: "22:00", s: "기타", txt: "하루 정리 · ★ 표시 · 내일 범위 확인", rest: true },
  ];
}

const DOW = "일월화수목금토";

const toMin = (hm) => +hm.slice(0, 2) * 60 + +hm.slice(3);

export function StudyTimetable({ defaultOpen = false } = {}) {
  const KEY = "study-tt-2612";
  const [open, setOpen] = useState(defaultOpen);
  const [done, setDone] = useState({});
  const [now, setNow] = useState(new Date());
  const ok = typeof window !== "undefined" && window.storage && typeof window.storage.get === "function";
  useEffect(() => {
    if (ok)
      (async () => {
        try {
          const r = await window.storage.get(KEY, false);
          if (r && r.value) setDone(JSON.parse(r.value));
        } catch (e) {}
      })();
    const id = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(id);
  }, []);
  const toggle = (k) => {
    const next = { ...done, [k]: !done[k] };
    setDone(next);
    if (ok) window.storage.set(KEY, JSON.stringify(next), false).catch(() => {});
  };
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const today = dayList.find((d) => d.iso === todayIso);
  const show = today || dayList.find((d) => d.iso > todayIso) || dayList[dayList.length - 1];
  const blocks = blocksFor(show.iso, show.dow);
  const isToday = show.iso === todayIso;
  const studyCols = [1, 3, 5, 7, 9, 11];
  const th = { padding: "6px 6px", fontSize: 11.5, color: "#8A8F98", fontWeight: 600, borderBottom: "1px solid #3A4048", textAlign: "left", whiteSpace: "nowrap" };
  const td = { padding: "6px 6px", fontSize: 12, color: "#C7C2B4", borderBottom: "1px solid #22282F", verticalAlign: "top" };

  return (
    <section style={{ border: "1px solid #2A3038", borderRadius: 4, background: "#151B22", padding: "14px 16px", marginBottom: 28 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
        <span style={{ fontFamily: serif, fontSize: 19, fontWeight: 700, color: "#EDE7D9" }}>공부 타임테이블</span>
        <span style={{ fontSize: 12, color: "#8A8F98" }}>12/26 ~ 1/20 (12/28 제외) · 06:30 ~ 22:00 · 원가 제외 · 완료 {Object.values(done).filter(Boolean).length}/{dayList.length * 6}</span>
      </div>
      <div style={{ fontSize: 13, color: "#EDE7D9", marginBottom: 8, fontWeight: 700 }}>
        {isToday ? "오늘" : "시작일"} {show.iso.slice(5).replace("-", "/")} ({DOW[show.dow]})
      </div>
      <div style={{ display: "grid", gap: 4 }}>
        {blocks.map((b, i) => {
          const cur = isToday && nowMin >= toMin(b.t) && nowMin < toMin(b.e);
          const k = `${show.iso}|${b.t}`;
          const col = C[b.s] || C.기타;
          return (
            <div
              key={i}
              style={{
                display: "flex", alignItems: "center", gap: 10, padding: b.rest ? "3px 10px" : "7px 10px", borderRadius: 4,
                background: cur ? "rgba(224,160,80,0.14)" : b.rest ? "transparent" : "#1A2028",
                borderLeft: `4px solid ${b.rest ? "transparent" : col}`, outline: cur ? "1px solid #E0A050" : "none",
                opacity: done[k] ? 0.45 : 1,
              }}
            >
              <span style={{ fontFamily: mono, fontSize: 12, color: cur ? "#E0A050" : "#8A8F98", width: 92, flexShrink: 0 }}>{b.t}–{b.e}</span>
              <span style={{ fontSize: b.rest ? 12 : 13.5, color: b.rest ? "#5B6470" : "#EDE7D9", flex: 1, textDecoration: done[k] ? "line-through" : "none" }}>{b.txt}</span>
              {!b.rest && <input type="checkbox" checked={!!done[k]} onChange={() => toggle(k)} style={{ cursor: "pointer" }} />}
            </div>
          );
        })}
      </div>

      <button
        onClick={() => setOpen((v) => !v)}
        style={{ marginTop: 12, cursor: "pointer", background: "transparent", border: "1px solid #2A3038", borderRadius: 4, color: "#C7C2B4", fontSize: 12.5, padding: "7px 12px" }}
      >
        {open ? "▾ 전체 일정 접기" : "▸ 전체 일정 보기 (25일)"}
      </button>
      {open && (
        <div style={{ overflowX: "auto", marginTop: 10 }}>
          <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 1100 }}>
            <thead>
              <tr>
                <th style={th}>날짜</th>
                <th style={th}>07:00 회계</th>
                <th style={th}>09:45 세법</th>
                <th style={th}>13:15 경제</th>
                <th style={th}>15:30 재무관리/경영</th>
                <th style={th}>18:30 상법</th>
                <th style={th}>20:45 순환</th>
              </tr>
            </thead>
            <tbody>
              {dayList.map((d) => {
                const bl = blocksFor(d.iso, d.dow);
                const rev = ["2027-01-04", "2027-01-11", "2027-01-18", "2027-01-19", "2027-01-20"].includes(d.iso);
                return (
                  <tr key={d.iso} style={{ background: d.iso === todayIso ? "rgba(224,160,80,0.10)" : "transparent" }}>
                    <td style={{ ...td, fontFamily: mono, whiteSpace: "nowrap", color: d.iso === todayIso ? "#E0A050" : rev ? "#E0A050" : "#8A8F98" }}>
                      {d.iso.slice(5).replace("-", "/")} {DOW[d.dow]}
                      <div style={{ fontSize: 10.5, marginTop: 3, color: studyCols.every((ci) => done[`${d.iso}|${bl[ci].t}`]) ? "#8DB255" : "#5B6470" }}>
                        {studyCols.filter((ci) => done[`${d.iso}|${bl[ci].t}`]).length}/{studyCols.length}
                      </div>
                    </td>
                    {studyCols.map((ci) => {
                      const b = bl[ci];
                      const k = `${d.iso}|${b.t}`;
                      const short = b.txt.replace(/^(재무회계|세법|경제학|상법|재무관리|경영학) /, "");
                      return (
                        <td key={ci} onClick={() => toggle(k)} style={{ ...td, cursor: "pointer", background: done[k] ? "rgba(120,160,110,0.08)" : "transparent" }}>
                          <label style={{ display: "flex", gap: 6, alignItems: "flex-start", cursor: "pointer" }} onClick={(e) => e.stopPropagation()}>
                            <input type="checkbox" checked={!!done[k]} onChange={() => toggle(k)} style={{ marginTop: 2, flexShrink: 0, accentColor: C[b.s] || C.기타, cursor: "pointer" }} />
                            <span style={{ color: done[k] ? "#5B6470" : rev && ci !== 5 ? "#E0A050" : "#C7C2B4", textDecoration: done[k] ? "line-through" : "none" }}>{short}</span>
                          </label>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div style={{ fontSize: 12, color: "#8A8F98", lineHeight: 1.8, marginTop: 10 }}>
            · 배분 = 배점 순 : 회계학(재무) 2.5h · 세법 2.5h · 경제 2h · 경영학(재무관리 주 5회 / 일반경영 주 2회) 2h · 상법 2h · 저녁 순환 1h(외감 · 공회 · 공식 · 세법 숫자 · 앱 퀴즈)
            <br />· 월요일(1/4 · 1/11 · 1/18)은 전과목 주간 복습, 1/19 · 1/20은 최종 복습 · 경제 범위는 경제학 계획표와 같음
            <br />· 원가관리회계는 앱 챕터가 들어가면 추가 예정
          </div>
        </div>
      )}
    </section>
  );
}
