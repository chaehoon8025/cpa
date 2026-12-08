import React, { useState, useEffect } from "react";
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
  M,
  K,
  CRITICAL_COLOR,
  CONNECTOR_COLOR,
  VK,
  BLUE_COLOR,
  BK,
  W,
  Ex,
  FrameBox,
  BlankContext,
  hasFrameBox,
  ContentBox,
  NotesSection,
  FrameHeader,
  MNEMONIC_BG,
  Mn,
} from "./common.jsx";
/* 개정사항이 있는 챕터 — 챕터 목록에서 제목 옆에 빨간 배지가 붙는다
   "카테고리-챕터번호" 형식. 개정 반영이 끝나면 여기서 지우면 됨 */
const FA_REVISED = {
  "중급재무회계-3": true,
};

const FINANCIAL_ACCOUNTING_CATEGORIES = {
  중급재무회계: [
    "재무보고를 위한 개념체계",
    "이익측정과 측정기준",
    "재무제표 표시와 공시",
    "현금과 수취채권",
    "재고자산과 농림어업자산",
    "유형자산과 투자부동산",
    "차입원가와 자본화",
    "무형자산과 기타자산",
    "금융부채와 사채",
    "충당부채와 종업원급여",
    "자본",
    "수익인식",
    "투자목적 금융자산",
    "복합금융상품",
    "주식기준보상",
    "주당이익",
    "리스",
    "법인세회계",
    "회계변경과 오류수정",
    "현금흐름표",
    "재무회계의 기타사항",
  ],
  고급재무회계: [
    "환율변동회계와 파생상품회계",
    "관계기업과 공동기업투자",
    "사업결합과 합병회계",
    "연결회계",
  ],
};

// 챕터에 직접 연결된 틀 (소분류가 없는 경우)

function FinancialChapterScreen({ onHome, onOpen, search, quiz = {}, onQuiz, QuizButton }) {
  const [tab, setTab] = useState("중급재무회계");
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const chapters = FINANCIAL_ACCOUNTING_CATEGORIES[tab];

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={[{ label: "홈", onClick: onHome }, { label: "재무회계" }]} />
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 8 }}>
            ACCT 101 · 재무회계
          </div>
          <h1 style={{ fontFamily: serif, fontSize: 30, fontWeight: 700, margin: 0 }}>챕터를 선택하세요</h1>
          <div style={divider} />
        </div>

        {search}

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {Object.keys(FINANCIAL_ACCOUNTING_CATEGORIES).map((t) => {
            const active = t === tab;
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
                <span style={{ marginLeft: 6, opacity: 0.7 }}>{FINANCIAL_ACCOUNTING_CATEGORIES[t].length}</span>
              </button>
            );
          })}
        </div>

        <div style={{ border: "1px solid #2A3038", borderRadius: 4, overflow: "hidden" }}>
          {chapters.map((title, idx) => {
            const num = idx + 1;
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
                  borderTop: idx === 0 ? "none" : "1px solid #22282F",
                  borderLeft: `4px solid ${has ? ACCENT : "transparent"}`,
                }}
              >
                <span style={{ fontFamily: mono, fontSize: 13, color: has ? ACCENT : "#5B6470", width: 24, flexShrink: 0 }}>
                  {String(num).padStart(2, "0")}
                </span>
                <span
                  style={{
                    fontSize: 14,
                    color: "#C7C2B4",
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    flexWrap: "wrap",
                  }}
                >
                  {title}
                  {FA_REVISED[`${tab}-${num}`] && (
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
                      개정사항
                    </span>
                  )}
                </span>
                {has && (
                  <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT }}>
                    {hasFrameBox(FA_SUBSECTIONS[`${tab}-${num}`]) ? "틀 있음" : "내용 있음"}
                  </span>
                )}
              </button>
              {quiz[`${tab}-${num}`] && QuizButton && <QuizButton accent={ACCENT} count={quiz[`${tab}-${num}`].Q.length} onClick={() => onQuiz({ category: tab, num, title })} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ===================================================
   화면 2-c: 경제학 챕터 목록 (미시경제/거시경제 탭 + Part별 그룹)
=================================================== */

const FA_FRAMEWORK_QUALITY = {
  근본: [
    { key: "목", label: "목적적합성", subs: ["예측가치", "확인가치", "중요성"] },
    { key: "표", label: "표현충실성", subs: ["완전한 서술", "중립적 서술", "오류없는 서술"] },
  ],
  보강: ["비교가능성", "검증가능성", "적시성", "이해가능성"],
};

function FaGeneralContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const stageChip = (text) => (
    <span
      style={{
        display: "inline-block",
        background: MNEMONIC_BG,
        color: "#FFFFFF",
        borderRadius: 3,
        padding: "2px 8px",
        fontSize: 11,
        fontWeight: 700,
        marginBottom: 8,
      }}
    >
      {text}
    </span>
  );
  const panel = {
    border: "1px solid #2A3038",
    borderRadius: 4,
    padding: "14px 14px",
    background: "#12181F",
  };
  const panelTitle = {
    fontFamily: serif,
    fontSize: 13.5,
    fontWeight: 700,
    color: "#EDE7D9",
    textAlign: "center",
    paddingBottom: 8,
    marginBottom: 12,
    borderBottom: `1px solid ${ACCENT}`,
  };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.01 재무보고를 위한 개념체계" title="재무회계 일반론" />

        {/* 1. 개념체계의 의의 */}
        <ContentBox accent={ACCENT} label="1. 개념체계의 의의">
          <div style={{ fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 }}>
            <div>
              <span style={{ color: "#5B6470" }}>① </span>
              개념체계는 회계기준위원회가 일관성 있는 회계기준을 제정 · 개정함에 있어 도움을 주며, 재무제표의
              작성자가 회계기준이 정립되지 않은 새로운 거래에 대하여 회계정책을 개발하는데 준거체계를 제공하는{" "}
              <K>지침으로서의 역할을 수행</K>하는 개념서임
            </div>

            {/* ① 지침으로서의 역할 → ② 개념체계는 (연결 화살표) */}
            <div style={{ position: "relative", height: 26, margin: "2px 0" }}>
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  top: 0,
                  width: 1.5,
                  height: 16,
                  background: CONNECTOR_COLOR,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  top: 14,
                  transform: "translateX(-3.5px)",
                  width: 0,
                  height: 0,
                  borderLeft: "4.5px solid transparent",
                  borderRight: "4.5px solid transparent",
                  borderTop: `6px solid ${CONNECTOR_COLOR}`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 28,
                  top: 2,
                  fontSize: 11,
                  color: CONNECTOR_COLOR,
                }}
              >
                지침으로서의 역할이므로
              </div>
            </div>

            <div>
              <span style={{ color: "#5B6470" }}>② </span>
              개념체계는 국제회계기준이 아니므로, 따라서 개념체계의 어떠한 내용도{" "}
              <K>회계기준이나 회계기준의 요구사항에 우선하지 않음</K>
            </div>
          </div>
        </ContentBox>

        {/* 2. 개념체계의 목적 */}
        <ContentBox accent={ACCENT} label="2. 개념체계의 목적">
          <div style={{ fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 }}>
            <K>재무제표의 작성자</K> : 특정 거래나 다른 사건에 적용할 회계기준이 없거나 회계기준에서 회계정책을
            선택하는 것을 허용하는 경우에 재무제표 작성자가 일관된 회계정책을 개발하는 데 도움을 제공
          </div>
        </ContentBox>

        {/* 3. 개념체계 구조 */}
        <ContentBox accent={ACCENT} label="재무보고를 위한 개념체계">
          {/* 1단계 */}
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            {stageChip("1단계 : Why")}
            <div
              style={{
                ...panel,
                background: "#1A2129",
                fontSize: 12.5,
                color: "#EDE7D9",
                lineHeight: 1.7,
              }}
            >
              현재 및 잠재적 <K>투자자, 대여자 및 기타채권자</K>의 <K>의사결정에 유용한 정보의 제공</K>
            </div>
          </div>

          {/* 2단계 */}
          <div style={{ textAlign: "center", marginBottom: 6 }}>{stageChip("2단계 : How to")}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 16 }}>
            {/* 질적특성 */}
            <div style={{ flex: "1 1 300px", minWidth: 0, ...panel }}>
              <div style={panelTitle}>유용한 재무정보의 질적특성</div>

              <div style={{ fontSize: 11, color: "#8A8F98", marginBottom: 6 }}>근본적 질적특성</div>
              <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                {FA_FRAMEWORK_QUALITY.근본.map((q, i) => (
                  <React.Fragment key={q.key}>
                    <div style={{ flex: 1, textAlign: "center" }}>
                      <div
                        style={{
                          background: "#2A3038",
                          borderRadius: 3,
                          padding: "6px 4px",
                          fontSize: 12.5,
                          color: "#EDE7D9",
                          marginBottom: 8,
                        }}
                      >
                        <K>
                          <Mn>{q.label}</Mn>
                        </K>
                      </div>
                      <div style={{ fontSize: 11.5, color: "#C7C2B4", lineHeight: 1.9 }}>
                        {q.subs.map((s) => (
                          <div key={s}>
                            <K>
                              <Mn>{s}</Mn>
                            </K>
                          </div>
                        ))}
                      </div>
                    </div>
                    {i === 0 && (
                      <div
                        style={{
                          alignSelf: "flex-start",
                          marginTop: 8,
                          color: ACCENT,
                          fontFamily: serif,
                          fontStyle: "italic",
                          fontSize: 12,
                        }}
                      >
                        and
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div style={{ fontSize: 11, color: "#8A8F98", marginBottom: 6 }}>보강적 질적특성</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {FA_FRAMEWORK_QUALITY.보강.map((b) => (
                  <div
                    key={b}
                    style={{
                      flex: "1 1 44%",
                      background: "#1A2129",
                      border: "1px solid #2A3038",
                      borderRadius: 3,
                      padding: "6px 4px",
                      textAlign: "center",
                      fontSize: 12,
                      color: "#EDE7D9",
                    }}
                  >
                    <K>
                      <Mn>{b}</Mn>
                    </K>
                  </div>
                ))}
              </div>
            </div>

            {/* 표시와 공시 */}
            <div style={{ flex: "1 1 300px", minWidth: 0, ...panel }}>
              <div style={panelTitle}>재무제표의 표시와 공시</div>

              <div style={{ display: "flex", gap: 8, marginBottom: 14, fontSize: 11.5, textAlign: "center" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#8A8F98", borderBottom: "1px solid #2A3038", paddingBottom: 4, marginBottom: 6 }}>
                    재무상태표
                  </div>
                  <div style={{ color: "#C7C2B4", lineHeight: 1.9 }}>
                    <K>자산</K>
                    <br />
                    <K>부채</K>
                    <br />
                    <K>자본</K>
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#8A8F98", borderBottom: "1px solid #2A3038", paddingBottom: 4, marginBottom: 6 }}>
                    재무성과표
                  </div>
                  <div style={{ color: "#C7C2B4", lineHeight: 1.9 }}>
                    <K>수익</K>
                    <br />
                    <K>비용</K>
                  </div>
                </div>
                <div style={{ flex: 1.2 }}>
                  <div style={{ color: "#8A8F98", borderBottom: "1px solid #2A3038", paddingBottom: 4, marginBottom: 6 }}>
                    그밖의 재무제표
                  </div>
                  <div style={{ color: "#C7C2B4", lineHeight: 1.9 }}>
                    <K>주주출자와 분배</K>
                    <br />
                    <K>현금유입과 유출</K>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, fontSize: 11.5 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#8A8F98", borderBottom: "1px solid #2A3038", paddingBottom: 4, marginBottom: 6, textAlign: "center" }}>
                    인식요건
                  </div>
                  <div style={{ color: "#C7C2B4", lineHeight: 1.8 }}>
                    재무제표 요소의{" "}
                    <K>
                      <Mn>정의충족</Mn>
                    </K>
                    <br />
                    <K>
                      <Mn>목적적합</Mn>
                    </K>
                    한 정보 제공가능
                    <br />
                    <K>
                      <Mn>표현충실</Mn>
                    </K>
                    한 정보 제공가능
                  </div>
                  <div style={{ color: "#8A8F98", borderBottom: "1px solid #2A3038", padding: "10px 0 4px", marginBottom: 6, textAlign: "center" }}>
                    제거요건
                  </div>
                  <div style={{ color: "#C7C2B4", lineHeight: 1.8 }}>
                    자산의 <K>통제권리 상실</K>
                    <br />
                    부채의 <K>관련의무 소멸</K>
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#8A8F98", borderBottom: "1px solid #2A3038", paddingBottom: 4, marginBottom: 6, textAlign: "center" }}>
                    측정기준
                  </div>
                  <div style={{ color: "#C7C2B4", lineHeight: 1.95 }}>
                    <K>
                      <Mn>역사적원가</Mn>
                    </K>
                    <br />
                    <K>
                      <Mn>현행원가</Mn>
                    </K>
                    <br />
                    <K>
                      <Mn>공정가치</Mn>
                    </K>
                    <br />
                    <K>
                      <Mn>사용가치 및 이행가치</Mn>
                    </K>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 원가제약 */}
          <div
            style={{
              ...panel,
              background: "#1A2129",
              textAlign: "center",
              fontSize: 12.5,
              color: "#EDE7D9",
              marginBottom: 16,
            }}
          >
            원가제약 : <K>재무정보의 원가 &lt; 재무정보의 효익</K>
          </div>

          {/* 3단계 */}
          <div style={{ textAlign: "center", marginBottom: 6 }}>{stageChip("3단계 : 이익의 측정")}</div>
          <div style={panel}>
            <div style={panelTitle}>자본유지개념의 이익</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, fontSize: 11.5, textAlign: "center" }}>
              <div style={{ flex: "1 1 200px" }}>
                <div style={{ color: "#8A8F98", borderBottom: "1px solid #2A3038", paddingBottom: 4, marginBottom: 6 }}>
                  <K>재무자본유지</K>
                </div>
                <div style={{ color: "#C7C2B4", lineHeight: 1.9 }}>
                  <K>명목</K> 재무자본 유지접근법의 이익
                  <br />
                  <K>불변구매력</K> 재무자본 유지접근법의 이익
                </div>
              </div>
              <div style={{ flex: "1 1 200px" }}>
                <div style={{ color: "#8A8F98", borderBottom: "1px solid #2A3038", paddingBottom: 4, marginBottom: 6 }}>
                  <K>실물자본유지</K>
                </div>
                <div style={{ color: "#C7C2B4", lineHeight: 1.9 }}>
                  (<K>명목</K>) 실물자본 유지접근법의 이익
                  <br />
                  <span style={{ textDecoration: "line-through", textDecorationColor: CRITICAL_COLOR }}>
                    <K>불변구매력</K> 실물자본 유지접근법의 이익
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-general" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 일반목적 재무보고의 목적 (중급재무회계 CH.01)
=================================================== */
function FaPurposeContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.95 };
  const num = { color: "#5B6470" };
  const sideTag = {
    display: "inline-block",
    fontFamily: mono,
    fontSize: 10.5,
    color: CONNECTOR_COLOR,
    border: `1px solid ${CONNECTOR_COLOR}`,
    borderRadius: 3,
    padding: "1px 6px",
    marginRight: 6,
    whiteSpace: "nowrap",
  };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.01 재무보고를 위한 개념체계"
          title="일반목적 재무보고의 목적"
        />

        {/* 1. 목적 */}
        <ContentBox accent={ACCENT} label="1. 일반목적 재무보고의 목적">
          <div style={{ ...body, marginBottom: 18 }}>
            <div style={{ color: "#EDE7D9", fontWeight: 700, marginBottom: 6 }}>(1) 일반목적 재무보고의 목적</div>
            현재 및 <K>잠재적</K> 투자자, 대여자 및 그 밖의 채권자가 기업에 자원을 제공하는 것에 대한 의사결정을
            할 때 유용한 보고기업 재무정보를 제공하는 것임
          </div>

          <div style={body}>
            <div style={{ color: "#EDE7D9", fontWeight: 700, marginBottom: 6 }}>(2) 주요정보이용자</div>
            <div style={{ marginBottom: 10 }}>
              <span style={num}>① </span>
              주요정보이용자인 현재 및 잠재적 투자자, 대여자 및 그 밖의 채권자는 그들에게 직접 정보를 제공하도록
              보고기업에 요구할 수 없으며, 필요로 하는 재무정보의 많은 부분을{" "}
              <K>일반목적 재무보고서에 의존</K>해야만 함
            </div>
            <div>
              <span style={num}>② </span>
              보고기업의 <VK>경영진, 감독당국</VK>과 투자자, 대여자 및 그 밖의 채권자가 아닌{" "}
              <VK>일반대중</VK>에게도 <K>일반목적 재무보고가 유용할 수는 있으나</K>, 이들이{" "}
              <VK>일반목적 재무보고의 주요대상은 아님</VK>
            </div>
          </div>

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid #2A3038" }}>
            <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
              (3) 주요정보이용자의 의사결정에 영향을 주는 요인
            </div>

            <div style={{ marginBottom: 12 }}>
              <span
                style={{
                  display: "inline-block",
                  background: MNEMONIC_BG,
                  color: "#FFFFFF",
                  borderRadius: 3,
                  padding: "2px 8px",
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                기업의 현금창출능력
              </span>
            </div>

            <div style={body}>
              <div style={{ marginBottom: 8 }}>
                <span style={num}>① </span>
                주요정보이용자의 의사결정은 그들이 <K>기대하는 수익</K>
                <span style={{ color: "#8A8F98" }}> (예 : 주주의 배당, 채권자의 이자)</span>에 의존
              </div>
              <div>
                <span style={num}>② </span>
                수익에 대한 기대는 기업에 유입될 <K>미래 순현금유입의 금액, 시기 및 불확실성에 대한 전망</K>과
                기업의 경제적자원에 대한 <K>경영진의 수탁책임에 대한 그들의 평가</K>에 달려 있음
              </div>
            </div>

            <div
              style={{
                marginTop: 14,
                paddingTop: 12,
                borderTop: `1px dashed ${CONNECTOR_COLOR}`,
                fontSize: 11.5,
                color: CONNECTOR_COLOR,
              }}
            >
              ↓ 이 내용이 아래 &ldquo;2. 일반목적 재무보고에 포함되어야 하는 정보&rdquo;로 이어짐
            </div>
          </div>
        </ContentBox>

        {/* 2. 포함되어야 하는 정보 */}
        <ContentBox accent={ACCENT} label="2. 일반목적 재무보고에 포함되어야 하는 정보">
          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 10 }}>
            (1) 기업의 경제적 자원과 이에 대한 청구권 및 그 변동에 관한 정보
          </div>

          <div style={body}>
            <div style={{ marginBottom: 10 }}>
              <span style={sideTag}>시점의 정보</span>
              <span style={num}>① </span>
              보고기업의 <K>경제적 자원 및 청구권의 성격 및 금액</K>에 대한 정보는 이용자들이{" "}
              <K>보고기업의 재무적 강점과 약점을 식별</K>하는 데 도움
            </div>

            <div style={{ marginBottom: 10 }}>
              <span style={sideTag}>기간의 정보</span>
              <span style={num}>② </span>
              보고기업의 <K>경제적자원 및 청구권의 변동 중</K> <VK>재무성과에 대한 정보</VK>는 그 기업의
              경제적자원에서 해당 기업이 창출한 수익을 정보이용자가 이해하는 데 도움이 됨. 또한 기업이 창출한
              수익에 대한 정보는 정보이용자들이 기업의 경제적자원에 대한 <K>경영진의 수탁책임을 평가</K>하는 데
              도움
            </div>

            <div style={{ marginBottom: 10 }}>
              <span style={num}>③ </span>
              경제적자원과 청구권 그리고 기간 중 변동에 관한 <VK>발생주의 정보</VK>가 그 기간의 현금 수취와
              지급만을 반영하는 <VK>현금주의 정보보다</VK> 기업의 과거 및 미래{" "}
              <K>성과를 평가하는 데 더 나은 근거를 제공</K>
            </div>

            <div style={{ marginBottom: 10 }}>
              <span style={num}>④ </span>
              <K>현금흐름에 대한 정보도</K> 이용자들이 기업의 미래 순현금유입 창출 능력을 평가하고 기업의
              경제적자원에 대한 <K>경영진의 수탁책임을 평가하는 데에도 도움</K>
            </div>

            <div>
              <span style={num}>⑤ </span>
              기업의 <K>경제적자원 및 청구권</K>은 채무상품이나 <K>지분상품의 발행과 같이</K>{" "}
              <VK>재무성과 외의 사유로도 변동될</VK> 수 있으며, 이러한 유형의 변동에 관한 정보는 보고기업의
              경제적자원 및 청구권이 변동된 이유와 그 변동이 미래 재무성과에 주는 의미를 이용자들이 완전히
              이해하는 데 필요함
            </div>
          </div>
        </ContentBox>

        {/* 3. 한계 */}
        <ContentBox accent={ACCENT} label={<>3. 일반목적 재무보고의 한계<span style={{ fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF", background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginLeft: 6 }}>중요</span></>}>
          <div style={body}>
            <div style={{ marginBottom: 10 }}>
              <span style={num}>① </span>
              일반목적 재무보고서는 정보이용자가 필요로 하는 <K>모든 정보를 제공할 수는 없으며</K>, 이용자들은
              일반 경제적 상황 및 기대, 정치적 사건과 정치 풍토 등과 같은 다른 원천
              <span style={{ color: "#8A8F98" }}> (예 : 뉴스나 언론보도)</span>에서 입수한 관련 정보를 고려할
              필요가 있음
            </div>

            <div style={{ marginBottom: 10 }}>
              <span style={num}>② </span>
              일반목적 재무보고서는 보고기업의 가치를 보여주지 않으며,{" "}
              <K>보고기업의 가치를 추정하는 데 도움이 되는 정보를 제공</K>
            </div>

            <div style={{ marginBottom: 10 }}>
              <span style={num}>③ </span>
              재무보고기준을 제정할 때에는 <K>주요 이용자 최대 다수의 수요를 충족하는 정보를 제공</K>하기 위해
              노력해야 하지만, 공통된 정보 수요에 초점을 맞춘다고 해서 보고기업으로 하여금 주요 이용자의{" "}
              <VK>특정한 일부에게 가장 유용한 추가적인 정보를 포함하지 못하게 하는 것은 아님</VK>
              <span style={{ color: "#8A8F98" }}> (예 : 주당이익 정보)</span>
            </div>

            <div>
              <span style={num}>④ </span>
              재무보고서는 <K>정확한 서술보다는 상당 부분 추정, 판단 및 모형에 근거할 수 있음</K>
              <span style={{ color: "#8A8F98" }}> (예 : 손실충당금과 손실충당부채)</span>
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-purpose" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 유용한 재무정보의 질적특성 (중급재무회계 CH.01)
=================================================== */
function FaQualityContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.95 };
  const num = { color: "#5B6470" };
  const sub = { color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, margin: "14px 0 8px" };
  const memo = {
    display: "inline-block",
    fontFamily: mono,
    fontSize: 10.5,
    color: CONNECTOR_COLOR,
    border: `1px solid ${CONNECTOR_COLOR}`,
    borderRadius: 3,
    padding: "1px 6px",
    marginLeft: 6,
    whiteSpace: "nowrap",
  };
  const arrowNote = { color: "#8A8F98", paddingLeft: 12, marginTop: 4 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.01 재무보고를 위한 개념체계"
          title="유용한 재무정보의 질적특성"
          badge="중요"
        />

        {/* 1. 질적특성의 적용 */}
        <ContentBox accent={ACCENT} label="1. 질적특성의 적용">
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>① </span>
              재무정보의 질적 특성은 일반목적 재무보고를 통해 제공되는 정보가 그 목적을 달성하기 위해 갖추어야
              할 주요 속성
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>② </span>
              질적특성은 현재 및 잠재적 투자자, 대여자와 그 밖의 채권자가 재무보고서에 포함된 정보에 근거하여
              보고기업에 대한 의사결정을 할 때 정보의 유용성을 판단하는 기준
            </div>
            <div>
              <span style={num}>③ </span>
              유용한 재무정보의 질적 특성은 <K>그 밖의 방법으로 제공되는 재무정보</K> 뿐만 아니라 재무제표에서
              제공되는 재무정보에도 적용됨
            </div>
          </div>
        </ContentBox>

        {/* ── 근본적 질적특성 구분 ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "26px 0 20px" }}>
          <div style={{ flex: 1, height: 1, background: ACCENT }} />
          <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, color: ACCENT, whiteSpace: "nowrap" }}>
            근본적 질적특성
          </span>
          <div style={{ flex: 1, height: 1, background: ACCENT }} />
        </div>

        {/* 2. 목적적합성 */}
        <ContentBox accent={ACCENT} label={<>2. 근본적 질적특성 : <Mn>목적적합성</Mn></>} badge="(구) 관련성">
          <div style={{ ...body, marginBottom: 4 }}>
            ⇒ <K>의사결정에 차이가 나도록 할 수 있는 정보</K>
          </div>

          <div style={sub}>
            (1) <Mn>예측가치</Mn>와 <Mn>확인가치</Mn>
          </div>
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>① </span>
              정보는 일부 정보이용자가 이를 이용하지 않기로 선택하거나{" "}
              <K>다른 원천을 통하여 이미 이를 알고 있다고 할지라도 의사결정에 차이가 나도록 할 수 있음</K>
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>② </span>
              예측가치를 갖는 정보는 확인가치도 갖는 경우가 많으므로, 재무정보의{" "}
              <K>예측가치와 확인가치는 상호 연관되어 있음</K>
            </div>
            <div>
              <span style={num}>③ </span>
              재무정보가 예측가치를 갖기 위해서 그 자체가 <VK>예측치 또는 예상치일 필요는 없으며</VK>, 예측가치를
              갖는 재무정보는 이용자들 자신이 예측하는 데 사용되는 것임
              <div style={{ ...arrowNote, color: CONNECTOR_COLOR }}>↳ 과거정보도 예측가치가 존재한다</div>
            </div>
          </div>

          <div style={sub}>
            (2) <Mn>중요성</Mn>
          </div>
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>① </span>
              개별 기업 재무보고서 관점에서 해당 정보와 관련된 항목의 <K>성격</K>
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}> (질적요인)</span>이나 <K>규모</K>
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}> (양적요인)</span> 또는 이 둘 모두에
              근거하여 해당 기업에 특유한 측면의 목적적합성을 의미
              <div style={{ ...arrowNote, color: CONNECTOR_COLOR }}>↳ 기업마다 중요성 기준이 다름</div>
            </div>
            <div>
              <span style={num}>② </span>
              회계기준위원회는 <K>중요성</K>에 대한 획일적인 계량 임계치를 정하거나 특정한 상황에서 무엇이 중요한
              것인지를 <K>미리 결정할 수 없음</K>
              <span style={{ color: "#8A8F98" }}> (예외 : $5,000 미만의 소액리스에 대한 리스규정)</span>
            </div>
          </div>
        </ContentBox>

        {/* 3. 표현충실성 */}
        <ContentBox accent={ACCENT} label={<>3. 근본적 질적특성 : <Mn>표현충실성</Mn></>} badge="(구) 신뢰성">
          <div style={{ ...body, marginBottom: 4 }}>
            ⇒ <K>나타내고자 하는 현상을 충실하게 표현하는 정보</K>
          </div>

          <div style={sub}>
            (1) <Mn>완전한 서술</Mn>
          </div>
          <div style={body}>
            <span style={num}>① </span>
            필요한 기술과 설명을 포함하여 정보이용자가 서술되는 현상을 이해하는 데{" "}
            <K>필요한 모든 정보를 포함해야 함</K>
          </div>

          <div style={sub}>
            (2) <Mn>중립적 서술</Mn>
          </div>
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>① </span>
              재무정보의 선택이나 표시에 편의가 없어야 하며, 편파적이 되거나, 편중되거나, 강조되거나, 경시되거나
              그 밖의 방식으로 조작되지 않아야 함
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>② </span>
              중립적 정보는 목적이 없거나 <K>행동에 대한 영향력이 없는 정보를 의미하는 것은 아님</K>
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>③ </span>
              <VK>중립성은 신중을 기함으로써 뒷받침</VK>되며, 신중성은 불확실한 상황에서 판단할 때 주의를
              기울이는 것임. 신중을 기한다는 것은 <K>자산과 수익이 과대평가되지 않고 부채와 비용이 과소평가되지
              않는 것</K>을 의미하며, 마찬가지로 신중을 기한다는 것은 자산이나 수익의 과소평가나 부채나 비용의
              과대평가를 허용하지 않음
            </div>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>④ </span>
              신중을 기하는 것이 비대칭의 필요성을 내포하는 것은 아니며,{" "}
              <VK>비대칭은 유용한 재무정보의 질적특성이 아님</VK>
              <div style={arrowNote}>
                ⇒ 비대칭적 신중성 : 자산이나 수익을 인식하기 위해서는 부채나 비용을 인식할 때보다 더욱 설득력
                있는 증거가 뒷받침되어야 한다는 것 (예 : 보수주의에 의한 회계처리)
              </div>
            </div>
            <div>
              <span style={num}>⑤ </span>
              <K>그럼에도 불구하고</K>, 나타내고자 하는 바를 충실하게 표현하는 가장 목적적합한 정보를 선택하려는
              결정의 결과가 비대칭성이라면, 특정 <K>회계기준에서 비대칭적인 요구사항을 포함할 수도 있음</K>
              <span style={{ color: "#8A8F98" }}>
                {" "}
                (예 : 기준서 1037호에서는 우발부채와 우발자산에 대하여 서로 다른 인식임계치를 요구함)
              </span>
            </div>
          </div>

          <div style={sub}>
            (3) <Mn>오류없는 서술</Mn>
          </div>
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>① </span>
              현상의 기술에 오류나 누락이 없고, 보고 정보를 생산하는 데 사용되는 절차의 선택과 적용시{" "}
              <K>절차상 오류가 없어야 함</K>
            </div>
            <div>
              <span style={num}>② </span>
              오류가 없다는 것은 <K>모든 면에서 완벽하게 정확하다는 것을 의미하는 것은 아님</K>
              <span style={{ color: "#8A8F98" }}> (예 : 측정의 불확실성 존재할 수 있음)</span>
            </div>
          </div>
        </ContentBox>

        {/* 4. 근본적 질적특성의 적용절차 */}
        <ContentBox accent={ACCENT} label="4. 근본적 질적특성의 적용절차">
          <div style={{ marginBottom: 12 }}>
            <span
              style={{
                display: "inline-block",
                background: MNEMONIC_BG,
                color: "#FFFFFF",
                borderRadius: 3,
                padding: "2px 8px",
                fontSize: 11.5,
                fontWeight: 700,
              }}
            >
              순서 있음에 유의
            </span>
          </div>

          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              (1) <K>1단계</K> : 재무정보 이용자들에게 유용할 수 있는 정보의 대상이 되는 경제적 현상을 식별
            </div>
            <div style={{ marginBottom: 6 }}>
              (2) <K>2단계</K> : 그 현상에 대한 가장 목적적합한 정보의 유형을 식별
            </div>
            <div style={{ marginBottom: 6 }}>
              (3) <K>3단계</K> : 그 정보가 이용가능하고, 경제적 현상을 충실하게 표현할 수 있다면, 근본적 질적
              특성의 충족 절차는 종료
            </div>
            <div>
              (4) <K>4단계</K> : 그러하지 않다면, <K>차선의 목적적합한 유형의 정보에 대해 위의 절차를 반복</K>
            </div>
            <div style={{ color: "#8A8F98", marginTop: 8 }}>
              ⇒ 경우에 따라 경제적 현상에 대한 유용한 정보를 제공한다는 재무보고의 목적을 달성하기 위해{" "}
              <K>근본적 질적 특성 간 절충이 필요</K>할 수도 있음
            </div>
          </div>
        </ContentBox>

        {/* ── 근본적 질적특성 / 보강적 질적특성 구분 ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "26px 0 20px" }}>
          <div style={{ flex: 1, height: 1, background: ACCENT }} />
          <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, color: ACCENT, whiteSpace: "nowrap" }}>
            보강적 질적특성
          </span>
          <div style={{ flex: 1, height: 1, background: ACCENT }} />
        </div>

        {/* 5. 비교가능성 */}
        <ContentBox accent={ACCENT} label={<>5. 보강적 질적특성 : <Mn>비교가능성</Mn></>}>
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              (1) 다른 기업에 대한 유사한 정보 및 해당 기업에 대한 다른 기간이나 다른 일자의 유사한 정보와
              비교할 수 있다면 더욱 유용
            </div>
            <div style={{ marginBottom: 8 }}>
              (2) 다른 질적 특성과 달리 비교가능성은 단 하나의 항목에 관련된 것이 아니며,{" "}
              <K>비교하려면 최소한 두 항목이 필요함</K>. 한편, 동일한 경제적 현상에 대해{" "}
              <K>대체적인 회계처리방법을 허용하면 비교가능성이 감소함</K>
            </div>
            <div>
              (3) <VK>비교가능성은 일관성과 관련은 되어 있지만 동일하지는 않으며, 통일성과는 다른 개념임</VK>.{" "}
              <K>비교가능성은 목표이고 일관성은 그 목표를 달성하는 데 도움을 주는 것임</K>
              <div style={arrowNote}>
                ⇒ <K>일관성</K> : 한 보고기업 내에서 기간 간 또는 같은 기간 동안에 기업 간, 동일한 항목에 대해
                동일한 방법을 적용하는 것
                <br />⇒ <K>통일성</K> : 서로 다른 항목에 대해서도 동일한 방법을 적용하는 것
              </div>
            </div>
          </div>
        </ContentBox>

        {/* 6. 검증가능성 */}
        <ContentBox accent={ACCENT} label={<>6. 보강적 질적특성 : <Mn>검증가능성</Mn></>}>
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              (1) 합리적인 판단력이 있고 <K>독립적인 서로 다른 관찰자</K>가 어떤 서술이 충실한 표현이라는 데,
              비록 반드시 완전히는 아니더라도 일치
              <span style={{ color: "#8A8F98" }}> (예 : 관찰에 의한 직접검증 혹은 재계산에 의한 간접검증)</span>
              하여, 경제적 현상을 충실히 표현하는지를 정보이용자가 확인하는 데 도움을 준다면 더욱 유용함
              <div style={{ ...arrowNote, color: CONNECTOR_COLOR }}>↳ not 동일한 관찰자가 여러 번 검증</div>
            </div>
            <div>
              (2) 계량화된 정보가 검증가능하기 위해서 <VK>단일 점추정치이어야 할 필요는 없음</VK>
            </div>
          </div>
        </ContentBox>

        {/* 7. 적시성 */}
        <ContentBox accent={ACCENT} label={<>7. 보강적 질적특성 : <Mn>적시성</Mn></>}>
          <div style={body}>
            <div style={{ marginBottom: 8 }}>(1) 의사결정자가 정보를 제때에 이용가능하게 해 준다면 더욱 유용함</div>
            <div>
              (2) 정보는 오래될수록 유용성이 낮아지지만,{" "}
              <K>일부 정보는 보고기간 말 후에도 오랫동안 적시성이 있을 수 있음</K>
              <span style={{ color: "#8A8F98" }}> (예 : 추세분석)</span>
            </div>
          </div>
        </ContentBox>

        {/* 8. 이해가능성 */}
        <ContentBox accent={ACCENT} label={<>8. 보강적 질적특성 : <Mn>이해가능성</Mn></>}>
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              (1) 정보를 명확하고 간결하게 분류하고, 표시하여 이해가능하게 해 준다면 더욱 유용함
            </div>
            <div style={{ marginBottom: 8 }}>
              (2) 특정 정보가 복잡하여 <K>이해하기 어렵다는 이유로 재무보고서에서 제외하면</K> 불완전한 정보가
              제공되어 <K>의사결정을 오도</K>할 수 있게 됨
            </div>
            <div style={{ marginBottom: 8 }}>
              (3) 재무보고서는 사업활동과 경제활동에 대해 합리적인 지식이 있고, 부지런히 정보를 검토하고
              분석하는 정보이용자를 위해 작성됨
            </div>
            <div>
              (4) 때로는 박식하고 부지런한 정보이용자도 복잡한 경제적 현상에 대한 정보를 이해하기 위해{" "}
              <K>전문가의 도움을 받는 것이 필요할 수 있음</K>
              <div style={{ ...arrowNote, color: CONNECTOR_COLOR }}>↳ not 자력으로</div>
            </div>
          </div>
        </ContentBox>

        {/* 9. 보강적 질적특성의 적용 */}
        <ContentBox accent={ACCENT} label="9. 보강적 질적특성의 적용">
          <div style={{ marginBottom: 12 }}>
            <span
              style={{
                display: "inline-block",
                background: MNEMONIC_BG,
                color: "#FFFFFF",
                borderRadius: 3,
                padding: "2px 8px",
                fontSize: 11.5,
                fontWeight: 700,
              }}
            >
              순서 없음에 유의
            </span>
          </div>

          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              (1) 보강적 질적 특성을 적용하는 것은{" "}
              <K>근본적 질적특성과는 달리 어떤 규정된 순서를 따르지 않는 반복적인 과정</K>이며, 때로는{" "}
              <K>하나의 보강적 질적 특성이 다른 질적 특성의 극대화를 위해 감소되어야 할 수도 있음</K>
              <div style={arrowNote}>
                ⇒ 새로운 재무보고기준의 전진 적용으로 인한 비교가능성의 일시적 감소는 장기적으로 목적적합성이나
                충실한 표현을 향상시키기 위해 감수될 수도 있으며, 이 경우 적절한 공시는 비교가능성의 미비를
                부분적으로 보완할 수 있음
                <span style={{ color: "#5B6470" }}> (예 : 재평가모형의 최초적용시 전진법의 적용)</span>
              </div>
            </div>
            <div>
              (2) 보강적 질적 특성은 가능한 한 극대화되어야 하지만, 특정 정보가{" "}
              <K>목적적합하지 않거나 나타내고자 하는 바를 충실하게 표현하지 않으면</K>, 개별적으로든 집단적으로든{" "}
              <K>그 정보를 유용하게 할 수 없음</K>
            </div>
          </div>
        </ContentBox>

        {/* 10. 원가 제약 */}
        <ContentBox accent={ACCENT} label="10. 유용한 재무보고에 대한 원가 제약">
          <div style={{ marginBottom: 12 }}>
            <span
              style={{
                display: "inline-block",
                background: MNEMONIC_BG,
                color: "#FFFFFF",
                borderRadius: 3,
                padding: "2px 8px",
                fontSize: 11.5,
                fontWeight: 700,
                fontFamily: mono,
              }}
            >
              Cost &lt; Benefit
            </span>
          </div>

          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              (1) 원가는 재무보고로 제공될 수 있는 정보에 대한 <VK>포괄적 제약요인</VK>이므로,{" "}
              <K>모든 이용자가 목적적합하다고 보는 모든 정보를 일반목적 재무보고서에서 제공하는 것은 불가능함</K>
            </div>
            <div style={{ marginBottom: 8 }}>
              (2) 회계기준위원회도 특정 정보를 보고하는 효익이 그 정보를 제공하고 사용하는 데 발생한 원가를
              정당화할 수 있을 것인지 평가해야 함
            </div>
            <div>
              (3) 본질적인 주관성 때문에, 재무정보의 특정 항목 보고의 원가 및 효익에 대한 평가는 개인마다
              달라지며, 원가와 효익의 평가가{" "}
              <K>모든 기업에 대하여 동일한 보고 요구사항을 정당화하는 것은 아님</K>
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-quality" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 일반목적 재무제표 (중급재무회계 CH.01)
=================================================== */
function FaStatementsContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.95 };
  const num = { color: "#5B6470" };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const memoNote = { color: CONNECTOR_COLOR, paddingLeft: 12, marginTop: 4, fontSize: 11.5 };
  const sub = { color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, margin: "16px 0 8px" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.01 재무보고를 위한 개념체계"
          title="일반목적 재무제표"
        />

        {/* 1. 계속기업 가정 */}
        <ContentBox accent={ACCENT} label="1. 일반목적 재무제표의 작성의 가정 : 계속기업">
          <div style={{ ...memoNote, paddingLeft: 0, marginTop: 0, marginBottom: 10 }}>
            ← not 청산기업 가정
          </div>

          <div style={body}>
            재무제표는 일반적으로 보고기업이 계속기업이며 예측가능한 미래에 영업을 계속할 것이라는 가정 하에
            작성됨
            <div style={{ marginTop: 8 }}>
              ⇒ 기업이 청산을 하거나 거래를 중단하려는 의도나 필요가 있다면, 재무제표는{" "}
              <K>계속기업과는 다른 기준에 따라 작성</K>되어야 함
              <div style={memoNote}>↳ 예 : 청산을 가정한 유출가치기준</div>
            </div>
          </div>
        </ContentBox>

        {/* 2. 보고기업과 보고기간 */}
        <ContentBox accent={ACCENT} label="2. 일반목적 재무제표의 보고기업과 보고기간">
          <div style={sub}>(1) 일반목적 재무제표에 채택된 관점 : 보고기업</div>
          <div style={body}>
            보고기업은 <K>반드시 법적 실체일 필요는 없으며</K>, 보고기업은 단일의 실체이거나 어떤 실체의 일부일
            수 있으며, 둘 이상의 실체로 구성될 수도 있음
          </div>

          <div style={{ ...sub, fontWeight: 400, color: "#8A8F98", fontSize: 11.5 }}>
            [보고기업별 재무제표의 명칭]
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 190 }}>재무제표의 명칭</th>
                  <th style={th}>보고기업</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={td}>
                    연결재무제표
                    <span style={{ color: "#8A8F98" }}> (consolidated)</span>
                  </td>
                  <td style={td}>지배 · 종속관계에 있는 지배기업과 종속기업인 경우</td>
                </tr>
                <tr>
                  <td style={td}>
                    비연결재무제표
                    <span style={{ color: "#8A8F98" }}> (non-consolidated)</span>
                  </td>
                  <td style={td}>
                    지배 · 종속관계에 있지만 지배기업 단독인 경우
                    <span style={{ color: CONNECTOR_COLOR }}> : 별도 F/S (기준서)</span>
                  </td>
                </tr>
                <tr>
                  <td style={td}>
                    결합재무제표
                    <span style={{ color: "#8A8F98" }}> (combined)</span>
                  </td>
                  <td style={td}>
                    지배 · 종속관계가 없는 둘 이상의 실체로 구성된 경우
                    <span style={{ color: CONNECTOR_COLOR }}> : 작성의무 없음</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={sub}>(2) 일반목적 재무제표의 작성의 기간 : 보고기간</div>
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              <span style={num}>① </span>
              재무제표는 특정기간인 보고기간 말과 보고기간 중에 존재했던 자산, 부채
              <span style={{ color: "#8A8F98" }}> (미인식된 자산과 부채 포함)</span> 및 자본과 보고기간 동안의
              수익과 비용에 관한 정보를 제공
            </div>
            <div>
              <span style={num}>② </span>
              재무제표이용자들이 변화와 추세를 식별하고 평가하는 것을 돕기 위해, 재무제표는 최소한 직전 연도에
              대한 비교정보를 제공
            </div>
            <div style={{ marginTop: 8 }}>
              ⇒ 특정 정보가 재무제표이용자들에게 유용한 경우에는 미래에 발생할 수 있는 거래 및 사건에 대한 정보인{" "}
              <K>미래전망정보를 재무제표에 포함할 수 있음</K>
              <div style={memoNote}>↑ 주석으로 포함</div>
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-statements" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 재무제표의 요소 — 소분류 화면 상단 요약
=================================================== */
function FaElementsIntro() {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.95 };
  const num = { color: "#5B6470" };
  const sub = { color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, margin: "16px 0 8px" };

  return (
    <ContentBox accent={ACCENT} label="1. 일반목적 재무제표의 요소">
      <div style={sub}>
        (1) <K>재무상태</K>와 관련된 요소
      </div>
      <div style={body}>
        <div style={{ marginBottom: 8 }}>
          <span style={num}>① </span>
          <K>자산</K>의 정의 : 과거사건의 결과로 기업이 통제하는 현재의 경제적자원
          <span style={{ color: "#8A8F98" }}> (경제적효익을 창출할 잠재력을 지닌 권리)</span>
        </div>
        <div style={{ marginBottom: 8 }}>
          <span style={num}>② </span>
          <K>부채</K>의 정의 : 과거사건의 결과로 기업의 경제적자원을 이전해야 하는 현재의무
        </div>
        <div>
          <span style={num}>③ </span>
          <K>자본</K>의 정의 : 기업의 자산에서 모든 부채를 차감한 후의 잔여지분
        </div>
      </div>

      <div style={sub}>
        (2) <K>재무성과</K>와 관련된 요소
      </div>
      <div style={body}>
        <div style={{ marginBottom: 8 }}>
          <span style={num}>① </span>
          <K>수익</K>의 정의 : 자본의 증가를 가져오는 자산의 증가나 부채의 감소로서, 자본청구권 보유자의 출자와
          관련된 것은 제외
        </div>
        <div>
          <span style={num}>② </span>
          <K>비용</K>의 정의 : 자본의 감소를 가져오는 자산의 감소나 부채의 증가로서, 자본청구권 보유자에 대한
          분배와 관련된 것은 제외
        </div>
      </div>
    </ContentBox>
  );
}

/* ===================================================
   내용: 자산 정의의 세 가지 조건 (중급재무회계 CH.01)
=================================================== */
function FaAssetContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.01 재무제표의 요소"
          title="자산 정의의 세 가지 조건"
        />

        {/* (1) 권리의 존재 */}
        <ContentBox accent={ACCENT} label="(1) 권리의 존재">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }} rowSpan={3}>권리의 형태</td>
                  <td style={{ ...td, width: 130 }}>다른 당사자의 의무</td>
                  <td style={td}>
                    다른 당사자의 <K>의무에 해당하는 권리</K>
                    <span style={memo}> (매출채권)</span>와{" "}
                    <K>해당하지 않는 권리</K>
                    <span style={memo}> (재고자산)</span>로 존재
                  </td>
                </tr>
                <tr>
                  <td style={td}>법적 · 계약적 권리</td>
                  <td style={td}>계약이나 법률에 의해 권리가 발생</td>
                </tr>
                <tr>
                  <td style={td}>기타의 권리</td>
                  <td style={td}>노하우의 획득이나 창작 혹은 실무관행 등으로 권리가 발생</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>재화나 용역을 제공받을 권리</td>
                  <td style={td}>해당 재화나 용역을 소비하기 전까지 일시적으로 권리가 존재</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>스스로부터 효익을 획득할 권리</td>
                  <td style={td}>
                    <K>자기사채와 자기주식은 권리로 볼 수 없음</K>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>여러 권리를 포함하고 있는 자산</td>
                  <td style={td}>회계목적상 단일자산인 단일 회계단위로 간주될 수 있음</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>기업의 모든 권리 ≠ 기업의 자산</td>
                  <td style={td}>공공재에 접근할 수 있는 권리는 기업의 자산이 아님</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>권리의 존재가 불확실한 경우</td>
                  <td style={td}>자산이 존재여부가 불확실하게 됨</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* (2) 잠재력 */}
        <ContentBox accent={ACCENT} label="(2) 경제적효익을 창출할 잠재력">
          <div style={{ ...memo, marginBottom: 12, fontSize: 11.5 }}>( 미래의 현금유입가능성 )</div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 190 }}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>효익을 창출할 잠재력의 존재여부</td>
                  <td style={td}>
                    효익을 창출할 가능성을 확신하거나,{" "}
                    <K>가능성이 높아야 하는 것 아님</K>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>경제적효익 창출가능성이 높은 경우</td>
                  <td style={td}>자산의 정의를 충족하며, 자산으로 인식함</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>경제적효익 창출가능성이 낮은 경우</td>
                  <td style={td}>
                    <K>자산의 정의를 충족하지만</K>, 자산으로 인식되지 않을 수 있음
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>지출의 발생과 자산의 취득</td>
                  <td style={td}>
                    반드시 일치하는 것은 아님
                    <span style={{ color: "#8A8F98" }}> (예 : 증여로 취득한 자산)</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            style={{
              marginTop: 12,
              padding: "10px 12px",
              background: "#12181F",
              border: `1px solid ${CONNECTOR_COLOR}`,
              borderRadius: 4,
              fontSize: 12,
              color: "#C7C2B4",
            }}
          >
            But — 창출가능성이 <K>높으면</K> 인식 ○ / <K>낮으면</K> 정의는 충족하나 인식 × 일 수 있음
          </div>

          <div style={{ ...body, marginTop: 12 }}>
            ⇒ 경제적자원은 그 잠재력을 포함한 현재의 권리이며, 그 권리가 창출할 수 있는 미래경제적효익이 아님
          </div>
        </ContentBox>

        {/* (3) 통제 */}
        <ContentBox accent={ACCENT} label="(3) 자원에 대한 통제">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }} rowSpan={2}>
                    <Mn>통제</Mn>여부에 대한 판단기준
                  </td>
                  <td style={{ ...td, width: 100 }}>
                    <K>
                      사용<Mn>지시권</Mn>
                    </K>
                  </td>
                  <td style={td}>경제적자원의 사용지시 능력이 해당 기업에게만 있어야 함</td>
                </tr>
                <tr>
                  <td style={td}>
                    <K>
                      <Mn>효익획득권</Mn>
                    </K>
                  </td>
                  <td style={td}>경제적자원의 미래효익이 해당 기업에게만 유입되어야 함</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ ...body, marginTop: 12 }}>
            ⇒ <K>대리인이 관리하는 경제적자원</K>은 <K>본인이 통제하는 경우</K> 해당 경제적자원은{" "}
            <K>대리인의 자산이 아님</K>
            <span style={{ color: "#8A8F98" }}> (예 : 수탁자가 보유하고 있는 재고자산)</span>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-asset" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 부채 정의의 세 가지 조건 (중급재무회계 CH.01)
=================================================== */
function FaLiabilityContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.01 재무제표의 요소"
          title="부채 정의의 세 가지 조건"
        />

        {/* (1) 현재의무의 존재 */}
        <ContentBox accent={ACCENT} label="(1) 현재의무의 존재">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }} rowSpan={3}>
                    회피불가능한 현재의무
                  </td>
                  <td style={{ ...td, width: 110 }}>다른 당사자의 존재</td>
                  <td style={td}>
                    의무는 <VK>항상</VK> <K>이행해야 할 다른 당사자가 존재함</K>
                    <div style={memo}>↑ 자산과 다른 점</div>
                  </td>
                </tr>
                <tr>
                  <td style={td}>법적의무</td>
                  <td style={td}>계약이나 법률에 의해 의무가 발생</td>
                </tr>
                <tr>
                  <td style={td}>
                    <K>의제의무</K>
                  </td>
                  <td style={td}>실무 관행, 경영방침이나 특정 성명서에서 의무가 발생</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>조건부의무</td>
                  <td style={td}>해당 상황을 회피할 수 있는 능력이 없는 경우 의무가 존재함</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>의무의 존재가 불확실한 경우</td>
                  <td style={td}>부채의 존재여부가 불확실하게 됨</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ ...body, marginTop: 12 }}>
            ⇒ 의무를 이행할 대상인 <K>당사자의 신원을 알 필요는 없으며</K>, 한 당사자가 부채를 인식하고 이를
            특정 금액으로 측정해야 한다는 요구사항이{" "}
            <K>다른 당사자가 자산을 인식하거나 동일한 금액으로 측정해야 한다는 것을 의미하지는 않음</K>
            <span style={{ color: "#8A8F98" }}> (예 : 제품보증에 대한 손실충당부채)</span>
            <div style={{ ...memo, marginTop: 4 }}>↑ 유의</div>
          </div>
        </ContentBox>

        {/* (2) 경제적자원의 이전 */}
        <ContentBox accent={ACCENT} label="(2) 경제적자원의 이전">
          <div style={{ ...memo, marginBottom: 12, fontSize: 11.5 }}>( 미래의 현금 유출 가능성 )</div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 190 }}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>경제적자원의 이전</td>
                  <td style={td}>
                    다른 당사자에게 경제적자원을 <K>이전하도록 요구받게 될 잠재력</K>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>경제적자원의 이전가능성이 높은 경우</td>
                  <td style={td}>부채의 정의를 충족하며, 부채로 인식함</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>경제적자원의 이전가능성이 낮은 경우</td>
                  <td style={td}>
                    <K>부채의 정의를 충족하지만</K>, 부채로 인식되지 않을 수 있음
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>의무의 면제나 이전, 대체</td>
                  <td style={td}>해당 시점까지는 경제적자원의 이전의무가 존재함</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            style={{
              marginTop: 12,
              padding: "10px 12px",
              background: "#12181F",
              border: `1px solid ${CONNECTOR_COLOR}`,
              borderRadius: 4,
              fontSize: 12,
              color: "#C7C2B4",
            }}
          >
            But — 이전가능성이 <K>높으면</K> 인식 ○ / <K>낮으면</K> 정의는 충족하나 인식 × 일 수 있음
          </div>
        </ContentBox>

        {/* (3) 과거사건 */}
        <ContentBox accent={ACCENT} label="(3) 과거사건의 결과로 의무존재">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 540, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 180 }}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>과거사건으로 인한 현재의무발생</td>
                  <td style={td}>
                    기업이 이미 <K>경제적효익을 얻었거나 조치를 취했으며</K>
                    <br />그 결과로 경제적자원을 이전해야 하거나 하게 될 수 있는 경우
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>새로운 법률의 제정</td>
                  <td style={td}>법률제정으로 경제적자원을 이전해야 하는 경우에만 현재의무 존재</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>실무관행이나 경영방침 등</td>
                  <td style={td}>실무관행 등으로 경제적자원을 이전해야 하는 경우에만 현재의무 존재</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>자원의 집행이 이연되는 경우</td>
                  <td style={td}>
                    특정시점까지 경제적자원이 이전이 집행되지 않아도 현재의무존재
                    <span style={{ color: "#8A8F98" }}> (예 : 확정급여채무)</span>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    <K>경제적효익의 수취가 없는 경우</K>
                  </td>
                  <td style={td}>
                    <K>의무발생 과거사건이 없으므로 현재의무가 존재하지 않음</K>
                    <span style={{ color: "#8A8F98" }}> (예 : 고용계약의 체결)</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-liability" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 자산과 부채에 대한 회계단위의 선택 (중급재무회계 CH.01)
=================================================== */
function FaUnitContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.01 재무제표의 요소"
          title="자산과 부채에 대한 회계단위의 선택"
        />

        <ContentBox accent={ACCENT} label="(1) 동일한 원천에서 발생한 권리와 의무의 경우 회계단위의 선택">
          <div style={{ ...memo, marginBottom: 12, fontSize: 11.5 }}>= 계정과목의 선택</div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 540, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 140 }} rowSpan={2}>
                    권리와 의무가 분리될 수 있는 경우
                  </td>
                  <td style={{ ...td, width: 60 }}>원칙</td>
                  <td style={td}>하나 이상의 자산과 부채로 식별</td>
                </tr>
                <tr>
                  <td style={td}>예외</td>
                  <td style={td}>단일의 회계단위로 묶어 단일의 자산이나 부채로 식별</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>
                    <K>상호의존적이며 분리될 수 없는 경우</K>
                  </td>
                  <td style={td}>
                    <K>단일의 회계단위</K>로 형성하므로 단일의 자산이나 부채로 식별
                    <span style={memo}> (사례 : 파생상품 계정)</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ ...body, marginTop: 14 }}>
            ⇒ 단일 회계단위로 권리와 의무의 집합을 처리하는 것은 자산과 부채를{" "}
            <K>상계하는 것과 다름</K>
            <div style={{ ...memo, marginTop: 4 }}>
              ↑ 유의 — 상계는 두 개의 계정을 한 개의 계정으로 만드는 것
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-unit" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 자본의 특성 (중급재무회계 CH.01)
=================================================== */
function FaCapitalContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.01 재무제표의 요소" title="자본의 특성" />

        <ContentBox accent={ACCENT} label="자본의 특성">
          <div style={body}>
            개념체계의 <K>자본의 정의는 모든 보고기업에 적용</K>
            <div style={{ color: CONNECTOR_COLOR, fontSize: 11, marginTop: 4 }}>↑ not 주식회사 한정</div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-capital" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 수익과 비용의 특성 (중급재무회계 CH.01)
=================================================== */
function FaIncomeContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.01 재무제표의 요소" title="수익과 비용의 특성" />

        <ContentBox accent={ACCENT} label="수익과 비용의 특성">
          <div style={body}>
            서로 다른 거래나 그 밖의 사건은 서로 다른 특성을 지닌 수익과 비용을 발생시킨다.{" "}
            <K>수익과 비용의 서로 다른 특성별로 정보를 별도로 제공</K>하면 재무제표이용자들이 기업의 재무성과를
            이해하는 데 도움
            <span style={{ color: "#8A8F98" }}>
              {" "}
              (예 : 매출총이익, 영업이익, 법인세차감전이익과 당기순이익)
            </span>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-income" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 재무제표 요소의 인식과 제거 (중급재무회계 CH.01)
=================================================== */
function FaRecognitionContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const arrowItem = { display: "flex", gap: 8, marginBottom: 12 };
  const arrowMark = { color: "#5B6470", flexShrink: 0 };

  const criteria = [
    {
      std: "D",
      rel: "=",
      label: "정의충족",
      text: (
        <>
          자산, 부채, 자본과 수익, 비용의 <K>재무제표 요소 중 하나의 정의를 충족하는 항목</K>이
        </>
      ),
    },
    {
      std: "B",
      rel: "⊂",
      label: "목적적합",
      text: (
        <>
          <K>인식하는 것이</K> 자산이나 부채 그리고 이에 따른 결과로 발생하는 수익, 비용 또는 자본변동에 대한{" "}
          <K>목적적합한 정보를 제공</K>하며
        </>
      ),
    },
    {
      std: "M",
      rel: "⊂",
      label: "표현충실",
      text: (
        <>
          <K>인식하는 것이</K> 자산이나 부채 그리고 이에 따른 결과로 발생하는 수익, 비용 또는 자본변동의{" "}
          <K>충실한 표현을 제공하는 경우</K>
        </>
      ),
    },
  ];

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.01 재무보고를 위한 개념체계"
          title="재무제표 요소의 인식과 제거"
        />

        <ContentBox accent={ACCENT} label="1. 재무제표 요소의 인식기준">
          {/* 기준서 | 개념체계 헤더 */}
          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              fontSize: 11,
              color: CONNECTOR_COLOR,
              marginBottom: 12,
            }}
          >
            <span style={{ width: 46, textAlign: "center", whiteSpace: "nowrap", flexShrink: 0 }}>
              기준서
            </span>
            <span style={{ width: 20, flexShrink: 0 }} />
            <span
              style={{
                flex: 1,
                minWidth: 0,
                borderLeft: `1px dashed ${CONNECTOR_COLOR}`,
                paddingLeft: 10,
                whiteSpace: "nowrap",
              }}
            >
              개념체계
            </span>
          </div>

          {criteria.map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 14, alignItems: "flex-start" }}>
              <span
                style={{
                  width: 46,
                  textAlign: "center",
                  color: CONNECTOR_COLOR,
                  fontFamily: serif,
                  fontStyle: "italic",
                  fontSize: 14,
                  flexShrink: 0,
                  whiteSpace: "nowrap",
                }}
              >
                {c.std}
              </span>
              <span
                style={{
                  width: 20,
                  textAlign: "center",
                  color: CONNECTOR_COLOR,
                  fontSize: 13,
                  flexShrink: 0,
                }}
              >
                {c.rel}
              </span>
              <div
                style={{
                  ...body,
                  flex: 1,
                  minWidth: 0,
                  borderLeft: `1px dashed ${CONNECTOR_COLOR}`,
                  paddingLeft: 10,
                }}
              >
                ({i + 1}) <Mn>{c.label}</Mn> : {c.text}
              </div>
            </div>
          ))}

          {/* 부연 설명 */}
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid #2A3038" }}>
            <div style={{ ...arrowItem, ...body }}>
              <span style={arrowMark}>⇒</span>
              <span>
                재무제표이용자들에게 제공되는 정보의 효익이 그 정보를 제공하고 사용하는 원가를 정당화할 수 있을
                경우에만 자산이나 부채를 인식
              </span>
            </div>

            <div style={{ ...arrowItem, ...body }}>
              <span style={arrowMark}>⇒</span>
              <span>
                자산이나 부채의 정의를 충족하는 항목이 인식되지 않더라도, 기업은 해당 항목에 대한 정보를 주석에
                제공해야 할 수도 있음
                <span style={memo}> (사례 : 우발부채)</span>
              </span>
            </div>

            <div style={{ ...arrowItem, ...body }}>
              <span style={arrowMark}>⇒</span>
              <span>
                목적적합한 정보가 제공될 수 있는지는 자산이나 부채가 존재하는지 불확실하거나 자산이나 부채가
                존재하지만 경제적효익의 유입가능성이나 유출가능성이 낮은 경우에는 영향을 받을 수 있으며, 관련
                상황을 주석으로 제공함
              </span>
            </div>

            <div style={{ ...arrowItem, ...body }}>
              <span style={{ ...arrowMark, color: CONNECTOR_COLOR }}>유의 ⇒</span>
              <span>
                다만, <K>경제적효익의 유입가능성이나 유출가능성이 낮더라도</K>, 자산이나 부채를{" "}
                <VK>인식하는 것이 목적적합한 정보를 제공할 수도 있음</VK>
              </span>
            </div>

            <div style={{ ...arrowItem, ...body }}>
              <span style={{ ...arrowMark, color: CONNECTOR_COLOR }}>유의 ⇒</span>
              <span>
                충실한 표현이 제공될 수 있는지는 자산이나 부채와 관련된 측정 불확실성의 수준 또는 다른 요인에
                의해 영향을 받을 수 있음. 다만, <K>높은 수준의 측정 불확실성이 있더라도</K> 그러한 추정치가{" "}
                <VK>유용한 정보를 반드시 제공하지 못하는 것은 아님</VK>
              </span>
            </div>

            <div style={{ ...arrowItem, ...body, marginBottom: 0 }}>
              <span style={arrowMark}>⇒</span>
              <span>
                하나의 항목의 인식은 하나 이상의 다른 항목의 인식 또는 제거가 필요하며, 자산이나 부채의 최초
                인식에 따라 수익과 관련 비용을 동시에 인식할 수 있지만,{" "}
                <K>원가와 수익의 대응은 개념체계의 목적이 아님</K>
                <span style={memo}> (사례 : 손상차손)</span>
                <div style={{ ...memo, marginTop: 4 }}>↑ 대응인식</div>
              </span>
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 재무제표요소의 제거기준">
          <div style={body}>
            <div style={{ marginBottom: 12 }}>
              (1) <K>자산의 제거</K> : 자산은 일반적으로 기업이 인식한 자산의 전부 또는 일부에 대한{" "}
              <K>통제를 상실</K>하여 자산의 <K>정의를 더 이상 충족하지 못하는 시점</K>에 제거
            </div>
            <div>
              (2) <K>부채의 제거</K> : 부채는 일반적으로 기업이 인식한 부채의 전부 또는 일부에 대한{" "}
              <K>현재의무를 더 이상 부담하지 않아</K> 부채의 <K>정의를 더 이상 충족하지 못하는 시점</K>에
              제거
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-recognition" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 재무제표 요소의 측정기준 (중급재무회계 CH.01)
=================================================== */
function FaMeasurementContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12 };
  const th = { ...frameTh, fontSize: 11 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.01" title="재무제표 요소의 측정" badge="중요" />

        {/* 1. 측정기준 (표) */}
        <ContentBox accent={ACCENT} label="1. 재무제표 요소의 측정기준">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>측정 방법 (모두 암기)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96, fontSize: 12 }} rowSpan={2}>
                    <K><Mn>역</Mn>사적원가</K>
                    <div style={{ fontSize: 10.5, color: "#8A8F98", fontWeight: 400 }}>유입개념</div>
                  </td>
                  <td style={{ ...td, width: 44, textAlign: "center" }}>자산</td>
                  <td style={td}>
                    과거에 <K>지급한 대가 + 발생한 거래원가</K>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...td, textAlign: "center" }}>부채</td>
                  <td style={td}>
                    과거에 <K>수취한 대가 − 발생한 거래원가</K>
                  </td>
                </tr>

                <tr>
                  <td style={{ ...frameTdLabel, fontSize: 12 }} rowSpan={2}>
                    <K><Mn>현</Mn>행원가</K>
                    <div style={{ fontSize: 10.5, color: "#8A8F98", fontWeight: 400 }}>유입개념</div>
                  </td>
                  <td style={{ ...td, textAlign: "center" }}>자산</td>
                  <td style={td}>
                    측정일에 동등한 자산의 원가로서 <K>지급할 대가 + 발생할 거래원가</K>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...td, textAlign: "center" }}>부채</td>
                  <td style={td}>
                    측정일에 동등한 부채에 대해 <K>수취할 대가 − 발생할 거래원가</K>
                  </td>
                </tr>

                <tr>
                  <td style={{ ...frameTdLabel, fontSize: 12 }} rowSpan={2}>
                    <K><Mn>공</Mn>정가치</K>
                    <div style={{ fontSize: 10.5, color: "#8A8F98", fontWeight: 400 }}>유출개념</div>
                  </td>
                  <td style={{ ...td, textAlign: "center" }}>자산</td>
                  <td style={td}>
                    측정일에 시장참여자 사이의 정상거래에서 자산을 <K>매도시 수령할 가격</K>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...td, textAlign: "center" }}>부채</td>
                  <td style={td}>
                    측정일에 시장참여자 사이의 정상거래에서 부채를 <K>이전시 지급할 가격</K>
                  </td>
                </tr>

                <tr>
                  <td style={{ ...frameTdLabel, fontSize: 12 }} rowSpan={2}>
                    <K><Mn>사</Mn>용가치</K>
                    <div style={{ fontSize: 10.5, color: "#8A8F98", fontWeight: 400 }}>(이행가치) 유출개념</div>
                  </td>
                  <td style={{ ...td, textAlign: "center" }}>자산</td>
                  <td style={td}>
                    측정일에 자산의 사용과 처분으로 인해 <K>유입될 기대현금흐름의 현재가치</K>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...td, textAlign: "center" }}>부채</td>
                  <td style={td}>
                    측정일에 부채의 이행으로 인해 <K>유출될 기대현금흐름의 현재가치</K>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 측정기준별 특성 (별도 블록) */}
        <ContentBox accent={ACCENT} label="측정기준별 특성">
          {/* (1) 역사적원가 */}
          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
            (1) 역사적원가의 특성
          </div>
          <div style={{ ...body, marginBottom: 20 }}>
            <div style={{ marginBottom: 6, display: "flex", gap: 6 }}>
              <span style={{ color: "#5B6470" }}>①</span>
              <span>
                역사적원가는 자산의 손상이나 손실부담에 따른 부채와 관련되는 변동을 제외하고는{" "}
                <K>현행가치의 변동을 반영하지 않음</K>
              </span>
            </div>
            <div style={{ marginBottom: 6, display: "flex", gap: 6 }}>
              <span style={{ color: "#5B6470" }}>②</span>
              <span>
                <K>
                  원가를 식별할 수 없거나 그 원가가 자산이나 부채에 관한 목적적합한 정보를 제공하지 못하는 경우
                  그 자산이나 부채의 현행가치가 최초 인식시점의 간주원가로 사용
                </K>
              </span>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ color: "#5B6470" }}>③</span>
              <span>
                감가상각이나 손상, 이자의 발생이나, 대금의 회수 등으로 인해 필요하다면{" "}
                <K>시간의 경과에 따라 갱신됨</K>
                <span style={{ color: "#8A8F98" }}>
                  {" "}
                  (예 : 금융자산과 금융부채의 상각후원가도 역사적원가의 갱신금액)
                </span>
              </span>
            </div>
          </div>

          {/* (2) 현행가치: 현행원가 */}
          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
            (2) 현행가치 : 현행원가의 특성
          </div>
          <div style={{ ...body, marginBottom: 20 }}>
            <div style={{ marginBottom: 6 }}>
              ① 현행원가는 역사적원가와 동일하게 유입가치이지만, 역사적원가와는 달리 기업이 자산을 취득하거나
              부채를 발생시킬 시장에서의 <K>가격과 측정일의 조건을 반영</K>
            </div>
            <div style={{ marginBottom: 6 }}>
              ② 현행원가는 <K>유출가치인 공정가치, 사용가치 또는 이행가치와 다름</K>
            </div>
            <div style={{ color: "#8A8F98" }}>
              ⇒ 가격 변동이 유의적일 경우, 현행원가를 기반으로 한 이익은 역사적 원가를 기반으로 한 이익보다 미래
              이익을 예측하는 데 더 유용
            </div>
          </div>

          {/* (3) 공정가치 */}
          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
            (3) 현행가치 : 공정가치의 특성
          </div>
          <div style={{ ...body, marginBottom: 20 }}>
            <div style={{ marginBottom: 6 }}>
              ① 공정가치는 <K>시장의 참여자 관점을 반영</K>하며 활성시장에서{" "}
              <K>관측되는 가격으로 직접 결정</K>하기에, <K>거래원가를 반영하지 않음</K>
              <span style={memo}> : 관측치 이용이 원칙</span>
            </div>
            <div style={{ marginBottom: 6 }}>
              ② 공정가치가 활성시장에서 <K>직접 관측되지 않는 경우</K>에는{" "}
              <K>현금흐름기준 측정기법 등을 사용하여 간접적으로 결정</K>
              <span style={memo}> : 계산치 이용</span>
            </div>
            <div style={{ marginBottom: 6 }}>
              ⇒ 미래의 수익과 비용을 예측할 때 투입요소로 사용될 수 있기 때문에 예측치를 가질 수 있으며, 종전
              기대에 대한 피드백을 제공함으로써 확인치를 가질 수 있음
            </div>
            <div style={{ color: "#8A8F98" }}>
              ⇒ 경영진이 경제적자원을 사용하는 책임을 얼마나 효율적이고 효과적으로 수행했는지를 평가하는 데 도움
            </div>
          </div>

          {/* (4) 사용가치/이행가치 */}
          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
            (4) 현행가치 : 사용가치와 이행가치의 특성
          </div>
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              ① <VK>기업 특유의 가정을 반영</VK>하며, 공정가치와는 달리{" "}
              <K>직접 관측될 수 없고 현금흐름기준 측정기법만으로 결정</K>
              <span style={memo}> ← not 객관적 측정치</span>
            </div>
            <div style={{ marginBottom: 6 }}>
              ② 자산을 취득하거나 부채를 인수할 때 발생하는 <K>거래원가는 포함하지 않으며</K>, 기업이 자산이나
              부채를 제거할 때 발생할 것으로 기대되는 거래원가의 현재가치는 <K>포함함</K>
              <span style={memo}> : 공정가치와 다름 · 순공정가치</span>
            </div>
            <div style={{ color: "#8A8F98" }}>
              ⇒ 미래순현금유입에 대한 예상치를 평가하는 데 사용할 수 있기 때문에 예측치를 가질 수 있으며, 사용
              가치나 이행가치의 종전 추정치에 관한 피드백을 제공하기 때문에 확인치를 가질 수 있음
            </div>
          </div>
        </ContentBox>

        {/* 2. 측정기준 선택시 고려요인 */}
        <ContentBox accent={ACCENT} label="2. 측정기준 선택시 고려요인">
          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 10 }}>
            (2) 고려요인 : 목적적합성
          </div>
          <div style={body}>
            <div style={{ marginBottom: 10, display: "flex", gap: 6 }}>
              <span style={{ color: "#5B6470" }}>1.</span>
              <span>
                <K>
                  가치변동에 관한 정보가 재무제표이용자들에게 중요할 경우 역사적원가는 목적적합한 정보를 제공하지
                  못할 수 있음
                </K>
              </span>
            </div>
            <div style={{ marginBottom: 10, display: "flex", gap: 6 }}>
              <span style={{ color: "#5B6470" }}>2.</span>
              <span>
                재화나 용역을 생산하고 판매하기 위해 간접적으로 현금흐름을 생산하는 여러 가지 경제적자원을
                결합하여 사용하는 경우, 역사적원가나 현행원가는 그 활동에 목적적합한 정보를 제공
              </span>
            </div>
            <div style={{ marginBottom: 14, display: "flex", gap: 6 }}>
              <span style={{ color: "#5B6470" }}>3.</span>
              <span>
                현금흐름을 직접 창출하는 자산과 부채의 경우, 가장 목적적합한 정보를 제공하는 측정기준은
                현행가치임
              </span>
            </div>
            <div style={{ marginBottom: 18, display: "flex", gap: 6 }}>
              <span style={{ color: "#5B6470" }}>4.</span>
              <span>
                <K>
                  계약상 현금흐름을 수취하기 위한 목적으로 금융자산과 금융부채를 관리하는 것과 관련된 경우
                  상각후원가는 목적적합한 정보를 제공
                </K>
              </span>
            </div>
          </div>

          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 10 }}>
            (5) 하나 이상의 측정기준의 선택
          </div>
          <div style={body}>
            <div style={{ marginBottom: 10, display: "flex", gap: 6 }}>
              <span style={{ color: "#5B6470" }}>5.</span>
              <span>
                기업의 재무상태와 재무성과를 충실히 표현하는 목적적합한 정보를 제공하기 위해 자산이나 부채,
                관련된 수익과 비용에 대해 하나 이상의 측정기준이 필요할 수 있음
              </span>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ color: "#5B6470" }}>6.</span>
              <span>
                자산이나 부채의 현행가치 변동으로 인해 발생한 총수익과 총비용은{" "}
                <K>
                  손익계산서에는 손익계산서에서 선택한 측정기준을 적용하여 측정한 수익이나 비용을 포함하고,
                  잔여 수익과 비용은 기타포괄손익으로 포함
                </K>
                <span style={{ color: "#8A8F98" }}>
                  {" "}
                  (예 : 기타포괄손익-공정가치측정 금융자산의 경우 당기손익계산서에서는 상각후원가법을 적용하고,
                  재무상태표에서는 공정가치법을 적용)
                </span>
              </span>
            </div>
          </div>
        </ContentBox>

        {/* 3. 측정과 관련한 기타사항 */}
        <ContentBox accent={ACCENT} label="3. 측정과 관련한 기타사항">
          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
            (1) 자본의 측정
          </div>
          <div style={{ ...body, marginBottom: 16 }}>
            <div style={{ marginBottom: 6 }}>
              ① 자본의 총장부금액인 <K>총자본은 직접 측정하지 않으며</K>, 인식된 모든 자산의 장부금액에서 인식된
              모든 부채의 장부금액을 차감한 금액으로 측정함
            </div>
            <div style={{ marginBottom: 6 }}>
              ② 한편, 일반목적 재무제표는 기업의 가치를 보여주도록 설계되지 않았기 때문에{" "}
              <K>자본의 총장부금액은 일반적으로 기업의 자본청구권에 대한 시가총액과 동일하지 않음</K>
            </div>
            <div style={{ marginBottom: 6 }}>
              ③ 총자본은 직접 측정하지 않지만,{" "}
              <K>자본의 일부 종류와 자본의 일부 구성요소에 대한 장부금액은 직접 측정하는 것이 적절할 수 있음</K>
              <span style={{ color: "#8A8F98" }}> (예 : 주식선택권의 측정)</span>
            </div>
            <div>
              ④ <K>총자본은 일반적으로 양(+)의 값이지만</K> 어떤 자산과 부채가 인식되는지와 어떻게 측정되는지에
              따라 <K>음(−)의 값을 가질 수 있음</K>
              <span style={{ color: "#8A8F98" }}> (예 : 완전자본잠식)</span>
            </div>
          </div>

          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 4 }}>
            (2) 현금흐름기준 측정기법
          </div>
          <div style={{ ...memo, marginBottom: 8 }}>( 현재가치모형 )</div>
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              ① 측정치를 직접 관측할 수 없는 경우 측정치를 추정하는 한 가지 방법은{" "}
              <K>현금흐름기준 측정기법을 사용하는 것</K>임
              <span style={{ color: "#8A8F98" }}> (예 : 공정가치와 사용가치를 추정하는 기법)</span>
            </div>
            <div>
              ② 현금흐름기준 측정기법은 <K>측정기준이 아니며, 측정기준을 적용하는 데 사용되는 기법임</K>
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-measurement" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 재무제표 요소의 분류 (중급재무회계 CH.01)
=================================================== */
function FaClassificationContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.01" title="재무제표 요소의 분류" />

        <ContentBox accent={ACCENT} label="1. 수익과 비용의 분류">
          <div style={{ display: "flex", gap: 12 }}>
            {/* 왼쪽 묶음 표시 */}
            <div
              style={{
                width: 10,
                flexShrink: 0,
                borderTop: `1.5px solid ${ACCENT}`,
                borderBottom: `1.5px solid ${ACCENT}`,
                borderLeft: `1.5px solid ${ACCENT}`,
                borderRadius: "3px 0 0 3px",
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ ...memo, marginBottom: 6, fontSize: 11.5 }}>재무성과표</div>

              <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
                (1) 손익계산서의 당기손익
              </div>
              <div style={{ ...body, marginBottom: 18 }}>
                <div style={{ marginBottom: 6 }}>
                  ① 보고기간의 <K>기업 재무성과에 관한 정보의 주요 원천</K>이며,{" "}
                  <K>모든 수익과 비용은 원칙적으로 손익계산서에 포함하여 당기손익으로 분류</K>
                </div>
                <div>
                  ② 역사적 원가 측정기준에서 발생한 수익과 비용은 손익계산서에 포함
                  <span style={{ color: "#8A8F98" }}> (예 : 금융자산의 이자수익)</span>
                </div>
              </div>

              <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
                (2) 손익계산서 이외의 기타포괄손익
              </div>
              <div style={body}>
                <div style={{ marginBottom: 6 }}>
                  ① 예외적인 상황에서는 <K>자산이나 부채의 현행가치의 변동으로 인한 수익이나 비용을
                  기타포괄손익에 포함하도록 결정할 수 있음</K>
                </div>
                <div style={{ marginBottom: 6 }}>
                  ② 재분류가 보다 목적적합한 정보를 제공하는 손익계산서가 되거나 미래 기간의 기업 재무성과를
                  보다 충실하게 표현하는 경우에{" "}
                  <K>기타포괄손익에 포함된 수익과 비용은 미래 기간에 기타포괄손익에서 당기손익으로 재분류함</K>
                  <span style={memo}> (원칙 : 채/해/파)</span>
                </div>
                <div>
                  ③ 재분류되어야 할 기간이나 금액을 식별할 명확한 근거가 없다면,{" "}
                  <K>기타포괄손익에 포함된 수익과 비용이 후속적으로 재분류되지 않도록 결정할 수 있음</K>
                  <span style={memo}> (예외 : 재/부/재/지)</span>
                </div>
              </div>
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-classification" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 자본과 자본유지개념 (중급재무회계 CH.02)
=================================================== */
function FaCapitalMaintenanceContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12 };
  const th = { ...frameTh, fontSize: 11 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.02 이익측정과 측정기준" title="자본과 자본유지개념" />

        {/* 1. 자본의 개념 */}
        <ContentBox accent={ACCENT} label="1. 자본의 개념">
          <div style={{ ...body, marginBottom: 14 }}>
            <div style={{ marginBottom: 10 }}>
              (1) <K>재무자본유지개념</K>
              <div
                style={{
                  marginTop: 6,
                  padding: "10px 12px",
                  background: "#12181F",
                  border: "1px solid #2A3038",
                  borderRadius: 4,
                  fontFamily: mono,
                  fontSize: 12,
                  color: "#EDE7D9",
                }}
              >
                재무자본유지개념에서 이익 = 기말 화폐자본 − 기초 화폐자본 − (소유주투자 − 소유주분배)
              </div>
            </div>
            <div>
              (2) <K>실물자본유지개념</K>
              <div
                style={{
                  marginTop: 6,
                  padding: "10px 12px",
                  background: "#12181F",
                  border: "1px solid #2A3038",
                  borderRadius: 4,
                  fontFamily: mono,
                  fontSize: 12,
                  color: "#EDE7D9",
                }}
              >
                실물자본유지개념에서 이익 = 기말 실물자본 − 기초 실물자본 − (소유주투자 − 소유주분배)
              </div>
            </div>
          </div>

          <div style={{ color: "#8A8F98", fontSize: 11.5, marginBottom: 6 }}>
            [자본유지개념에 따른 이익의 종류]
          </div>
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ width: "100%", minWidth: 480, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 90 }}>구분</th>
                  <th style={th}>명목화폐단위</th>
                  <th style={th}>불변구매력단위</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>
                    <span style={memo}>2개</span> 재무자본
                  </td>
                  <td style={{ ...td, textAlign: "center" }}>
                    <K>명목재무자본</K>
                    <div style={{ color: "#8A8F98", fontSize: 10.5 }}>(역사적 원가회계)</div>
                  </td>
                  <td style={{ ...td, textAlign: "center" }}>
                    <K>불변구매력재무자본</K>
                    <div style={{ color: "#8A8F98", fontSize: 10.5 }}>(일반물가수준회계)</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    <span style={memo}>1개</span> 실물자본
                  </td>
                  <td style={{ ...td, textAlign: "center" }}>
                    <K>실물자본</K>
                    <div style={{ color: "#8A8F98", fontSize: 10.5 }}>(현행원가회계)</div>
                  </td>
                  <td style={{ ...td, textAlign: "center" }}>개념체계상의 규정은 없음</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 }}>
            (3) 개념체계에 의한 자본개념의 선택방법
          </div>
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              ① <K>재무자본유지개념</K> : 재무제표의 이용자가 주로{" "}
              <K>명목상의 투하자본이나 투하자본의 구매력 유지에 관심이 있는 경우</K>{" "}
              <K>재무자본유지개념을 선택</K>하여 적용함. 재무자본유지개념은 특정한 측정기준의 적용을 요구하지
              아니하며, 측정기준의 선택은 기업이 유지하려는 재무자본의 유형(명목화폐자본과 불변구매력자본)과
              관련됨
            </div>
            <div>
              ② <K>실물자본유지개념</K> : 재무제표의 이용자가 주로{" "}
              <K>기업의 조업능력 유지에 관심이 있는 경우</K> 실물자본유지개념을 선택하여 적용하며,
              실물자본유지개념을 사용하기 위해서는 측정기준으로{" "}
              <VK>현행원가를 사용해야 함</VK>
              <div style={{ ...memo, marginTop: 4 }}>↑ 구매력</div>
            </div>
          </div>

          <div style={{ color: "#8A8F98", fontSize: 11.5, margin: "16px 0 6px" }}>[가격변동효과의 인식방법]</div>
          <div style={{ overflowX: "auto", marginBottom: 14 }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 110 }} colSpan={2}>기말자본</th>
                  <th style={th}>명목재무자본</th>
                  <th style={th}>불변구매력재무자본</th>
                  <th style={th}>실물자본</th>
                </tr>
              </thead>
              <tbody>
                {/* R1: 가격변동효과초과분 — 세 자본개념 모두 투자이익 */}
                <tr>
                  <td style={{ ...frameTdLabel, width: 100 }} colSpan={2}>
                    가격변동효과초과분
                  </td>
                  <td style={{ ...td, textAlign: "center", verticalAlign: "middle" }} rowSpan={3}>
                    투자이익
                  </td>
                  <td style={{ ...td, textAlign: "center", verticalAlign: "middle" }} rowSpan={2}>
                    투자이익
                  </td>
                  <td style={{ ...td, textAlign: "center", verticalAlign: "middle" }}>투자이익</td>
                </tr>
                {/* R2: 물가상승효과 초과분 (가격변동효과 묶음의 첫 줄) */}
                <tr>
                  <td style={{ ...frameTdLabel, width: 70 }} rowSpan={2}>
                    가격변동효과
                  </td>
                  <td style={frameTdLabel}>물가상승효과 초과분</td>
                  <td style={{ ...td, textAlign: "center", verticalAlign: "middle" }} rowSpan={3}>
                    유지해야할 자본
                  </td>
                </tr>
                {/* R3: 물가상승효과 (가격변동효과 묶음의 둘째 줄) */}
                <tr>
                  <td style={frameTdLabel}>물가상승효과</td>
                  <td style={{ ...td, textAlign: "center", verticalAlign: "middle" }} rowSpan={2}>
                    유지해야할 자본
                  </td>
                </tr>
                {/* R4: 명목재무자본 — 세 자본개념 모두 유지해야할 자본 */}
                <tr>
                  <td style={frameTdLabel} colSpan={2}>명목재무자본</td>
                  <td style={{ ...td, textAlign: "center", verticalAlign: "middle" }}>유지해야할 자본</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ ...body, color: "#8A8F98", fontSize: 11.5 }}>
            ⇒ 오른쪽으로 갈수록(명목재무자본 → 불변구매력재무자본 → 실물자본) <K>유지해야 할 자본으로 분류되는
            범위가 넓어지고, 투자이익으로 인식되는 범위는 좁아지는 계단식 구조</K>
          </div>

          <div style={body}>
            ③ 개념체계 : 초인플레이션 하에 있는 통화로 보고해야 하는 기업의 경우와 같은 예외적 상황을
            제외하고는, 특정한 모형의 사용을 규정하려는 의도를 가지고 있지는 않으며, 목적적합성과 신뢰성의
            균형을 고려하여 <K>경영자가 선택가능함</K>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-capital-maintenance" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 이익의 보고방법 (중급재무회계 CH.02)
=================================================== */
function FaIncomeReportingContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.02 이익측정과 측정기준" title="이익의 보고방법" />

        {/* 1. 기타포괄손익 */}
        <ContentBox accent={ACCENT} label="1. 기타포괄손익">
          <div style={{ ...body, marginBottom: 10 }}>
            (1) <K>당기손익으로 재분류조정하지 않는 기타포괄손익</K>
          </div>
          <div
            style={{
              marginBottom: 10,
              padding: "8px 10px",
              background: "#12181F",
              border: "1px solid #2A3038",
              borderRadius: 4,
              fontFamily: mono,
              fontSize: 11.5,
              color: CRITICAL_COLOR,
            }}
          >
            제거시 분개 : 기포누 ××× | 이익잉여금 ×××
          </div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 8 }}>
            <div style={{ marginBottom: 5 }}>
              ① 유형자산과 무형자산의 <Mn>재</Mn>평가잉여금의 변동손익
            </div>
            <div style={{ marginBottom: 5 }}>
              ② 당기손익-공정가치 측정항목으로 지정한 특정 금융<Mn>부</Mn>채의
              신용위험 변동으로 인한 공정가치 변동손익
            </div>
            <div style={{ marginBottom: 5 }}>
              ③ 확정급여제도의 <Mn>재</Mn>측정요소
            </div>
            <div>
              ④ 기타포괄손익-공정가치 측정항목으로 지정한{" "}
              <Mn>지</Mn>분상품에 대한 투자에서 발생한 손익
            </div>
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            (2) <K>당기손익으로 재분류조정하는 기타포괄손익</K>
          </div>
          <div
            style={{
              marginBottom: 10,
              padding: "8px 10px",
              background: "#12181F",
              border: "1px solid #2A3038",
              borderRadius: 4,
              fontFamily: mono,
              fontSize: 11.5,
              color: CRITICAL_COLOR,
            }}
          >
            제거시 분개 : OCI 손실 ××× | 관련자산 처분이익 ×××
          </div>
          <div style={{ ...body, paddingLeft: 8 }}>
            <div style={{ marginBottom: 5 }}>
              ① 기타포괄손익-공정가치로 측정하는 <Mn>채</Mn>무상품에 대한
              투자에서 발생한 손익
            </div>
            <div style={{ marginBottom: 5 }}>
              ② <Mn>해</Mn>외사업장의 재무제표 환산으로 인한 손익
            </div>
            <div style={{ marginBottom: 10 }}>
              ③ 현금흐름위험회피에서 위험회피수단인 <Mn>파</Mn>생상품평가손익
              중 위험회피에 효과적인 부분
            </div>

          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-income-reporting" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 공정가치 측정 (중급재무회계 CH.02)
=================================================== */
function FaFairValueContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const sub = { color: "#8A8F98", fontSize: 11.5 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.02 이익측정과 측정기준" title="공정가치 측정" />

        {/* 1. 공정가치의 의의 */}
        <ContentBox accent={ACCENT} label="1. 공정가치의 의의">
          <div style={{ ...memo, marginBottom: 10 }}>공정가치 ⊃ 시장가치</div>

          <div style={{ ...body, marginBottom: 12 }}>
            (1) 공정가치는 '측정일'에 '<K>시장참여자 사이의 정상거래</K>'에서 자산을 매도하면서 수취하거나
            부채를 이전하면서 지급하게 될 '<K>유출가격</K>'을 말하며, 시장에 근거한 측정치이므로{" "}
            <VK>기업 특유의 측정치가 아님</VK>
            <div style={{ ...memo, marginTop: 4 }}>↑ not 주관적 측정치</div>
          </div>

          <div style={body}>
            (2) 공정가치는 시장에 근거한 측정치이므로, 시장참여자의 위험에 대한 가정을 포함하여, 시장참여자가
            자산이나 부채의 가격을 결정할 때 사용하게 될 가정을 사용하여 측정된다.{" "}
            <K>기업이 자산을 보유하고자 하는 의도</K>나 부채를 결제 또는 이행하고자 하는 의도는 공정가치를
            측정할 때 <K>고려하지 않음</K>
          </div>
        </ContentBox>

        {/* 2. 관측가능한 시장거래나 시장정보를 이용할 수 있는 경우 */}
        <ContentBox accent={ACCENT} label="2. 관측가능한 시장거래나 시장정보를 이용할 수 있는 경우">
          <div style={{ ...memo, marginBottom: 10 }}>: 관측치 이용</div>

          <div style={{ ...body, marginBottom: 12 }}>
            (1) 자산이나 부채에 대한 주된 시장이 있는 경우에는 다른 시장의 가격이 측정일에 잠재적으로 더
            유리하다고 하더라도, <K>주된 시장의 가격으로 공정가치를 측정</K>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (2) <K>주된 시장이 없는 경우 가장 유리한 시장을 주된 시장으로 간주</K>하여 유리한 시장의 가격으로
            공정가치를 측정
            <div style={{ marginTop: 4 }}>
              <span style={sub}>(유리한 시장의 판단기준 : </span>
              <Mn>매</Mn>도가격 − <Mn>운</Mn>송원가 − <Mn>거</Mn>래원가<span style={sub}>)</span>
            </div>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (3) 공정가치를 측정하는 경우 매도가격에서 운송원가는 차감하지만, 거래원가인 판매수수료는 차감하지
            아니함
            <div
              style={{
                marginTop: 6,
                padding: "10px 12px",
                background: "#12181F",
                border: "1px solid #2A3038",
                borderRadius: 4,
                fontFamily: mono,
                fontSize: 12,
                color: "#C7C2B4",
                lineHeight: 2,
              }}
            >
              <div>
                <Mn>매</Mn>도가격 − <Mn>운</Mn>송원가 = <VK>공정가치</VK>
              </div>
              <div>
                공정가치 − <Mn>거</Mn>래원가 = <VK>순공정가치</VK>
              </div>
            </div>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (4) 비금융자산의 공정가치 측정시에는 시장참여자가 경제적 효익을 창출하기 위하여 그 자산을 최고
            최선으로 사용하거나 혹은 최고 최선으로 사용할 다른 시장참여자에게 그 자산을 매도하는 시장참여자의
            능력을 고려함, 즉 기업이 다르게 사용할 의도가 있더라도{" "}
            <K>시장참여자의 관점에서 사용을 고려함</K>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (5) 부채와 지분상품의 공정가치 측정시에는 부채나 지분상품의 공정가치는 측정일에 동일 항목을
            자산으로 보유하고 있는 시장참여자의 관점에서 측정하며, 부채와 지분상품을 다른 상대방이 자산으로
            보유하지 않는 경우 부채를 부담하거나 지분상품에 대한 청구권을 발행하였던 시장참여자의 관점에서
            가치평가기법을 사용하여 부채나 지분상품의 공정가치를 측정
          </div>

          <div style={body}>
            (6) <K>거래가격은</K> 자산을 취득하면서 지급하거나 부채를 인수하면서 수취하는 가격인{" "}
            <K>유입가격</K>임. 공정가치는 자산을 매도하면서 수취하거나 부채를 이전하면서 지급하게 될 가격인
            유출가격이다. 거래일에 자산을 구입하는 거래가 그 자산을 매도하게 될 시장에서 이루어지는 경우
            일반적으로 거래가격은 공정가치와 일치하지만,{" "}
            <K>거래가격과 공정가치가 항상 일치하는 것은 아님</K>
            <div style={{ ...memo, marginTop: 4 }}>↑ 금·생·수의 경우 : 최초 취득 손익 인식</div>
          </div>
        </ContentBox>

        {/* 3. 관측가능한 시장거래나 시장정보를 이용할 수 없는 경우 */}
        <ContentBox accent={ACCENT} label="3. 관측가능한 시장거래나 시장정보를 이용할 수 없는 경우">
          <div style={{ ...memo, marginBottom: 10 }}>: 계산치 이용</div>

          <div style={{ ...body, marginBottom: 12 }}>
            (1) 공정가치 산정방법 : 관측가능한 시장거래나 시장정보를 이용할 수 없는 경우에는{" "}
            <K>가치평가기법을 이용</K>하여 공정가치를 측정
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (2) 가치평가기법의 종류 : ① 시장접근법 ② 원가접근법 ③ 이익접근법
          </div>

          <div style={{ ...body, marginBottom: 14 }}>
            ⇒ 가치평가기법을 적용하는 경우 관련된 <K>관측가능한 투입변수의 사용을 최대화</K>하고{" "}
            <K>관측가능하지 않은 투입변수의 사용을 최소화</K>
          </div>

          <div
            style={{
              padding: "12px 14px",
              background: "#12181F",
              border: "1px solid #2A3038",
              borderRadius: 4,
              fontFamily: mono,
              fontSize: 12,
              color: "#C7C2B4",
              display: "flex",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <span>투입변수</span>
            <span style={{ color: CONNECTOR_COLOR }}>⟶</span>
            <span>가치평가기법(모형)</span>
            <span style={{ color: CONNECTOR_COLOR }}>⟶</span>
            <span>공정가치 계산</span>
          </div>
        </ContentBox>

        {/* 4. 공정가치 서열체계 */}
        <ContentBox accent={ACCENT} label="4. 공정가치 서열체계">
          <div style={{ ...body, marginBottom: 6 }}>
            ⇒ 수준 1 투입변수 : 측정일에 동일한 자산이나 부채에 대한 접근할 수 있는 활성시장의 공시가격 정보
          </div>
          <div style={{ ...body, marginBottom: 6 }}>
            ⇒ 수준 2 투입변수 : 공시가격 외에 자산이나 부채 관련 직접적으로나 간접적으로 관측할 수 있는 정보
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            ⇒ 수준 3 투입변수 : 자산이나 부채에 대한 관측할 수 없는 정보
          </div>

          <div style={body}>
            ⇒ 위의 공정가치 서열체계는 가치평가기법에의 <K>투입변수에 우선순위를 부여하는</K> 것이지,
            공정가치를 측정하기 위해 사용하는 <K>가치평가기법에 우선순위를 부여하는 것은 아님</K>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-fair-value" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   소분류 목록 화면 상단에 함께 보여줄 내용
   - 소분류에 intro: "키" 를 지정하면 그 화면 위쪽에 표시됨
=================================================== */
/* ===================================================
   재무회계 소분류 구조
=================================================== */
/* ===================================================
   내용: 전체재무제표 (중급재무회계 CH.03)
=================================================== */
function FaFullStatementsContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.03 재무제표 표시와 공시" title="전체재무제표" />

        <ContentBox accent={ACCENT} label="1. 한국채택국제회계기준의 적용대상 전체재무제표">
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>
                    구 분
                  </th>
                  <th style={th}>재무제표의 종류</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 130, verticalAlign: "middle" }} rowSpan={3}>
                    전체재무제표
                    <div style={{ fontSize: 11, fontWeight: 400, color: "#8A8F98" }}>
                      (비교정보 포함)
                    </div>
                  </td>
                  <td style={{ ...frameTdLabel, width: 100, verticalAlign: "middle" }} rowSpan={2}>
                    주요 재무제표
                  </td>
                  <td style={td}>재무상태표</td>
                </tr>
                <tr>
                  <td style={td}>포괄손익계산서 (재무성과표), 자본변동표, 현금흐름표</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, verticalAlign: "middle" }}>기타 재무제표</td>
                  <td style={td}>주석</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ 주요 재무제표 : 재무상태표, 포괄손익계산서, 자본변동표와 현금흐름표로 전체재무제표에서
            동등한 비중으로 표시하며, 자산과 부채, 자본, 수익, 비용, 현금흐름에 대한 구조화된 요약정보를
            제공하는 역할
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ 주석 : 추가정보를 제공하여 주요 재무제표를 보완하는 역할
          </div>

          <div style={body}>
            ⇒ 상법등 관련 법규에서 이익잉여금처분계산서의 작성을 요구하는 경우에는 재무상태표의
            이익잉여금에 대한 보충정보로서 <K>이익잉여금처분계산서를 주석으로 공시</K>
          </div>
        </ContentBox>

        {/* 2. 재무제표의 연관관계 */}
        <ContentBox accent={ACCENT} label="2. 재무제표의 연관관계">
          <div style={{ overflowX: "auto" }}>
            <svg
              viewBox="0 0 850 410"
              style={{ width: "100%", minWidth: 700, display: "block" }}
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <marker id="fsArrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#8A8F98" />
                </marker>
              </defs>

              {/* 제목 · 재무상태표 외곽선 */}
              <text x="395" y="18" textAnchor="middle" fill="#EDE7D9" fontSize="14" fontWeight="700">
                재무상태표
              </text>
              <line x1="150" y1="32" x2="640" y2="32" stroke="#EDE7D9" strokeWidth="2" />
              <line x1="380" y1="32" x2="380" y2="378" stroke="#EDE7D9" strokeWidth="2" />
              <line x1="150" y1="378" x2="640" y2="378" stroke="#EDE7D9" strokeWidth="2" />

              {/* 좌변 (자산) */}
              <rect x="152" y="42" width="220" height="38" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="262" y="66" textAnchor="middle" fill="#C7C2B4" fontSize="13">현금및현금성자산</text>

              <rect x="152" y="86" width="220" height="38" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="262" y="110" textAnchor="middle" fill="#C7C2B4" fontSize="13">기타의 유동자산</text>

              <rect x="152" y="130" width="220" height="242" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="262" y="256" textAnchor="middle" fill="#C7C2B4" fontSize="13">비유동자산</text>

              {/* 우변 (부채) */}
              <rect x="388" y="42" width="250" height="38" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="513" y="66" textAnchor="middle" fill="#C7C2B4" fontSize="13">유동부채</text>

              <rect x="388" y="86" width="250" height="38" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="513" y="110" textAnchor="middle" fill="#C7C2B4" fontSize="13">비유동부채</text>

              {/* 우변 (자본) */}
              <rect x="388" y="130" width="96" height="98" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="436" y="184" textAnchor="middle" fill="#C7C2B4" fontSize="13">납입자본</text>
              <rect x="490" y="130" width="148" height="46" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="564" y="158" textAnchor="middle" fill="#C7C2B4" fontSize="13">자본금</text>
              <rect x="490" y="182" width="148" height="46" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="564" y="210" textAnchor="middle" fill="#C7C2B4" fontSize="13">자본잉여금</text>

              <rect x="388" y="234" width="96" height="98" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="436" y="288" textAnchor="middle" fill="#C7C2B4" fontSize="13">기타자본</text>
              <rect x="490" y="234" width="148" height="46" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="564" y="262" textAnchor="middle" fill="#C7C2B4" fontSize="13">자본조정</text>
              <rect x="490" y="286" width="148" height="46" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="564" y="314" textAnchor="middle" fill="#C7C2B4" fontSize="12">기타포괄손익누계</text>

              <rect x="388" y="338" width="250" height="34" rx="6" fill="#171D24" stroke="#3A4048" />
              <text x="513" y="360" textAnchor="middle" fill="#C7C2B4" fontSize="13">이익잉여금</text>

              {/* 현금흐름표 (좌측) */}
              <line x1="40" y1="42" x2="150" y2="42" stroke="#5B6470" strokeDasharray="4 3" />
              <line x1="40" y1="80" x2="150" y2="80" stroke="#5B6470" strokeDasharray="4 3" />
              <line
                x1="132" y1="46" x2="132" y2="76"
                stroke="#8A8F98" markerStart="url(#fsArrow)" markerEnd="url(#fsArrow)"
              />
              <text x="42" y="65" fill="#EDE7D9" fontSize="12" fontWeight="700">현금흐름표</text>

              {/* 포괄손익계산서 (안쪽) */}
              <line x1="640" y1="286" x2="700" y2="286" stroke="#5B6470" strokeDasharray="4 3" />
              <line x1="640" y1="372" x2="700" y2="372" stroke="#5B6470" strokeDasharray="4 3" />
              <line
                x1="656" y1="290" x2="656" y2="368"
                stroke="#8A8F98" markerStart="url(#fsArrow)" markerEnd="url(#fsArrow)"
              />
              <text x="666" y="334" fill="#EDE7D9" fontSize="12" fontWeight="700">포괄손익계산서</text>

              {/* 자본변동표 (바깥쪽) */}
              <line x1="640" y1="130" x2="790" y2="130" stroke="#5B6470" strokeDasharray="4 3" />
              <line x1="640" y1="372" x2="790" y2="372" stroke="#5B6470" strokeDasharray="4 3" />
              <line
                x1="772" y1="134" x2="772" y2="368"
                stroke="#8A8F98" markerStart="url(#fsArrow)" markerEnd="url(#fsArrow)"
              />
              <text x="782" y="256" fill="#EDE7D9" fontSize="12" fontWeight="700">자본변동표</text>
            </svg>
          </div>
        </ContentBox>

        {/* 3. 재무제표 작성의 기본원칙 */}
        <ContentBox accent={ACCENT} label="3. 재무제표 작성의 기본원칙">
          <div style={{ ...body, marginBottom: 12 }}>
            (1) 공정한 표시와 한국채택국제회계기준의 준수 : 한국채택국제회계기준을 <K>모두 준수하여</K>{" "}
            작성된 재무제표는 공정하게 표시된 재무제표로 간주하며, 부적절한 회계정책은 이에 대하여 공시나
            주석 또는 보충 자료를 통해 설명하더라도 정당화될 수 없음
            <div style={{ ...memo, marginTop: 4 }}>↑ not 대부분</div>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ 극히 드문 상황에서 한국채택국제회계기준의 요구사항을 준수하는 것이 재무제표의 목적과 상충되어
            재무제표이용자의 오해를 유발할 수 있는 경우 <Ex />
            <K>관련 규정에서 일탈을 의무화하거나 금지하지 않고 있는 경우에 한하여</K>, 한국채택국제회계기준을{" "}
            <K>달리 적용하는 것은 가능</K>할 수 있음
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ 관련 감독체계가 요구사항으로부터의 일탈을 금지하는 경우에는 관련 상충내용을 주석으로 공시
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (2) 계속기업의 가정 : 재무제표를 계속기업을 전제로 작성하며, 예외적으로 청산 또는 경영활동의
            중단 외에 다른 현실적 대안이 없는 경우에는 <Ex />
            <K>계속기업의 기준하에 작성하지 않음</K>. 보고기간 말로부터 향후 12개월 기간에 대하여
            계속기업으로서의 존속가능성을 평가
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ 상당 기간 계속사업이익을 보고한 경우 자세한 분석이 없이도 계속기업을 전제로 한 회계처리가
            적절하다는 결론을 내릴 수 있음
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (3) 발생기준의 가정 : <Ex />
            <K>현금흐름 정보를 제외</K>하고는 현금주의회계가 아닌 발생기준회계를 사용하여 재무제표를 작성
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (4) 보고빈도의 기간 : 전체재무제표는 적어도 1년을 보고빈도로 하여 작성하며, 예외적으로
            보고기간종료일을 변경하는 경우 재무제표의 <Ex />
            <K>보고기간이 1년을 초과하거나 미달할 수도 있음</K>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (5) 표시와 공시, 분류의 일관성 : 재무제표 항목의 표시와 공시, 분류는 매기 동일해야 비교가능성이
            제고되므로, 일관성을 유지해야 함. 예외적으로 <Ex />
            <K>영업환경의 변화나 회계기준의 요구로 인하여 변경이 가능</K>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ <Ex />
            한국채택국제회계기준의 요구하여 표시 또는 공시되는{" "}
            <K>정보가 중요하지 않다면 해당 정보를 제공할 필요는 없음</K>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (6) 비교정보의 대상 : 원칙적으로 당기 재무제표에 보고되는 모든 금액은 전기와의 비교정보를 함께
            표시하며, 필요하다면 서술형 정보의 경우에도 비교정보를 공시함
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ <Ex />
            <K>소급법 적용</K>(예 회계정책변경, 오류수정)으로 전기 초의 재무상태 정보에 중요한 영향을 미치는
            경우 <K>전기 초의 재무상태표를 추가 작성</K>하여, 세 개의 재무상태표와 두 개의 그 밖의 재무제표를
            비교함
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (7) 통합과 세분화 : <Ex />
            <K>공유되는 특성을 기준으로 단일항목으로 통합</K>하여 별도표시하며, 공유되지 않는 특성을 기준으로
            여러항목으로 세분화하여 별도표시. 주요 재무제표가 아닌 주석에서 항목을 세분화하여 공시할 수도
            있음
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            <span
              style={{
                fontFamily: mono,
                fontSize: 10,
                fontWeight: 700,
                color: "#FFFFFF",
                background: CRITICAL_COLOR,
                borderRadius: 3,
                padding: "2px 6px",
                marginRight: 6,
              }}
            >
              중요함
            </span>
            (8) 상계 : <Ex />
            <K>회계기준에서 요구하거나 허용</K>하지 않는 한 자산과 부채 그리고 수익과 비용의 상계는 허용되지
            않음. 단, <VK>자산의 평가손실충당금은 부채가 아니므로 충당금의 순액보고는 상계가 아님</VK>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ 비유동자산의 처분손익은 처분대금에서 그 자산의 장부금액과
            관련처분비용을 차감하여 표시, 충당부채와 관련된 지출을 제3자와의
            계약관계에 따라 보전받는 경우에 당해 지출과 보전받는 금액에 대한 수익과 비용은 상계하여 순액으로
            표시가능
          </div>

          <div style={body}>
            ⇒ 외환손익 또는 단기매매금융상품에서
            발생하는 손익과 같이 유사한 거래의 집합에서 발생하는 동일한 손익계산서 범주의 차익과 차손은
            상계하여 순액으로 표시가능
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-full-statements" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 재무상태표 (중급재무회계 CH.03)
=================================================== */
/* ===================================================
   내용: 수취채권 (중급재무회계 CH.04)
=================================================== */
function FaReceivablesContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const jTd = { ...frameTd, fontSize: 12.5, fontFamily: mono };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.04 현금과 수취채권" title="수취채권" />

        {/* 3. 매출채권의 양도 */}
        <ContentBox accent={ACCENT} label="1. 매출채권의 양도">
          <div style={{ ...body, marginBottom: 4 }}>
            (1) 제거조건이 충족되는 양도(매각거래) : 위험과 보상의 대부분이 이전되는 사례
            <span style={{ ...memo, marginLeft: 6 }}>← 가치하락 책임 X</span>
          </div>
          <div style={{ ...memo, marginBottom: 8 }}>즉시암기</div>

          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ① 금융자산을 <K>아무런 조건 없이</K> 매도한 경우
            <br />
            ② 양도자가 매도한 금융자산을{" "}
            <K>재매입시점의 공정가치로 재매입할 수 있는 권리</K>를 보유하는 경우
            <br />
            ③ 양도자가 매도한 금융자산에 대한 콜옵션을 보유하고 있거나 양수자가 당해 금융자산에 대한
            풋옵션을 보유하고 있지만, 당해 <K>콜옵션이나 풋옵션이 깊은 외가격 상태</K>이기 때문에 만기
            이전에 당해 옵션이 내가격 상태가 될 가능성이 매우 낮은 경우
          </div>

          <div style={{ ...body, marginBottom: 6, fontSize: 12 }}>
            [제거조건을 충족하는 매출채권의 양도]
          </div>
          <div style={{ overflowX: "auto", marginBottom: 20 }}>
            <table style={{ width: "100%", minWidth: 480, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 80, verticalAlign: "middle" }} rowSpan={2}>
                    양도일
                  </td>
                  <td style={{ ...jTd, width: 40 }}>(차)</td>
                  <td style={jTd}>현&nbsp;&nbsp;금</td>
                  <td style={{ ...jTd, textAlign: "right" }}>9,700</td>
                  <td style={{ ...jTd, width: 40 }}>(대)</td>
                  <td style={jTd}>매출채권</td>
                  <td style={{ ...jTd, textAlign: "right" }}>10,000</td>
                </tr>
                <tr>
                  <td style={jTd}></td>
                  <td style={jTd}>매출채권제거손실</td>
                  <td style={{ ...jTd, textAlign: "right" }}>300</td>
                  <td style={jTd}></td>
                  <td style={jTd}></td>
                  <td style={jTd}></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (2) 제거조건이 충족되지 않는 양도(차입거래) : 위험과 보상의 대부분을 보유하는 사례
            <span style={{ ...memo, marginLeft: 6 }}>← 가치하락 책임 O</span>
          </div>
          <div style={{ ...memo, marginBottom: 8 }}>반복암기</div>

          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ① 양도자가 매도 후에 <K>미리 정한 가격</K>으로 또는 매도가격에 양도자에게 금전을 대여하였더라면
            그 대가로 받았을 이자수익을 더한 금액으로 <K>양도자산을 재매입하는 거래</K>
            <br />
            ② 유가증권의 대여계약을 체결한 경우
            <br />
            ③ 시장위험 익스포저를 양도자에게 다시 이전하는 총수익스왑을 체결하면서 금융자산을 매도
            <br />
            ④ 양도자가 매도한 금융자산에 대한 콜옵션을 보유하고 있거나 양수자가 해당 금융자산에 대한
            풋옵션을 보유하고 있으며, 해당 <K>콜옵션이나 풋옵션이 현재까지 깊은 내가격 상태</K>이기 때문에
            만기 이전에 해당 옵션이 외가격 상태가 될 가능성이 매우 낮은 경우
            <br />
            ⑤ 양도자가 발생 가능성이 높은{" "}
            <K>신용손실의 보상을 양수자에게 보증하면서 단기 수취채권을 매도</K>
          </div>

          <div style={{ ...body, marginBottom: 6, fontSize: 12 }}>
            [제거조건을 충족하지 않는 매출채권의 양도]
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 480, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 80, verticalAlign: "middle" }} rowSpan={2}>
                    양도일
                  </td>
                  <td style={{ ...jTd, width: 40 }}>(차)</td>
                  <td style={jTd}>현&nbsp;&nbsp;금</td>
                  <td style={{ ...jTd, textAlign: "right" }}>9,700</td>
                  <td style={{ ...jTd, width: 40 }}>(대)</td>
                  <td style={jTd}>단기차입금</td>
                  <td style={{ ...jTd, textAlign: "right" }}>10,000</td>
                </tr>
                <tr>
                  <td style={jTd}></td>
                  <td style={jTd}>이자비용(기간)</td>
                  <td style={{ ...jTd, textAlign: "right" }}>300</td>
                  <td style={jTd}></td>
                  <td style={jTd}></td>
                  <td style={jTd}></td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 4. 팩토링 */}
        <ContentBox accent={ACCENT} label="2. 팩토링">
          <div style={{ ...body, marginBottom: 4 }}>
            팩토링 : <span style={memo}>무이자부채권의 양도</span>
          </div>
          <div style={{ ...memo, marginBottom: 14, textAlign: "right" }}>존재 유의</div>

          <div style={{ ...body, marginBottom: 10 }}>
            (1) 팩토링에 따른 순현금유입액 : 채권명목금액 − <K>팩토링미수금(유보금)</K> − 팩토링수수료
          </div>
          <div style={{ ...body, marginBottom: 10 }}>
            (2) 정산시 추가 순현금유입액 : 팩토링미수금 − 매출환입·에누리·할인 등
          </div>
          <div style={body}>
            (3) 팩토링거래에 따른 총현금유입액 : 채권명목금액 − 팩토링수수료 − 매출환입·에누리·할인 등
          </div>
        </ContentBox>

        {/* 5. 어음할인 */}
        <ContentBox accent={ACCENT} label="3. 어음할인">
          <div style={{ ...body, marginBottom: 4 }}>
            어음할인 : <span style={memo}>이자부채권의 양도</span>
          </div>
          <div style={{ ...memo, marginBottom: 14, textAlign: "right" }}>계산 유의</div>

          <div style={{ ...body, marginBottom: 10 }}>
            (1) 어음할인에 따른 현금유입액 : 순현금유입액 = 어음상금액 + 만기표시이자 −{" "}
            <K>어음할인수수료</K>
          </div>
          <div style={{ ...body, marginBottom: 10 }}>
            (2) 어음할인시 어음 장부금액 : 받을어음 장부금액 = 어음상금액 × (1 + 표시이자율 × 경과월수 ÷
            12)
          </div>
          <div style={{ ...body, marginBottom: 16 }}>(3) 어음할인에 따른 손실 : (1) − (2)</div>

          <div style={{ ...body, marginBottom: 14 }}>
            ⇒ 단기채권인 어음할인의 경우 수수료는 (어음상금액 + 만기표시이자) × (어음할인율 × 잔여월수 ÷
            12개월)의 방식으로 계산된다.{" "}
            <K>어음할인율은 기초대비이자율이 아닌 기말대비이자율</K>이므로, 일반적으로 알고 있는 나누는
            개념의 할인공식을 이용하면 안 된다.{" "}
            <K>만기금액에 기간을 고려한 어음할인율을 곱해서 할인료를 계산한 후 이 금액을 만기금액에서
            차감한 금액이 어음할인으로 인한 현금수령액</K>
            이다.
            <span style={{ ...memo, marginLeft: 6 }}>유의</span>
          </div>

          <div style={{ ...body, marginBottom: 20 }}>
            ⇒ 받을어음상의 채권은 금액이 확정된 상태이므로 팩토링과 달리 팩토링미수금이 존재하지 않음
          </div>

          {/* 예4-11. 어음 양도시 할인율 */}
          <div style={{ ...memo, marginBottom: 8, fontWeight: 700 }}>예4-11. 어음 양도시 할인율</div>
          <div
            style={{
              padding: "16px 18px",
              background: "#12181F",
              border: "1px solid #2A3038",
              borderRadius: 4,
            }}
          >
            <div style={{ overflowX: "auto", marginBottom: 14 }}>
              <svg
                viewBox="0 0 560 130"
                style={{ width: "100%", minWidth: 460, display: "block" }}
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <marker id="noteArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#8B6BB5" />
                  </marker>
                </defs>
                <text x="30" y="20" fill="#EDE7D9" fontSize="14" fontWeight="700">t = 0</text>
                <line x1="10" y1="28" x2="80" y2="28" stroke="#EDE7D9" strokeWidth="1.5" />
                <text x="30" y="60" fill="#EDE7D9" fontSize="15" fontWeight="700">80</text>

                <text x="270" y="44" fill="#C94F4F" fontSize="13" fontWeight="700">이자</text>
                <text x="270" y="66" fill="#C94F4F" fontSize="15" fontWeight="700">20</text>
                <line
                  x1="90" y1="58" x2="430" y2="58"
                  stroke="#8B6BB5" strokeWidth="1.5" markerEnd="url(#noteArrow)"
                />

                <text x="470" y="20" fill="#EDE7D9" fontSize="14" fontWeight="700">t = 1</text>
                <line x1="450" y1="28" x2="530" y2="28" stroke="#EDE7D9" strokeWidth="1.5" />
                <text x="470" y="60" fill="#EDE7D9" fontSize="15" fontWeight="700">100</text>

                <line x1="270" y1="72" x2="270" y2="90" stroke="#8B6BB5" strokeWidth="1.3" />
                <line x1="270" y1="90" x2="500" y2="90" stroke="#8B6BB5" strokeWidth="1.3" />
                <text x="290" y="106" fill="#C7C2B4" fontSize="12">기초대비금리 : 20/80 = 25%</text>
                <text x="290" y="126" fill="#C7C2B4" fontSize="12">기말대비금리 : 20/100 = 20%</text>
              </svg>
            </div>

            <div style={{ ...body, fontSize: 12, marginBottom: 4 }}>
              기초대비금리 25% <span style={{ color: CONNECTOR_COLOR }}>←</span> 장기채권 금리표시 (장기미지급금,
              사채할인시)
            </div>
            <div style={{ ...body, fontSize: 12, marginBottom: 12 }}>
              기말대비금리 20% <span style={{ color: CONNECTOR_COLOR }}>←</span> 단기채권 금리표시 (어음할인,
              상품권할인시)
            </div>

            <div style={{ ...body, fontFamily: mono, fontSize: 12, marginBottom: 4 }}>
              t=1 : 100 ÷ (1 + 25%) = 80 → 기초대비금리의 현재가치 계산법
            </div>
            <div style={{ ...body, fontFamily: mono, fontSize: 12 }}>
              t=0 : 100 − 100 × 20% = 80 → 기말대비금리의 현재가치 계산법
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-receivables" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 재고자산 취득원가의 결정 (중급재무회계 CH.05)
=================================================== */
function FaInventoryCostContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };

  const stage = {
    background: "#171D24",
    border: "1px solid #3A4048",
    borderRadius: 6,
    padding: "12px 14px",
    color: "#C7C2B4",
    fontSize: 12.5,
  };
  const stageNo = { color: ACCENT, fontFamily: mono, fontSize: 11, marginBottom: 4 };
  const sideLabel = {
    color: "#8A8F98",
    fontSize: 11,
    fontFamily: mono,
    textAlign: "center",
    lineHeight: 1.5,
  };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.05 재고자산과 농림어업자산"
          title="재고자산 취득원가의 결정"
        />

        {/* 1. 재고자산의 원가흐름 */}
        <ContentBox accent={ACCENT} label="1. 재고자산의 원가흐름">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "56px 1fr 1fr 90px",
              gap: 10,
              alignItems: "stretch",
            }}
          >
            {/* 좌측 라벨 */}
            <div style={{ ...sideLabel, display: "flex", alignItems: "center", justifyContent: "center" }}>
              ↑<br />판매가능<br />재고원가<br />↓
            </div>

            {/* 좌변 */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={stage}>
                <div style={stageNo}>1단계</div>
                <K>기초재고자산의 원가</K>
              </div>
              <div style={{ ...stage, flex: 1 }}>
                <div style={stageNo}>1단계</div>
                <K>당기매입(제조)재고자산의 원가</K>
                <div style={{ ...memo, marginTop: 10, lineHeight: 1.9 }}>
                  ├ 외부구입재고
                  <br />
                  ├ 자가제조재고
                  <br />
                  └ 수확한 재고
                </div>
              </div>
            </div>

            {/* 우변 */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={stage}>
                <div style={stageNo}>4단계</div>
                손익계산서
                <br />
                <K>판매로 인한 재고의 감소원가</K>
              </div>
              <div style={stage}>
                <div style={stageNo}>3단계</div>
                손익계산서
                <br />
                <K>판매이외의 재고의 감소원가</K>
              </div>
              <div style={{ ...stage, flex: 1 }}>
                <div style={stageNo}>2단계</div>
                재무상태표
                <br />
                <K>기말재고자산의 원가</K>
                <div style={{ ...memo, marginTop: 10, lineHeight: 1.9 }}>
                  ├ 통제권 판단
                  <br />
                  ├ 수량 파악
                  <br />
                  └ 단위당 원가 결정
                </div>
              </div>
            </div>

            {/* 우측 라벨 */}
            <div style={{ ...sideLabel, display: "flex", alignItems: "center", justifyContent: "center" }}>
              ↑<br />소멸원가<br />↓<br />↑<br />미소멸<br />↓
            </div>
          </div>

        </ContentBox>

        {/* 2. 재고자산의 취득원가 */}
        <ContentBox accent={ACCENT} label="2. 재고자산의 취득원가">
          {/* (1) 외부구입 */}
          <div style={{ ...body, marginBottom: 10 }}>
            (1) 외부구입 재고자산의 원가 : 매입원가 = 매입가격 ± 매입관련 직접원가
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ① 매입원가 가산항목 : 환급불가능한 수입관세와 제세금, 매입자가 부담한 운임, 하역료, 완제품과
            원재료 및 용역의 취득과정에 직접 관련된 원가
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ② 매입원가 차감항목 : 매입할인, 매입에누리, 매입환출과 리베이트
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ⇒ 후불조건의 취득으로 지급계약에 실질적으로 금융요소가 포함되어 있으면, 해당 금융요소는 금융이
            이루어지는 기간 동안 이자비용 인식
          </div>
          <div style={{ ...body, marginBottom: 18, paddingLeft: 14 }}>
            ⇒ 원가측정시 실제원가를 기준으로 해야 하지만 <K>표준원가법이나 소매재고법</K>에 의해 평가한 결과가{" "}
            <K>실제원가와 유사한 경우에 편의상 사용가능</K>
          </div>

          {/* (2) 자가제조 */}
          <div style={{ ...body, marginBottom: 10 }}>
            (2) 자가제조 재고자산의 원가 : 제조원가 = 원재료의 매입원가 + 전환원가 + 청구가능한 기타원가
            <span style={{ ...memo, marginLeft: 6 }}>비제조 간접원가</span>
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ① 전환원가의 범위 : 직접노무원가 + 변동제조간접원가 배부액 + 고정제조간접원가 배부액
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ⇒ 변동제조간접원가는 생산설비의 실제조업도에 기초하여 재고자산의 원가로 배부
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ⇒ <K>고정제조간접원가는</K> 생산설비의 <VK>정상조업도에 기초하여</VK>{" "}
            <K>재고자산의 원가로 배부</K>, 실제조업도가 정상조업도보다 낮아서 발생하는{" "}
            <K>불리한 원가차이는 낭비된 부분으로 간주하여 즉시 비용으로 인식</K>
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ⇒ 실제조업도가 정상조업도와 유사한 경우에는 실제조업도를 사용할 수도 있으며,{" "}
            <K>실제조업도가 정상조업도를 초과하는 경우</K>에는 재고자산이 실제 투입원가 이상으로 측정되지
            않도록 <VK>실제조업도에 따라 배부하여</VK> 생산단위당 고정제조간접원가 배부액을 감소시켜야 함
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ⇒ 연산품은 상대적판매가치법에 의해 배부하고 부산물은 순실현가능가치를 전환원가로 인식하고,
            주산물의 원가에서 차감
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ② 제조원가 포함 : 판매가능한 상태로 만들기 위해 발생한 특정고객을 위한 비제조간접원가 또는 제품
            디자인원가는 해당 재고자산의 취득원가에 가산
          </div>
          <div style={{ ...body, marginBottom: 18, paddingLeft: 14 }}>
            ③ <K>제조원가 제외</K> : 재료원가, 노무원가 및 기타 제조원가 중{" "}
            <K>비정상적으로 낭비된 부분</K>, 후속 생산단계에 투입하기 전에{" "}
            <VK>보관이 필요한 경우 이외의</VK> <K>보관원가</K>, 재고자산을 현재의 장소에 현재의 상태로
            이르게 하는데 기여하지 않은 관리간접원가와 판매원가는 발생한 기간의 비용으로 인식
          </div>

          {/* (3) 차입원가 */}
          <div style={{ ...body, marginBottom: 18 }}>
            (3) 제조과정에서 발생한 차입원가 : 제조기간이 1년을 초과하는 경우 제조와 직접 관련된 차입원가는
            재고자산의 취득원가에 산입
          </div>

          {/* (4) 수확한 재고자산 */}
          <div style={{ ...body, marginBottom: 18 }}>
            (4) 수확한 재고자산 : <K>수확시점의</K> <VK>순공정가치</VK>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>로 측정하여 수확물재고로
            인식하며, <K>취득손익을 당기손익으로 인식</K>
            <div style={{ ...memo, marginTop: 6 }}>＊1 순공정가치 : not 원가</div>
          </div>

          {/* 요약 표 */}
          <div style={{ ...body, marginBottom: 6, fontSize: 12 }}>[재고자산의 취득원가]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 150 }}>구 분</th>
                  <th style={th}>재고자산의 취득원가</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>외부구입재고</td>
                  <td style={td}>매입원가 = 매입가격 + 직접관련원가</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>자가제조재고</td>
                  <td style={td}>제조원가 = 매입원가 + 전환원가 + 기타원가 + 차입원가</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>농림어업수확물재고</td>
                  <td style={td}>수확시점의 순공정가치</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-inventory-cost" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 재고자산의 원가배분 (중급재무회계 CH.05)
=================================================== */
function FaInventoryAllocationContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const tdC = { ...td, textAlign: "center" };
  const uline = { borderBottom: `1.5px solid ${CONNECTOR_COLOR}` };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.05 재고자산과 농림어업자산"
          title="재고자산의 원가배분"
        />

        <FrameBox accent={ACCENT}>
          <div style={{ fontFamily: mono, fontSize: 13.5, color: "#C7C2B4", lineHeight: 2 }}>
            <K>기초재고원가</K> + <K>당기매입원가</K> = <VK>비용인식원가</VK> + <K>기말재고원가</K>
          </div>
        </FrameBox>

        <ContentBox accent={ACCENT} label="1. 기말재고자산에 포함할 항목의 결정">

          <div style={{ ...body, marginBottom: 12 }}>
            (1) 미착상품 : 선적지인도조건의 매입재고, 도착지 인도조건의 매출재고는 창고에 없어도{" "}
            <K>기말재고에 포함</K> → 거래상대방의 재고에 포함되지 않음
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (2) 시용판매상품 : 매입자가 매입의사표시를 하기 전까지는 수익을 인식하지 않으므로 창고에 없어도{" "}
            <K>판매자인 기업의 재고자산에 포함</K> → 고객의 재고에 포함되지 않음
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            (3) 위탁판매상품 : 최종고객에게 판매하기 전까지는 수익을 인식하지 않으므로 창고에 없어도{" "}
            <K>위탁자의 재고자산에 포함</K> → 수탁자의 재고에 포함되지 않음
          </div>

          <div style={{ ...body, marginBottom: 16 }}>
            (4) 저당상품 : 저당권이 실행되어 소유권이 이전되기 전까지는 수익을 인식하지 않으므로 창고에
            없어도 <K>담보제공자의 재고자산에 포함</K> → 담보보관자의 재고에 포함되지 않음
          </div>

          {/* (5) 반품률이 높은 재고 */}
          <div style={{ ...body, marginBottom: 6 }}>
            <span style={{ ...memo, marginRight: 6 }}>계정 유의</span>
            (5) 반품률이 높은 재고
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ① <K>반품률 추정이 가능함</K> : <K>반품예상액에 상당하는 재고자산원가를</K>{" "}
            <VK>반환재고회수권</VK>으로 인식
            <div style={{ ...memo, marginTop: 4 }}>↑ not 상품, 제품 계정</div>
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ② 반품률 추정이 불가능 : 전체 재고자산원가를 반환재고회수권으로 인식
          </div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            ⇒ 국제회계기준에는 <K>반환재고회수권</K>에 대한 계정분류 규정이 없지만, 일반기업회계기준에서는
            이를 재고자산으로 분류하고 있음
            <div style={{ ...memo, marginTop: 4, lineHeight: 1.9 }}>
              ├ 다수논리 : 기타자산항목
              <br />
              └ 소수논리 : 재고자산항목 &nbsp; ＊단서확인
            </div>
          </div>

          {/* (6) 판매후 재매입약정재고 */}
          <div style={{ ...body, marginBottom: 6 }}>
            <span style={{ ...memo, marginRight: 6 }}>상황 유의</span>
            (6) 판매후 재매입약정재고
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ① 선도나 콜옵션약정 : 기업이 통제하므로 <K>수익을 인식하지 않으며</K>, 창고에 없어도{" "}
            <K>판매자인 기업의 재고자산에 포함</K>
            <span style={{ ...memo, marginLeft: 6 }}>← 상품, 제품 계정 이용</span>
          </div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            ② 풋옵션약정 : 고객이 통제하므로 <K>행사가능성이 유의적인 경우 수익을 인식하지</K> 않으며,
            창고에 없어도 판매자인 기업의 재고자산에 포함. 한편, 풋옵션의{" "}
            <K>행사가능성이 유의적이지 않은 경우 반품이 예상되지 않는 부분을 수익을 인식</K>하며,
            반품예상액에 상당하는 재고자산원가를 <VK>반환재고회수권</VK>으로 인식
          </div>

          <div style={{ ...body, marginBottom: 16 }}>
            (7) 미인도청구판매상품 : 미인도시에도 고객이 통제하므로 기업의 창고에 있어도{" "}
            <K>판매자인 기업의 재고에서 제외함</K> → 구매자인 고객의 재고에 포함됨
          </div>

          <div style={body}>
            <span style={{ ...memo, marginRight: 6 }}>상황 유의</span>
            (8) 할부판매상품 : 상품의 인도시점에서 수익을 인식하므로 창고에 없으면, 잔여 매출채권의 회수가
            불확실한 경우에도 판매자의 재고자산에서 제외
          </div>
        </ContentBox>


        {/* 2. 수량결정방법 */}
        <ContentBox accent={ACCENT} label="2. 재고자산의 수량결정방법 : 비용분개의 시기">
          <div style={{ ...memo, marginBottom: 12 }}>( 선택가능 )</div>

          <div style={{ ...body, marginBottom: 4, fontFamily: mono, fontSize: 12 }}>
            (1) 계속기록법 : 기초재고수량 + 당기매입수량 − <span style={uline}>당기판매수량</span> → 기말재고수량
          </div>
          <div style={{ ...memo, marginBottom: 14, paddingLeft: 14 }}>밑줄 : 계속기록</div>

          <div style={{ ...body, marginBottom: 4, fontFamily: mono, fontSize: 12 }}>
            (2) 실지재고조사법 : 기초재고수량 + 당기매입수량 − <span style={uline}>실지재고수량</span> → 당기판매수량
          </div>
          <div style={{ ...memo, marginBottom: 14, paddingLeft: 14 }}>밑줄 : 실사 기록</div>

          <div style={{ ...body, fontFamily: mono, fontSize: 12 }}>
            (3) 병행법 : 기초재고수량 + 당기매입수량 − 당기판매수량 − 실지재고수량 → 재고감모수량
          </div>
        </ContentBox>

        {/* 3. 단위당 원가의 결정방법 */}
        <ContentBox accent={ACCENT} label="3. 재고자산의 단위당 원가의 결정방법 : 비용분개의 금액">
          <div style={{ ...body, marginBottom: 10 }}>
            (1) 개별법 : 식별되는 재고자산별로 개별 취득원가를 부과하는 방법
          </div>
          <div style={{ ...body, marginBottom: 10 }}>
            (2) 선입선출법 : 기말재고에 가장 최근 매입원가를 부과하는 방법
          </div>
          <div style={{ ...body, marginBottom: 16 }}>
            (3) 가중평균법 : 기초재고에 당기 매입재고자산의 원가를 가중평균하여 부과하는 방법으로,
            계속기록법의 논리에 따라 매입 또는 생산할 때마다 평균을 산정하는 <K>이동평균법</K>과
            실지재고조사법의 논리에 따라 주기적으로 평균을 산정하는 <K>총평균법</K>이 있음
          </div>

          {/* 원가흐름의 가정 × 수량결정방법 */}
          <div style={{ overflowX: "auto", marginBottom: 8 }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 200 }} colSpan={2} rowSpan={2}>
                    구 분
                  </th>
                  <th style={th} colSpan={2}>
                    수량결정방법
                  </th>
                </tr>
                <tr>
                  <th style={th}>계속기록법</th>
                  <th style={th}>실지재고조사법</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 100 }} rowSpan={3}>
                    원가흐름의 가정
                  </td>
                  <td style={{ ...frameTdLabel, width: 100 }}>선입선출법</td>
                  <td style={tdC}>계속기록법하의 선입선출법</td>
                  <td style={tdC}>실지재고조사법하의 선입선출법</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>후입선출법</td>
                  <td style={tdC}>계속기록법하의 후입선출법</td>
                  <td style={tdC}>실지재고조사법하의 후입선출법</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>가중평균법</td>
                  <td style={tdC}>이동평균법</td>
                  <td style={tdC}>총평균법</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ ...memo, marginBottom: 18, lineHeight: 1.8 }}>
            ├ 선입선출법 : 계속기록법 ＝ 실지재고조사법
            <br />
            └ 가중평균법 : 이동평균법 ≠ 총평균법
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ 통상적으로 상호 교환될 수 없는 재고자산항목의 원가와 특정 프로젝트별로 생산되고 분리되는
            재화 또는 용역의 원가는 개별법을 사용하여 결정하며, 개별법을 적용할 수 없는 재고자산의
            단위원가는 선입선출법이나 가중평균법을 사용하여 결정, <K>후입선출법은 적용을 금지함</K>
          </div>

          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ 동일한 재고자산이 동일한 기업내에서 영업부문에 따라 서로 다른 용도로 사용되는 경우에는
            성격이나 용도면에서 차이가 있으므로 서로 다른 단위원가 결정방법을 적용할 수 있음
          </div>

          <div style={body}>
            <span style={{ ...memo, marginRight: 6 }}>말문제 유의</span>
            ⇒ 재고자산의 지역별 위치나 과세방식이 다르다는 이유만으로 동일한 재고자산에 다른 단위원가
            결정방법을 적용하는 것이 정당화될 수는 없음
          </div>
        </ContentBox>

        {/* 4. 선입선출법과 후입선출법의 비교 */}
        <ContentBox accent={ACCENT} label="4. 선입선출법과 후입선출법의 비교">
          <div style={{ overflowX: "auto", marginBottom: 8 }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 70 }}>구 분</th>
                  <th style={th}>선입선출법</th>
                  <th style={th}>후입선출법</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>장 점</td>
                  <td style={td}>
                    ① 실제물량흐름과 유사
                    <br />② 재고자산이 실제원가와 유사하게 표시
                  </td>
                  <td style={td}>
                    ① 현행수익에 현행원가가 대응됨
                    <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
                    <br />② 보수적인 이익이 산출됨
                    <br />③ 법인세이연효과 존재함
                    <div style={{ ...memo, marginTop: 6 }}>＊1 시점 : ① → ② → ③ 으로 연결됨</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>단 점</td>
                  <td style={td}>
                    ① 수익 · 비용대응이 부적절함
                    <br />② 당기순이익의 과대계상 가능성 존재
                  </td>
                  <td style={td}>
                    ① 실제물량흐름과 일치하지 않음
                    <br />② 재고자산이 실제원가를 반영하지 못함
                    <br />③ <K>후입선출재고청산현상이 발생함</K>
                    <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊2</sup>
                    <br />④ <K>경영자에 의한 이익조작가능성이 존재</K>
                    <div style={{ ...memo, marginTop: 6 }}>＊2 원가 ↓ , 순익 ↑</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 5. 원가흐름의 가정간의 관계 */}
        <ContentBox accent={ACCENT} label="5. 원가흐름의 가정간의 관계">
          <div style={{ ...memo, marginBottom: 12 }}>
            ( 물가가 상승하며, 재고보유수량이 증가하는 경우 )
          </div>

          <div style={{ overflowX: "auto", marginBottom: 8 }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }} colSpan={2}>
                    기말재고자산
                  </td>
                  <td style={tdC}>선입선출법 &gt; 이동평균법 &gt; 총평균법 &gt; 후입선출법</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>
                    매출원가
                  </td>
                  <td style={tdC}>선입선출법 &lt; 이동평균법 &lt; 총평균법 &lt; 후입선출법</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>
                    당기순이익
                  </td>
                  <td style={tdC}>선입선출법 &gt; 이동평균법 &gt; 총평균법 &gt; 후입선출법</td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>
                    법인세비용
                  </td>
                  <td style={tdC}>선입선출법 &gt; 이동평균법 &gt; 총평균법 &gt; 후입선출법</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 60 }} rowSpan={2}>
                    현금흐름
                  </td>
                  <td style={{ ...frameTdLabel, width: 90 }}>법인세(無)</td>
                  <td style={tdC}>선입선출법 ＝ 이동평균법 ＝ 총평균법 ＝ 후입선출법</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>법인세(有)</td>
                  <td style={tdC}>선입선출법 &lt; 이동평균법 &lt; 총평균법 &lt; 후입선출법</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ ...memo, lineHeight: 1.8 }}>
            ├ 기말재고자산 ↔ 매출원가 : 반비례
            <br />
            └ 매출원가 ↔ 당기순이익 : 반비례
          </div>
        </ContentBox>
        <NotesSection storageKey="notes-fa-inventory-allocation" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaBalanceSheetContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.03 재무제표 표시와 공시" title="재무상태표" />

        <ContentBox accent={ACCENT} label="1. 자산과 부채의 배열방법 : 선택가능">
          {/* (1) 유동성·비유동성 배열법 */}
          <div style={{ ...body, marginBottom: 6 }}>
            (1) 유동성 · 비유동성 배열법
            <span style={{ ...memo, marginLeft: 6 }}>( 현금 전환시기 기준 )</span>
          </div>
          <div style={{ ...body, marginBottom: 14, paddingLeft: 14 }}>
            자산과 부채의 실현 예정일(<K>1년</K> or <K>정상적인 영업순환주기</K>)에 따라{" "}
            <K>유동성항목과 비유동성항목</K>을 구분하여 자산과 부채를 표시(예 일반제조기업과 상거래기업)하며,
            비유동항목을 상단에 위치시키고 유동항목을 하단에 위치시키는 방법을 사용하기도 함
          </div>

          {/* 정상영업순환주기 도식 */}
          <div style={{ overflowX: "auto", marginBottom: 14, paddingLeft: 14 }}>
            <svg
              viewBox="0 0 620 250"
              style={{ width: "100%", minWidth: 520, display: "block" }}
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <marker id="opArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#C7C2B4" />
                </marker>
              </defs>

              {/* 정상영업 순환주기 (전체) */}
              <text x="300" y="20" textAnchor="middle" fill="#EDE7D9" fontSize="13" fontWeight="700">
                정상영업 순환주기
              </text>
              <line x1="80" y1="34" x2="520" y2="34" stroke="#C7C2B4" strokeWidth="1.5" />
              <line x1="80" y1="27" x2="80" y2="41" stroke="#C7C2B4" strokeWidth="1.5" />
              <line x1="520" y1="27" x2="520" y2="41" stroke="#C7C2B4" strokeWidth="1.5" />

              {/* 재고회전기간 / 채권회전기간 */}
              <text x="190" y="70" textAnchor="middle" fill="#C7C2B4" fontSize="12">재고회전기간</text>
              <text x="410" y="70" textAnchor="middle" fill="#C7C2B4" fontSize="12">채권회전기간</text>
              <line x1="80" y1="84" x2="520" y2="84" stroke="#C7C2B4" strokeWidth="1.5" />
              <line x1="80" y1="77" x2="80" y2="91" stroke="#C7C2B4" strokeWidth="1.5" />
              <line x1="300" y1="77" x2="300" y2="91" stroke="#C7C2B4" strokeWidth="1.5" />
              <line x1="520" y1="77" x2="520" y2="91" stroke="#C7C2B4" strokeWidth="1.5" />

              {/* 재고자산 → 매출채권 → 현금 */}
              <text x="88" y="155" textAnchor="middle" fill="#EDE7D9" fontSize="13" fontWeight="700">재고자산</text>
              <text x="300" y="155" textAnchor="middle" fill="#EDE7D9" fontSize="13" fontWeight="700">매출채권</text>
              <text x="512" y="155" textAnchor="middle" fill="#EDE7D9" fontSize="13" fontWeight="700">현금</text>

              <text x="194" y="136" textAnchor="middle" fill="#C7C2B4" fontSize="12">판매</text>
              <line x1="140" y1="150" x2="248" y2="150" stroke="#C7C2B4" strokeWidth="1.5" markerEnd="url(#opArrow)" />
              <text x="406" y="136" textAnchor="middle" fill="#C7C2B4" fontSize="12">회수</text>
              <line x1="352" y1="150" x2="470" y2="150" stroke="#C7C2B4" strokeWidth="1.5" markerEnd="url(#opArrow)" />

              {/* 구매 or 제조 (하단 순환) */}
              <path
                d="M512,168 L512,215 L88,215 L88,178"
                fill="none"
                stroke="#C7C2B4"
                strokeWidth="1.5"
                markerEnd="url(#opArrow)"
              />
              <text x="300" y="207" textAnchor="middle" fill="#C7C2B4" fontSize="12">구매 or 제조</text>
            </svg>
          </div>

          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            <span style={{ fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF", background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginRight: 6 }}>중요</span> ⇒ <K>재고자산과 매출채권</K>과 같은 유동자산,{" "}
            <K>매입채무와 종업원 및 그 밖의 영업원가에 대한 미지급비용</K>과 같은 유동부채는 기업의
            정상영업주기 내에 사용되는 운전자본이므로{" "}
            <VK>보고기간 후 12개월 후에 결제일이 도래한다 하더라도 유동항목으로 분류</VK>
          </div>

          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ⇒ 정상영업순환주기는 영업활동을 위한 자산의 취득시점부터 그 자산이 현금이나 현금성자산으로
            실현되는 시점까지 소요되는 기간으로, 정상영업주기를 명확히 식별할 수 없는 경우에는 그 기간이
            12개월인 것으로 가정
          </div>

          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            <span style={{ fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF", background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginRight: 6 }}>중요</span> ⇒ <K>이연법인세자산과 이연법인세부채는</K> 유동항목으로 분류하지
            않고 <VK>비유동항목으로 분류함</VK>
            <div style={{ ...memo, marginTop: 4 }}>↑ 영업순환주기와 관련없이</div>
          </div>

          {/* (2) 유동성순서 배열법 */}
          <div style={{ ...body, marginBottom: 6 }}>
            (2) 유동성순서 배열법
            <span style={{ ...memo, marginLeft: 6 }}>( 현금전환의 용이성 )</span>
          </div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            자산과 부채를 오름차순이나 내림차순의 유동성 순서에 따라 표시하는 것(예 금융기업)
          </div>

          {/* (3) 혼합표시방법 */}
          <div style={{ ...body, marginBottom: 6 }}>(3) 혼합표시방법</div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            자산과 부채의 일부는 유동성·비유동성 배열법으로, 나머지는 유동성 순서에 따른 표시방법으로
            표시(예 다양한 사업을 영위하는 기업)
          </div>

          {/* (4) 부채의 유동성 분류시 유의사항 */}
          <div style={{ ...body, marginBottom: 6 }}>
            <span style={{ fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF", background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginRight: 6 }}>중요</span>
            (4) 부채의 유동성 분류시 유의사항
          </div>

          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ① 원래의 결제기간이 12개월을 초과하는 금융부채 : 보고기간 후 12개월 이내에 결제일이 도래하면
            이를 유동부채로 분류
            <span style={{ ...memo, marginLeft: 6 }}>( 사례 : 유동성장기차입금 )</span>
          </div>

          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ② <VK>보고기간 후에</VK> 장기로 재조정하는 <K>약정</K>이 체결된 금융부채 : 보고기간 후 12개월
            이내에 결제일이 도래하면 이를 <VK>유동부채로 분류</VK>
            <div style={{ ...memo, marginTop: 4 }}>↑ not 보고기간 말 이전</div>
          </div>

          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ③ 대출계약조건에 따라 <K>연장 가능한 단기성 금융부채</K> : <K>기존의 대출계약조건</K>에 따라
            보고기간 후 적어도 <K>12개월 이상 부채를 연장할 권리가 있다면</K>{" "}
            <VK>비유동부채로 분류하지만</VK>, 권리가 없다면 유동부채로 분류. 단,{" "}
            <K>권리의 실제 행사가능성 여부는 고려하지 않음</K>
            <span style={{ ...memo, marginLeft: 6 }}>유의</span>
          </div>

          <div style={{ ...body, paddingLeft: 14 }}>
            ④ 차입약정위반 장기성 금융부채 : 채권자가 <K>보고기간 말 이전에</K> 보고기간 후 적어도 12개월
            이상의 <K>유예기간을 주는 데 합의하면</K> <VK>비유동부채로 분류하지만</VK>,{" "}
            <K>보고기간 후</K> 재무제표 발행승인일 전에 채권자가 약정위반을 이유로 상환을 요구하지 않기로{" "}
            <K>합의한 경우에는</K> <VK>유동부채로 분류</VK>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-balance-sheet" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   내용: 포괄손익계산서 (중급재무회계 CH.03)
=================================================== */
function FaIncomeStatementContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12 };
  const th = { ...frameTh, fontSize: 11, textAlign: "center" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.03 재무제표 표시와 공시"
          title="포괄손익계산서"
          badge="개정사항"
        />

        {/* 2. 범주별 당기손익의 분류 */}
        <ContentBox accent={ACCENT} label="1. 손익계산서의 범주별 당기손익의 분류">
          <div style={{ marginBottom: 12 }}>
            <span style={{ fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF", background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginRight: 6 }}>매우 중요함</span>
            <span style={memo}>( 현금흐름표와 분류가 다름 )</span>
          </div>

          {/* (1) 영업범주 */}
          <div style={{ ...body, marginBottom: 6 }}>
            (1) <VK>영</VK>업범주의 당기손익 : 잔여개념의 손익
          </div>
          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            기업의 주된 사업활동의 결과로 발생하는 모든 손익으로 <Mn>투</Mn>자범주, <Mn>재</Mn>무범주,{" "}
            <Mn>법</Mn>인세 범주, <Mn>중</Mn>단영업 <K>범주의 손익으로 분류되지 않으면, 모두 영업범주의
            손익으로 분류</K>함
          </div>

          <div style={{ overflowX: "auto", marginBottom: 8, paddingLeft: 14 }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 130 }}>구 분</th>
                  <th style={th}>계정과목 사례</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>매출관련 거래</td>
                  <td style={td}>
                    매출수익, <K>매출채권의 이자수익</K>, 손상차손, 처분손익,{" "}
                    <K>매출채권의 외환손익</K> 등
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>재고관련 거래</td>
                  <td style={td}>
                    매출원가, 매입채무의 외환손익, <K>재고자산의 감모손실</K>, 평가손실,{" "}
                    <K>낭비된 제조원가</K>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>종업원관련 거래</td>
                  <td style={td}>급여, 퇴직급여, 해고급여, 구조조정손실, 복리후생비 등</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>관리활동 거래</td>
                  <td style={td}>
                    제품보증비, 광고선전비, 업무추진비, <K>기부금</K>, 세금과공과, 연구비, 경상개발비 등
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>유·무형자산 거래</td>
                  <td style={td}>
                    유형자산 감가상각비, 무형자산상각비, <K>유무형자산의 처분손익</K>,{" "}
                    <K>손상차손</K>, <K>손상환입</K> 등
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>사업결합 거래</td>
                  <td style={td}>
                    <K>영업권손상차손</K>, <K>염가매수차익</K>, 사업결합관련비용, 조건부대가의 재측정손익 등
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ ...memo, marginBottom: 16, paddingLeft: 14 }}>
            유의 — 유·무형자산 거래
          </div>

          {/* (2) 투자범주 */}
          <div style={{ ...body, marginBottom: 6 }}>
            (2) <VK>투</VK>자범주의 당기손익 : <K>세 종류의 자산</K>에서 발생하는 손익
          </div>
          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ① 현금및현금성자산에서 발생하는 <K>모든 손익</K> ② 관계기업, 공동기업 및 비연결종속기업에 대한
            투자자산에서 발생하는 <K>모든 손익</K> ③ 개별적으로 그리고 기업의 다른 자원과 대부분 독립적으로
            수익을 창출하는 기타자산에서 발생하는 <K>모든 손익</K>
          </div>

          <div style={{ overflowX: "auto", marginBottom: 16, paddingLeft: 14 }}>
            <table style={{ width: "100%", minWidth: 580, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 180 }}>구 분</th>
                  <th style={th}>계정과목 사례</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>현금및현금성자산</td>
                  <td style={td}>이자수익, 외환손익 등</td>
                </tr>
                <tr>
                  <td
                    style={{
                      ...frameTdLabel,
                      borderTop: `2px solid ${MNEMONIC_BG}`,
                      borderBottom: `2px solid ${MNEMONIC_BG}`,
                    }}
                  >
                    관계기업, 공동기업 투자주식 등
                  </td>
                  <td
                    style={{
                      ...td,
                      borderTop: `2px solid ${MNEMONIC_BG}`,
                      borderBottom: `2px solid ${MNEMONIC_BG}`,
                    }}
                  >
                    지분법손익, 지분법손상차손, 처분손익, 공정가치평가손익 등
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>공정가치 측정 투자주식</td>
                  <td style={td}>취득손익, 공정가치평가손익, 처분손익, 배당금수익 등</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>공정가치 측정 투자사채</td>
                  <td style={td}>취득손익, 공정가치평가손익, 처분손익, 이자수익, 외환손익 등</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>상각후원가 측정 투자사채</td>
                  <td style={td}>취득손익, 손상차손, 손상환입, 처분손익, 이자수익, 외환손익 등</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>투자부동산</td>
                  <td style={td}>임대수익, 감가상각비, 공정가치평가손익, 처분손익 등</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* (3) 재무범주 */}
          <div style={{ ...body, marginBottom: 6 }}>
            (3) <VK>재</VK>무범주의 당기손익 : <K>두 종류의 부채에서 발생하는 손익</K>
          </div>
          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ① 자금조달에만 관련된 거래에서 발생하는 부채에서 발생하는 <K>모든 손익</K> ② 자금조달에만
            관련되지는 않는 거래에서 발생하는 부채에서 발생하는{" "}
            <VK>순이자비용과 할인율(이자율) 변동손익</VK>
            <div style={{ ...memo, marginTop: 4 }}>↑ not 모든 손익</div>
          </div>

          <div style={{ overflowX: "auto", marginBottom: 16, paddingLeft: 14 }}>
            <table style={{ width: "100%", minWidth: 580, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>
                    구 분
                  </th>
                  <th style={th}>계정과목 사례</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 100, verticalAlign: "middle" }} rowSpan={2}>
                    자금조달 관련 있는 부채
                  </td>
                  <td style={{ ...frameTdLabel, width: 170 }}>차입금과 사채 등</td>
                  <td style={td}>이자비용, 상환손익, 조건변경손익, 외환손익 등</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>공급자금융약정에 따른 금융부채</td>
                  <td style={td}>이자비용, 상환손익, 외환손익 등</td>
                </tr>
                <tr>
                  <td
                    style={{
                      ...frameTdLabel,
                      verticalAlign: "middle",
                      borderTop: `2px solid ${MNEMONIC_BG}`,
                    }}
                    rowSpan={3}
                  >
                    자금조달 관련 없는 부채
                  </td>
                  <td style={{ ...frameTdLabel, borderTop: `2px solid ${MNEMONIC_BG}` }}>
                    장기매입채무와 계약부채, 리스부채
                  </td>
                  <td style={{ ...td, borderTop: `2px solid ${MNEMONIC_BG}` }}>이자비용</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>순확정급여부채(자산)</td>
                  <td style={td}>순이자비용(수익)</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>장기성 손실충당부채</td>
                  <td style={td}>이자비용, 할인율의 추정변경으로 인한 손익</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* (4) 법인세범주 */}
          <div style={{ ...body, marginBottom: 6 }}>
            (4) <VK>법</VK>인세범주의 당기손익
          </div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            기업회계기준서 제1012호 '법인세'를 적용하여 손익계산서에 포함된 법인세비용과 이와 관련한 외환손익
            <div style={{ ...memo, marginTop: 4 }}>↑ 계속영업손익 관련만</div>
          </div>

          {/* (5) 중단영업범주 */}
          <div style={{ ...body, marginBottom: 6 }}>
            (5) <VK>중</VK>단영업범주의 당기손익
            <span style={{ ...memo, marginLeft: 6 }}>if 존재시 ( 21장 학습 )</span>
          </div>
          <div style={{ ...body, paddingLeft: 14 }}>
            기업회계기준서 제1105호 '매각예정비유동자산과 중단영업'을 적용하여 중단영업에서 발생하는 수익과
            비용
            <span style={{ ...memo, marginLeft: 6 }}>( 세후 금액 )</span>
          </div>
        </ContentBox>

        {/* 3. 포괄손익의 표시 */}
        <ContentBox accent={ACCENT} label="2. 포괄손익의 표시 : 두 개의 표시방법 중 선택">
          <div style={{ ...body, marginBottom: 12 }}>
            (1) 단일의 보고서 : 당기순손익의 구성요소를 먼저 표시하고, 바로 이어서 기타포괄손익의 구성요소를
            표시하는 '<K>포괄손익계산서</K>'로 작성
          </div>
          <div style={body}>
            (2) 두개의 보고서 : 당기순손익의 구성요소만을 표시하는 '<K>손익계산서</K>'와 당기순손익에서
            시작하여 기타포괄손익의 구성요소를 표시하는 '<K>포괄손익을 표시하는 보고서</K>'로 작성
          </div>
        </ContentBox>

        {/* 4. 손익계산서 중간합계의 구분 */}
        <ContentBox accent={ACCENT} label="3. 손익계산서 중간합계의 구분 : 세 개의 중간합계 강제">
          <div style={{ ...body, marginBottom: 10 }}>
            (1) <K>영업손익</K> : 매출수익 − 매출원가 + 기타영업수익 − 기타영업비용
          </div>
          <div style={{ ...body, marginBottom: 10 }}>
            (2) <K>재무손익 및 법인세비용 차감전손익</K> : 영업손익 + 투자범주수익 − 투자범주비용
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            (3) <K>당기순이익</K> : 재무손익 및 법인세비용 차감전손익 + 재무범주수익 − 재무범주비용 −
            법인세비용
          </div>

          <div style={{ ...body, marginBottom: 14 }}>
            ⇒ 영업의 특수성을 고려할 필요가 있는 경우나 비용을 성격별로 분류하는 경우 매출원가를 구분
            표시하지 않고, 영업수익에서 영업비용을 차감한 영업이익을 손익계산서에 표시함
          </div>

          <div style={body}>
            <span style={{ fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF", background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginRight: 6 }}>매우 중요함</span>
            ⇒ <K>①</K> 기업 전체의 재무성과 측면에 대한 경영진의 견해를 재무제표이용자에게 전달하기 위해
            사용하는 성과측정치가 있으며, <K>②</K> 이 측정치가 국제회계기준에서 요구하는 중간합계가 아니며,{" "}
            <K>③</K> 이 측정치를 정보이용자와 공개적인 의사소통활동(예 IR활동 등)에 사용하고 있다면,
            손익계산서의 중간합계의 손익표시와는 별도로 '경영진이 정의한 성과측정치'를{" "}
            <VK>주석으로 공시</VK>해야 함
            <div style={{ ...memo, marginTop: 4 }}>
              ← 3개를 모두 만족시 주석에 &nbsp;·&nbsp; ↑ 경영성과측정치
            </div>
          </div>
        </ContentBox>

        {/* 5. 영업비용 */}
        <ContentBox accent={ACCENT} label="4. 영업비용 : 두 개의 표시방법 중 선택">
          <div style={{ ...body, marginBottom: 6 }}>
            (1) 성격별 비용
            <span style={{ ...memo, marginLeft: 6 }}>( 비용의 발생 원천 ) : 변동비 vs 고정비</span>
          </div>
          <div style={{ ...body, marginBottom: 14, paddingLeft: 14 }}>
            성격별 비용을 선택한 경우 기업의 활동을 달성하기 위해 소비된 경제적 자원의 성격과 관련된 비용의
            정보를 제공함 (예 원재료비와 종업원급여, 감가상각비, 기타상각비 등)
          </div>

          <div style={{ ...body, marginBottom: 6 }}>
            (2) 기능별 비용
            <span style={{ ...memo, marginLeft: 6 }}>
              ( 비용의 사용처 ) : 매출비용 vs 판매비용 vs 관리비용
            </span>
          </div>
          <div style={{ ...body, marginBottom: 14, paddingLeft: 14 }}>
            기능별 비용을 선택한 경우 소비된 경제적 자원이 관련된 활동과 관련된 비용의 정보를 제공함 (예
            매출원가와 연구개발비, 관리비용, 판매비용 등)
          </div>

          <div style={body}>
            ⇒ 손익계산서의 영업범주에{" "}
            <K>기능별로 분류된 비용을 표시하는 경우 성격별로 분류된 비용을 추가로 주석으로 공시</K>해야 함
            <span style={{ ...memo, marginLeft: 6 }}>: 반대의 경우는 없음</span>
          </div>
        </ContentBox>

        {/* 6. 기타포괄손익의 재분류조정여부에 따른 구분 */}
        <ContentBox
          accent={ACCENT}
          label="5. 기타포괄손익의 재분류조정여부에 따른 구분 : 두 개의 구분표시 강제"
        >
          <div style={{ ...body, marginBottom: 6 }}>
            (1) 후속적으로 <K>당기손익으로 재분류되지 않는</K> 항목
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ① 과거기간이나 당기에 기타포괄손익으로 인식한 금액을 해당 항목의 제거시점에 이익잉여금으로
            직접대체하는 항목
          </div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            ② 유형자산과 무형자산의 <Mn>재</Mn>평가잉여금, 당기손익-공정가치 측정항목으로 지정한 특정 금융
            <Mn>부</Mn>채의 신용위험 변동으로 인한 공정가치 변동손익, 확정급여제도의 <Mn>재</Mn>측정요소,
            기타포괄손익-공정가치 측정항목으로 지정한 <Mn>지</Mn>분상품에 대한 투자에서 발생한 손익
          </div>

          <div style={{ ...body, marginBottom: 6 }}>
            (2) 후속적으로 <K>당기손익으로 재분류되는</K> 항목
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ① 과거기간이나 당기에 기타포괄손익으로 인식한 금액을 해당 항목의 제거시점에 당기손익으로
            재인식하는 항목
          </div>
          <div style={{ ...body, paddingLeft: 14 }}>
            ② 기타포괄손익-공정가치로 측정하는 <Mn>채</Mn>무상품에 대한 투자에서 발생한 손익,{" "}
            <Mn>해</Mn>외사업장의 재무제표 환산으로 인한 손익, 현금흐름위험회피에서 위험회피수단인{" "}
            <Mn>파</Mn>생상품평가손익 중 효과적인 부분 등
          </div>
        </ContentBox>

        {/* 7. 기타포괄손익에 대한 법인세 */}
        <ContentBox accent={ACCENT} label="6. 기타포괄손익에 대한 법인세 : 두 개의 표시방법 중 선택">
          <div style={{ ...body, marginBottom: 12 }}>
            (1) 총액표시법 : 기타포괄손익의 구성요소와 관련된 법인세효과 반영 전 금액으로 표시하고, 각 항목에
            관련된 <K>법인세효과를 단일 금액으로 합산</K>하여 별도로 표시하는 방법
          </div>
          <div style={body}>
            (2) 순액표시법 : 기타포괄손익의 구성요소와 관련된{" "}
            <K>법인세효과를 기타포괄이익에서 상계하여 순액으로 표시</K>하는 방법
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-income-statement" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaInventoryLossContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const fn = { color: CONNECTOR_COLOR, fontSize: 9 };
  const td = { ...frameTd, fontSize: 12.5 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.05 재고자산과 농림어업자산"
          title="재고자산의 감모손실과 평가손실"
          badge="중요"
        />

        {/* 1. 암기할 틀 */}
        <FrameBox accent={ACCENT}>
          <div style={{ fontFamily: mono, fontSize: 13, color: "#C7C2B4", lineHeight: 2.1 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
              <span style={{ ...memo, minWidth: 58 }}>우선 계산</span>
              <span>
                재고자산 관련 총비용 = <K>기초재고의 순금액</K> + <K>당기매입액</K> −{" "}
                <K>기말재고의 순금액</K>
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
              <span style={{ ...memo, minWidth: 58 }}>이후 계산</span>
              <span>
                총비용 중 매출원가 = 재고자산 관련 총비용 − <VK>매출원가가 아닌 비용</VK>
                <span style={{ ...memo, marginLeft: 6 }}>( 단서 확인 )</span>
              </span>
            </div>
          </div>
          <div style={{ ...memo, marginTop: 10, fontFamily: mono }}>
            총비용액 = 매출원가<sup style={fn}>＊1</sup> + 아닌비용
          </div>
          <div style={{ ...memo, marginTop: 4 }}>＊1 매출원가 : 넓은 의미임</div>
        </FrameBox>

        {/* 2. 재고자산의 감모손실 */}
        <ContentBox accent={ACCENT} label="1. 재고자산의 감모손실">
          <div style={{ ...memo, marginBottom: 12 }}>Q의 감모</div>

          <div style={{ ...body, marginBottom: 8 }}>
            (1) 정상감모손실 : (장부상재고수량 − 실지재고수량) × 장부상원가 × 정상감모비율
          </div>
          <div style={{ ...body, marginBottom: 8 }}>
            (2) 비정상감모손실 : (장부상재고수량 − 실지재고수량) × 장부상원가 × 비정상감모비율
          </div>
          <div style={{ ...body, marginBottom: 18 }}>
            (3) 비용의 분류 : <K>정상감모손실은 매출원가</K>로 분류,{" "}
            <K>비정상적으로 발생한 감모손실은 기타영업비용으로</K> 분류하는 것이 <VK>일반적임</VK>
            <span style={{ ...memo, marginLeft: 6 }}>단서 확인</span>
          </div>

          <div style={{ ...body, marginBottom: 8, color: "#EDE7D9" }}>[재고자산감모손실]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...td, width: 96, whiteSpace: "nowrap" }} rowSpan={2}>
                    20×1.12.31
                  </td>
                  <td style={{ ...td, width: 40 }} rowSpan={2}>
                    (차)
                  </td>
                  <td style={td}>매출원가</td>
                  <td style={{ ...td, textAlign: "right", width: 70 }}>×××</td>
                  <td style={{ ...td, width: 40 }} rowSpan={2}>
                    (대)
                  </td>
                  <td style={td} rowSpan={2}>
                    재고자산
                  </td>
                  <td style={{ ...td, textAlign: "right", width: 70 }} rowSpan={2}>
                    ×××
                  </td>
                </tr>
                <tr>
                  <td style={td}>재고감모손실</td>
                  <td style={{ ...td, textAlign: "right" }}>×××</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 3. 재고자산의 평가손실 */}
        <ContentBox accent={ACCENT} label="2. 재고자산의 평가손실">
          <div style={{ ...memo, marginBottom: 12 }}>P의 감액 (저가법)</div>

          <div style={{ ...body, marginBottom: 8 }}>
            (1) 재고자산평가손실 : 실지재고수량 × (장부상원가 − 순실현가능가치)
          </div>

          <div style={{ ...body, marginBottom: 16 }}>
            (2) 비용의 분류 : <K>매출원가로 분류</K>하는 것이 <VK>일반적임</VK>
            <span style={{ ...memo, marginLeft: 6 }}>단서 확인</span>
          </div>

          {/* (3) 순실현가능가치 */}
          <div style={{ ...body, marginBottom: 8 }}>
            (3) 순실현가능가치 : 판매가격 − 판매비용 − 추가완성원가(재공품의 경우)
          </div>

          {/* 항목별 순실현가능가치 — 손글씨 부연설명 */}
          <div
            style={{
              borderLeft: `2px solid ${CONNECTOR_COLOR}`,
              paddingLeft: 14,
              marginLeft: 14,
              marginBottom: 14,
            }}
          >
            <div style={{ ...body, marginBottom: 4 }}>
              상품 · 제품 : <K>예상 판매가격</K>
              <sup style={fn}>＊1</sup> − <K>판매수수료</K>
            </div>
            <div style={{ ...body, marginBottom: 4 }}>
              재공품 : <K>예상 판매가격</K> − <K>판매수수료</K> − <K>추가완성원가</K>
            </div>
            <div style={{ ...body, marginBottom: 4 }}>
              <span style={{ color: CRITICAL_COLOR, marginRight: 4 }}>★★</span>
              원재료 : <VK>현행(대체)원가</VK>
              <span style={{ ...memo, marginLeft: 6 }}>if 최종 제품 손실 예상시</span>
            </div>
            <div style={body}>
              <span style={{ color: CRITICAL_COLOR, marginRight: 4 }}>★</span>
              확정판매계약품 : <VK>확정판매 계약</VK>
            </div>
            <div style={{ ...memo, marginTop: 8 }}>＊1 예상 판매가격 : not 공정가치</div>
          </div>

          <div style={{ ...body, marginBottom: 16 }}>
            <span style={{ ...memo, marginRight: 6 }}>말문제용</span>
            ⇒ 순실현가능가치는 기업특유의 주관적 측정치이며, 순공정가치는 시장에서의 객관적인 측정치임.{" "}
            <K>순실현가능가치와 순공정가치는 다를 수 있음</K>
          </div>

          {/* (4) 원재료의 평가손실 */}
          <div style={{ ...body, marginBottom: 6 }}>(4) 원재료의 평가손실</div>
          <div style={{ ...body, marginBottom: 6, paddingLeft: 14 }}>
            ① 원재료 가격이 하락하였으며<sup style={fn}>＊2</sup>, 제품의 원가가 순실현가능가치를 초과하여
            손실이 예상된다면<sup style={fn}>＊3</sup> 해당 원재료를 하락한{" "}
            <K>현행대체원가를 기준으로 평가손실을 인식</K>
          </div>
          <div style={{ ...memo, marginBottom: 8, paddingLeft: 14 }}>
            ＊2 원재료 가격이 하락 : #1 요건 &nbsp;/&nbsp; ＊3 제품의 원가가 순실현가능가치 초과 : #2 요건
          </div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>② 완성될 제품이 원가 이상으로 판매되어
            이익이 예상되면, 관련 원재료 평가손실인식 금지
          </div>

          {/* (5) 확정판매계약 */}
          <div style={{ ...body, marginBottom: 6 }}>(5) 확정판매계약 된 재고자산의 평가손실</div>
          <div style={{ ...body, marginBottom: 6, paddingLeft: 14 }}>
            ① 확정된 <K>계약가격을 기준으로</K> 평가손실을 인식
          </div>
          <div style={{ ...body, marginBottom: 10, paddingLeft: 14 }}>
            ② 확정판매계약의 <K>초과수량은 일반판매가격을 기준으로</K> 평가손실 인식하며, 확정판매계약{" "}
            <K>미달</K> 수량은 <K>손실부담계약여부를</K> 확인하고 <K>충당부채 인식여부를</K> 고려해야 함
          </div>

          {/* 손글씨 예시 */}
          <div
            style={{
              borderLeft: `2px solid ${CONNECTOR_COLOR}`,
              paddingLeft: 14,
              marginLeft: 28,
              marginBottom: 16,
            }}
          >
            <div style={{ ...memo, marginBottom: 4 }}>ex) 보유재고 80 , 계약수량 100</div>
            <div style={{ ...memo, marginBottom: 2 }}>
              보유재고 판매 80개 : 평가손실 | 손실충당금
            </div>
            <div style={memo}>구매후 판매 20개 : 계약손실 | 손실충당부채</div>
          </div>

          {/* (6) 환입 */}
          <div style={{ ...body, marginBottom: 16 }}>
            (6) 평가손실의 환입 : 평가손실인식 후 순실현가능가치의 상승으로 인한 재고자산평가손실의 환입은
            발생한 기간의 비용으로 인식된 재고자산금액의 차감액으로 인식
          </div>

          {/* (7) 다수 품목 */}
          <div style={{ ...body, marginBottom: 6 }}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            (7) 다수의 품목이 존재하는 경우 재고자산평가손실
          </div>
          <div style={{ ...body, marginBottom: 6, paddingLeft: 14 }}>
            ① <K>항목별로 적용하는 것이 원칙</K>이며, 예외적으로 <K>유사항목끼리 통합하여 적용가능</K>
          </div>
          <div style={{ ...body, paddingLeft: 14 }}>
            ② 완제품 또는 특정 영업부문에 속하는 모든 재고자산과 같은 분류에 기초하여 저가법을 적용하는
            것은 금지
          </div>
        </ContentBox>

        {/* 4. 도식 */}
        <ContentBox accent={ACCENT} label="3. 재고자산의 수량부족과 순실현가능가치하락">
          <div style={{ overflowX: "auto" }}>
            <svg
              viewBox="0 0 700 400"
              style={{ width: "100%", minWidth: 600, display: "block" }}
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <marker id="invUp" markerWidth="8" markerHeight="8" refX="4" refY="1" orient="auto">
                  <path d="M0,7 L4,1 L8,7 Z" fill="#6FA8C7" />
                </marker>
                <marker id="invDown" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto">
                  <path d="M0,1 L4,7 L8,1 Z" fill="#6FA8C7" />
                </marker>
                <marker id="invLeft" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
                  <path d="M7,0 L1,4 L7,8 Z" fill="#6FA8C7" />
                </marker>
              </defs>

              {/* 제목 + 상단선 */}
              <text x="360" y="34" textAnchor="middle" fill="#EDE7D9" fontSize="13">재고자산</text>
              <line x1="110" y1="44" x2="620" y2="44" stroke="#8A8F98" strokeWidth="1.5" />
              <line x1="360" y1="44" x2="360" y2="330" stroke="#8A8F98" strokeWidth="1.5" />

              {/* 왼쪽 : 판매가능 재고원가 */}
              <rect x="120" y="56" width="220" height="66" fill="none" stroke="#5B6470" strokeWidth="1" />
              <text x="230" y="94" textAnchor="middle" fill="#C7C2B4" fontSize="12">기초재고자산의 원가</text>

              <rect x="120" y="132" width="220" height="186" fill="none" stroke="#5B6470" strokeWidth="1" />
              <text x="230" y="230" textAnchor="middle" fill="#C7C2B4" fontSize="12">당기매입재고자산의 원가</text>

              {/* 왼쪽 축 */}
              <line x1="100" y1="56" x2="100" y2="318" stroke="#6FA8C7" strokeWidth="1.2"
                strokeDasharray="3 3" markerStart="url(#invUp)" markerEnd="url(#invDown)" />
              <text x="84" y="187" textAnchor="middle" fill="#6FA8C7" fontSize="11"
                transform="rotate(-90 84 187)">판매가능 재고원가</text>

              {/* 오른쪽 : 원가의 배분과정 */}
              <rect x="372" y="56" width="228" height="146" fill="#1E3A4A" stroke="#6FA8C7"
                strokeWidth="1.2" strokeDasharray="3 3" />
              <text x="486" y="133" textAnchor="middle" fill="#EDE7D9" fontSize="12">판매로인한 재고의 감소원가</text>

              <rect x="372" y="210" width="170" height="46" fill="#1E3A4A" stroke="#6FA8C7"
                strokeWidth="1.2" strokeDasharray="3 3" />
              <text x="457" y="238" textAnchor="middle" fill="#EDE7D9" fontSize="12">평가손실</text>

              <rect x="550" y="210" width="50" height="46" fill="#1E3A4A" stroke="#6FA8C7"
                strokeWidth="1.2" strokeDasharray="3 3" />
              <text x="575" y="231" textAnchor="middle" fill="#EDE7D9" fontSize="11">정상</text>
              <text x="575" y="246" textAnchor="middle" fill="#EDE7D9" fontSize="11">감모</text>

              <rect x="372" y="264" width="170" height="54" fill="none" stroke="#5B6470" strokeWidth="1" />
              <text x="457" y="295" textAnchor="middle" fill="#C7C2B4" fontSize="12">기말재고</text>

              <rect x="550" y="264" width="50" height="54" fill="none" stroke="#5B6470" strokeWidth="1" />
              <text x="575" y="287" textAnchor="middle" fill="#C7C2B4" fontSize="11">비</text>
              <text x="575" y="302" textAnchor="middle" fill="#C7C2B4" fontSize="11">정상</text>

              {/* P → P' */}
              <text x="352" y="207" textAnchor="end" fill="#C7C2B4" fontSize="11">P</text>
              <text x="352" y="262" textAnchor="end" fill="#C7C2B4" fontSize="11">P'</text>
              <line x1="366" y1="208" x2="366" y2="256" stroke="#6FA8C7" strokeWidth="1.2"
                markerEnd="url(#invDown)" />

              {/* Q' ← Q */}
              <text x="550" y="336" textAnchor="start" fill="#C7C2B4" fontSize="11">Q'</text>
              <line x1="592" y1="332" x2="566" y2="332" stroke="#6FA8C7" strokeWidth="1.2"
                markerEnd="url(#invLeft)" />
              <text x="600" y="336" textAnchor="end" fill="#C7C2B4" fontSize="11">Q</text>

              {/* 오른쪽 축 */}
              <line x1="632" y1="56" x2="632" y2="318" stroke="#6FA8C7" strokeWidth="1.2"
                strokeDasharray="3 3" markerStart="url(#invUp)" markerEnd="url(#invDown)" />
              <text x="648" y="187" textAnchor="middle" fill="#6FA8C7" fontSize="11"
                transform="rotate(-90 648 187)">원가의 배분과정</text>

              {/* 범례 */}
              <rect x="120" y="356" width="44" height="16" fill="#1E3A4A" stroke="#6FA8C7"
                strokeWidth="1.2" strokeDasharray="3 3" />
              <text x="176" y="369" fill="#C7C2B4" fontSize="11.5">매출원가로 분류되는 비용</text>
            </svg>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-inventory-loss" accent={ACCENT} />
      </div>
    </div>
  );
}


function FaPpeCostContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const groupWrap = {
    display: "grid",
    gridTemplateColumns: "70px 1fr",
    gap: 10,
    alignItems: "stretch",
    marginBottom: 12,
  };
  const groupLabel = {
    ...memo,
    fontSize: 10.5,
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRight: `2px solid ${CONNECTOR_COLOR}`,
    paddingRight: 8,
    lineHeight: 1.5,
  };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.06 유형자산과 투자부동산"
          title="유형자산의 취득원가"
        />

        {/* 1. 유형자산의 정의 */}
        <ContentBox accent={ACCENT} label="1. 유형자산의 정의">
          <div style={{ ...body, marginBottom: 8 }}>
            재화나 용역의 생산이나 제공, 타인에 대한 <K>임대</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup> 또는 관리활동에 사용할
            목적으로 보유하는 물리적 형태가 있는 자산으로서 한 회계기간을 초과하여 사용할 것이 예상되는
            자산
          </div>
          <div style={{ ...memo, marginBottom: 14 }}>＊1 임대 : 부동산 제외</div>

          <div style={{ ...body, marginBottom: 10 }}>
            ⇒ 예비부품, 대기성 장비 및 수선용구와 같은 항목은 일반적으로{" "}
            <K>한 회계기간 이내에 사용</K>되므로 <K>재고자산</K>(예 <K>소모품</K>)으로 인식하고 사용되는
            시점에 당기손익으로 인식한다. 하지만 한 회계기간 이상 사용할 것으로 예상되면서 유형자산의
            정의를 충족하면 이를 유형자산으로 인식
          </div>
          <div style={body}>
            ⇒ 안전 또는 환경상의 이유로 취득하는 유형자산은 그 자체로는{" "}
            <K>직접적인 미래경제적효익을 얻을 수 없지만</K>, 다른 자산에서 미래경제적효익을 얻기 위하여
            필요하므로 자산으로 인식 (예 하수처리시설)
          </div>
        </ContentBox>

        {/* 2. 취득원가의 일반원칙 (산식) */}
        <ContentBox accent={ACCENT} label="2. 유형자산 취득원가의 일반원칙">
          <div style={{ fontFamily: mono, fontSize: 13.5, color: "#C7C2B4", lineHeight: 2 }}>
            유형자산의 취득원가 = <K>구입가격</K> + <K>직접관련원가</K> + <K>복구원가</K>
          </div>
          <div style={{ ...memo, marginTop: 6 }}>원가로 최초 측정</div>
        </ContentBox>

        {/* 3. 취득원가의 구성 */}
        <ContentBox accent={ACCENT} label="3. 취득원가의 구성">
          <div style={{ ...body, marginBottom: 12 }}>
            (1) 구입가격 : 총구입가격 + 관세 및 환급불가능한 취득 관련 세금 − 매입할인 − 리베이트
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (2) 직접관련원가 : 경영진이 의도하는 방식으로 자산을 가동하는 데 필요한 장소와 상태에 이르게
            하는 데 직접 관련되는 원가
          </div>
          <div style={{ ...memo, marginBottom: 10, paddingLeft: 14 }}>
            사용가능시점까지 + 필수적지출
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ① 유형자산의 매입 또는 건설과 직접적으로 관련되어 발생한 종업원급여
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ② 최초의 운송 및 취급관련 원가와 설치장소 준비 원가, 설치원가 및 조립원가
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ③ 유형자산이 정상적으로 작동되는지 여부를 시험하는 과정에서 발생하는 원가 (예 자산의 기술적,
            물리적 성능시험원가) → <VK>시험과정에서 생산된 재화인 재고자산으로 분류한 후</VK> 이를{" "}
            <K>판매하여 얻은 매각금액과 그 재화의 원가는</K> 매출관련 <K>당기손익으로 인식</K>
          </div>
          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ④ 전문가에게 지급하는 수수료
          </div>

          <div style={body}>
            <span style={{ ...memo, marginRight: 6, fontStyle: "italic" }}>if</span>
            (3) 복구원가 : 자산을 해체, 제거하거나 부지를 복구하는 데 소요될 것으로 최초에 추정되는 원가
          </div>
        </ContentBox>

        {/* 3. 취득원가에 가산할 수 없는 지출 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              4. 취득원가에 가산할 수 없는 지출{" "}
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}>: 즉시비용</span>
            </>
          }
        >
          <div style={groupWrap}>
            <div style={groupLabel}>비필수적<br />지출</div>
            <div>
              <div style={{ ...body, marginBottom: 8 }}>
                ① 새로운 시설을 개설하는 데 소요되는 원가{" "}
                <span style={memo}>: open 행사 관련</span>
              </div>
              <div style={{ ...body, marginBottom: 8 }}>
                ② 새로운 상품과 서비스를 소개하는 데 소요되는 원가(예 광고 및 판촉활동과 관련된 원가){" "}
                <span style={memo}>: 홍보비용</span>
              </div>
              <div style={{ ...body, marginBottom: 8 }}>
                ③ 새로운 지역에서 또는 새로운 고객층을 대상으로 영업을 하는 데 소요되는 원가(예 직원
                교육훈련비)
              </div>
              <div style={body}>④ 관리 및 기타 일반간접원가</div>
            </div>
          </div>

          <div style={groupWrap}>
            <div style={groupLabel}>사용가능<br />이후 지출</div>
            <div>
              <div style={{ ...body, marginBottom: 8 }}>
                ⑤ 유형자산이 경영진이 의도하는 방식으로 가동될 수 있으나 아직 실제로 사용되지는 않고 있는
                경우 또는 가동수준이 완전조업도 수준에 미치지 못하는 경우에 발생하는 원가
              </div>
              <div style={{ ...body, marginBottom: 8 }}>
                ⑥ 유형자산과 관련된 산출물에 대한 수요가 형성되는 과정에서 발생하는 초기 가동손실
              </div>
              <div style={{ ...body, marginBottom: 4 }}>
                ⑦ 기업의 영업 전부 또는 일부를 <K>재배치하거나 재편성하는 과정에서 발생하는 원가</K>
                <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
              </div>
              <div style={memo}>
                ＊1 재배치·재편성 과정에서 발생하는 원가 : 효율 향상하기 위한 수익적지출 / not 최초설치 관련
              </div>
            </div>
          </div>

          <div style={{ ...body, marginTop: 12 }}>
            ⇒ 건설이 시작되기 전에 건설용지를 주차장 용도로 사용하는 것과 같은 <K>부수적인 영업활동은</K>{" "}
            유형자산을 경영진이 의도하는 방식으로 가동하는 데 필요한 장소와 상태에 이르게 하기 위해
            필요한 활동이 아니므로 관련 수익과 비용은 <K>당기손익으로 인식</K>
          </div>
        </ContentBox>

        {/* 4. 유형자산 취득의 일반적인 상황 */}
        <ContentBox accent={ACCENT} label="5. 유형자산 취득의 일반적인 상황">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 62 }}>구분</th>
                <th style={th} colSpan={2}>취득관련 상황</th>
                <th style={th}>취득원가</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={8}>원가측정</td>
                <td style={tdL} colSpan={2}>자가건설한 유형자산</td>
                <td style={td}>매입원가 + 전환원가 + 기타원가</td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>토지의 외부구입</td>
                <td style={td}>
                  구입가격 + 직접관련원가 + <K>영구적인 부대시설원가</K>
                </td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>건물의 외부구입</td>
                <td style={td}>구입가격 + 직접관련원가 + 금융비용 + 장려금 − 지체상금</td>
              </tr>
              <tr>
                <td style={tdL} rowSpan={2}>
                  토지와 건물의<br /><W>일괄구입</W>
                </td>
                <td style={tdL}>
                  토지와 건물 <W>모두 사용</W>
                </td>
                <td style={td}>
                  <K>일괄구입가격을 안분</K>하여 자산별 취득원가를 인식
                </td>
              </tr>
              <tr>
                <td style={tdL}>
                  <span style={{ color: CRITICAL_COLOR }}>★</span> 철거후 토지만 사용
                </td>
                <td style={td}>
                  <K>일괄구입가격과</K> <VK>순철거비용을 토지의 취득원가로 인식</VK>
                </td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>
                  <W>사용중인 건물철거 후</W> 신건물 건설
                </td>
                <td style={td}>
                  <K>기존건물의 장부금액과 철거비용은 당기비용으로 처리</K>
                </td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>장기연불구입</td>
                <td style={td}>
                  인식시점의 현금가격상당액 = 미래지출액의 현재가치{" "}
                  <span style={memo}>→ 감가비용 + 이자비용</span>
                </td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>국·공채 등의 의무매입으로 인한 손실</td>
                <td style={td}>
                  <K>국·공채의</K> 취득시 <K>공정가치 초과분은 유형자산의 원가에 가산</K>{" "}
                  <span style={memo}>→ 감가비용 + 이자수익</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>가치측정</td>
                <td style={tdL} colSpan={2}>저가구입, 고가구입, 무상취득</td>
                <td style={td}>취득한 자산의 공정가치</td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>
                  <span style={{ color: CRITICAL_COLOR }}>★</span> 주식발행에 의한 취득(현물출자)
                </td>
                <td style={td}>
                  취득한 자산의 공정가치
                  <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...memo, marginTop: 8 }}>
            ＊1 취득한 자산의 공정가치 : not 발행주식의 공정가치
          </div>
          <div style={memo}>
            ＊ 「철거후 토지만 사용」과 「사용중인 건물철거 후 신건물 건설」은 다름
          </div>

          <div style={{ ...body, marginTop: 16, marginBottom: 8 }}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            ⇒ 자가건설에 따른 내부이익과 자가건설 과정에서 원재료, 인력 및 기타 자원의 낭비로 인한
            비정상적인 원가는 자산의 원가에 포함하지 않음{" "}
            <span style={memo}>: 재고자산과 동일</span>
          </div>
          <div style={{ ...body, marginBottom: 8 }}>
            ⇒ <K>토지에 대한 자본적지출</K>이나 개량원가지출은 회사가 유지보수 않거나,{" "}
            <K>내용연수가 영구적이면</K> <K>토지원가에 가산</K>
          </div>
          <div style={{ ...body, marginBottom: 4 }}>
            ⇒ 회사가 유지보수 하거나, <K>내용연수가 유한하면</K> <VK>구축물원가에 가산</VK>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊2</sup> 후 감가상각비 인식
          </div>
          <div style={memo}>＊2 구축물원가에 가산 : not 건물원가 가산</div>
        </ContentBox>

        {/* 6. 교환에 의한 유형자산의 취득 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              6. 교환에 의한 유형자산의 취득{" "}
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}>: 비현금대가 지급시</span>
            </>
          }
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th} colSpan={2}>구 분</th>
                <th style={th}>취득한 자산의 원가</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 96 }} rowSpan={3}>
                  교환거래에<br />상업적실질이<br />있음{" "}
                  <span style={{ color: CONNECTOR_COLOR }}>(이종간)</span>
                </td>
                <td style={tdL}>제공한 자산의 공정가치가 명확한 경우</td>
                <td style={td}>
                  제공한 자산의 공정가치 ± 현금지급(수령)
                </td>
              </tr>
              <tr>
                <td style={tdL}><K>취득한 자산의 공정가치가 명확한 경우</K></td>
                <td style={td}>
                  <K>취득한 자산의 공정가치</K>
                </td>
              </tr>
              <tr>
                <td style={tdL}>공정가치를 모두 측정할 수 없는 경우</td>
                <td style={td}>제공한 자산의 장부금액 ± 현금지급(수령)</td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>
                  교환거래에 상업적실질이 없음{" "}
                  <span style={{ color: CONNECTOR_COLOR }}>(동종간)</span>
                </td>
                <td style={td}>제공한 자산의 장부금액 ± 현금지급(수령)</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginTop: 14 }}>
            <span style={{ ...memo, marginRight: 6 }}>항상 세기</span>
            ⇒ 상업적실질의 존재여부 판단기준 : ① 취득한 자산과 관련된 현금흐름의 구성이 제공한 자산과
            관련된 현금흐름의 구성과 다르며, ② 교환거래의 영향을 받는 영업 부분의 기업특유가치가
            교환거래의 결과로 변동하며, ③ 이 금액들이 교환된 자산의 공정가치에 비하여 유의적인 경우
          </div>

          <div style={{ ...body, marginTop: 16, marginBottom: 2 }}>
            [상업적 실질 존재시 : 공정가치의 신뢰수준이 동일한 경우]{" "}
            <span style={memo}>← 대변 → 차변 순으로 채움</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 8 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 68 }} rowSpan={3}>교환일</td>
                <td style={td}>(차) 유형자산(신)</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ④</span>
                </td>
                <td style={td}>(대) 유형자산(구)</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>
                  <span style={{ ...memo, marginRight: 4 }}>먼저</span>유형자산처분이익
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　현　금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...body, marginBottom: 16 }}>
            ⇒ 공정가치의 신뢰수준이 동일한 경우 제공한 자산의 장부금액과 공정가치의 차액으로{" "}
            제공한 자산의 처분손익을 먼저 계산해야 함
          </div>

          <div style={{ ...body, marginBottom: 2 }}>
            [상업적 실질 존재시 : 취득자산의 공정가치가 더 명백한 경우]{" "}
            <span style={memo}>← 차변 → 대변 순으로 채움</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 8 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 68 }} rowSpan={3}>교환일</td>
                <td style={td}>
                  (차) <span style={{ ...memo, marginRight: 4 }}>먼저</span>유형자산(신)
                </td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 유형자산(구)</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　유형자산처분이익</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ④</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　현　금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
            </tbody>
          </table>
          <div style={body}>
            ⇒ 취득한 자산의 공정가치가 더 명백한 경우 취득한 자산의 공정가치를 먼저 계산해야 함
          </div>
        </ContentBox>

        {/* 7. 복구의무 부담부 취득 */}
        <ContentBox accent={ACCENT} label="7. 복구의무 부담부 취득">
          <div style={{ ...body, marginBottom: 4 }}>
            (1) 취득시점에 발생하는 복구의무 : 유형자산의 취득·건설·개발에 따른{" "}
            복구의무를 부담하는 경우 <K>복구원가에 대한 충당부채</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>는 유형자산을 취득하는
            시점에서 <K>유형자산의 취득원가에 반영</K>
          </div>
          <div style={{ ...memo, marginBottom: 14 }}>
            ＊1 복구원가에 대한 충당부채 : not 장기미지급금 계정
          </div>

          <div style={{ ...body, marginBottom: 6 }}>(2) 취득일 이후의 손익효과</div>
          <div style={{ ...body, marginBottom: 6, paddingLeft: 14 }}>
            ① 복구충당부채에 대한 이자비용 : 기초복구충당부채 × 할인율
          </div>
          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ② 취득원가에 대한 감가상각비
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[취득하는 시점에 발생한 복구의무]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 84 }} rowSpan={2}>취득일</td>
                <td style={td}>(차) 유형자산</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
                <td style={td}>(대) 현　금</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>
                  　　복구충당부채 <span style={memo}>(PV)</span>
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>보고기간 말</td>
                <td style={td}>
                  (차) 감가상각비 <span style={memo}>(영업범주)</span>
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 감가상각누계액</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={td}>
                  　　이자비용 <span style={memo}>(재무범주)</span>
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
                <td style={td}>　　복구충당부채</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ④</span>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 6 }}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            (3) 복구충당부채의 후속변동
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ① <K>원가모형적용시</K> : 복구충당부채의 변동액을 관련 유형자산의 원가에 가산하거나
            차감하여 인식 ← 자본적지출로 간주하여 이후 감가상각의 과정을 통해 비용으로 인식
          </div>
          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ② <K>재평가모형적용시</K> : 복구충당부채의 변동액을 관련 유형자산의 재평가손익으로
            인식 ← 재평가된 장부금액을 조정할 수 없기에 수익적지출로 간주하여 즉시 비용으로 인식
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[복구충당부채의 후속측정]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 84 }}>원가모형</td>
                <td style={td}>
                  (차) 유형자산 <span style={memo}>자산증가</span>
                </td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>×××</td>
                <td style={td}>(대) 복구충당부채</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>×××</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>재평가모형</td>
                <td style={td}>
                  (차) 재평가잉여금 <span style={memo}>(우선상계) 자본감소</span>
                </td>
                <td style={{ ...td, textAlign: "right" }}>×××</td>
                <td style={td}>(대) 복구충당부채</td>
                <td style={{ ...td, textAlign: "right" }}>×××</td>
              </tr>
              <tr>
                <td style={td}>　　재평가손실</td>
                <td style={{ ...td, textAlign: "right" }}>×××</td>
                <td style={td}></td>
                <td style={td}></td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 6 }}>
            (4) 유형자산을 사용하면서 발생하는 후속복구의무
          </div>
          <div style={{ ...body, marginBottom: 6, paddingLeft: 14 }}>
            ① 재고자산을 생산하기 위해 사용하는 경우 : 복구원가를 재고자산의 장부금액에 가산
          </div>
          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ② 재고자산생산 이외의 목적으로 사용하는 경우 : 복구원가를 유형자산의 장부금액에 가산
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[사용하면서 발생한 복구의무]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 96 }}>재고생산목적</td>
                <td style={td}>(차) 재고자산</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
                <td style={td}>(대) 복구충당부채</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>재고생산이외</td>
                <td style={td}>(차) 유형자산</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
                <td style={td}>(대) 복구충당부채</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 8. 정부보조에 의한 취득 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              8. 정부보조에 의한 취득{" "}
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}>: 생물자산과 비교 학습</span>
            </>
          }
        >
          <div style={{ ...body, marginBottom: 8 }}>(1) 기본적인 회계처리 : 수익접근법</div>
          <div style={{ ...memo, marginBottom: 12, paddingLeft: 14 }}>
            (다름) 제3자 지원금 : (차) 현금 등 ×××　/　(대) <VK>자산수증이익</VK> ×××
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th} colSpan={2}>구 분</th>
                <th style={th}>수익인식 방법</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 128 }} rowSpan={2}>
                  <span style={{ color: CRITICAL_COLOR }}>★</span> 자산관련보조금<br />
                  <span style={memo}>(자산지원)</span>
                </td>
                <td style={{ ...tdL, width: 84 }}>이연수익법</td>
                <td style={td}>
                  관련자산의 내용연수에 걸쳐 별도로 수익으로 인식
                </td>
              </tr>
              <tr>
                <td style={tdL}>자산차감법</td>
                <td style={td}>
                  관련자산의 내용연수에 걸쳐 감가상각비를 감소시키면서 인식
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>
                  수익관련보조금<br />
                  <span style={memo}>(비용지원)</span>
                </td>
                <td style={tdL}>수익인식법</td>
                <td style={td}>
                  관련비용의 인식시점에 별도로 수익으로 인식
                </td>
              </tr>
              <tr>
                <td style={tdL}>비용차감법</td>
                <td style={td}>
                  관련비용의 인식시점에 관련비용을 감소시키면서 인식
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginTop: 12, marginBottom: 16 }}>
            ⇒ 이미 발생한 비용이나 손실에 대한 보전 또는 향후의 관련원가 없이 기업에 제공되는
            즉각적인 금융지원으로 수취하는 정부보조금은{" "}
            정부보조금을 수취할 권리가 발생하는 기간에 당기손익으로 인식
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[사후적인 비용지원]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 96 }}>비용의 발생</td>
                <td style={td}>(차) 관련비용</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 현　금</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>사후적 지원</td>
                <td style={td}>(차) 현　금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
                <td style={td}>(대) 보조금수령이익(인식)</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ④</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>사후적 지원</td>
                <td style={td}>(차) 현　금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
                <td style={td}>(대) 관련비용(상계)</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ④</span>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 8 }}>
            (2) 자산관련보조금의 수익인식금액 : 정부보조금으로 보전하려 하는 관련원가를 비용으로
            인식하는 기간에 걸쳐 체계적인 기준에 따라 정부보조금을 당기손익으로 인식
          </div>
          <div
            style={{
              fontFamily: mono,
              fontSize: 13,
              color: "#C7C2B4",
              lineHeight: 2,
              marginBottom: 12,
              paddingLeft: 14,
            }}
          >
            → 당기손익인식액 = 정부보조금수령액 × <K>감가상각비 ÷ 총감가상각비</K>
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[이연수익법과 자산차감법]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 96 }}>이연수익법</td>
                <td style={td}>(차) 현　금</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 이연보조금수익</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>감가상각시</td>
                <td style={td}>(차) 이연보조금수익</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
                <td style={td}>(대) 보조금수령이익(인식)</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ④</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>자산차감법</td>
                <td style={td}>(차) 현　금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 정부보조금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>감가상각시</td>
                <td style={td}>(차) 정부보조금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
                <td style={td}>(대) 감가상각비(상계)</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ④</span>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 4 }}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            (3) 상환의무가 발생한 정부보조금 : 정부보조금의 장부금액과 상환금액의 차이인{" "}
            <K>상환손익을 당기손익에 포함하여 전진적으로 인식</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
          </div>
          <div style={{ ...memo, marginBottom: 10 }}>
            ＊1 전진적으로 인식 : not 소급적 인식
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 96 }} rowSpan={2}>이연수익법</td>
                <td style={td}>(차) 이연보조금수익</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 현　금</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={td}>　　보조금상환손실</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
                <td style={td}></td>
                <td style={td}></td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>자산차감법</td>
                <td style={td}>(차) 정부보조금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 현　금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={td}>　　감가상각비</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
                <td style={td}></td>
                <td style={td}></td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 8 }}>
            <span
              style={{
                background: CRITICAL_COLOR,
                color: "#fff",
                fontSize: 10,
                padding: "1px 6px",
                borderRadius: 3,
                marginRight: 6,
              }}
            >
              중요
            </span>
            (4) 시장이자율보다 낮은 이자율의 정부대여금 : 시장이자율로 할인한{" "}
            <K>정부대여금의 최초 장부금액인 공정가치와 수취한 대가의 차이를 정부보조금으로 인식</K>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 96 }} rowSpan={2}>이연수익법</td>
                <td style={td}>(차) 현　금</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 장기차입금</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　이연보조금수익</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>자산차감법</td>
                <td style={td}>(차) 현　금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 장기차입금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　정부보조금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ③</span>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 2 }}>
            (5) 상환면제가능 대출 : 상환면제조건의 충족에 대한 합리적인 확신이 있는 경우 해당
            금액을 정부보조금으로 인식
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 96 }}>대출시점</td>
                <td style={td}>(차) 현　금</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 정부차입금</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>면제시점</td>
                <td style={td}>(차) 정부차입금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 이연보조금수익</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 2 }}>
            (6) 비상각자산과 관련된 정부보조금 : 비상각 자산관련 보조금이 일정한 의무의 이행을
            요구한다면, 그 의무를 충족시키기 위한 원가가 발생하는 기간에 당기손익으로 인식
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 96 }}>현물수령시</td>
                <td style={td}>(차) 토　지</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 이연보조금수익</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>원가발생시</td>
                <td style={td}>(차) 이연보조금수익</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ①</span>
                </td>
                <td style={td}>(대) 보조금수령이익</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={{ color: CONNECTOR_COLOR, fontSize: 10.5 }}> ②</span>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-fa-ppe-cost" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaDepreciationContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.06 유형자산과 투자부동산"
          title="감가상각"
        />

        {/* 1. 일반적인 감가상각 */}
        <ContentBox accent={ACCENT} label="1. 일반적인 감가상각">
          <div style={{ ...body, marginBottom: 4 }}>
            (1) 감가상각 개시시점 : 유형자산의 감가상각은 <K>자산이 사용가능한</K> 때부터 개시
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
          </div>
          <div style={{ ...memo, marginBottom: 12 }}>
            ＊1 자산이 사용가능한 때 : not 사용시점부터
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (2) 감가상각방법 : 감가상각대상금액(취득원가 − 잔존가치)을 내용연수동안 자산의 소비형태
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊2</sup>를 반영하여 체계적으로
            배분해야 함
          </div>
          <div style={{ ...memo, marginBottom: 12 }}>＊2 소비형태 : not 판매형태</div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 68 }}>구 분</th>
                <th style={{ ...th, width: 92 }}>감가상각방법</th>
                <th style={th}>감가상각비 계산의 구조</th>
                <th style={th}>감가상각률</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={3}>
                  일정한<br />금액법
                </td>
                <td style={{ ...tdL, textAlign: "center" }}>정 액 법</td>
                <td style={{ ...td, textAlign: "center" }} rowSpan={3}>
                  (취득원가 − 잔존가치) × 1/n
                </td>
                <td style={td}>1 ÷ 내용연수</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>연수합계법</td>
                <td style={td}>잔존내용연수 ÷ 내용연수합계</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>활동기준법</td>
                <td style={td}>당기생산량 ÷ 총예정생산량</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>
                  일정한<br />비율법
                </td>
                <td style={{ ...tdL, textAlign: "center" }}>정 률 법</td>
                <td style={{ ...td, textAlign: "center" }} rowSpan={2}>
                  기초의 장부금액 × 일정비율
                </td>
                <td style={td}>
                  1 − (잔존가치 ÷ 취득원가)
                  <sup style={{ fontSize: 9 }}>1/내용연수</sup>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>이중체감법</td>
                <td style={td}>2 ÷ 내용연수</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginTop: 14, marginBottom: 10 }}>
            ⇒ 유형자산의 감가상각방법은 적어도 <K>매 회계연도 말에 재검토</K>한다. 자산에 내재된
            미래경제적효익의 예상되는 소비형태가 유의적으로 달라졌다면, 달라진 소비형태를 반영하기
            위하여 <K>감가상각방법을 변경하며, 이를 회계추정의 변경으로 전진적으로 회계처리</K>
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            ⇒ 감가상각방법으로 <K>수익금액비례법은 적절하지 않음</K> (예 판매량비례법) → 해당 자산의
            소비형태를 반영하지 않음
          </div>

          <div style={{ ...body, marginBottom: 14 }}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            ⇒ 유형자산을 구성하는 일부의 원가가 당해 유형자산의 전체원가에 비교하여 중요하다면, 해당
            유형자산을 감가상각할 때 그 부분은 <K>별도로 구분하여 감가상각함</K> (예 항공기의 동체와
            엔진 등)
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            (3) <K>내용연수와 잔존가치의 변경</K> : 회계추정의 변경으로 보아 <K>전진적으로</K>{" "}
            회계처리
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            ⇒ 잔존가치는 자산이 이미 오래되어 내용연수 종료시점에 도달하였다는 가정하에 자산의
            처분으로부터 현재 획득할 금액에서 추정 처분부대원가를 차감한 금액의 추정치를 의미함
          </div>

          <div style={body}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            ⇒ 유형자산의 잔존가치 추정치가 해당 자산의 감가상각전 장부금액과 같거나 큰 금액으로
            증가하는 경우 <VK>감가상각비는 일시적으로 영(0)이며</VK>, 향후 자산의 잔존가치가
            장부금액보다 적은 금액으로 감소하면 다시 감가상각비를 인식함
          </div>
        </ContentBox>

        {/* 2. 감가상각의 특수상황 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              2. 감가상각의 특수상황{" "}
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}>: 말문제용</span>
            </>
          }
        >
          <div style={{ ...body, marginBottom: 10 }}>
            (1) 기중취득 또는 기중제거 : 기중취득일부터 감가상각 수행하며, 기중에 제거하는 경우
            제거시점까지 감가상각을 수행
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th} colSpan={2}>관련 상황</th>
                <th style={th}>감가상각비의 인식여부</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 132 }} rowSpan={2}>
                  유형자산을 일시적으로<br />사용하지 않는 경우
                </td>
                <td style={{ ...tdL, width: 108 }}>다른 감가상각방법</td>
                <td style={td}>감가상각비를 계속 인식</td>
              </tr>
              <tr>
                <td style={tdL}>
                  <K>생산량비례법</K>
                </td>
                <td style={td}>감가상각비를 계속 인식하지만 비용은 영(0)이 됨</td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>유형자산의 제거시</td>
                <td style={td}>감가상각비 인식의 중지</td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>
                  <K>매각예정비유동자산으로 계정 재분류시</K>
                  <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
                </td>
                <td style={td}>감가상각비 인식의 중지</td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>
                  장부금액 <K>&lt;</K> 내용연수 종료시점의 잔존가치
                </td>
                <td style={td}>감가상각비를 계속 인식하지만 비용은 영(0)이 됨</td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...memo, marginTop: 8, marginBottom: 16 }}>
            ＊1 매각예정비유동자산 : 21장 — 사용중단 &amp; 1년이내 매각예정
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            <span style={{ ...memo, marginRight: 6 }}>2차</span>
            (2) 토지와 건물의 감가상각
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th} colSpan={2}>관련 상황</th>
                <th style={th}>감가상각비의 인식</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 168 }} rowSpan={2}>토지와 건물을 일괄취득</td>
                <td style={{ ...tdL, width: 96 }}>
                  토지 부분 <span style={memo}>(무한)</span>
                </td>
                <td style={td}>감가상각대상이 아님</td>
              </tr>
              <tr>
                <td style={tdL}>건물 부분</td>
                <td style={td}>감가상각대상임</td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>
                  채석장이나 매립지인 토지 <span style={memo}>(유한)</span>
                </td>
                <td style={td}>감가상각대상임</td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>
                  토지원가에 복구원가가 포함된 경우 <span style={memo}>(유한)</span>
                </td>
                <td style={td}>해당 복구원가는 감가상각대상임</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginTop: 12 }}>
            ⇒ 건물은 내용연수가 유한하므로 감가상각대상자산이며, 건물이 위치한 토지의 가치가
            증가하더라도 건물의 감가상각대상금액에는 영향이 없음
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-depreciation" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaSubsequentCostContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.06 유형자산과 투자부동산"
          title="후속원가"
        />

        <ContentBox accent={ACCENT} label="1. 후속원가의 회계처리">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th} colSpan={3}>구 분</th>
                <th style={th}>회계처리 방법</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 60, color: CONNECTOR_COLOR }} rowSpan={2}>
                  자본적<br />지출
                </td>
                <td style={{ ...tdL, width: 128 }} rowSpan={2}>
                  자산인식요건 충족<br />
                  <span style={memo}>(효익의 증가)</span>
                </td>
                <td style={{ ...tdL, width: 80 }}>교체원가</td>
                <td style={td}>
                  교체원가를 해당 자산의 장부금액에 포함하며,{" "}
                  <K>교체된 부분의 장부금액은 장부금액에서 제거</K>
                </td>
              </tr>
              <tr>
                <td style={tdL}>검사원가</td>
                <td style={td}>
                  검사원가를 해당 유형자산의 장부금액에 포함하며,{" "}
                  <K>직전의 검사원가와 관련된 장부금액은 제거</K>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center", color: CONNECTOR_COLOR }}>
                  수익적<br />지출
                </td>
                <td style={tdL} colSpan={2}>
                  자산인식요건 불충족 (효익의 <K>유지</K>
                  <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>)
                </td>
                <td style={td}>지출시점에 당기손익으로 인식</td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...memo, marginTop: 8 }}>＊1 효익의 유지 : not 효익의 감소</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-subsequent-cost" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaDisposalImpairmentContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const ordN = { color: CONNECTOR_COLOR, fontSize: 10.5 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.06 유형자산과 투자부동산"
          title="유형자산의 제거와 손상"
        />

        {/* 1. 유형자산의 제거시기 */}
        <ContentBox accent={ACCENT} label="1. 유형자산의 제거시기">
          <div style={{ ...body, marginBottom: 6 }}>
            (1) 유형자산을 처분하는 경우 <span style={memo}>: 매각시</span>
          </div>
          <div style={body}>
            (2) 사용이나 처분을 통하여 미래경제적효익이 기대되지 아니하는 경우{" "}
            <span style={memo}>: 폐기시</span>
          </div>
        </ContentBox>

        {/* 2. 유형자산의 제거로 인한 손익 */}
        <ContentBox accent={ACCENT} label="2. 유형자산의 제거로 인한 손익">
          <div style={{ ...body, marginBottom: 6 }}>
            (1) 유형자산의 제거손익 : <K>순매각금액 수령액</K> − 유형자산 제거시점의 장부금액
          </div>
          <div style={{ ...body, marginBottom: 4 }}>
            (2) 제거이익은 매출수익으로 분류하지 않고, <VK>기타영업손익으로 분류함</VK>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
          </div>
          <div style={{ ...memo, marginBottom: 12 }}>＊1 기타영업손익 : not 영업외손익</div>

          <div style={{ ...body, marginBottom: 8 }}>
            ⇒ 제거시점 순매각금액 수령액 : 처분으로 수령한 금액 − 처분시 관련비용
          </div>
          <div style={{ ...body, marginBottom: 12 }}>
            ⇒ 제거시점 유형자산의 장부금액 : 총장부금액 − 감가상각누계액 − 손상차손누계액 −
            정부보조금(자산차감법으로 표시하는 경우)
          </div>

          <div style={body}>
            <span style={{ ...memo, marginRight: 6 }}>말문제 유의</span>
            ⇒ <K>통상적인 활동과정</K>에서 타인에게 임대할 목적으로 보유하던 유형자산을 판매하는
            기업은, 유형자산의 임대가 중단되고{" "}
            <K>판매목적으로 보유하게 되는 시점에 자산의 장부금액을 재고자산으로 대체</K>하며, 해당
            자산의 판매대가는 <K>매출수익으로 인식</K>해야 함 (예 렌트카회사 보유차량)
          </div>
        </ContentBox>

        {/* 3. 유형자산의 손상차손 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              3. 유형자산의 손상차손{" "}
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}>: 사용목적</span>
            </>
          }
        >
          <div style={{ ...body, marginBottom: 6 }}>
            (1) 1단계 손상징후 검사 : 매 보고기간 말마다 자산손상을 시사하는 징후가 있는지를 검토 →
            징후가 있다면 당해 자산의 회수가능액을 추정하여 손상인식 검사를 수행
          </div>
          <div style={{ ...memo, marginBottom: 6, paddingLeft: 14 }}>↳ 징후가 있으면</div>
          <div style={{ ...body, marginBottom: 12 }}>
            (2) 2단계 손상인식 검사 : 감가상각후 장부금액이 해당 자산의 회수가능액을 초과하는 금액 →
            원가모형시 <K>당기손실로 즉시 인식</K> <span style={memo}>(영업범주의 손익)</span>
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            ⇒ 회수가능액 : <VK>Max</VK> [ 순공정가치 or 사용가치 ]
          </div>
          <div style={{ ...body, marginBottom: 8 }}>
            ⇒ 순공정가치는 공정가치(측정일에 시장참여자 사이의 정상거래에서 자산을 매도하면서
            수취하거나 부채를 이전하면서 지급하게 될 가격)에서 처분부대원가를 차감한 금액
          </div>
          <div style={{ ...body, marginBottom: 8 }}>
            ⇒ <K>사용가치</K>는 자산이나 현금창출단위에서 창출될 것으로 기대되는 미래현금흐름의
            현재가치
          </div>
          <div style={{ ...body, marginBottom: 8 }}>
            <span style={{ ...memo, marginRight: 6 }}>말문제</span>
            ⇒ 회수가능액을 측정할 때에 항상 <K>순공정가치와 사용가치 모두를 추정할 필요는 없음.</K>{" "}
            처분부대원가를 차감한 공정가치나 사용가치 중 하나의 금액이 장부금액을 초과한다면 자산이
            손상되지 않았으므로 다른 금액을 추정할 필요가 없음
          </div>
          <div style={body}>
            ⇒ 손상, 소실 또는 포기된 유형자산에 대해 제3자로부터 보상금을 받는 경우에는 보상금은
            수취할 권리가 발생하는 시점에 당기손익으로 인식
          </div>
        </ContentBox>

        {/* 4. 유형자산손상의 환입 */}
        <ContentBox accent={ACCENT} label="4. 유형자산손상의 환입">
          <div style={{ ...body, marginBottom: 8 }}>
            (1) 환입징후 검사 : 매 보고일에 과거기간에 인식한 손상차손이 더 이상 존재하지 않거나
            감소된 것을 시사하는 징후가 있는지를 검토 → 징후가 있다면 당해 자산의 회수가능액을
            추정하여 환입인식 검사를 수행
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            (2) 환입인식 검사 : 감가상각후 장부금액과 새로운 회수가능액과의 차이 → 원가모형시
            당기이익으로 인식 → 과거에{" "}
            <VK>손상차손을 인식하기 전 장부금액의 감가상각후 잔액을 한도</VK>로 함
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[유형자산의 손상차손과 환입]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 96 }}>20×1.12.31</td>
                <td style={td}>(차) 유형자산손상차손</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={ordN}> ①</span>
                </td>
                <td style={td}>(대) 손상차손누계액</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={ordN}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>20×2.12.31</td>
                <td style={td}>(차) 감가상각비</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ①</span>
                </td>
                <td style={td}>(대) 감가상각누계액</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={td}>(차) 손상차손누계액</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ③</span>
                </td>
                <td style={td}>(대) 손상차손환입</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ④</span>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-fa-disposal-impairment" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaRevaluationContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.06 유형자산과 투자부동산"
          title="유형자산의 재평가모형"
          badge="제일 중요 ★"
          sub="선택가능"
        />

        {/* 1. 유형자산의 재평가 */}
        <ContentBox accent={ACCENT} label="1. 유형자산의 재평가">
          <div style={{ ...body, marginBottom: 10 }}>
            (1) 재평가모형 : 재평가일의 공정가치로 유형자산 금액을 수정하고, 당해 공정가치에서
            재평가일 이후의 감가상각누계액과 손상차손누계액을 차감한 금액을 장부금액으로 공시하는 방법
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (2) 재평가의 빈도 : 자산의 장부금액이 공정가치와 중요하게 차이가 나지 않도록{" "}
            <K>보고기간 말</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
            <K>에 주기적으로 수행</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊2</sup>
          </div>
          <div style={{ ...memo, marginBottom: 3 }}>＊1 보고기간 말 : not 취득시부터</div>
          <div style={{ ...memo, marginBottom: 12 }}>＊2 주기적으로 수행 : need not 매년 말</div>

          <div style={{ ...body, marginBottom: 4 }}>
            (3) 재평가의 범주 : 해당 자산이 포함되는 유형자산 <K>분류전체</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊3</sup>
            <K>를 동시에 재평가하여야</K> 함
          </div>
          <div style={{ ...memo, marginBottom: 12 }}>＊3 분류전체 : not 모든</div>

          <div style={body}>
            ⇒ 재평가가 단기간에 수행되며 계속적으로 갱신된다면, 동일한 분류에 속하는 자산을
            순차적으로 재평가할 수 있음
          </div>
        </ContentBox>

        {/* 2. 참고 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              2. 참고 : 원가모형에서 재평가모형으로의 회계정책변경{" "}
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}>유의 · To 19-3</span>
            </>
          }
        >
          <div style={body}>
            회계정책의 변경은 원칙적으로 소급적용하여 비교목적의 전기재무제표를 재작성한다. 다만
            유형자산 또는 무형자산을{" "}
            <K>재평가하는 회계정책을 최초로 적용하는 경우의 회계정책 변경은 소급적용하지 않는다.</K>{" "}
            이 경우 정책변경의 효과를 결정한 해당 기간 말의 후속측정 시점부터 적용하며,
            전기재무제표는 재작성하지 않는다.
          </div>
        </ContentBox>

        {/* 3. 재평가모형의 회계처리 */}
        <ContentBox accent={ACCENT} label="3. 재평가모형의 회계처리">
          <div style={{ ...body, marginBottom: 8 }}>
            (1) 재평가모형으로 인한 손익 <span style={memo}>: 자본범주의 표시</span>
          </div>

          <div style={{ ...body, marginBottom: 4, paddingLeft: 14 }}>
            ① 재평가이익 : 최초에 재평가잉여금의 계정으로 기타포괄이익으로 인식하고,
            기타포괄손익누계액에 가산 → 후속적으로 재평가손실이 발생하는 경우 기타포괄손익누계액인{" "}
            <K>재평가잉여금 잔액을 한도로</K> 하여 감소시키며 기타포괄손실로 인식
          </div>
          <div style={{ ...memo, marginBottom: 12, paddingLeft: 28 }}>
            ↳ 사용시 예제 22번 후
          </div>

          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            ② 재평가손실 : 최초에 재평가손실의 계정으로 당기손실로 인식 → 후속적으로 재평가이익이
            발생하는 경우 당기손실로 기인식한 재평가손실을 한도로 하여 당기이익으로 인식
          </div>

          <div style={{ ...body, marginBottom: 12, paddingLeft: 14 }}>
            <span style={{ ...memo, marginRight: 6 }}>단서 유의</span>
            ③ 재평가잉여금의 처리방법 : 해당 자산을 <K>사용(감가상각)하면서</K> 기타포괄손익누계액인{" "}
            <K>재평가잉여금의 <VK>일부를</VK> 이익잉여금으로 직접 대체할 수 있으며,</K> 또한
            사용하면서 대체하지 않고 해당 자산을 제거하면서 일괄적으로 이익잉여금으로 직접 대체할
            수도 있음
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            ⇒ 사용하면서 대체하는 경우 재평가된 금액에 근거한 감가상각액과 최초원가에 근거한{" "}
            <K>감가상각액의 차이</K>가 재평가잉여금에서 이익잉여금으로 대체되는 금액임
          </div>
          <div style={{ ...body, marginBottom: 16 }}>
            ⇒ 재평가잉여금을 이익잉여금으로 대체하는 경우 이는 재분류조정방식이 아니기에
            포괄손익계산서의 기타포괄손익이나 당기손익으로 인식하지 않음
          </div>

          <div style={{ ...body, marginBottom: 6 }}>
            (2) 상각가능자산의 장부금액수정법 <span style={memo}>: 자산범주의 표시</span>
          </div>
          <div style={{ ...body, marginBottom: 4, paddingLeft: 14 }}>
            ① 비례수정법 : 유형자산의 총장부금액을 신규자산을 가정한 공정가치로 산정하는 방법
          </div>
          <div style={{ ...body, marginBottom: 14, paddingLeft: 14 }}>
            ② 누계액제거법 : 유형자산의 총장부금액을 재평가된 공정가치로 산정하는 방법
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[비례수정법과 누계액제거법]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th} rowSpan={2}>구 분</th>
                <th style={th} colSpan={3}>비례수정법</th>
                <th style={th} colSpan={3}>누계액제거법</th>
              </tr>
              <tr>
                <th style={th}>재평가전</th>
                <th style={th}>수정금액</th>
                <th style={th}>재평가후</th>
                <th style={th}>재평가전</th>
                <th style={th}>수정금액</th>
                <th style={th}>재평가후</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdL}>총장부금액</td>
                <td style={{ ...td, textAlign: "right" }}>1,000</td>
                <td style={{ ...td, textAlign: "right" }}>+500</td>
                <td style={{ ...td, textAlign: "right" }}>
                  1,500 <span style={memo}>총</span>
                </td>
                <td style={{ ...td, textAlign: "right" }}>1,000</td>
                <td style={{ ...td, textAlign: "right" }}>−100</td>
                <td style={{ ...td, textAlign: "right" }}>
                  900 <span style={memo}>간주</span>
                </td>
              </tr>
              <tr>
                <td style={tdL}>감가상각누계액</td>
                <td style={{ ...td, textAlign: "right" }}>(400)</td>
                <td style={{ ...td, textAlign: "right" }}>−200</td>
                <td style={{ ...td, textAlign: "right" }}>(600)</td>
                <td style={{ ...td, textAlign: "right" }}>(400)</td>
                <td style={{ ...td, textAlign: "right" }}>+400</td>
                <td style={{ ...td, textAlign: "right" }}>–</td>
              </tr>
              <tr>
                <td style={tdL}>순장부금액</td>
                <td style={{ ...td, textAlign: "right" }}>600</td>
                <td style={{ ...td, textAlign: "right" }}>+300</td>
                <td style={{ ...td, textAlign: "right" }}>900</td>
                <td style={{ ...td, textAlign: "right" }}>600</td>
                <td style={{ ...td, textAlign: "right" }}>+300</td>
                <td style={{ ...td, textAlign: "right" }}>900</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 4. 재평가모형을 적용하는 경우 손상 */}
        <ContentBox
          accent={ACCENT}
          label={<>4. 재평가모형을 적용하는 경우 손상<span style={{ fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF", background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginLeft: 6 }}>중요함</span></>}
        >
          <div style={{ ...body, marginBottom: 12 }}>
            (1) 손상차손 : 기타포괄손익누계액으로 재평가잉여금이 있는 경우 당해 재평가잉여금에 우선
            상계하여 기타포괄손실로 인식 후 이를 초과하는 금액을 당기손실로 인식
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            <span style={{ ...memo, marginRight: 6 }}>공정 = 순공정</span>
            ⇒ 처분부대원가가 무시해도 될 정도인 경우 : 재평가되는 자산의 회수가능액은 재평가금액에
            근사하거나 이보다 크다. 이 경우 재평가규정을 적용한 후라면 재평가된 자산이 손상되었을
            가능성은 희박하고, 회수가능액을 추정할 필요가 없음
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            <span style={{ ...memo, marginRight: 6 }}>공정 ≠ 순공정 (공정 &gt; 순공정)</span>
            ⇒ 처분부대원가가 무시할 수 없는 정도인 경우 : 재평가된 자산의 처분부대원가를 차감한
            공정가치는 항상 그 자산의 재평가후 공정가치보다 작다. 이 경우 해당 자산의 사용가치가
            재평가금액보다 작다면 재평가된 자산은 손상된 것으로 회수가능액을 추정할 필요가 있음
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            ⇒ 유형자산 재평가모형 적용시 손상 : 공정가치하락으로 인한{" "}
            <K>재평가손실 인식 후 추가로 손상으로 인한 회수가능액의 하락을 당기손실로 인식</K>하는
            것임
          </div>

          <div style={{ ...body, marginBottom: 16 }}>
            ⇒ 손상차손 적용절차 : 해당연도 감가상각비 인식 → 공정가치기준 재평가손익 인식 →
            회수가능액기준 손상차손 인식
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            (2) 손상환입 : 당기손실로 인식한 손상차손에 해당하는 부분의 손상환입은 당기이익으로
            인식한 후 이를 초과하는 손상환입은 기타포괄이익으로 인식{" "}
            <span style={{ ...memo, marginRight: 4 }}>유의</span>
            회복될 장부금액의 한도는 해당시점의 공정가치이며, 공정가치 이상의 회수가능액은 고려하지
            않음
          </div>

          <div style={{ ...body, marginBottom: 16 }}>
            ⇒ 손상환입 적용절차 : 해당연도 감가상각비 인식 → 회수가능액기준 손상환입 인식 →
            공정가치기준 재평가이익 인식
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            <span style={{ ...memo, marginRight: 6 }}>2차</span>
            ⇒ 손상환입 후 공정가치 재평가의 재개여부 : 과거 기간에 인식한{" "}
            <K>손상차손이 더 이상 존재하지 않는 경우</K>
            <sup style={{ color: CRITICAL_COLOR, fontSize: 9 }}>＊1</sup>
            <K>에는 재평가이익을 인식</K>할 수 있지만, 손상이 일부 감소된 경우에는 해당 자산은
            여전히 손상된 상태이므로 공정가치기준 재평가이익은 인식하지 않는 것이 타당함
          </div>
          <div style={{ color: CRITICAL_COLOR, fontSize: 11 }}>
            ＊1 손상차손이 더 이상 존재하지 않는 경우 : 당기손실 인식 손상차손이 모두 회복시에는
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-revaluation" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaInvestmentPropertyContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const ordN = { color: CONNECTOR_COLOR, fontSize: 10.5 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.06 유형자산과 투자부동산"
          title="투자부동산"
        />

        {/* 1. 투자부동산의 의의 */}
        <ContentBox accent={ACCENT} label="1. 투자부동산의 의의">
          <div style={{ ...body, marginBottom: 14 }}>
            (1) 투자부동산 : <K>임대수익</K>이나 <K>시세차익</K> 또는 두 가지 모두를 얻기 위하여
            소유자가 보유하거나 리스이용자가 사용권자산으로 보유하고 있는 <K>부동산</K>
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[부동산의 계정분류]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 104 }}>분 류</th>
                <th style={th}>사 례</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={5}>투자부동산</td>
                <td style={td}>장기 시세차익을 얻기 위하여 보유하고 있는 토지</td>
              </tr>
              <tr>
                <td style={td}>
                  장래 <K>사용목적을 결정하지 못한 채</K>로 보유하고 있는 토지
                </td>
              </tr>
              <tr>
                <td style={td}>
                  직접 소유하고 운용리스로 제공하고 있는 건물이나 보유하는 건물에 관련되고
                  운용리스로 제공하는 사용권자산
                </td>
              </tr>
              <tr>
                <td style={td}>운용리스로 제공하기 위하여 보유하는 미사용 건물</td>
              </tr>
              <tr>
                <td style={td}>미래에 투자부동산으로 사용하기 위하여 건설 또는 개발 중인 부동산</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>재고자산</td>
                <td style={td}>
                  통상적인 영업과정에서 판매하거나 이를 위하여 건설 또는 개발 중인 부동산
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>유형자산</td>
                <td style={td}>자가사용부동산</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>금융리스채권</td>
                <td style={td}>금융리스로 제공한 부동산</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginTop: 14, marginBottom: 10 }}>
            ⇒ 부동산 중 일부분은 투자부동산으로 사용하기 위해 보유하고, 일부분은 유형자산으로
            사용하기 위하여 보유할 수 있다. 부분별로 분리하여 매각할 수 있으면 각 부분을 분리하여
            투자부동산과 유형자산으로 각각 회계처리한다. 부분별로 분리하여 매각할 수 없다면{" "}
            <K>유형자산</K>으로 사용하기 위하여 보유하는 부분이 <K>경미한 경우에만</K> 당해 부동산을{" "}
            <K>투자부동산으로 분류</K>함
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            ⇒ 부동산 사용자에게 <K>유의적인 용역을 제공</K>하는 경우 해당{" "}
            <K>부동산은 유형자산으로 분류</K>함. 예를 들면, 호텔을 소유하고 직접 경영하는 경우,
            투숙객에게 제공하는 용역은 전체 계약에서 유의적인 비중을 차지하며, 이 경우 소유자가
            보유하는 호텔은 투자부동산이 아니라 유형자산으로 분류함
          </div>

          <div style={{ ...body, marginBottom: 10 }}>
            ⇒ 부동산 사용자에게 유의적이지 않은 용역을 제공하는 경우에는 전체 계약에서 그러한 용역의
            비중이 경미하다면 부동산 소유자는 당해 부동산을 투자부동산으로 분류함
          </div>

          <div style={body}>
            ⇒ 지배기업 또는 다른 종속기업에게 부동산을 리스하는 경우 부동산을 소유하고 있는{" "}
            <K>개별기업 관점에서는 투자부동산으로 분류</K>하지만, 연결재무제표에서는{" "}
            <K>투자부동산</K>으로 분류할 수 없으며, <K>유형자산</K>으로 분류함
          </div>
        </ContentBox>

        {/* 2. 투자부동산의 후속측정 */}
        <ContentBox accent={ACCENT} label="2. 투자부동산의 후속측정">
          <div style={{ ...body, marginBottom: 10 }}>
            (1) 원가모형 : 유형자산과 동일하게 감가상각후 장부금액으로 측정
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (2) 공정가치모형 : <K>모든 투자부동산을</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup> 공정가치로 평가하여
            측정하고 측정손익은 발생한 기간의 당기손익으로 인식하며, 감가상각은 수행하지 않음
          </div>
          <div style={{ ...memo, marginBottom: 14 }}>＊1 모든 투자부동산 : not 분류별 선택</div>

          <div style={body}>
            ⇒ 공정가치모형 적용시 건설중인 투자부동산의 공정가치를 신뢰성 있게 측정할 수 없는
            경우에는 <K>원가로 후속측정</K>하며, 자가건설 투자부동산의 건설이 완료되면 해당일의
            공정가치와 기존 장부금액의 차액은 당기손익으로 인식함
          </div>
        </ContentBox>

        {/* 3. 다른 자산에서 투자부동산으로의 분류변경 */}
        <ContentBox
          accent={ACCENT}
          label={<>3. 다른 자산에서 투자부동산으로의 분류변경<span style={{ fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF", background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginLeft: 6 }}>중요</span></>}
        >
          <div style={{ ...body, marginBottom: 12 }}>
            (1) 원가모형 : 대체 전 자산의 장부금액을 승계하여 분류변경
          </div>

          <div style={{ ...body, marginBottom: 6 }}>(2) 공정가치모형</div>
          <div style={{ ...body, marginBottom: 4, paddingLeft: 14 }}>
            ① 유형자산에서 투자부동산으로 분류변경 : 유형자산의 장부금액과 투자부동산 공정가치의{" "}
            <K>차액은</K> <VK>재평가로 간주</VK>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>하여 재평가회계처리와
            동일한 방법으로 회계처리 ⇒{" "}
            <K>재평가잉여금의 누계액은 향후 처분시 이익잉여금으로 직접대체</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊2</sup>
          </div>
          <div style={{ ...memo, marginBottom: 3, paddingLeft: 14 }}>
            ＊1 재평가로 간주 : not 투부의 평가손익
          </div>
          <div style={{ ...memo, marginBottom: 12, paddingLeft: 14 }}>
            ＊2 이익잉여금으로 직접대체 : not 투부평가손익과 상계
          </div>

          <div style={{ ...body, marginBottom: 14, paddingLeft: 14 }}>
            ② 재고자산에서 투자부동산으로 분류변경 : 재고자산의 장부금액과 투자부동산 공정가치의
            차액은 매각으로 간주하여 당기손익으로 인식
          </div>

          <div style={{ ...body, marginBottom: 2 }}>
            [투자부동산으로의 분류변경] <span style={memo}>선평가 후대체</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 88 }} rowSpan={2}>20×2. 1. 1</td>
                <td style={td}>(차) 투자부동산 (FV)</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={ordN}> ②</span>
                </td>
                <td style={td}>(대) 유형자산(순)</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={ordN}> ①</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　재평가잉여금</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ③</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>20×2. 1. 1</td>
                <td style={td}>(차) 투자부동산 (FV)</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ②</span>
                </td>
                <td style={td}>(대) 재고자산</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ①</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　재고자산평가손익</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ③</span>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 4. 투자부동산에서 다른 자산으로의 분류변경 */}
        <ContentBox accent={ACCENT} label="4. 투자부동산에서 다른 자산으로의 분류변경">
          <div style={{ ...body, marginBottom: 10 }}>
            (1) 원가모형 : 대체 전 자산의 장부금액을 승계하여 분류변경
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            (2) 공정가치모형 : 사용목적 변경시점의 공정가치로 분류변경, 분류변경에 따른 손익은
            투자부동산에서 발생한 손익이므로 당기손익으로 반영
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[투자부동산에서의 분류변경]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 88 }} rowSpan={2}>20×2. 1. 1</td>
                <td style={td}>(차) 재고자산</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={ordN}> ②</span>
                </td>
                <td style={td}>(대) 투자부동산 (BV)</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={ordN}> ①</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　부동산평가이익</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ③</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }} rowSpan={2}>20×2. 1. 1</td>
                <td style={td}>(차) 유형자산</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ②</span>
                </td>
                <td style={td}>(대) 투자부동산 (BV)</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ①</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　부동산평가이익</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ③</span>
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-fa-investment-property" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaBorrowingFrameIntro() {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const GREEN = "#4E9E7A";
  const stage = {
    fontFamily: mono,
    fontSize: 10.5,
    letterSpacing: 1,
    color: BLUE_COLOR,
    borderBottom: `1px solid ${BLUE_COLOR}`,
    display: "inline-block",
    paddingBottom: 2,
    marginBottom: 6,
  };
  const line = { fontSize: 13, color: "#EDE7D9", lineHeight: 1.9, whiteSpace: "nowrap" };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11.5 };
  const green = { color: GREEN, fontSize: 11, lineHeight: 1.4 };
  const bracket = { borderLeft: `1px solid ${CONNECTOR_COLOR}`, paddingLeft: 16 };

  // 분수 표기 (분자 / 12)
  const Frac = ({ top }) => (
    <span
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        verticalAlign: "middle",
        margin: "0 5px",
        lineHeight: 1.35,
      }}
    >
      <span style={{ borderBottom: "1px solid #6B7280", padding: "0 5px" }}>{top}</span>
      <span>12</span>
    </span>
  );

  // 화살표 + 이자율 라벨
  const RateArrow = ({ label }) => (
    <span
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        verticalAlign: "middle",
        margin: "0 10px",
        lineHeight: 1.3,
      }}
    >
      <span style={{ color: BLUE_COLOR, fontSize: 11.5 }}>{label}</span>
      <span style={{ color: "#C9736B", fontSize: 13, letterSpacing: -1 }}>━━▶</span>
    </span>
  );

  return (
    <FrameBox accent={ACCENT}>
      <div style={{ overflowX: "auto" }}>
        <div style={{ display: "flex", minWidth: 640 }}>
          {/* ── 1단계 ── */}
          <div style={{ width: 118, flexShrink: 0, paddingTop: 46 }}>
            <div style={stage}>1단계</div>
            <div style={line}>적격자산의</div>
            <div style={line}>평균지출액</div>
          </div>

          {/* ── 평균지출액에서 뻗어나가는 전체 묶음 ── */}
          <div style={{ ...bracket, flex: 1, minWidth: 0 }}>
            {/* 2단계 · 3단계 묶음 */}
            <div style={bracket}>
              {/* 2단계 : 특정 */}
              <div style={{ marginBottom: 4 }}>
                <div style={stage}>2단계</div>
              </div>
              <div style={{ ...line, marginTop: 34, marginBottom: 20 }}>
                <span style={{ ...memo, marginRight: 4 }}>특정 :</span>
                특정차입액 ×
                <span style={{ position: "relative", display: "inline-block" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: "100%",
                      marginBottom: 3,
                    }}
                  >
                    <span
                      style={{
                        display: "block",
                        textAlign: "center",
                        whiteSpace: "nowrap",
                        ...green,
                      }}
                    >
                      기간한도 : 자본화기간
                    </span>
                    <span
                      style={{
                        display: "block",
                        height: 8,
                        borderTop: `1px solid ${GREEN}`,
                        borderLeft: `1px solid ${GREEN}`,
                        borderRight: `1px solid ${GREEN}`,
                      }}
                    />
                  </span>
                  <Frac top={<BK>차입기간</BK>} /> − 일시투자액 ×{" "}
                  <Frac top={<BK>투자기간</BK>} />
                </span>
                = ×××
                <RateArrow label="R특, R수" />
                <span
                  style={{
                    display: "inline-flex",
                    flexDirection: "column",
                    alignItems: "center",
                    verticalAlign: "middle",
                    lineHeight: 1.4,
                    color: CRITICAL_COLOR,
                  }}
                >
                  <span>×××</span>
                  <span>(×××)</span>
                </span>
              </div>

              {/* 3단계 : 일반 */}
              <div style={{ marginBottom: 4 }}>
                <div style={stage}>3단계</div>
              </div>
              <div style={{ ...line, marginBottom: 4 }}>
                <span style={{ ...memo, marginRight: 4 }}>일반 :</span>
                평균지출액 − 특정차입금 평균지출액 = ×××
                <RateArrow label={<BK>R일</BK>} />
                <span style={{ color: CRITICAL_COLOR }}>
                  <BK>×××</BK>
                </span>
                <span style={{ ...green, marginLeft: 8 }}>: 실제이자 비용한도</span>
              </div>
              <div style={{ ...green, paddingLeft: 200, marginBottom: 22 }}>
                ↑ R일은 회계기간기준 계산
              </div>
            </div>

            {/* 평균지출액 조정항목 */}
            <div>
              <div style={{ ...line, display: "flex" }}>
                <span style={{ color: CONNECTOR_COLOR, marginRight: 8 }}>─</span>
                <span style={{ ...memo, display: "inline-block", width: 128 }}>보조금 등 수령</span>
                <span style={memo}>: 평균지출액에 </span>
                <BK>차감</BK>
              </div>
              <div style={{ ...line, display: "flex" }}>
                <span style={{ color: CONNECTOR_COLOR, marginRight: 8 }}>─</span>
                <span style={{ ...memo, display: "inline-block", width: 128 }}>전기지출액</span>
                <span style={memo}>: 평균지출액에 </span>
                <BK>가산</BK>
              </div>
              <div style={{ ...line, display: "flex" }}>
                <span style={{ color: CONNECTOR_COLOR, marginRight: 8 }}>─</span>
                <span style={{ ...memo, display: "inline-block", width: 128 }}>전기 자본화 이자</span>
                <span style={memo}>: 평균지출액에 </span>
                <BK>가산 금지 or 가능</BK>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FrameBox>
  );
}

function FaQualifyingAssetContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12 };
  const tdL = { ...frameTdLabel, fontSize: 12 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.07 차입원가와 자본화"
          title="적격자산과 자본화가능차입원가"
        />

        {/* 1. 적격자산 */}
        <ContentBox accent={ACCENT} label="1. 적격자산">
          <div style={{ ...body, marginBottom: 4 }}>
            (1) 적격자산 : 의도된 용도로 <K>사용하거나 판매가능한 상태</K>에 이르게 하는 데 상당한
            기간<sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>을 필요로 하는
            재고자산, 유형자산, 무형자산과 투자부동산
          </div>
          <div style={{ ...memo, marginBottom: 16 }}>＊1 상당한 기간 : 1년 이상</div>

          <div style={{ ...body, marginBottom: 6 }}>
            <span style={{ ...memo, marginRight: 6 }}>말문제용</span>
            [참고] 비적격자산
          </div>
          <div style={{ ...body, marginBottom: 4, paddingLeft: 14 }}>
            ① 금융자산과 생물자산 → 공정가치로 최초인식하기 때문임
          </div>
          <div style={{ ...body, marginBottom: 4, paddingLeft: 14 }}>
            ② 단기간 내에 생산되거나 제조되는 재고자산 → 자본화의 실익이 없음
          </div>
          <div style={{ ...body, paddingLeft: 14 }}>
            ③ 취득시점에 의도된 용도로 사용할 수 있거나 판매가능한 상태에 있는 자산 → 취득이 완료됨
          </div>
        </ContentBox>

        {/* 2. 자본화기간 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              2. 자본화기간{" "}
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}>취득기간</span>
            </>
          }
        >
          <div style={{ ...body, marginBottom: 8 }}>
            ① 자본화개시시점 : 적격자산에 대한 지출이 존재하며, 차입원가가 발생하고, 적격자산을
            의도된 용도로 사용가능하게 하는 데 필요한 활동을 수행한 시점
          </div>
          <div style={{ ...body, marginBottom: 4 }}>
            ⇒ 적격자산을 의도된 용도로 사용하거나 판매가능한 상태에 이르게 하는 데 필요한 활동은
            당해 자산의 물리적인 제작뿐만 아니라 그 이전단계에서 이루어진 기술 및 관리상의 활동도
            포함 (예 <K>인허가 얻기 위한 활동</K>)
          </div>
          <div style={{ ...memo, marginBottom: 14 }}>
            ↳ 「필요한 활동을 수행한 시점」의 표현 유의
          </div>

          <div style={{ ...body, marginBottom: 8 }}>
            <span style={{ ...memo, marginRight: 6 }}>계산 유의</span>
            ② 자본화중단시점 : 적극적인 개발활동을{" "}
            <K>중단한 기간에는 차입원가의 자본화를 중단함</K>
          </div>
          <div style={{ ...body, marginBottom: 8 }}>
            ⇒ 적극적인 개발활동을 중단하였어도 <K>상당한 기술 및 관리활동을 진행하고 있는 기간</K>
            에는 차입원가의 자본화를 중단하지 아니함
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            ⇒ 자산을 의도된 용도로 사용하거나 판매가능한 상태에 이르기 위한 과정에 있어{" "}
            <K>일시적인 지연이 필수적인 경우</K>에도 차입원가의 자본화를 중단하지 아니함
          </div>

          <div style={{ ...body, marginBottom: 8 }}>
            ③ 자본화종료시점 : 적격자산을 의도된 용도로 사용하거나 판매가능한 상태에 이르게 하는 데
            필요한 거의 모든 활동이 완료된 시점
          </div>
          <div style={{ ...body, marginBottom: 16 }}>
            ⇒ 물리적인 완성 후 일상적인 건설 관련 후속 관리업무 등이 진행되는 경우나 구입자 또는
            사용자의 요청에 따른 내장공사와 같은 중요하지 않은 작업만이 남아있는 경우에도
            건설활동이 종료된 것으로 간주함
          </div>

          <div style={{ ...body, marginBottom: 2 }}>
            [자본화 중단기간]{" "}
            <span style={memo}>4/1 자본화개시 · 7/1 자본화중단 · 9/30 자본화종료</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center", width: 92 }}>구 분</th>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center" }}>1/1 ~ 4/1</th>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center" }}>4/1 ~ 7/1</th>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center" }}>7/1 ~ 7/31</th>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center" }}>7/31 ~ 9/30</th>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center" }}>9/30 ~ 12/31</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>기간</td>
                <td style={{ ...td, textAlign: "center" }}>–</td>
                <td style={{ ...td, textAlign: "center" }}>3月</td>
                <td style={{ ...td, textAlign: "center" }}>1月</td>
                <td style={{ ...td, textAlign: "center" }}>2月</td>
                <td style={{ ...td, textAlign: "center" }}>–</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>차입원가</td>
                <td style={{ ...td, textAlign: "center" }}>비용화</td>
                <td style={{ ...td, textAlign: "center" }}>자본화</td>
                <td style={{ ...td, textAlign: "center" }}>비용화</td>
                <td style={{ ...td, textAlign: "center" }}>자본화</td>
                <td style={{ ...td, textAlign: "center" }}>비용화</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 3. 토지의 개발과 관련된 지출에 대한 자본화 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              3. 토지의 개발과 관련된 지출에 대한 자본화{" "}
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}>말문제용 · 2차</span>
            </>
          }
        >
          <div style={{ ...body, marginBottom: 8 }}>
            ⇒ 취득한 토지를 개발하고 있는 경우{" "}
            <K>
              의도된 용도로 개발과 관련된 활동이 진행되고 있는 기간 동안 발생한 차입원가는 자본화
              대상에 해당
            </K>
            함 (예 리조트건설, 분양용주택건설)
          </div>
          <div style={{ ...body, marginBottom: 16 }}>
            ⇒ 건설목적으로 취득한 토지를 별다른 개발활동 없이 보유하는 동안 발생한 차입원가는
            자본화조건을 충족하지 못함
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[토지취득·건물취득 차입원가의 자본화]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center", width: 128 }}>구 분</th>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center" }}>
                  1/1 ~ 4/1 <span style={memo}>취득중</span>
                </th>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center" }}>
                  4/1 ~ 9/30 <span style={memo}>개발중</span>
                </th>
                <th style={{ ...frameTh, fontSize: 11, textAlign: "center" }}>
                  9/30 ~ 12/31 <span style={{ color: CRITICAL_COLOR, fontSize: 11 }}>사용중</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>토지취득차입원가</td>
                <td style={{ ...td, textAlign: "center" }}>토지로 자본화</td>
                <td style={{ ...td, textAlign: "center" }}>
                  건물로 자본화
                  <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
                </td>
                <td style={{ ...td, textAlign: "center" }}>비용화</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>건물취득차입원가</td>
                <td style={{ ...td, textAlign: "center" }}>–</td>
                <td style={{ ...td, textAlign: "center" }}>건물로 자본화</td>
                <td style={{ ...td, textAlign: "center" }}>비용화</td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...memo, marginTop: 8 }}>＊1 건물로 자본화 : not 토지 가산</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-qualifying-asset" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaCapitalizationStepsContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const stepLbl = {
    fontFamily: mono,
    fontSize: 11,
    letterSpacing: 1,
    color: BLUE_COLOR,
    marginBottom: 8,
    marginTop: 6,
  };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.07 차입원가와 자본화"
          title="차입원가자본화의 절차"
        />

        <ContentBox accent={ACCENT} label="1. 차입원가자본화의 절차">
          <div style={stepLbl}>1단계 : 적격자산에 대한 가중평균 누적지출액의 계산</div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ① 지출액에 자본화기간을 미리 고려하여 가중평균누적지출액을 산정함. 한편, 적격자산과
            관련하여 수취하는 <K>정부보조금</K>과 건설 등의 진행에 따라 수취하는 금액은 적격자산에
            대한 가중평균지출액에서 차감
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ② 공사기간이 여러 회계기간에 걸쳐 있는 경우 <K>당기 이전 지출액</K>에 대하여도 당기에
            차입원가가 발생하므로 가중평균지출액에 가산
          </div>
          <div style={{ ...body, marginBottom: 3, paddingLeft: 14 }}>
            ③ <K>전기에 자본화한 차입원가</K>의 경우 원칙적으로 가중평균지출액에{" "}
            <K>가산하지 않으며</K>, 예외적으로 가중평균지출액에 <K>가산가능</K>
          </div>
          <div style={{ ...memo, marginBottom: 8, paddingLeft: 28 }}>↳ 단서 확인</div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            ⇒ 적격자산에 대한 지출액은 현금의 지급, 다른 자산의 제공 또는 이자부 부채의 발생 등에
            따른 지출액을 의미한다. 이미 자본화된 차입원가를 포함한 적격자산의 평균장부금액은
            일반적으로 자본화이자율을 적용하고자 하는 당해기간 동안 지출액의 적절한 근사치임
          </div>

          <div style={stepLbl}>2단계 : 특정차입금 관련 차입원가의 계산 (금액의 직접계산)</div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ① 특정차입금 평균지출액 : 특정차입액 × <K>자본화기간 중</K> 특정차입기간/12월 −
            일시투자액 × <K>자본화기간 중</K> 일시투자기간/12월
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ⇒ 특정차입기간과 자본화기간이 다른 경우 자본화기간 안에서 특정차입기간을 산정해야 하며,{" "}
            <VK>자본화기간 이후의 특정차입금은 일반차입금으로 간주함</VK>
          </div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            ② 특정차입금관련 차입원가 : 자본화기간 중 특정차입금 차입원가 − 자본화기간 중
            일시투자수익
          </div>

          <div style={stepLbl}>3단계 : 일반차입금 관련 차입원가의 계산 (비율을 이용한 간접계산)</div>
          <div style={{ ...body, marginBottom: 3, paddingLeft: 14 }}>
            ① 일반차입금관련 차입원가 : (적격자산 평균지출액 − 특정차입금 평균지출액) ×{" "}
            <K>자본화이자율</K>
          </div>
          <div style={{ ...memo, marginBottom: 8, paddingLeft: 28 }}>
            ↳ 자본화이자율 = 일반차입금의 평균이자
          </div>
          <div style={{ ...body, marginBottom: 3, paddingLeft: 14 }}>
            ② 일반차입금 자본화이자율 : <VK>회계기간동안</VK>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup> 상환되었거나 미상환된{" "}
            <K>모든 차입금에 대하여 발생된 차입원가를 가중평균</K>하여 산정
          </div>
          <div style={{ ...memo, marginBottom: 8, paddingLeft: 28 }}>
            ＊1 회계기간동안 : not 자본화기간
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ⇒ 일반차입금 자본화이자율 산정시 <K>특정차입금 차입원가는 제외하</K>지만, 자본화기간
            이후의 특정차입금의 차입원가는 일반차입금에 대한 차입원가로 간주함
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ⇒ 일반차입금에 대한 일시투자수익은 고려하지 아니함
          </div>
          <div style={{ ...body, paddingLeft: 14 }}>
            <span style={{ ...memo, marginRight: 6 }}>반드시 기억</span>
            ③ 자본화 차입원가의 한도 : <VK>회계기간 동안에 실제 발생한</VK>{" "}
            <K>일반차입금의 차입원가를 한도</K>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-capitalization-steps" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaForeignBorrowingContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12 };
  const tdL = { ...frameTdLabel, fontSize: 12 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.07 차입원가와 자본화"
          title="외화차입금의 차입원가 자본화"
        />

        <ContentBox
          accent={ACCENT}
          label={
            <>
              1. 외화차입금의 차입원가 자본화{" "}
              <span style={{ color: CONNECTOR_COLOR, fontSize: 11 }}>말문제용 · 2차</span>
            </>
          }
        >
          <div style={{ ...body, marginBottom: 3 }}>
            (1) 자본화할 차입원가 : 이자비용 ±{" "}
            <K>외환차이 중 이자비용의 조정으로 볼 수 있는 부분</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
          </div>
          <div style={{ ...memo, marginBottom: 10 }}>＊1 이자비용의 조정 : 정상범위만 허용</div>

          <div style={{ ...body, marginBottom: 6 }}>
            (2) 환율변동손실 : 유사원화 차입금의 이자 범위내에서 자본화할 차입원가에 가산함
          </div>
          <div style={{ ...body, marginBottom: 16 }}>
            (3) 환율변동이익 : 이자비용의 범위내에서 차입원가를 차감함
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[외환손익의 자본화]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, textAlign: "left" }}>구 분</th>
                <th style={th}>상황1</th>
                <th style={th}>상황2</th>
                <th style={th}>상황3</th>
                <th style={th}>상황4</th>
                <th style={{ ...th, width: 108 }}>비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdL}>외화차입금의 이자비용</td>
                <td style={{ ...td, textAlign: "right" }}>10</td>
                <td style={{ ...td, textAlign: "right" }}>10</td>
                <td style={{ ...td, textAlign: "right" }}>10</td>
                <td style={{ ...td, textAlign: "right" }}>10</td>
                <td style={{ ...td, ...memo }}>무조건 허용</td>
              </tr>
              <tr>
                <td style={tdL}>외화차입금의 외환손실(이익)</td>
                <td style={{ ...td, textAlign: "right" }}>5</td>
                <td style={{ ...td, textAlign: "right" }}>5</td>
                <td style={{ ...td, textAlign: "right" }}>5</td>
                <td style={{ ...td, textAlign: "right" }}>(2)</td>
                <td style={{ ...td, ...memo }}>정상범위 허용</td>
              </tr>
              <tr>
                <td style={tdL}>총 차입원가</td>
                <td style={{ ...td, textAlign: "right" }}>15</td>
                <td style={{ ...td, textAlign: "right" }}>15</td>
                <td style={{ ...td, textAlign: "right" }}>15</td>
                <td style={{ ...td, textAlign: "right" }}>8</td>
                <td style={td}></td>
              </tr>
              <tr>
                <td style={tdL}>
                  유사원화차입금의 이자비용 <span style={memo}>(가정)</span>
                </td>
                <td style={{ ...td, textAlign: "right" }}>18</td>
                <td style={{ ...td, textAlign: "right" }}>13</td>
                <td style={{ ...td, textAlign: "right" }}>9</td>
                <td style={{ ...td, textAlign: "right" }}>10</td>
                <td style={td}></td>
              </tr>
              <tr>
                <td style={tdL}>
                  <K>자본화할 차입원가</K>
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  <K>15</K>
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  <K>13</K>
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  <K>10</K>
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  <K>8</K>
                </td>
                <td style={td}></td>
              </tr>
              <tr>
                <td style={tdL}>당기손익인식 외환손실(이익)</td>
                <td style={{ ...td, textAlign: "right" }}>–</td>
                <td style={{ ...td, textAlign: "right" }}>2</td>
                <td style={{ ...td, textAlign: "right" }}>5</td>
                <td style={{ ...td, textAlign: "right" }}>–</td>
                <td style={td}></td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-fa-foreign-borrowing" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaIntangibleRecognitionContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const sub = { ...body, marginBottom: 4, paddingLeft: 14 };
  const arrow = { ...body, marginBottom: 4, paddingLeft: 28 };
  const fn = <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>;

  // ── 인식요건 도식 (고정 px 좌표) ──
  const dLine = { fontSize: 13, color: "#EDE7D9", whiteSpace: "nowrap" };
  const letter = { fontFamily: mono, fontSize: 13, color: "#EDE7D9", display: "inline-block", width: 24 };
  const conj = { fontSize: 11, color: "#8A8F98", margin: "0 8px" };
  const head = {
    position: "absolute", top: 44, height: 26, fontSize: 12, color: "#C7C2B4",
    textAlign: "center", borderBottom: "1px solid #6B7280",
  };
  const ROW_TOP = 76;
  const ROW_H = 40;
  const row = (i, left, width, children) => (
    <div
      style={{
        position: "absolute", top: ROW_TOP + ROW_H * i, left, width, height: ROW_H,
        display: "flex", alignItems: "center", ...dLine,
      }}
    >
      {children}
    </div>
  );
  // 행 중심 y = 96, 136, 176
  const cy = (i) => ROW_TOP + ROW_H * i + ROW_H / 2;

  // 위에 붙는 손글씨 글자 (I · C · B)
  const Over = ({ mark, children }) => (
    <ruby>
      {children}
      <rt style={{ color: CONNECTOR_COLOR, fontSize: 11, fontFamily: mono }}>{mark}</rt>
    </ruby>
  );
  const sideMark = { color: CONNECTOR_COLOR, fontFamily: mono, fontSize: 11.5, display: "inline-block", width: 18 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.08 무형자산과 기타자산" title="무형자산의 인식" />

        {/* 1. 인식요건 요약 도식 */}
        <ContentBox accent={ACCENT} label="1. 인식요건 요약">
          <div style={{ overflowX: "auto" }}>
            <div style={{ position: "relative", width: 700, height: 200 }}>
              <div
                style={{
                  position: "absolute", top: 0, left: 0, width: 470, height: 30,
                  textAlign: "center", fontSize: 14, color: "#EDE7D9",
                  borderBottom: "1px solid #6B7280",
                }}
              >
                무형자산의 인식요건
              </div>

              <div style={{ ...head, left: 0, width: 210 }}>기본요건</div>
              <div style={{ ...head, left: 230, width: 240 }}>추가(정의)요건</div>
              <div style={{ ...head, left: 490, width: 210 }}>판단 기준</div>

              {/* 기본요건 */}
              {row(0, 0, 210, <><span style={letter}>D</span>무형자산 정의 충족</>)}
              {row(1, 0, 210, <><span style={letter}>B</span>효익의 유입가능성</>)}
              {row(2, 0, 210, <><span style={letter}>M</span>원가의 신뢰성 있는 측정</>)}

              {/* 연결선 : 추가요건 3개 → D */}
              <svg
                width="50" height="200" viewBox="0 0 50 200"
                style={{ position: "absolute", top: 0, left: 208 }}
              >
                <line x1="48" y1={cy(0)} x2="6" y2={cy(0)} stroke="#C7C2B4" strokeWidth="1.2" />
                <polyline
                  points={`13,${cy(0) - 5} 5,${cy(0)} 13,${cy(0) + 5}`}
                  fill="none" stroke="#C7C2B4" strokeWidth="1.2"
                />
                <line x1="20" y1={cy(0)} x2="20" y2={cy(2)} stroke="#C7C2B4" strokeWidth="1.2" />
                <line x1="20" y1={cy(1)} x2="48" y2={cy(1)} stroke="#C7C2B4" strokeWidth="1.2" />
                <line x1="20" y1={cy(2)} x2="48" y2={cy(2)} stroke="#C7C2B4" strokeWidth="1.2" />
              </svg>

              {/* 추가(정의)요건 */}
              {row(0, 262, 228, <><span style={letter}>I</span>식별가능성 :</>)}
              {row(1, 262, 228, <><span style={letter}>C</span>통제가능성 :</>)}
              {row(2, 262, 228, <><span style={letter}>B</span>효익의 유입가능성 :</>)}

              {/* 판단 기준 */}
              {row(0, 490, 210, <>분리가능<span style={conj}>or</span>권리로부터 발생</>)}
              {row(1, 490, 210, <>사용지시권<span style={conj}>and</span>효익획득권</>)}
              {row(2, 490, 210, <>현금유입 ↑<span style={conj}>or</span>현금유출 ↓</>)}
            </div>
          </div>
        </ContentBox>

        {/* 2. 무형자산의 정의 */}
        <ContentBox
          accent={ACCENT}
          label={<>2. 무형자산의 정의 <span style={memo}>(엄격함)</span></>}
        >
          <div style={{ marginBottom: 10 }}>
            <span
              style={{
                display: "inline-block", background: MNEMONIC_BG, color: "#FFFFFF",
                borderRadius: 3, padding: "2px 8px", fontSize: 11.5, fontWeight: 700,
              }}
            >
              식 · 통 · 효
            </span>
          </div>

          <div style={{ ...body, marginBottom: 14 }}>
            (1) 무형자산의 정의 : 물리적 실체는 없지만 <Mn>식별가능</Mn>하고, 기업이 <Mn>통제하고</Mn>{" "}
            있으며, 미래의 경제적 <Mn>효익이 유입</Mn>될 것으로 기대되는 비화폐성자산
          </div>

          {/* ① 식별가능성 */}
          <div style={sub}>
            ① <VK>식별가능성</VK> : 자산이 <K>분리가능 하거</K><VK>나</VK>, 당해 자산이 계약상 권리 또는
            기타 법적 <K>권리로부터 발생하는 경우</K> 식별가능성이 있는 것으로 판단함
          </div>
          <div style={arrow}>
            ⇒ 분리가능한 자산 : 기업의 의도와는 무관하게 기업에서 분리하거나 분할할 수 있고, 개별적으로
            또는 관련된 계약, 식별가능한 자산이나 부채와 함께 매각, 이전, 라이선스, 임대나 교환의 가능성
          </div>
          <div style={arrow}>
            ⇒ 권리로부터 발생한 자산 : 자산이 계약상 권리 또는 기타 법적 권리로부터 발생하며,{" "}
            <K>권리가능성을 충족하는 경우 분리가능성 여부는 고려하지 아니함</K>
          </div>
          <div style={arrow}>
            <span style={{ ...memo, marginRight: 6 }}>고급회계</span>
            ⇒ 식별가능성에 대한 예외 : 사업결합으로 획득한 <VK>영업권</VK>
            {fn}은 개별적으로 <K>식별하여 별도로 인식하는 것은 불가능하지만</K>, 사업결합에서 획득한 그
            밖의 자산에서 발생하는 미래경제적효익을 <K>나타내는 자산</K>임
          </div>
          <div style={{ ...memo, marginBottom: 14, paddingLeft: 28 }}>＊1 영업권 : 사업경쟁력</div>

          {/* ② 통제가능성 */}
          <div style={sub}>
            ② 통제가능성 : 자원에서 유입되는 미래경제적효익을 확보할 수 있<K>고</K> 그 효익에 대한
            제3자에 대한 접근 제한이 가능한 경우 통제가능성이 있는 것으로 판단함
          </div>
          <div style={arrow}>
            ⇒ 미래경제적효익에 대한 통제능력은 일반적으로 법원에서 강제할 수 있는 법적 권리에서 나오지만,
            권리의 법적 집행가능성이 통제의 필요조건은 아님
          </div>
          <div style={arrow}>
            ⇒ 법적권리가 필요조건인 경우 : 시장에 대한 지식과 기술적 지식, 특정 경영능력이나 기술적 재능,
            고객관계나 고객충성도
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            <span style={{ ...memo, marginRight: 6 }}>사례</span>
            ⇒ 법적권리가 필요조건이 아닌 경우 : 동일하거나 유사한 <K>비계약적 고객관계</K>(예 : 고객목록)를
            교환하는 거래는 고객관계로부터 기대되는 미래경제적효익을{" "}
            <K>통제할 수 있다는 증거를 제공</K>하며, 고객관계가 분리가능하다는 증거를 제공하므로 비계약적
            고객관계는 무형자산의 정의를 충족함
          </div>

          {/* ③ 미래경제적효익의 존재가능성 */}
          <div style={sub}>
            ③ 미래경제적효익의 존재가능성 : 미래에 현금유입을 증가시키거<K>나</K> 현금유출을 감소시키는
            능력 존재한다면 미래경제적효익의 존재가능성이 있는 것으로 판단함
          </div>
          <div style={arrow}>
            ⇒ 무형자산의 미래경제적효익은 제품의 매출, 용역수익, 원가절감 또는 자산의 사용에 따른 기타
            효익의 형태로 발생함
          </div>
          <div style={{ ...arrow, marginBottom: 0 }}>
            ⇒ 미래경제적효익을 얻기 위해 지출이 발생하더라도 인식할 수 있는 무형자산이나 다른 자산이 획득
            또는 창출되지 않는 경우 <K>관련지출을 비용으로 인식</K> (예 : 창업이나 개업, 신규영업준비 등의
            사업개시활동에 대한 지출, 교육 훈련을 위한 지출, 광고 및 판매촉진 활동을 위한 지출, 기업의
            전부나 일부의 이전 또는 조직 개편에 관련된 지출)
          </div>
        </ContentBox>

        {/* 3. 무형자산의 분류시 유의사항 */}
        <ContentBox
          accent={ACCENT}
          label={<>3. 무형자산의 분류시 유의사항 <span style={memo}>(유무형 복합자산)</span></>}
        >
          <div style={{ ...body, marginBottom: 8 }}>
            (1) <K>유형자산으로 병합</K>하는 경우 : 컴퓨터로 제어되는 기계장치가 특정 컴퓨터소프트웨어가
            없으면 가동이 불가능한 경우에는 그 소프트웨어를 관련된 하드웨어의 일부로 보아 유형자산으로 병합
          </div>
          <div style={{ ...body, marginBottom: 8 }}>
            (2) 무형자산으로 <K>분리하는 경우</K> : 관련된 하드웨어의 일부가 아닌 소프트웨어는 무형자산으로
            분할하여 인식
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            (3) <K>무형자산으로 병합</K>하는 경우 : 연구와 개발활동으로 인하여 부수적으로 물리적 형체(예 :
            시제품, 시험용금형, 시험공장)가 있는 자산이 만들어지는 경우 물리적 요소는 무형자산요소로 인식
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[무형자산의 범위]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th} colSpan={2}>구 분</th>
                <th style={th}>수익인식 방법</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 130 }} rowSpan={2}>유형+무형 복합자산</td>
                <td style={{ ...tdL, width: 150 }}>분리가 불가능한 경우</td>
                <td style={td}>유형자산의 일부로 간주</td>
              </tr>
              <tr>
                <td style={tdL}>분리가 가능한 경우</td>
                <td style={td}>유형자산과 분리하여 무형자산으로 인식</td>
              </tr>
              <tr>
                <td style={tdL} colSpan={2}>무형자산 거래에서 발생한 부수재화</td>
                <td style={td}>무형자산의 일부로 간주</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 4. 무형자산의 인식요건 */}
        <ContentBox accent={ACCENT} label="4. 무형자산의 인식요건">
          <div style={{ ...body, marginBottom: 12 }}>
            무형의 자원을 재무상태표에 무형자산으로 인식하기 위해서는 그 항목이 다음의 조건을 모두 충족해야 함
          </div>

          <div style={{ ...body, marginBottom: 4, lineHeight: 2.3 }}>
            <span style={sideMark}>D</span>(1) 무형자산의 정의를 충족하고 ←{" "}
            <Over mark="I">식별가능성</Over>과 <Over mark="C">통제가능성</Over>,{" "}
            <Over mark="B">미래경제적효익의 존재가능성</Over>
          </div>
          <div style={{ ...body, marginBottom: 4 }}>
            <span style={sideMark}>B</span>(2) 자산에서 발생하는 미래경제적효익이 기업에 유입될 가능성이{" "}
            <K>높으며</K>,
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            <span style={sideMark}>M</span>(3) 자산의 <K>원가를</K> 신뢰성 있게 <K>측정가능</K>한 경우
          </div>

          <div style={arrow}>
            <span style={{ ...memo, marginRight: 6 }}>말문제유의</span>
            ⇒ <K>개별 취득하는 무형자산</K>은 미래경제적효익의 유입가능성에 대한 인식기준을 항상 충족하는
            것으로 보며, 취득원가도 일반적으로 신뢰성 있게 측정할 수 있음{" "}
            <span style={memo}>→ B : 항상 높다 &amp; M : 일반적 측정가능</span>
          </div>
          <div style={arrow}>
            ⇒ <K>사업결합으로 취득하는 무형자산</K>도 미래경제적효익의 유입가능성과 신뢰성 있는 측정가능성
            기준을 항상 충족하는 것으로 봄 <span style={memo}>→ B : 항상 높다 &amp; M : 항상 측정가능</span>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-intangible-recognition" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaIntangibleAccountingContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const sub = { ...body, marginBottom: 4, paddingLeft: 14 };
  const arrow = { ...body, marginBottom: 4, paddingLeft: 28 };
  // 유형자산과의 비교 표시 (원본 좌측 여백 손글씨)
  const cmp = (t) => (
    <span
      style={{
        color: CONNECTOR_COLOR,
        fontFamily: mono,
        fontSize: 10.5,
        border: `1px solid ${CONNECTOR_COLOR}`,
        borderRadius: 3,
        padding: "1px 5px",
        marginRight: 6,
      }}
    >
      {t}
    </span>
  );
  const tag = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>{n}</sup>;

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.08 무형자산과 기타자산"
          title="무형자산의 회계처리"
          sub="인식한 무형자산"
        />

        {/* 1. 외부구입 무형자산의 취득원가 */}
        <ContentBox accent={ACCENT} label="1. 외부구입 무형자산의 취득원가">
          <div style={{ ...body, marginBottom: 4 }}>{cmp("동일")}(1) 개별취득시</div>
          <div style={sub}>
            ① 구입원가 : 구입가격 + 관세 및 환급불가능한 취득 관련 세금 − 매입할인 − 리베이트
          </div>
          <div style={{ ...sub, marginBottom: 8 }}>
            ② 관련원가 : 자산을 의도한 목적에 사용할 수 있도록 준비하는 데 직접 관련되는 원가
          </div>
          <div style={arrow}>
            ⇒ 직접관련원가가 아닌 지출 : 새로운 제품이나 용역의 홍보원가(광고와 판매촉진활동 원가를 포함),
            새로운 지역에서 또는 새로운 계층의 고객을 대상으로 사업을 수행하는 데서 발생하는 원가(교육훈련비를
            포함), 관리원가와 기타 일반경비원가
          </div>
          <div style={arrow}>
            ⇒ 취득완료일 이후의 지출 : 무형자산을 사용하거나 재배치하는 데 발생하는 원가, 경영자가 의도하는
            방식으로 운용될 수 있으나 아직 사용하지 않고 있는 기간에 발생한 원가, 자산의 산출물에 대한 수요가
            확립되기 전까지 발생하는 손실과 같은 초기 영업손실
          </div>
          <div style={arrow}>
            ⇒ <K>무형자산의 취득일 이후 후속지출</K>은 무형자산의 정의와 인식기준을 충족하기 보다는 기존
            무형자산이 갖는 기대 미래경제적효익을 유지하는 것이 대부분이다. 그러므로 후속지출이{" "}
            <K>무형자산의 장부금액으로 인식되는 경우는 매우 드물다</K>
            {tag("＊1")}
          </div>
          <div style={{ ...memo, marginBottom: 14, paddingLeft: 28 }}>
            ＊1 매우 드물다 : 존재하긴 함
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            {cmp("동일")}(2) 사업결합으로 취득 : 사업결합의 결과로 취득한 식별이 가능한 무형자산에 대하여만
            해당 무형자산의 취득일의 공정가치로 인식
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            ⇒ 피취득자가 재무상태표에 인식하였는지와 관계없이, 인식요건을 만족한다면 영업권과 분리하여
            취득자의 무형자산으로 인식 (예 : 연구개발자산, 고객목록자산, 기술특허권 등)
          </div>

          <div style={body}>
            {cmp("동일")}(3) 정부보조로 취득 : 무형자산과 정부보조금 모두를 최초에 공정가치로 인식함.
            선택적으로 무형자산을 명목상 금액과 직접 관련되는 지출을 합한 금액으로 인식가능
          </div>
        </ContentBox>

        {/* 2. 무형자산의 상각 */}
        <ContentBox accent={ACCENT} label={<>{cmp("유사")}2. 무형자산의 상각</>}>
          <div style={{ ...body, marginBottom: 4 }}>
            (1) 유한내용연수 무형자산 : Min [<K>법적 권리기간</K>
            {tag("＊1")} or 예상 사용기간]에 걸쳐 체계적인 방법으로 안분하여 상각
          </div>
          <div style={{ ...memo, marginBottom: 10, paddingLeft: 14 }}>＊1 법적 권리기간 : 상한 존재</div>
          <div style={arrow}>
            ⇒ 무형자산의 상각은 자산이 사용가능할 수 있는 때부터 개시하며, 무형자산의 상각방법은 자산의
            경제적 효익이 소비될 것으로 예상되는 형태를 반영한 방법이어야 함
          </div>
          <div style={arrow}>
            ⇒ 수익이 무형자산 사용 계약의 주된 한정요소로 정해진 경우{" "}
            <K>창출될 수익이 무형자산을 상각하는 적절한 기준이 될 수 있음</K> (예 : 금채굴권,
            유료도로운영권)
          </div>
          <div style={{ ...memo, marginBottom: 10, paddingLeft: 28 }}>
            유형자산과 달리 판매량비례법 가능
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            ⇒ 무형자산에 대한 경제적 효익의 소비형태를 <K>신뢰성 있게 결정할 수 없는 경우</K>에는{" "}
            <K>정액법을 사용</K>하여 상각을 수행
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (2) 비한정내용연수 무형자산 : <K>상각하지 않으며</K>
            {tag("＊2")}, 손상검사를 수행하여 손상차손인식
          </div>
          <div style={{ ...memo, marginBottom: 10, paddingLeft: 14 }}>＊2 상각하지 않으며 : 일시적</div>
          <div style={arrow}>
            ⇒ 관련된 모든 요소의 분석에 근거하여, 그 자산이 순현금유입을 창출할 것으로 기대되는 기간에
            대하여 예측가능한 제한이 없을 경우, 무형자산의 내용연수가 비한정인 것으로 본다.{" "}
            <K>비한정내용연수는 무한내용연수를 의미하지 않음</K>
          </div>
          <div style={arrow}>
            ⇒ 향후에 발생한 사건과 상황으로 인하여 내용연수가 비한정이라는 평가가 정당화되지 않는 경우에{" "}
            <K>비한정내용연수를 유한내용연수로 변경</K>해야 하며, 이를 회계추정의 변경으로 회계처리함
          </div>
        </ContentBox>

        {/* 3. 무형자산의 손상 */}
        <ContentBox accent={ACCENT} label={<>{cmp("유사")}3. 무형자산의 손상</>}>
          <div style={{ ...body, marginBottom: 4 }}>(1) 유한내용연수 무형자산</div>
          <div style={{ ...sub, marginBottom: 14 }}>
            보고기간 말마다 손상징후 검사 → 손상징후 있으면 회수가능액 산정하여 손상인식검사 → 장부금액이
            회수가능액을 초과하는 경우 손상차손인식
          </div>

          <div style={{ ...body, marginBottom: 4 }}>(2) 비한정내용연수 무형자산</div>
          <div style={sub}>
            <span style={{ ...memo, marginRight: 6 }}>need not 기말</span>
            ① 손상징후 있으면 회수가능액 산정하여 손상인식검사 → 장부금액이 회수가능액을 초과하는 경우
            손상차손인식
          </div>
          <div style={{ ...sub, marginBottom: 14 }}>
            ② <K>징후 없어도 매년</K> 회수가능액 산정하여 손상인식검사 → 장부금액이 회수가능액을 초과하는
            경우 손상차손인식
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (3) 무형자산 손상차손 : 회수가능액 Max [ 순공정가치 or 사용가치 ] − 손상전 상각후원가
          </div>
          <div style={arrow}>
            ⇒ 내용연수가 비한정인 무형자산{tag("#1")}(예 : 갱신가능한 법적권리)과 아직 사용할 수 없는
            무형자산{tag("#2")}(예 : 임상시험진행 중인 신약개발비), 사업결합을 통해 취득한 영업권
            {tag("#3")}은 자산손상을 시사하는 징후가 있는지에 관계없이 <K>일년에 한번</K>은 회수가능액을
            추정하고 장부금액과 비교하여 <K>손상검사를 수행</K>
          </div>
          <div style={arrow}>
            ⇒ 손상검사는 연차 회계기간 중 어느 때라도 할 수 있으며 매년 같은 시기에 실시하며, 서로 다른
            무형자산에 대해서는 각기 다른 시점에서 손상검사를 할 수 있음. 회계연도 중에 무형자산을 최초로
            인식한 경우에는 당해 회계연도 말 전에 손상검사를 수행
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            ⇒ 비한정내용연수를 유한내용연수로 재평가하는 것은 그 자산의 손상을 시사하는 하나의 징후임
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (4) 무형자산 손상환입 : 회수가능액 Max [ 순공정가치 or 사용가치 ] − 손상후 상각후원가
          </div>
          <div style={arrow}>
            ⇒ 원가모형을 적용하는 경우 환입후 장부금액은 손상차손인식전 상각후원가를 한도로 함
          </div>
        </ContentBox>

        {/* 4. 무형자산의 제거 */}
        <ContentBox accent={ACCENT} label={<>{cmp("동일")}4. 무형자산의 제거</>}>
          <div style={{ ...body, marginBottom: 4 }}>(1) 처분하는 경우</div>
          <div style={body}>(2) 사용이나 처분으로부터 미래경제적효익이 기대되지 아니하는 경우</div>
        </ContentBox>

        {/* 5. 무형자산의 재평가모형 */}
        <ContentBox accent={ACCENT} label={<>{cmp("동일")}5. 무형자산의 재평가모형</>}>
          <div style={{ ...body, marginBottom: 4 }}>
            (1) 무형자산의 회계정책으로 원가모형이나 재평가모형을 선택가능
          </div>
          <div style={{ ...body, marginBottom: 10 }}>
            (2) 재평가모형을 적용하여 무형자산을 회계처리하는 경우에는, 같은 분류의 기타 모든 자산도 그에
            대한 활성시장이 없는 경우를 제외하고는 동일한 방법을 적용하여 회계처리
          </div>
          <div style={arrow}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            ⇒ 재평가모형은 자산을 원가로 최초에 인식한 후에 적용하는 것이 원칙이지만, 일부 과정이 종료될
            때까지 인식기준을 충족하지 않아서 무형자산 원가의{" "}
            <K>일부만 자산으로 인식한 경우에는 그 자산 전체에 대하여 재평가모형을 적용가능</K> (예 :
            내부창출 개발비나 음원)
          </div>
          <div style={arrow}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            ⇒ 정부보조를 통하여 취득하고 <K>명목상 금액으로 인식한 무형자산에도 재평가모형을 적용가능</K>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-intangible-accounting" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaIntangibleInternalContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const GREEN = "#4E9E7A";
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const sub = { ...body, marginBottom: 4, paddingLeft: 14 };
  const arrow = { ...body, marginBottom: 4, paddingLeft: 28 };
  const ordN = { color: CONNECTOR_COLOR, fontSize: 10.5 };
  const tag = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>{n}</sup>;
  const cmp = (t) => (
    <span
      style={{
        color: CONNECTOR_COLOR, fontFamily: mono, fontSize: 10.5,
        border: `1px solid ${CONNECTOR_COLOR}`, borderRadius: 3,
        padding: "1px 5px", marginRight: 6,
      }}
    >
      {t}
    </span>
  );
  // 인식요건 글자 (충족 못하는 것은 빨간 취소선)
  const X = ({ children }) => (
    <span
      style={{
        fontFamily: mono, color: "#C7C2B4",
        textDecoration: "line-through", textDecorationColor: CRITICAL_COLOR,
      }}
    >
      {children}
    </span>
  );
  const O = ({ children }) => (
    <span style={{ fontFamily: mono, color: CONNECTOR_COLOR }}>{children}</span>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.08 무형자산과 기타자산" title="무형자산의 내부창출" />

        {/* 1. 자산의 내부창출과 지출단계 */}
        <ContentBox
          accent={ACCENT}
          label={<>1. 자산의 내부창출과 지출단계 <span style={memo}>(원 8-6)</span></>}
        >
          <div style={{ overflowX: "auto" }}>
            <svg viewBox="0 0 900 480" style={{ width: 900, minWidth: 900, height: 480 }}>
              <defs>
                <marker id="fa-int-green" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
                  <path d="M0,0 L9,4.5 L0,9 Z" fill={GREEN} />
                </marker>
                <marker id="fa-int-blue" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
                  <path d="M0,0 L9,4.5 L0,9 Z" fill={BLUE_COLOR} />
                </marker>
              </defs>

              {/* 열 제목 */}
              <text x="160" y="24" fill={CONNECTOR_COLOR} fontSize="13">자산의 내부창출</text>
              <line x1="155" y1="31" x2="285" y2="31" stroke={CONNECTOR_COLOR} strokeWidth="1.2" />
              <text x="330" y="24" fill={CONNECTOR_COLOR} fontSize="13">지출단계</text>
              <line x1="325" y1="31" x2="395" y2="31" stroke={CONNECTOR_COLOR} strokeWidth="1.2" />

              {/* 6장 재고 */}
              <text x="48" y="66" fill="#EDE7D9" fontSize="13">6장 재고 :</text>
              <text x="160" y="66" fill="#EDE7D9" fontSize="13">자가제조</text>
              <text x="240" y="66" fill="#EDE7D9" fontSize="13">—</text>
              <text x="290" y="66" fill="#EDE7D9" fontSize="13">제조단계 :</text>
              <text x="410" y="66" fill="#EDE7D9" fontSize="13">재고자산</text>
              <line x1="490" y1="62" x2="566" y2="62" stroke={GREEN} strokeWidth="1.4" markerEnd="url(#fa-int-green)" />
              <text x="528" y="53" fill={CRITICAL_COLOR} fontSize="11.5" textAnchor="middle">판매시</text>
              <text x="580" y="66" fill={CRITICAL_COLOR} fontSize="12.5">매원비용 인식</text>

              {/* 7장 유형 */}
              <text x="48" y="116" fill="#EDE7D9" fontSize="13">7장 유형 :</text>
              <text x="160" y="116" fill="#EDE7D9" fontSize="13">자가건설</text>
              <text x="240" y="116" fill="#EDE7D9" fontSize="13">—</text>
              <text x="290" y="116" fill="#EDE7D9" fontSize="13">건설단계 :</text>
              <text x="410" y="116" fill="#EDE7D9" fontSize="13">유형자산</text>
              <line x1="490" y1="112" x2="566" y2="112" stroke={GREEN} strokeWidth="1.4" markerEnd="url(#fa-int-green)" />
              <text x="528" y="103" fill={CRITICAL_COLOR} fontSize="11.5" textAnchor="middle">사용시</text>
              <text x="580" y="116" fill={CRITICAL_COLOR} fontSize="12.5">감가비용 인식</text>

              {/* 9장 무형 */}
              <text x="48" y="174" fill="#EDE7D9" fontSize="13">9장 무형 :</text>
              <text x="160" y="174" fill="#EDE7D9" fontSize="13">내부창출</text>
              <path d="M266,166 H256 V268 H266" fill="none" stroke="#EDE7D9" strokeWidth="1.2" />

              {/* 연구단계 — 정의 미충족 */}
              <circle cx="288" cy="169" r="11" fill="none" stroke={BLUE_COLOR} strokeWidth="1.3" />
              <text x="288" y="174" fill={BLUE_COLOR} fontSize="12.5" textAnchor="middle">D</text>
              <line x1="278" y1="159" x2="298" y2="179" stroke={BLUE_COLOR} strokeWidth="1.3" />
              <line x1="298" y1="159" x2="278" y2="179" stroke={BLUE_COLOR} strokeWidth="1.3" />
              <text x="306" y="174" fill="#EDE7D9" fontSize="13">연구단계 :</text>
              <text x="418" y="174" fill={CRITICAL_COLOR} fontSize="12.5">연구비용 인식</text>

              <line x1="370" y1="190" x2="370" y2="246" stroke={BLUE_COLOR} strokeWidth="2.4" markerEnd="url(#fa-int-blue)" />
              <text x="382" y="224" fill={CONNECTOR_COLOR} fontSize="12">종료후</text>

              {/* 개발단계 */}
              <circle cx="288" cy="271" r="11" fill="none" stroke={BLUE_COLOR} strokeWidth="1.3" />
              <text x="288" y="276" fill={BLUE_COLOR} fontSize="12.5" textAnchor="middle">D</text>
              <text x="306" y="276" fill="#EDE7D9" fontSize="13">개발단계</text>
              <path d="M400,276 H390 V372 H400" fill="none" stroke="#EDE7D9" strokeWidth="1.2" />

              <text x="410" y="276" fill="#EDE7D9" fontSize="13">B · M 만족전 :</text>
              <text x="540" y="276" fill={CRITICAL_COLOR} fontSize="12.5">경상개발비용 인식</text>

              <line x1="560" y1="292" x2="560" y2="348" stroke={BLUE_COLOR} strokeWidth="2.4" markerEnd="url(#fa-int-blue)" />
              <text x="572" y="326" fill={CONNECTOR_COLOR} fontSize="12">종료후</text>

              <circle cx="420" cy="372" r="11" fill="none" stroke={BLUE_COLOR} strokeWidth="1.3" />
              <text x="420" y="377" fill={BLUE_COLOR} fontSize="12.5" textAnchor="middle">B</text>
              <circle cx="448" cy="372" r="11" fill="none" stroke={BLUE_COLOR} strokeWidth="1.3" />
              <text x="448" y="377" fill={BLUE_COLOR} fontSize="12.5" textAnchor="middle">M</text>
              <text x="466" y="377" fill="#EDE7D9" fontSize="13">만족후 :</text>
              <text x="545" y="377" fill="#EDE7D9" fontSize="13">개발비자산</text>
              <line x1="630" y1="373" x2="698" y2="373" stroke={GREEN} strokeWidth="1.4" markerEnd="url(#fa-int-green)" />
              <text x="664" y="364" fill={CRITICAL_COLOR} fontSize="11.5" textAnchor="middle">사용시</text>
              <text x="712" y="377" fill={CRITICAL_COLOR} fontSize="12.5">상각비용 인식</text>

              {/* 특허권 내부창출 */}
              <rect x="100" y="300" width="175" height="34" fill="none" stroke={CONNECTOR_COLOR} strokeWidth="1.4" />
              <text x="187" y="322" fill="#EDE7D9" fontSize="13" textAnchor="middle">특허권 내부창출</text>
              <line x1="360" y1="317" x2="287" y2="317" stroke={GREEN} strokeWidth="1.6" markerEnd="url(#fa-int-green)" />

              {/* 상업용 제품 생산가능한 상태 → 자가제조 */}
              <path
                d="M560,390 V432 H20 V80 H155 V76"
                fill="none" stroke={BLUE_COLOR} strokeWidth="2.6"
                markerEnd="url(#fa-int-blue)"
              />
              <text x="290" y="456" fill={CONNECTOR_COLOR} fontSize="12.5">상업용 제품 생산가능한 상태</text>
            </svg>
          </div>
        </ContentBox>

        {/* 2. 무형자산의 내부창출 단계 */}
        <ContentBox accent={ACCENT} label={<>2. 무형자산의 내부창출 단계<span style={{ fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF", background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginLeft: 6 }}>중요</span></>}>
          <div style={{ ...body, marginBottom: 6 }}>
            (1) <K>연구단계</K> 지출 : 발생시점에 <K>즉시 비용화</K>
          </div>
          <div
            style={{
              ...body, marginBottom: 12, marginLeft: 14, paddingLeft: 12,
              borderLeft: `2px solid ${CONNECTOR_COLOR}`, fontSize: 12,
            }}
          >
            <X>I</X> <X>C</X> <O>B</O> → <X>D</X>
            <span style={{ ...memo, marginLeft: 10 }}>
              <O>B</O> · <O>M</O> 충족해도 즉시 비용
            </span>
          </div>

          <div style={sub}>
            <span style={{ ...memo, marginRight: 6 }}>사례</span>
            ① 새로운 <K>지식</K>을 얻고자 하는 활동
          </div>
          <div style={sub}>② 연구결과나 기타 <K>지식을 탐색</K>, 평가, 최종 선택, 응용하는 활동</div>
          <div style={sub}>
            ③ 재료, 장치, 제품, 공정, 시스템이나 용역에 대한 여러 가지 <K>대체안</K>을 탐색하는 활동
          </div>
          <div style={{ ...sub, marginBottom: 10 }}>
            ④ 새롭거나 개선된 재료, 장치, 제품, 공정, 시스템이나 용역에 대한 여러 가지 <K>대체안</K>을
            제안, 설계, 평가, 최종 선택하는 활동
          </div>
          <div style={arrow}>
            ⇒ 내부 프로젝트의 연구단계에서는 미래경제적효익을 창출할 무형자산이 존재한다는 것을 제시할 수
            없기에 연구단계에서 발생한 지출은 발생시점에 비용으로 인식
          </div>
          <div style={{ ...arrow, marginBottom: 16 }}>
            ⇒ 무형자산을 창출하기 위한 내부 프로젝트를{" "}
            <K>연구단계와 개발단계로 구분할 수 없는 경우</K>에는 그 프로젝트에서 발생한 지출은{" "}
            <K>모두 연구단계에서 발생</K>한 것으로 간주
          </div>

          <div style={{ ...body, marginBottom: 8 }}>
            (2) <K>개발단계</K> 지출 : 자산인식요건 만족전까지의 지출은 <K>즉시 비용</K>화하며, 인식요건
            만족후의 지출은 <K>무형자산</K>으로 인식
          </div>

          <div style={sub}>
            <span style={{ ...memo, marginRight: 6 }}>사례</span>
            ① 생산이나 사용 전의 모형이나 시제품{tag("＊1")}을 <K>설계</K>와 제작, 시험하는 활동
          </div>
          <div style={sub}>
            ② 새로운 기술과 관련된 시험용 공구와 지그, 주형, 금형{tag("＊2")} 등을 <K>설계</K>하는 활동
          </div>
          <div style={sub}>
            ③ 상업적 생산 목적으로 실현가능한 경제적 규모가 아닌 시험공장{tag("＊2")}을 <K>설계</K>와 건설,
            가동하는 활동
          </div>
          <div style={sub}>
            ④ 신규 또는 개선된 재료, 장치, 제품, 공정, 시스템이나 용역에 대하여 최종적으로 선정된 안
            {tag("＊3")}을 <K>설계</K>와 제작, 시험하는 활동
          </div>
          <div style={{ ...memo, marginBottom: 3, paddingLeft: 14 }}>＊1 시제품 : not 상업용제품</div>
          <div style={{ ...memo, marginBottom: 3, paddingLeft: 14 }}>
            ＊2 금형 · 시험공장 : not 생산용
          </div>
          <div style={{ ...memo, marginBottom: 12, paddingLeft: 14 }}>
            ＊3 최종적으로 선정된 안 : not 대체안
          </div>

          <div style={arrow}>
            ⇒ 시험용제품이 아닌 판매용제품의 제조원가는 재고자산으로 분류하며, 시험용금형이 아닌 생산용금형의
            설계원가는 유형자산으로 분류하고, 상업적 생산목적의 공장건설원가는 유형자산으로 분류함
          </div>
          <div style={arrow}>
            ⇒ 개발단계는 연구단계보다 훨씬 더 진전되어 있는 상태이기 때문에 내부프로젝트의 개발단계에서는
            무형자산을 식별할 수 있으며, 해당 무형자산이 미래경제적효익을 창출할 것임을 제시할 수 있음
          </div>
        </ContentBox>

        {/* 3. 내부창출 무형자산의 원가 */}
        <ContentBox
          accent={ACCENT}
          label={<>3. 내부창출 무형자산의 원가 <span style={memo}>(동일)</span></>}
        >
          <div style={{ ...body, marginBottom: 4 }}>
            (1) 무형자산의 창출에 사용되었거나 소비된 재료원가, 용역원가 등
          </div>
          <div style={{ ...body, marginBottom: 4 }}>
            (2) 무형자산의 창출을 위하여 발생한 종업원급여
          </div>
          <div style={{ ...body, marginBottom: 16 }}>
            (3) 법적 권리를 등록하기 위한 수수료와 무형자산의 창출에 사용된 특허권과 라이선스의 상각비
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[내부창출 무형자산의 회계처리]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", width: 86 }} rowSpan={4}>내부창출시</td>
                <td style={td}>(차) 연구비</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={ordN}> ⑤</span>
                </td>
                <td style={td}>(대) 원재료</td>
                <td style={{ ...td, textAlign: "right", width: 74 }}>
                  ×××<span style={ordN}> ①</span>
                </td>
              </tr>
              <tr>
                <td style={td}>　　경상개발비</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ⑥</span>
                </td>
                <td style={td}>　　급여</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ②</span>
                </td>
              </tr>
              <tr>
                <td style={td}>　　개발비</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ⑦</span>
                </td>
                <td style={td}>　　감가상각비</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ③</span>
                </td>
              </tr>
              <tr>
                <td style={td}></td>
                <td style={td}></td>
                <td style={td}>　　무형자산상각비</td>
                <td style={{ ...td, textAlign: "right" }}>
                  ×××<span style={ordN}> ④</span>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={arrow}>
            ⇒ 내부적으로 창출한 무형자산의 원가는 인식기준을 최초로 충족시킨 이후에 발생한 지출금액만
            자산으로 인식하며, <K>이미 비용으로 인식한 무형항목에 대한 지출은 그 이후에 무형자산의 원가로
            인식할 수 없음</K>
          </div>
          <div style={arrow}>
            ⇒ 판매비, 관리비 및 기타 일반경비지출, 계획된 성과를 달성하기 전에 발생한 명백한 비효율로 인한
            손실과 초기 영업손실, 자산을 운용하는 직원의 교육훈련과 관련된 지출은 지출시점에 비용으로 인식
          </div>
          <div style={arrow}>
            <span style={{ ...memo, marginRight: 6 }}>유의</span>
            ⇒ 개발비에 대한 법적 권리가 확보되어{" "}
            <K>산업재산권(예 : 특허권)을 내부창출로 취득한 경우</K> 산업재산권의 취득을 위하여{" "}
            <VK>직접 지출된 금액</VK>(예 : 특허출원관련 등록비용)만을 산업재산권의{" "}
            <VK>취득원가로 인식</VK>하며, 개발비 미상각잔액을 산업재산권으로 대체할 수 없음
          </div>
        </ContentBox>

        {/* 4. 내부창출 영업권 */}
        <ContentBox
          accent={ACCENT}
          label={<>4. 내부창출 영업권 <span style={memo}>(경쟁력)</span></>}
        >
          <div style={body}>
            <span style={{ ...memo, marginRight: 6 }}>말문제용</span>
            내부적으로 창출한 영업권을 위한 지출은{" "}
            <K>자산으로 인식하지 않고, 즉시 비용으로 인식</K>함 → 내부적으로 창출한 영업권은 원가를
            신뢰성 있게 측정할 수 없고, 기업이 통제하고 있는 식별가능한 자원이 아니기 때문에 자산으로
            인식하지 않음
          </div>
        </ContentBox>

        {/* 5. 내부적으로 창출한 브랜드와 고객목록 */}
        <ContentBox accent={ACCENT} label="5. 내부적으로 창출한 브랜드와 고객목록">
          <div style={{ ...body, marginBottom: 16 }}>
            <span style={{ ...memo, marginRight: 6 }}>말문제용</span>
            내부적으로 창출한 브랜드와 고객목록, 제호, 출판표제, 그리고 이와 실질이 유사한 항목에 대한
            최초 지출과 후속지출은 모두{" "}
            <K>무형자산으로 인식하지 않고, 발생시점에 항상 당기손익으로 인식</K>함 → 해당 지출은 사업을
            전체적으로 개발하기 위한 지출과 구분할 수 없음
          </div>

          <div style={{ ...body, marginBottom: 2 }}>[브랜드와 고객목록의 인식방법]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 200 }}>구 분</th>
                <th style={th}>최초원가</th>
                <th style={{ ...th, width: 130 }}>후속원가</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdL}>내부적으로 창출한 브랜드와 고객목록</td>
                <td style={td}>구별불가능 당기비용으로 인식</td>
                <td style={td}>당기비용으로 인식</td>
              </tr>
              <tr>
                <td style={tdL}>개별 취득한 브랜드와 고객목록</td>
                <td style={td}>원가를 무형자산으로 인식</td>
                <td style={td}>당기비용으로 인식</td>
              </tr>
              <tr>
                <td style={tdL}>사업결합으로 취득한 브랜드와 고객목록</td>
                <td style={td}>공정가치를 무형자산으로 인식</td>
                <td style={td}>당기비용으로 인식</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 6. 웹사이트원가 */}
        <ContentBox accent={ACCENT} label="6. 웹사이트원가">
          <div style={{ ...body, marginBottom: 4 }}>
            (1) 수익을 <K>창출할 수 있는</K> 웹사이트 : 관련 웹 사이트 개발원가를{" "}
            <K>무형자산으로 인식</K>
          </div>
          <div style={body}>
            (2) 수익을 <K>창출할 수 없는</K> 웹사이트 : 광고비와 성격이 동일하므로 발생시점에{" "}
            <K>비용으로 인식</K>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-intangible-internal" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.09 금융부채와 사채
=================================================== */

/** 원본의 원형 도해 — 거래기업 ↔ 거래상대방 두 쌍 */
function FaFlDiagram({ title, pairs }) {
  const CIRCLE_F = "#2A3038";
  const CIRCLE_S = "#4A5058";
  const TXT = "#C7C2B4";
  const pair = (ox, p) => (
    <g key={ox}>
      <circle cx={ox + 60} cy="86" r="34" fill={CIRCLE_F} stroke={CIRCLE_S} strokeWidth="1.2" />
      <text x={ox + 60} y="91" fill={TXT} fontSize="11.5" textAnchor="middle">거래기업</text>
      <circle cx={ox + 330} cy="86" r="34" fill={CIRCLE_F} stroke={CIRCLE_S} strokeWidth="1.2" />
      <text x={ox + 330} y="82" fill={TXT} fontSize="11.5" textAnchor="middle">거래</text>
      <text x={ox + 330} y="97" fill={TXT} fontSize="11.5" textAnchor="middle">상대방</text>

      <text x={ox + 195} y="44" fill={TXT} fontSize="11" textAnchor="middle">❶ {p.top}</text>
      <line
        x1={ox + 282} y1="58" x2={ox + 110} y2="58"
        stroke={BLUE_COLOR} strokeWidth="1.6"
        strokeDasharray={p.topDashed ? "4 3" : undefined}
        markerEnd="url(#fa-fl-arrow)"
      />
      <text x={ox + 195} y="90" fill={BLUE_COLOR} fontSize="11.5" fontWeight="700" textAnchor="middle">
        {p.mid}
      </text>
      <line
        x1={ox + 110} y1="104" x2={ox + 282} y2="104"
        stroke={BLUE_COLOR} strokeWidth="1.6" strokeDasharray="4 3"
        markerEnd="url(#fa-fl-arrow)"
      />
      <text x={ox + 195} y="126" fill={TXT} fontSize="11" textAnchor="middle">❷ {p.bottom}</text>
    </g>
  );
  return (
    <div style={{ marginTop: 12, marginBottom: 14 }}>
      <div style={{ fontSize: 12, color: "#EDE7D9", marginBottom: 2 }}>[{title}]</div>
      <div style={{ overflowX: "auto" }}>
        <svg viewBox="0 0 880 150" style={{ width: 880, minWidth: 880, height: 150 }}>
          <defs>
            <marker id="fa-fl-arrow" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
              <path d="M0,0 L9,4.5 L0,9 Z" fill={BLUE_COLOR} />
            </marker>
          </defs>
          {pair(20, pairs[0])}
          {pair(480, pairs[1])}
        </svg>
      </div>
    </div>
  );
}

function FaFinancialLiabilityContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const arrow = { ...body, marginBottom: 4, paddingLeft: 16, textIndent: -16 };
  // 원본 좌측 여백의 보라색 손글씨 꼬리표
  const tagL = (t) => (
    <span
      style={{
        color: CONNECTOR_COLOR, fontFamily: mono, fontSize: 10.5,
        border: `1px solid ${CONNECTOR_COLOR}`, borderRadius: 3,
        padding: "1px 5px", marginRight: 6, whiteSpace: "nowrap",
      }}
    >
      {t}
    </span>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.09 금융부채와 사채"
          title="금융부채와 지분상품의 구분"
          sub="금융상품을 발행 시"
        />

        {/* 1. 금융부채 */}
        <ContentBox accent={ACCENT} label="1. 금융부채">
          <div style={{ ...body, marginBottom: 4 }}>
            {tagL("현금결제약속")}(1) 거래상대방에게 <K>현금 등 금융자산을 인도하기로</K> 한 계약상{" "}
            <K>의무</K>나 잠재적으로 불리한 조건으로 거래상대방과 금융자산이나 금융부채를 교환하기로 한
            계약상 의무
          </div>

          <FaFlDiagram
            title="현금 등 금융자산으로 결제 : 현금지급의무 존재"
            pairs={[
              { top: "대가수령", mid: "부채약정", bottom: "현금지급예정" },
              { top: "대가수령예정", topDashed: true, mid: "부채약정", bottom: "초과지급예정" },
            ]}
          />

          <div style={{ ...body, marginBottom: 4, marginTop: 16 }}>
            {tagL("주식결제약속")}(2) 인도할 자기지분상품의 <K>수량이 확정되지 않은</K> 비파생상품이나{" "}
            <K>확정 수량의 자기지분상품에 대하여 확정금액의</K> 현금 등 금융자산을 교환하여 결제하는 방법이{" "}
            <K>아닌 방법으로</K> <K>결제되거나 결제될 수 있는</K> 파생상품
          </div>

          <FaFlDiagram
            title="자기지분상품 결제 : 미확정주식발행 약정"
            pairs={[
              { top: "대가수령", mid: "부채약정", bottom: "미확정주식발행" },
              { top: "미확정대가수령", topDashed: true, mid: "부채약정", bottom: "미확정주식발행" },
            ]}
          />

          <div style={{ marginTop: 14 }}>
            <div style={arrow}>
              ⇒ 확정금액과 변동수량의 주식결제약정 : 100원과 같은 공정가치에 해당하는 자기지분상품을
              인도할 계약 → 금융부채로 분류
            </div>
            <div style={arrow}>
              ⇒ 변동금액과 변동수량의 주식결제약정 : 100온스의 금과 같은 공정가치에 해당하는
              자기지분상품을 인도할 계약의 경우 → 금융부채로 분류
            </div>
            <div style={arrow}>
              ⇒ 변동금액과 확정수량의 주식결제약정 : 100온스의 가치에 해당하는 현금을 대가로
              자기지분상품 100주를 인도하기로 하는 계약 → 금융부채로 분류
            </div>
          </div>
        </ContentBox>

        {/* 2. 지분상품 */}
        <ContentBox accent={ACCENT} label="2. 지분상품">
          <div style={{ ...body, marginBottom: 4 }}>
            {tagL("현금결제약속")}(1) 거래상대방에게 <K>현금 등 금융자산을 인도하기로 하는 계약상 의무가
            없거나,</K> 잠재적으로 불리한 조건으로 거래상대방과 금융자산이나 금융부채를 교환하는 계약상
            의무가 없는 계약
          </div>

          <FaFlDiagram
            title="현금 등 금융자산으로 결제 : 현금지급의무 없음"
            pairs={[
              { top: "대가수령", mid: "자본약정", bottom: "현금의무없음" },
              { top: "대가수령예정", topDashed: true, mid: "자본약정", bottom: "초과지급없음" },
            ]}
          />

          <div style={{ ...body, marginBottom: 4, marginTop: 16 }}>
            {tagL("주식결제약속")}(2) <K>변동 가능한 수량의 자기지분상품을 인도할 계약상</K> 의무가{" "}
            <K>없는</K> 비파생상품이나, 확정 수량의 자기지분상품에 대하여 <K>확정 금액의</K> 현금 등
            금융자산을 교환해야만 <K>결제할</K> 파생상품
          </div>

          <FaFlDiagram
            title="자기지분상품 결제 : 확정된 주식발행약정"
            pairs={[
              { top: "대가수령", mid: "자본약정", bottom: "확정주식발행" },
              { top: "확정대가수령", topDashed: true, mid: "자본약정", bottom: "확정주식발행" },
            ]}
          />

          <div style={{ ...arrow, marginTop: 14 }}>
            ⇒ 확정금액과 확정수량의 주식결제약정 : 100원의 현금을 대가로 자기지분상품 100주를 인도할
            계약 → 자본항목으로 분류
          </div>
        </ContentBox>

        {/* 3. 발행한 금융상품의 분류방법 */}
        <ContentBox accent={ACCENT} label="3. 발행한 금융상품의 분류방법">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 90 }}>결제유형</th>
                <th style={th}>관련 상황</th>
                <th style={th}>현금결제의무의 존재여부</th>
                <th style={th}>발행자 입장에서의 분류</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowSpan={2} style={{ ...tdL, color: CONNECTOR_COLOR, textAlign: "center" }}>현금 결제</td>
                <td rowSpan={2} style={tdL}>
                  <K>상환우선주와</K> 풋가능금융상품의 발행
                </td>
                <td style={td}>현금지급의무가 있는 경우</td>
                <td style={td}>금융부채</td>
              </tr>
              <tr>
                <td style={td}>현금지급의무가 없는 경우</td>
                <td style={td}>자본항목</td>
              </tr>
              <tr>
                <td rowSpan={2} style={{ ...tdL, color: CONNECTOR_COLOR, textAlign: "center" }}>조건 결제</td>
                <td rowSpan={2} style={tdL}><K>조건부결제약정</K>의 부담</td>
                <td style={td}>발행자 통제불능 결제약정</td>
                <td style={td}>금융부채</td>
              </tr>
              <tr>
                <td style={td}>발행자 통제가능 결제약정</td>
                <td style={td}>자본항목</td>
              </tr>
              <tr>
                <td rowSpan={2} style={{ ...tdL, color: CONNECTOR_COLOR, textAlign: "center" }}>주식 결제</td>
                <td rowSpan={2} style={tdL}>미래의 <K>주식결제약정</K></td>
                <td style={td}>확정된 주식결제약정</td>
                <td style={td}>자본항목</td>
              </tr>
              <tr>
                <td style={td}>미확정 주식결제약정</td>
                <td style={td}>금융부채</td>
              </tr>
              <tr>
                <td style={{ ...tdL, color: CONNECTOR_COLOR, textAlign: "center" }}>복합 결제</td>
                <td style={tdL}><K>복합금융상품</K>의 발행</td>
                <td style={td}>현금결제 + 확정주식결제</td>
                <td style={td}>금융부채 + 일부자본항목</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 4. 발행자 입장의 결제방식별 구분 */}
        <ContentBox
          accent={ACCENT}
          label="4. 발행자 입장의 결제방식별 구분"
        >
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>(1) 금융상품의 발행자 · 결제 방식</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 18 }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 120 }}>금융상품의 발행자</th>
                <th style={th}>현금결제형</th>
                <th style={th}>주식결제형</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>부채</td>
                <td style={td}>지급의무 존재 (차입금)</td>
                <td style={td}>변동수량 or 변동금액 (출자전환부채)</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>자본</td>
                <td style={td}>지급의무 부재 (자본금)</td>
                <td style={td}>확정수량 and 확정금액 (주식선택권)</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            (2) 주식 발행 약정의 구분 <span style={memo}>← 주식결제형의 세부 구분</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 120 }}>구 분</th>
                <th style={th}>확정금액</th>
                <th style={th}>변동금액</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>확정수량</td>
                <td style={{ ...td, color: BLUE_COLOR, fontWeight: 700 }}>자본약정<sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup></td>
                <td style={td}>부채약정</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>변동수량</td>
                <td style={td}>부채약정</td>
                <td style={td}>부채약정<sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>2</sup></td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...memo, marginTop: 10, lineHeight: 1.8 }}>
            ＊1 자본약정 : 주식선택권, 전환권대가 등
            <br />
            ＊2 변동금액 · 변동수량의 부채약정 : 전환가격이 변동하는 전환권대가 등
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-fl-equity" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaBondContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const arrow = { ...body, marginBottom: 4, paddingLeft: 16, textIndent: -16 };
  const step = (t) => (
    <span
      style={{
        color: CONNECTOR_COLOR, fontFamily: mono, fontSize: 10.5,
        border: `1px solid ${CONNECTOR_COLOR}`, borderRadius: 3,
        padding: "1px 5px", marginRight: 6, whiteSpace: "nowrap",
      }}
    >
      {t}
    </span>
  );
  // 원본의 빨간 별표 — 중요도 표시. 빈칸 모드에서도 단서로 남는다
  const st = (n) => (
    <span style={{ color: CRITICAL_COLOR, fontSize: 11, marginRight: 4 }}>
      {"★".repeat(n)}
    </span>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.09 금융부채와 사채"
          title="상각후원가 측정 금융부채 : 사채"
        />

        {/* 1. 사채의 Cycle */}
        <FrameBox accent={ACCENT} label="사채의 Cycle — 상각후원가 후속측정 금융부채">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 110, color: CONNECTOR_COLOR, textAlign: "center" }}>최초인식</td>
                <td style={td}>
                  {st(1)}거래원가 지출시, {st(2)}이자지급일 사이 발행
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, color: CONNECTOR_COLOR, textAlign: "center" }}>후속측정</td>
                <td style={td}>
                  1년에 2회 이자지급, 이자지급일 ≠ 결산일
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, color: CONNECTOR_COLOR, textAlign: "center" }}>제거시</td>
                <td style={td}>{st(2)}조기상환</td>
              </tr>
              <tr>
                <td style={{ ...tdL, color: CONNECTOR_COLOR, textAlign: "center" }}>특수상황</td>
                <td style={td}>
                  연속상환사채, 출자전환, {st(2)}채무조건변경
                </td>
              </tr>
            </tbody>
          </table>
        </FrameBox>

        {/* 2. 사채의 발행절차 */}
        <ContentBox accent={ACCENT} label="2. 사채의 발행절차">
          <div style={body}>(1) 사채와 관련된 미래현금흐름(만기액면금액 + 표시이자)의 결정</div>
          <div style={body}>
            (2) 신용등급에 따라 <K>시장이자율</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup>(기준금리 + 신용가산금리)의 결정
          </div>
          <div style={body}>(3) 사채관련 미래현금흐름을 시장이자율로 할인하여 사채의 발행금액(공정가치) 결정</div>
          <div style={body}>(4) 사채발행시 거래원가(수수료)의 결정</div>
          <div style={body}>(5) 거래원가 차감 후 사채의 순발행금액 결정</div>
          <div style={body}>
            (6) 사채의 순발행금액과 사채와 관련된 미래현금흐름을 일치시키는 <K>유효이자율</K>의 결정
          </div>
          <div style={{ ...memo, marginTop: 10 }}>＊1 시장이자율 : 알 수 있음</div>
        </ContentBox>

        {/* 3. 사채의 최초인식 : 발행 */}
        <ContentBox accent={ACCENT} label="3. 사채의 최초인식 : 발행">
          <div style={body}>
            (1) 최초인식 : 사채의 발행일의 <K>공정가치로 측정</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup>하며, 이는 사채관련 미래현금흐름을
            사채발행당시의 시장이자율로 할인한 현재가치임
          </div>
          <div style={{ ...arrow, marginTop: 8 }}>
            ⇒ 최초측정 : PV(표시이자 + 액면금액) By 시장이자율 = 액면금액 − PV(시장이자 − 표시이자) By
            시장이자율
          </div>
          <div style={arrow}>
            ⇒ <span style={memo}>[만약에]</span> 금융부채의 <K>공정가치를 초과하여 수취한 금액</K>이 있는
            경우 당해 거래내용에 따라 자산차감이나 부채, <K>자본이나 기타수익으로 인식</K>될 수 있음
            (예 정부보조금, 선수금이나 전환권대가)
          </div>
          <div style={{ ...memo, marginTop: 8, marginBottom: 14 }}>
            ＊1 공정가치로 측정 : not 원가(현금수령액)
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>[최초인식시 사채의 발행금액]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 18 }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 100 }}>구 분</th>
                <th style={th}>이자율간의 관계</th>
                <th style={th}>발행금액</th>
                <th style={th}>만기까지 이자비용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>액면발행</td>
                <td style={td}>시장이자율 = 액면이자율</td>
                <td style={td}>발행금액 = 액면금액</td>
                <td style={td}>표시이자</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>할인발행</td>
                <td style={td}>시장이자율 &gt; 액면이자율</td>
                <td style={td}>발행금액 &lt; 액면금액</td>
                <td style={td}>표시이자 + 사채할인차금상각액</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>할증발행</td>
                <td style={td}>시장이자율 &lt; 액면이자율</td>
                <td style={td}>발행금액 &gt; 액면금액</td>
                <td style={td}>표시이자 − 사채할증차금상각액</td>
              </tr>
            </tbody>
          </table>

          <div style={body}>
            (2) 유효이자율법에 의한 사채발행차금의 상각 : 매기 부담할 이자율이 일정하게 유지되도록 하는
            방법으로 한국채택국제회계기준에서는 <K>유효이자율법만을 허용</K>
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginTop: 14, marginBottom: 6 }}>
            [유효이자율법과 정액법의 비교]
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 150 }} rowSpan={2}>구 분</th>
                <th style={th} colSpan={2}>정액법</th>
                <th style={th} colSpan={2}>유효이자율법</th>
              </tr>
              <tr>
                <th style={th}>할인발행시</th>
                <th style={th}>할증발행시</th>
                <th style={th}>할인발행시</th>
                <th style={th}>할증발행시</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdL}>유효이자비용</td>
                <td style={{ ...td, textAlign: "center" }}>일 정</td>
                <td style={{ ...td, textAlign: "center" }}>일 정</td>
                <td style={{ ...td, textAlign: "center" }}>증 가</td>
                <td style={{ ...td, textAlign: "center" }}>감 소</td>
              </tr>
              <tr>
                <td style={tdL}>표시이자금액</td>
                <td style={{ ...td, textAlign: "center" }}>일 정</td>
                <td style={{ ...td, textAlign: "center" }}>일 정</td>
                <td style={{ ...td, textAlign: "center" }}>일 정</td>
                <td style={{ ...td, textAlign: "center" }}>일 정</td>
              </tr>
              <tr>
                <td style={tdL}>사채발행차금상각액</td>
                <td style={{ ...td, textAlign: "center" }}>일 정</td>
                <td style={{ ...td, textAlign: "center" }}>일 정</td>
                <td style={{ ...td, textAlign: "center" }}>증 가</td>
                <td style={{ ...td, textAlign: "center" }}>증 가</td>
              </tr>
              <tr>
                <td style={tdL}>사채장부금액</td>
                <td style={{ ...td, textAlign: "center" }}>증 가</td>
                <td style={{ ...td, textAlign: "center" }}>감 소</td>
                <td style={{ ...td, textAlign: "center" }}>증 가</td>
                <td style={{ ...td, textAlign: "center" }}>감 소</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 4. 사채발행시 거래원가 */}
        <ContentBox
          accent={ACCENT}
          label={<>4. 사채발행시 거래원가 : 사채발행비 {st(1)}</>}
        >
          <div style={{ ...body, marginBottom: 12 }}>
            상각후원가 측정 금융부채인 사채의 발행시 <K>거래원가는 공정가치에서 직접 차감</K>하며, 새로운{" "}
            <K>유효이자율을 적용</K>하여 사채기간 동안 <K>이자비용으로 인식</K>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12 }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 130 }}>구 분</th>
                <th style={th}>거래원가의 처리</th>
                <th style={th}>유효이자율</th>
                <th style={th}>손익 효과</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>발행자 입장</td>
                <td style={td}>공정가치에 차감</td>
                <td style={td}>상승</td>
                <td style={td}>이자비용 증가</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>보유자 입장</td>
                <td style={td}>공정가치에 가산</td>
                <td style={td}>하락</td>
                <td style={td}>이자수익 감소</td>
              </tr>
            </tbody>
          </table>

          <div style={arrow}>
            <span style={memo}>[유의]</span> ⇒ <K>당기손익인식 공정가치 측정 금융부채</K>에 대한 거래원가는{" "}
            <K>발생즉시 비용으로 인식</K>, 이는 당기손익 공정가치 측정 금융자산의 경우에도 동일함
          </div>
        </ContentBox>

        {/* 5. 이자지급일 사이의 사채발행 */}
        <ContentBox
          accent={ACCENT}
          label={<>5. 이자지급일 사이의 사채발행 : 명목상 발행일과 실제 발행일의 불일치 {st(2)}</>}
        >
          <div style={{ ...memo, marginBottom: 10 }}>명목상발행일 1/1, 실제발행일 4/1 인 경우</div>
          <div style={{ ...body, marginBottom: 6 }}>
            {step("1단계")}(1) 명목상발행일의 발행금액을 계산 : 명목상발행일이 1월 1일이고 실제 발행일이
            4월 1일인 경우에는 명목상발행일 현재가치를 <K>실제발행일의 유효이자율로 할인</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup>하여 계산함
          </div>
          <div style={{ ...body, marginBottom: 6 }}>
            {step("2단계")}(2) 실제발행일의 현금유입액을 계산 : 명목상발행일 현재가치 + 명목상발행일
            현재가치 × <K>실제발행일 유효이자율 × 3/12</K>
          </div>
          <div style={{ ...body, marginBottom: 6 }}>
            {step("3단계")}(3) 실제발행일의 발행금액을 계산 : 명목상발행일 현재가치 + 명목상발행일
            현재가치 × 실제발행일 유효이자율 × 3/12 − <K>액면금액 × 표시이자율 × 3/12</K>
          </div>
          <div style={body}>
            {step("유의")}(4) 보고기간 말 유효이자비용 : <K>명목상발행일 현재가치 × 실제발행일 유효이자율 ×
            9/12</K>
          </div>
          <div style={{ ...memo, marginTop: 10 }}>
            ＊1 실제발행일의 유효이자율로 할인 : not 명목상 발행일의 시장이자율
          </div>
        </ContentBox>

        {/* 암기할 틀 — 이자지급일 사이의 사채발행 */}
        <FrameBox accent={ACCENT} label="암기할 틀 — 이자지급일 사이의 사채발행">
          <div style={{ overflowX: "auto" }}>
            <div style={{ position: "relative", width: 760, minWidth: 760, height: 220, fontSize: 12.5 }}>
              {/* 3/1 현금유입액 (분홍) */}
              <div style={{ position: "absolute", left: 100, top: 46, width: 340, height: 150, background: "rgba(201,79,79,0.14)", borderRadius: 6 }} />
              <div style={{ position: "absolute", left: 112, top: 172, color: "#C7C2B4", fontSize: 11 }}>3/1 현금유입액</div>

              {/* 마감이자 (파랑) */}
              <div style={{ position: "absolute", left: 330, top: 108, width: 110, height: 88, background: "rgba(111,168,199,0.20)", borderRadius: 6 }} />
              <div style={{ position: "absolute", left: 389, top: 118, width: 120, textAlign: "center", color: "#EDE7D9", fontWeight: 700 }}>
                − <K>6,000</K>
              </div>
              <div style={{ position: "absolute", left: 348, top: 172, color: "#C7C2B4", fontSize: 11 }}>미지급이자</div>

              {/* 현금지급액 (보라) */}
              <div style={{ position: "absolute", left: 452, top: 108, width: 118, height: 88, background: "rgba(139,107,181,0.22)", borderRadius: 6 }} />
              <div style={{ position: "absolute", left: 466, top: 172, color: "#C7C2B4", fontSize: 11 }}>현금지급액</div>

              {/* 이자비용 (초록) */}
              <div style={{ position: "absolute", left: 452, top: 46, width: 118, height: 58, background: "rgba(78,158,122,0.24)", borderRadius: 6 }} />
              <div style={{ position: "absolute", left: 474, top: 80, color: "#C7C2B4", fontSize: 11 }}>이자비용</div>

              {/* 3/1 기준선 */}
              <div style={{ position: "absolute", left: 448, top: 24, width: 2, height: 180, background: CONNECTOR_COLOR }} />
              <div style={{ position: "absolute", left: 434, top: 4, color: CONNECTOR_COLOR, fontWeight: 700 }}>3/1</div>

              {/* 기초 */}
              <div style={{ position: "absolute", left: 6, top: 74, color: "#EDE7D9", fontWeight: 700 }}>사채(순)</div>
              <div style={{ position: "absolute", left: 130, top: 34, color: "#C7C2B4" }}>X1.1.1</div>
              <div style={{ position: "absolute", left: 122, top: 58, width: 130, borderTop: "1.4px solid #4A5058" }} />
              <div style={{ position: "absolute", left: 130, top: 66, color: "#EDE7D9", fontWeight: 700, fontSize: 15 }}>
                <K>96,430</K>
              </div>

              {/* 이자비용 화살표 */}
              <div style={{ position: "absolute", left: 262, top: 104, width: 320, height: 2, background: "#D8A23A" }} />
              <div style={{ position: "absolute", left: 576, top: 98, width: 0, height: 0, borderLeft: `9px solid #D8A23A`, borderTop: "5px solid transparent", borderBottom: "5px solid transparent" }} />
              <div style={{ position: "absolute", left: 389, top: 74, width: 120, textAlign: "center", color: "#D8A23A", fontWeight: 700 }}>
                + <K>7,714</K>
              </div>

              {/* 기말 */}
              <div style={{ position: "absolute", left: 618, top: 34, color: "#C7C2B4" }}>X1.12.31</div>
              <div style={{ position: "absolute", left: 610, top: 58, width: 130, borderTop: "1.4px solid #4A5058" }} />
              <div style={{ position: "absolute", left: 618, top: 66, color: "#EDE7D9", fontWeight: 700, fontSize: 15 }}>
                <K>98,144</K>
              </div>
            </div>
          </div>
        </FrameBox>

        {/* 6. 사채의 조기상환 */}
        <ContentBox accent={ACCENT} label={<>6. 사채의 조기상환 {st(2)}</>}>
          <div style={{ ...body, marginBottom: 4 }}>
            {step("차변")}(1) 장부금액(상환시 상각후원가) : 상환일 이후의 현금흐름을{" "}
            발행일의 유효이자율로 할인한 금액
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            {step("대변")}(2) 상환대가(상환시 공정가치) : 상환일 이후의 현금흐름을{" "}
            <K>상환일의 시장이자율로 할인</K>한 금액
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>[사채상환손익의 발생원인]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <thead>
              <tr>
                <th style={th}>시장이자율간의 관계</th>
                <th style={th}>상환가액과 장부금액의 관계</th>
                <th style={th}>손익의 구분</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...td, textAlign: "center" }}>발행시 = 상환시</td>
                <td style={{ ...td, textAlign: "center" }}>장부금액 = 상환가액</td>
                <td style={{ ...td, textAlign: "center" }}>상환손익 없음</td>
              </tr>
              <tr>
                <td style={{ ...td, textAlign: "center" }}>발행시 &lt; 상환시</td>
                <td style={{ ...td, textAlign: "center" }}>장부금액 &gt; 상환가액</td>
                <td style={{ ...td, textAlign: "center" }}>사채상환이익</td>
              </tr>
              <tr>
                <td style={{ ...td, textAlign: "center" }}>발행시 &gt; 상환시</td>
                <td style={{ ...td, textAlign: "center" }}>장부금액 &lt; 상환가액</td>
                <td style={{ ...td, textAlign: "center" }}>사채상환손실</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 4 }}>
            {step("표현유의")}(3) 최초에 <K>자기사채의 취득</K> : 취득시점에 사채의 상환으로 간주하여
            회계처리
          </div>
          <div style={body}>
            (4) 취득한 <K>자기사채의 매각</K> : 신규사채의 발행으로 간주하여 회계처리
          </div>
        </ContentBox>

        {/* 7. 사채의 특수모형 */}
        <ContentBox accent={ACCENT} label="7. 사채의 특수모형">
          <div style={{ ...body, marginBottom: 4 }}>
            {step("단서유의")}(1) 1년에 2회 표시이자를 지급하는 경우 : 표시이자율과 유효이자율을 모두{" "}
            6개월 단위로 수정
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup>하여 회계처리를 수행하며, 현가계수도{" "}
            6개월 단위의 현가계수를 이용해야 함
          </div>
          <div style={body}>
            (2) 이자지급일과 결산일이 다른 경우 : 사채의 이자지급일 기준으로 유효이자를 계산한 후{" "}
            회계기간 기준으로 기간안분만 수행
          </div>
          <div style={{ ...memo, marginTop: 10, lineHeight: 1.8, fontFamily: mono }}>
            ＊1 연 12%, 1회 = 1.12<sup>1</sup> − 1 = 12%
            <br />
            　　연 12%, 2회 = 1.06<sup>2</sup> − 1 = 12.36%
          </div>
        </ContentBox>

        {/* 8. 연속상환사채 */}
        <ContentBox accent={ACCENT} label="8. 연속상환사채">
          <div style={{ ...body, marginBottom: 4 }}>
            {step("단서유의")}(1) 발행금액의 결정 : 일반 사채와 동일하게 미래현금흐름을{" "}
            발행당시의 시장이자율로 할인
          </div>
          <div style={body}>
            (2) 이자비용 : 유효이자율법만을 이용하여 이자비용 인식
          </div>
        </ContentBox>

        {/* 9. 금융부채의 출자전환 */}
        <ContentBox accent={ACCENT} label="9. 금융부채의 출자전환">
          <div style={{ ...body, marginBottom: 4 }}>
            {step("1순위")}(1) 원칙 : 금융부채의 전부 또는 일부를 소멸시키기 위하여 채권자에게 발행한
            지분상품을 최초에 인식하는 경우 <K>발행된 지분상품의 공정가치로 측정</K>하여 출자전환손익을
            인식
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            {step("2순위")}(2) 예외 : 발행된 지분상품의 공정가치를 신뢰성 있게 측정할 수 없는 경우{" "}
            <K>소멸된 금융부채의 공정가치를 반영</K>하여 지분상품을 측정
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>[현물출자와의 비교]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 18 }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 110 }}>구 분</th>
                <th style={th}>차 변</th>
                <th style={th}>대 변</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>현물출자</td>
                <td style={td}>
                  유형자산 <span style={memo}>(공정가치)</span> ×××
                </td>
                <td style={td}>자본금 등 ×××</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>출자전환</td>
                <td style={td}>금융부채 ×××</td>
                <td style={td}>
                  자본금 등 <span style={memo}>(공정가치)</span> ×××
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...memo, marginBottom: 18 }}>
            ⇒ 공정가치로 측정하는 쪽이 서로 반대 (현물출자는 받은 자산, 출자전환은 발행한 주식)
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>[출자전환의 회계처리]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 110 }}>구 분</th>
                <th style={th}>차 변</th>
                <th style={th}>대 변</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>출자전환</td>
                <td style={td}>(차) 금융부채 ×××③</td>
                <td style={td}>
                  (대) 자 본 금 ×××①
                  <br />
                  　　 주식발행초과금 ×××②
                  <br />
                  　　 금융부채상환이익 ×××④
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...memo, marginTop: 10, lineHeight: 1.8 }}>
            원칙 : 발행주식 공정가치 → ① 자본금 · ② 주식발행초과금 을 먼저 확정
            <br />
            예외 : 금융부채 공정가치 → ③ 금융부채 장부금액을 제거하고 ④ 차액을 상환이익으로
          </div>
        </ContentBox>

        {/* 10. 금융부채의 조건변경 */}
        <ContentBox
          accent={ACCENT}
          label={<>10. 금융부채의 조건변경 : 채권 · 채무의 조정 {st(2)}</>}
        >
          <div style={{ ...body, marginBottom: 4 }}>
            {step("1단계")}(1) 조건변경의 실질적인 지에 대한 판단
          </div>
          <div style={{ ...body, marginBottom: 4, paddingLeft: 14 }}>
            ① 새로운 조건에 따른 현금흐름의 현재가치와 최초 금융부채의 잔여현금흐름의 현재가치의 차이가{" "}
            <VK>적어도 10% 이상이라면,</VK> 계약조건이 실질적으로 달라진 것임
          </div>
          <div style={{ ...body, marginBottom: 16, paddingLeft: 14 }}>
            ② 새로운 현금흐름에는 <K>차입자와 대여자 사이에서 지급하거나 수취한 수수료</K>(제3자에게 지급한
            수수료는 제외)를 포함하며, 조건변경여부를 판단하기 위해 현금흐름을{" "}
            <K>할인할 때에는 최초의 유효이자율을 사용</K>
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            {step("2단계")}
            <span style={{ ...memo, marginRight: 6 }}>10% 이상</span>
            (2) 조건변경이 실질적인 경우 : 기존부채의 전부 제거후 신규부채의 인식
          </div>
          <div style={{ ...body, marginBottom: 4, paddingLeft: 14 }}>
            ① 실질적인 조건변경에서 <K>변경후 금융부채는</K> 조건 변경후 현금흐름을{" "}
            <VK>현행 시장이자율로 할인한</VK> 현재가치인 공정가치로 계산
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ② 기존의 금융부채를 제거하고 새로운 금융부채를 공정가치로 인식한 후 기존금융부채의 제거손익을
            인식. 조건변경시의 <K>모든 거래원가는 지출된 경우</K> 제거수수료로 간주하여{" "}
            <K>금융부채의 제거손익에 가감함</K> : <VK>즉시비용</VK>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 16 }}>
            <tbody>
              <tr>
                <td rowSpan={2} style={{ ...tdL, width: 110, textAlign: "center" }}>조건변경일</td>
                <td style={td}>(차) 금융부채(전) ×××①</td>
                <td style={td}>
                  (대) 금융부채(후) ×××②
                  <br />
                  　　 조건변경이익 ×××③
                </td>
              </tr>
              <tr>
                <td style={td}>(차) 조건변경이익 ×××⑤</td>
                <td style={td}>(대) 현 금 ×××④</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 4 }}>
            {step("3단계")}
            <span style={{ ...memo, marginRight: 6 }}>10% 미만</span>
            (3) 조건변경이 실질적이지 않은 경우 : 기존부채의 일부 감면으로 인식
          </div>
          <div style={{ ...body, marginBottom: 4, paddingLeft: 14 }}>
            ① 실질적이지 않은 조건변경에서 <K>변경후 금융부채는</K> 조건 변경후 현금흐름을{" "}
            <VK>최초 유효이자율로 할인한</VK> 현재가치로 계산
          </div>
          <div style={{ ...body, marginBottom: 8, paddingLeft: 14 }}>
            ② 해당 <K>금융부채의 상각후원가를 재계산</K>하고, 조건변경손익을 당기손익으로 인식.
            조건변경시의 <K>모든 거래원가는</K> 발행수수료로 간주하여{" "}
            <K>금융부채의 상각후원가에 차감하여,</K> 유효이자율을 조정하고{" "}
            <K>잔여기간에 걸쳐 이자비용으로 인식</K> : <VK>추후비용</VK>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td rowSpan={2} style={{ ...tdL, width: 110, textAlign: "center" }}>조건변경일</td>
                <td style={td}>(차) 금융부채(전) ×××①</td>
                <td style={td}>
                  (대) 금융부채(후) ×××②
                  <br />
                  　　 조건변경이익 ×××③
                </td>
              </tr>
              <tr>
                <td style={td}>(차) 금융부채(후) ×××⑤</td>
                <td style={td}>(대) 현 금 ×××④</td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...memo, marginTop: 10 }}>
            ⇒ 두 분개의 차이는 아랫줄 차변뿐 : 실질적이면 조건변경이익, 실질적이지 않으면{" "}
            금융부채(후)
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-bond" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaProvisionContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const arrow = { ...body, marginBottom: 4, paddingLeft: 16, textIndent: -16 };
  const step = (t) => (
    <span
      style={{
        color: CONNECTOR_COLOR, fontFamily: mono, fontSize: 10.5,
        border: `1px solid ${CONNECTOR_COLOR}`, borderRadius: 3,
        padding: "1px 5px", marginRight: 6, whiteSpace: "nowrap",
      }}
    >
      {t}
    </span>
  );
  const st = (n) => (
    <span style={{ color: CRITICAL_COLOR, fontSize: 11, marginRight: 4 }}>{"★".repeat(n)}</span>
  );
  // 원본 좌측 여백의 파란 D / B / M 표시 — 취소선은 그 요건을 충족하지 못한다는 뜻
  const dbm = (marks) => (
    <span style={{ fontFamily: mono, fontSize: 11.5, marginRight: 8, whiteSpace: "nowrap" }}>
      {marks.map((m, i) => (
        <span
          key={i}
          style={{
            color: BLUE_COLOR,
            marginRight: 3,
            textDecoration: m.endsWith("-") ? "line-through" : "none",
          }}
        >
          {m.replace("-", "")}
        </span>
      ))}
    </span>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.10 충당부채와 종업원급여"
          title="충당부채, 우발부채 및 우발자산"
        />

        {/* 1. 충당부채의 의의 */}
        <ContentBox
          accent={ACCENT}
          label={<>1. 충당부채의 의의 <span style={memo}>유사 : 손실충당금</span></>}
        >
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>(1) 충당부채의 정의</div>
          <div style={{ ...body, marginBottom: 2 }}>
            {dbm(["D"])}① 과거사건의 결과 발생한 <K>현재의무</K>로 지출의 시기 또는 금액은 불확실하지만,
          </div>
          <div style={{ ...body, marginBottom: 2 }}>
            {dbm(["B"])}② 미래경제적효익의 유출가능성이 <K>높고,</K>
          </div>
          <div style={{ ...body, marginBottom: 8 }}>
            {dbm(["M"])}③ 당해 의무의 이행에 소요되는 금액을 신뢰성 있게 <K>추정가능한</K> 부채
          </div>
          <div style={{ ...memo, marginBottom: 10 }}>
            ⇒ ①의 현재의무 = 아래 법적의무 + 의제의무
          </div>

          <div style={arrow}>
            ⇒ <K>법적의무</K> <span style={memo}>(Duty)</span> : 명시적 또는 묵시적 조항에 따른 계약상의
            의무와 법률이나 기타 법적 효력에 의하여 발생하는 의무
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            ⇒ <K>의제의무</K> : 특정 <K>책임을 부담하겠다는 것을 상대방에게 표명</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>요건1</sup>하고, 그 결과{" "}
            <K>책임을 이행할 것이라는 정당한 기대를 상대방이 가지는 것</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>요건2</sup>에 의하여 발생하는 의무
          </div>

          <div style={{ ...body, marginBottom: 14 }}>
            (2) 충당부채의 인식방법 <span style={memo}>(Responsibility)</span> : 충당부채는 부채의
            인식요건을 충족하므로 <K>재무상태표에 추정금액을 부채로 계상</K>하고{" "}
            <K>포괄손익계산서에 당기손실</K>로 인식
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>[충당부채의 회계처리]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 110, textAlign: "center" }}>20×1말 예상</td>
                <td style={td}>(차) 제품보증비 10,000</td>
                <td style={td}>
                  (대) 보증손실충당부채 <span style={memo}>(예상)</span> 10,000
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>20×2년 확정</td>
                <td style={td}>
                  (차) 보증손실충당부채 <span style={memo}>(예상)</span> 10,000
                  <br />
                  　　 제품보증비 2,000
                </td>
                <td style={td}>
                  (대) 현　금 <span style={memo}>(실제)</span> 12,000
                </td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 2. 우발부채의 의의 */}
        <ContentBox accent={ACCENT} label="2. 우발부채의 의의">
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>(1) 우발부채의 정의</div>
          <div style={{ ...body, marginBottom: 6 }}>
            {dbm(["D", "B-", "M-"])}① 과거사건의 결과 발생한 <K>현재의무이지만</K> 자원이 유출될 가능성이{" "}
            <K>높지 아니한 경우</K>나 당해 의무를 이행하여야 할 금액을 신뢰성 있게{" "}
            <K>측정할 수 없는 경우</K>
          </div>
          <div style={body}>
            {dbm(["D-", "B", "M"])}② 과거사건의 결과 발생하였으나, 기업이 전적으로 통제할 수는 없는 하나
            이상의 불확실한 미래 사건의 발생 여부로만 그 존재 유무를 확인할 수 있는 <K>잠재적 의무</K>{" "}
            <span style={memo}>(사례 : 소송사건)</span>
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginTop: 14, marginBottom: 4 }}>
            (2) 우발부채의 인식방법
          </div>
          <div style={{ ...body, paddingLeft: 14 }}>
            ① 원칙 : 부채의 인식요건을 충족하지 못하므로 <K>주석으로 공시</K>
          </div>
          <div style={{ ...body, paddingLeft: 14 }}>
            ② 예외 : 자원의 유출가능성이 아주 낮은 경우에는 공시하지 않음
          </div>
        </ContentBox>

        {/* 3. 우발자산의 의의 */}
        <ContentBox accent={ACCENT} label="3. 우발자산의 의의">
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>(1) 우발자산의 정의</div>
          <div style={{ ...body, marginBottom: 12 }}>
            과거사건의 결과 발생하였으나, 기업이 전적으로 통제할 수는 없는 하나 이상의 불확실한 미래
            사건의 발생 여부로만 그 존재 유무를 확인할 수 있는 잠재적 자산
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>(2) 우발자산의 인식방법</div>
          <div style={{ ...body, paddingLeft: 14 }}>
            ① 원칙 : 재무제표에 공시하지 않음
          </div>
          <div style={{ ...body, paddingLeft: 14 }}>
            ② 예외 : 경제적효익의 유입가능성이 높은 경우에만 주석으로 공시
          </div>
        </ContentBox>

        {/* 4. 비교표 */}
        <ContentBox accent={ACCENT} label="4. 충당부채 · 우발부채 · 우발자산의 비교">
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>[충당부채와 우발부채]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 18 }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 150 }} rowSpan={2}>
                  자원의 유출가능성 <span style={{ color: BLUE_COLOR, fontFamily: mono }}>B</span>
                </th>
                <th style={th} colSpan={2}>
                  금액의 신뢰성 있는 추정가능성{" "}
                  <span style={{ color: BLUE_COLOR, fontFamily: mono }}>M</span>
                </th>
              </tr>
              <tr>
                <th style={th}>가 능</th>
                <th style={th}>불가능</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>높음 (50% 초과)</td>
                <td style={{ ...td, textAlign: "center" }}>충당부채로 인식</td>
                <td style={{ ...td, textAlign: "center" }}>우발부채로 주석공시</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>높지 않음</td>
                <td style={{ ...td, textAlign: "center" }}>우발부채로 주석공시</td>
                <td style={{ ...td, textAlign: "center" }}>우발부채로 주석공시</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>아주 낮음</td>
                <td style={{ ...td, textAlign: "center" }}>공시하지 않음</td>
                <td style={{ ...td, textAlign: "center" }}>공시하지 않음</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>[우발자산]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 150 }} rowSpan={2}>자원의 유입가능성</th>
                <th style={th} colSpan={2}>금액의 신뢰성 있는 추정가능성</th>
              </tr>
              <tr>
                <th style={th}>가 능</th>
                <th style={th}>불가능</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>높음 (50% 초과)</td>
                <td style={{ ...td, textAlign: "center" }}>우발자산으로 주석공시</td>
                <td style={{ ...td, textAlign: "center" }}>우발자산으로 주석공시</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>높지 않음</td>
                <td style={{ ...td, textAlign: "center" }}>공시하지 않음</td>
                <td style={{ ...td, textAlign: "center" }}>공시하지 않음</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 4. 충당부채의 인식요건 중 특이사항 */}
        <ContentBox
          accent={ACCENT}
          label={<>5. 충당부채의 인식요건 중 특이사항 <span style={memo}>(인식의 시기 관련)</span></>}
        >
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            {step("D요건")}(1) 현재의무의 존재 {st(2)}
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 6 }}>
            ① 현재의무의 존재여부 : 보고기간 말에 현재의무가 존재할 가능성이 존재하지 아니할 가능성보다
            높은 경우
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup>에는 과거사건이 현재의무를
            발생시킨 것으로 간주하며, 고려해야 할 증거에는 보고기간후 사건이 제공하는 추가적인 증거도
            포함됨
          </div>
          <div style={{ ...body, paddingLeft: 14 }}>
            ② 과거사건으로 인한 현재의무 : 과거사건으로 인한{" "}
            <K>의무가 기업의 미래행위와 독립적이어야 함</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>2</sup> → 해당 의무를 이행하는 것
            이외에는 대안이 없어야 함
          </div>

          <div style={{ ...arrow, marginTop: 10 }}>
            ⇒ <VK>복구의무</VK> : 법적인 환경오염으로 인한 범칙금이나 환경정화비용의 경우에는 기업의
            미래행위에 관계없이 해당 현재의무의 이행에 경제적효익을 갖는 자원의 유출이 수반되므로{" "}
            <K>충당부채를 인식함</K>. 마찬가지로 유류설비 또는 원자력 발전소에 의하여 이미 발생한 피해에
            대하여 기업의 복구의무가 있는 범위 내에서 유류설비 또는 원자력 발전소의 사후처리원가와 관련된
            충당부채를 인식
          </div>
          <div style={arrow}>
            ⇒ <VK>설치의무</VK> : 법에서 정하는 환경기준을 충족시키기 위해서 또는 상업적 압력 때문에
            공장에 특정 정화장치를 설치하기 위한 비용지출을 계획하고 있거나, 관련 비용지출이 필요한
            경우에는 공장운영방식을 바꾸는 등의 미래행위를 통하여 설치관련 미래의 지출을 회피할 수 있으므로
            예상지출액은 현재의무가 아니며 <K>충당부채를 인식하지 않음</K> (<K>수선의무</K>나{" "}
            <K>검사의무</K>, <K>보험가입의무</K>도 동일)
          </div>
          <div style={{ ...arrow, marginBottom: 10 }}>
            ⇒ <VK>연대보증의무</VK> : 이행할 전체의무 중에서 경제적효익을 갖는 자원의 유출가능성이 높은
            부분에 대하여 <K>충당부채를 인식</K><sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>현재의무</sup>
            하며, 제3자가 이행할 것으로 기대되는 부분을 <K>우발부채로 처리</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>잠재의무</sup>
          </div>

          <div style={{ ...body, paddingLeft: 14, marginBottom: 4 }}>
            ③ 추후에 의무를 발생시키는 경우 : 발생한 환경오염에 대하여 지금 당장 복구할 의무가 없는 경우에도
            추후 새로운 법규가 그러한 환경오염을 복구하도록 강제하거나 기업이 그러한 복구의무를 의제의무로서
            공식적으로 수용한다면, 당해 <K>법규의 제개정시점</K> 또는 <K>기업의 공식적인 수용시점</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>3</sup>에 그 환경오염은{" "}
            <K>의무발생사건이 됨</K>
          </div>
          <div style={{ ...arrow, marginBottom: 16 }}>
            ⇒ 입법 예고된 법규의 세부사항이 아직 확정되지 않은 경우에는 당해{" "}
            <K>법규안대로 제정될 것이 거의 확실한 때에는 의무가 발생한 것으로 간주함</K>
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>
            {step("B요건")}(2) 경제적효익의 유출가능성
          </div>
          <div style={{ ...body, marginBottom: 4 }}>
            특정 사건이 발생할 가능성이 발생하지 아니할 가능성보다 높은 경우에 자원의 유출 또는 기타 사건의
            가능성이 <K>높다고 간주함</K>
          </div>
          <div style={arrow}>
            ⇒ 제품보증 또는 이와 유사한 계약 등 다수의 유사한 의무가 있는 경우 의무이행에 필요한 자원의
            유출가능성은 당해 유사한 의무 전체를 고려하여 결정함
          </div>
          <div style={{ ...arrow, marginBottom: 16 }}>
            ⇒ 비록 개별항목의 의무이행에 필요한 자원의 유출가능성이 높지 않더라도 전체적인 의무이행을 위하여
            필요한 자원의 유출가능성이 높을 경우에는 충당부채를 인식
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>
            {step("M요건")}(3) 신뢰성 있는 추정
          </div>
          <div style={body}>
            <K>추정치를 사용하는 것은</K> 재무제표 작성의 필수적인 과정이며 재무제표의 신뢰성을 손상시키지
            아니함. 극히 드문 경우를 제외하고는 가능한 결과의 범위를 결정할 수 있으므로 충당부채를 인식할 때
            충분히 신뢰성 있는 금액을 추정할 수 있음
          </div>

          <div style={{ ...memo, marginTop: 12, lineHeight: 1.8 }}>
            ＊1 의무의 확정가능성 &gt; 의무의 소멸가능성 ⇒ 현재의무로 간주
            <br />
            　　의무의 확정가능성 &lt; 의무의 소멸가능성 ⇒ 잠재의무로 간주
            <br />
            ＊2 미래행위와 독립적 : 회피불가능
            <br />
            ＊3 제개정시점 · 수용시점 중 최초 시점
          </div>
        </ContentBox>

        {/* 5. 충당부채의 측정 (1)~(4) */}
        <ContentBox
          accent={ACCENT}
          label={<>6. 충당부채의 측정 <span style={memo}>(인식의 금액 관련)</span></>}
        >
          <div style={{ ...body, marginBottom: 12 }}>
            충당부채로 인식하는 금액은 현재의무를 보고기간 말에 이행하기 위하여 소요되는{" "}
            <K>지출에 대한 최선의 추정치</K>이어야 함
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            {step("발생가능성")}(1) 위험과 불확실성 : 충당부채에 대한 최선의 추정치를 산정할 때 관련된
            사건과 상황에 대한 불가피한 <K>위험과 불확실성을 고려함</K>
          </div>
          <div style={arrow}>
            ⇒ 복수제품의 판매에 따른 제품보증의무와 같은 다수의 의무 추정시 :{" "}
            확률 가중평균 금액
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            ⇒ 단일제품의 판매에 따른 제품보증의무와 같은 단일의 의무 추정시 :{" "}
            가능성이 가장 높은 단일 결과
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (2) 현재가치 : 명목가액과 현재가치의 차이가 중요한 경우 충당부채는 의무를 이행하기 위하여
            예상되는 <K>지출액의 현재가치로 평가</K>
          </div>
          <div style={arrow}>
            ⇒ 할인율은 부채의 특유위험과 화폐의 시간가치에 대한 현행 시장의 평가를 반영한 세전 이율이며,
            할인율에 반영되는 위험에는 미래 현금흐름을 추정할 때 고려된 위험은 반영하지 아니함
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            ⇒ 충당부채를 현재가치로 평가하여 표시하는 경우에는{" "}
            <K>장부금액을 기간 경과에 따라 증가시키고</K> 해당 증가 금액은{" "}
            <K>차입원가인 이자비용으로 인식</K>하며, 이는 영업범주가 아닌{" "}
            <VK>재무범주의 손익으로 분류함</VK>
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (3) <VK>미래사건</VK> : 현재의무를 이행하기 위하여 소요되는 지출금액에 영향을 미치는 미래사건이
            발생할 것이라는 충분하고 객관적인 증거가 있는 경우에만{" "}
            <K>미래사건을 감안하여 충당부채 금액을 추정</K>
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            ⇒ 내용연수 종료 후에 부담하여야 하는 오염지역의 정화에 필요한 원가는 미래의 기술변화에 따라
            감소할 수 있다. 이 경우 부채 인식금액은 정화시점에 이용할 수 있는 기술에 대한 모든 이용가능한
            증거를 기초로 하여 자격을 갖춘 독립적인 전문가의 합리적인 예측을 반영함
          </div>

          <div style={body}>
            <span style={{ ...memo, marginRight: 6 }}>But</span>
            (4) 자산의 <K>예상처분이익</K> : 예상되는 자산처분이 충당부채를 발생시킨 사건과 밀접하게
            관련되었더라도 당해 자산의 예상처분이익은 <K>충당부채를 측정하는 데 고려하지 아니함</K>
          </div>

          <div style={{ ...body, marginTop: 14, marginBottom: 4 }}>
            (5) <K>충당부채의 대리변제</K> : 전체 의무금액을 충당부채로 인식하고,{" "}
            <K>변제가 거의 확실한 시점에 예상변제금액을 별도의 자산으로 인식</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup>, 포괄손익계산서에 인식된 비용은
            제3자의 변제와 관련하여 인식한 금액과 <K>상계</K> 표시가능함
          </div>
          <div style={{ ...memo, marginBottom: 14 }}>＊1 별도의 자산으로 인식 : not 충당부채 차감</div>

          <div style={{ ...body, marginBottom: 4 }}>
            (6) 충당부채의 변동 : 매 보고기간 말마다 충당부채의 잔액을 검토하고,{" "}
            <K>보고기간 말 현재 최선의 추정치를 반영하여 조정</K>하며,{" "}
            <VK>현재가치 할인율의 변동도 반영함</VK>
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            ⇒ 의무이행을 위하여 경제적효익을 갖는 자원이 유출될 가능성이 더 이상 높지 아니한 경우에는
            관련 충당부채를 환입함
          </div>

          <div style={{ ...body, marginBottom: 14 }}>
            (7) 충당부채의 사용 <span style={memo}>(제거)</span> : 충당부채는{" "}
            <K>최초 인식과 관련 있는 지출에만 사용</K>
          </div>

          <div style={{ ...body, marginBottom: 14 }}>
            <span style={{ ...memo, marginRight: 6 }}>But</span>
            (8) <K>미래의 예상 영업손실</K> : 미래의 예상영업손실은 부채의 정의에 부합하지 아니하므로
            충당부채로 <K>인식하지 아니함</K>
          </div>

          <div style={{ ...body, marginBottom: 4 }}>
            (9) <VK>손실부담계약</VK> : 당사자 간에 권리와 의무를 발생시키는 계약이 있는 상황에서 계약으로
            인하여 부담한 의무가 주장할 권리보다 더 큰 경우에는 현재의무가 존재하므로{" "}
            회피불가능한 원가인 예상손실을 <K>충당부채로 인식</K>
          </div>
          <div style={arrow}>
            ⇒ 확정매입계약에서 매입가격이 순실현가치를 초과하는 경우와 확정판매계약에서 판매가격이
            현행원가에 미달하는 경우
          </div>
          <div style={arrow}>
            ⇒ 충당부채 인식할 회피불가능한 원가는 계약을 이행하기 위하여 소요되는 원가와 계약을 이행하지
            못하였을 때 지급하여야 할 보상금 또는 위약금 중 작은 금액임{" "}
            <span style={memo}>← 인식액의 한도</span>
          </div>
          <div style={arrow}>
            {step("유의")}⇒ 손실부담계약을 이행하기 위하여 사용하는{" "}
            <K>자산에서 손상차손이 발생하는 경우 당해 손상차손을 먼저 고려</K>한 후 충당부채를 인식
          </div>

          <div style={{ ...body, marginTop: 14, marginBottom: 12 }}>
            (10) 구조조정 {st(2)} : 충당부채의 인식기준을 충족하면 구조조정손실충당부채의 인식이 가능
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 6 }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 130 }}>정당한 기대<br />발생요건</th>
                <th style={th}>인식시기</th>
                <th style={th}>인식금액</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ ...tdL, textAlign: "center", color: CONNECTOR_COLOR }}>#1요건</td>
                <td style={td}>공식적이며 구체적인 <K>계획의 존재</K></td>
                <td style={td}>
                  구조조정과 관련하여 <K>필수적으로 발생하는 지출</K>{" "}
                  <span style={memo}>: 직접관련금액만</span>
                </td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center", color: CONNECTOR_COLOR }}>#2요건</td>
                <td style={td}>계획의 이행이나 주요내용의 <K>공표</K></td>
                <td style={td}>기업의 계속적인 활동과 관련 없는 지출</td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...memo, marginBottom: 14 }}>⇒ #1요건과 #2요건을 모두 충족해야 함</div>

          <div style={arrow}>
            ⇒ 구조조정 손실충당부채에서 포함되는 지출 : 구조조정 대상 종업원 해고급여, 확정계약
            미이행에 따른 예상손실, 구조조정관련 필수적 컨설팅비용 등
          </div>
          <div style={arrow}>
            ⇒ 구조조정 손실충당부채에서 제외되는 지출{" "}
            <span style={memo}>(비필수적 지출)</span> : 계속 근무하는 종업원에 대한 교육훈련과
            재배치비용, 마케팅비용, 새로운 제도와 물류체제의 구축에 대한 투자비용, 구조조정 완료시까지
            예상영업손실, 구조조정과 관련하여 예상되는 자산처분이익 등
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-provision" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaEmployeeBenefitContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const arrow = { ...body, marginBottom: 4, paddingLeft: 16, textIndent: -16 };
  const step = (t) => (
    <span
      style={{
        color: CONNECTOR_COLOR, fontFamily: mono, fontSize: 10.5,
        border: `1px solid ${CONNECTOR_COLOR}`, borderRadius: 3,
        padding: "1px 5px", marginRight: 6, whiteSpace: "nowrap",
      }}
    >
      {t}
    </span>
  );
  const st = (n) => (
    <span style={{ color: CRITICAL_COLOR, fontSize: 11, marginRight: 4 }}>{"★".repeat(n)}</span>
  );
  const sumRow = { ...body, fontFamily: mono, fontSize: 12, marginBottom: 1 };
  const sumTot = {
    ...sumRow, color: "#EDE7D9", fontWeight: 700,
    borderTop: "1px solid #4A5058", paddingTop: 4, marginTop: 4,
  };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.10 충당부채와 종업원급여" title="종업원급여" />

        {/* 1. 종업원급여의 종류 */}
        <ContentBox accent={ACCENT} label="1. 종업원급여의 종류">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 105 }}>지급의 원인</th>
                <th style={th} colSpan={2}>지급의 시기</th>
                <th style={th}>급여종류</th>
                <th style={th}>사 례</th>
                <th style={{ ...th, width: 80 }}>지급시점</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td rowSpan={3} style={{ ...tdL, textAlign: "center" }}>근로에 대한 대가</td>
                <td rowSpan={2} style={{ ...tdL, textAlign: "center" }}>근속중 지급</td>
                <td style={{ ...td, textAlign: "center" }}>12개월이내</td>
                <td style={td}>단기종업원급여</td>
                <td style={td}>임금, 유급휴가, 이익분배금과 상여금 등</td>
                <td style={{ ...td, textAlign: "center", color: CONNECTOR_COLOR }}>즉시지급</td>
              </tr>
              <tr>
                <td style={{ ...td, textAlign: "center" }}>12개월이후</td>
                <td style={td}>장기종업원급여</td>
                <td style={td}>
                  장기근속휴가, 안식년휴가 등, 주식기준보상
                </td>
                <td style={{ ...td, textAlign: "center", color: CONNECTOR_COLOR }}>추후지급</td>
              </tr>
              <tr>
                <td colSpan={2} style={{ ...td, textAlign: "center" }}>
                  <span style={memo}>(자발적)</span> 퇴직시 지급
                </td>
                <td style={td}>{st(2)}퇴직급여</td>
                <td style={td}>퇴직연금과 퇴직일시금 등</td>
                <td style={{ ...td, textAlign: "center", color: CONNECTOR_COLOR }}>추후지급</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>해고에 대한 대가</td>
                <td colSpan={2} style={{ ...td, textAlign: "center" }}>
                  <span style={memo}>(비자발적)</span> 해고시 지급
                </td>
                <td style={td}>해고급여</td>
                <td style={td}>퇴직위로금과 명예퇴직급여 등</td>
                <td style={{ ...td, textAlign: "center", color: CONNECTOR_COLOR }}>즉시지급</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 2. 단기종업원급여 */}
        <ContentBox accent={ACCENT} label="2. 단기종업원급여">
          <div style={{ ...body, marginBottom: 6 }}>
            (1) 단기종업원급여의 정의 : 종업원이 관련 근무용역을 제공한{" "}
            회계기간의 말부터 12개월 이내에 결제될 종업원급여
          </div>
          <div style={{ ...body, marginBottom: 16 }}>
            (2) 인식방법 : 종업원이 근무용역을 제공한 회계기간에 대응하여 비용으로 인식하며, 이미
            지급한 금액을 차감한 후 부채(미지급비용)로 인식한다. 이미 지급한 금액이 해당 급여의
            할인되지 않은 금액보다 많은 경우에는 그 초과액 때문에 미래 지급액이 감소하거나 현금이 환급되는
            만큼을 자산(선급비용)으로 인식
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>(3) 유급휴가제도</div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 4 }}>
            ① 누적유급휴가 : 미래 유급휴가 권리를 증가시키는{" "}
            근무용역을 제공하는 때에 보상비용과 관련 부채(<K>사용예상일수</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup> × 보상원가)를 인식
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 6 }}>
            ② 비누적유급휴가 : 유급휴가가 실제로 사용되어 보상을 하는 경우에 비용인식
          </div>
          <div style={{ ...memo, marginBottom: 16 }}>＊1 사용예상일수 : not 사용가능일수 전부</div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>
            (4) 종업원에 대한 이익분배와 상여금
          </div>
          <div style={body}>
            이익분배제도 및 상여금제도에 따라 기업이 지급하는 금액은 종업원이 제공하는 근무용역에서
            발생하는 것이며 주주와의 거래에서 발생하는 것이 아니므로, 관련된 원가는{" "}
            <K>이익분배가 아니라 당기 비용으로 인식</K>
          </div>
        </ContentBox>

        {/* 3. 기타장기종업원급여 */}
        <ContentBox accent={ACCENT} label="3. 기타장기종업원급여">
          <div style={{ ...body, marginBottom: 6 }}>
            (1) 장기종업원급여의 정의 : 종업원이 관련 근무용역을 제공한{" "}
            회계기간의 말부터 12개월 이후에 결제될 종업원급여
          </div>
          <div style={{ ...body, marginBottom: 6 }}>
            (2) 인식방법 : 종업원이 근무용역을 제공한 회계기간에 대응하여{" "}
            향후 지급할 급여의 현재가치를 비용으로 인식
          </div>
          <div style={arrow}>
            ⇒ 일반적으로 기타장기종업원급여를 측정할 때 나타나는 불확실성은 퇴직급여를 측정할 때 나타나는
            불확실성에 비하여 크지 않다. 따라서 <K>확정급여형 퇴직급여에 대한 회계처리와는 달리</K>{" "}
            <K>재측정요소를 기타포괄손익으로 인식하지 않음</K>
          </div>
        </ContentBox>

        {/* 4. 해고급여 */}
        <ContentBox accent={ACCENT} label="4. 해고급여">
          <div style={{ ...body, marginBottom: 6 }}>
            (1) 해고급여의 정의 : 통상적인 퇴직시점 이전에 종업원을 해고하거나 기업이 종업원에게 자발적
            명예퇴직을 제안하면서 지급하는 종업원급여
          </div>
          <div style={body}>
            (2) 인식방법 : 해고급여는 기업에 미래경제적효익을 유입시키지 않기 때문에{" "}
            즉시 비용으로 인식함
          </div>
        </ContentBox>

        {/* 5. 퇴직급여 */}
        <ContentBox accent={ACCENT} label="5. 퇴직급여">
          <div style={{ ...body, marginBottom: 4 }}>
            (1) 퇴직급여의 정의 : 종업원의 <K>근로에 대한 대가</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup>로 당해 종업원의 퇴직 이후에
            지급하는 급여(보상)
          </div>
          <div style={{ ...memo, marginBottom: 10 }}>＊1 근로에 대한 대가 : not 해고에 대한 대가</div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>[퇴직급여제도]</div>
          <div style={{ overflowX: "auto", marginBottom: 18 }}>
            <svg viewBox="0 0 760 250" style={{ width: 760, minWidth: 760, height: 250 }}>
              <defs>
                <marker id="fa-eb-ar" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
                  <path d="M0,0 L9,4.5 L0,9 Z" fill={BLUE_COLOR} />
                </marker>
              </defs>
              {/* 확정기여형 영역 */}
              <rect x="30" y="26" width="400" height="104" fill="none" stroke={BLUE_COLOR} strokeWidth="2" rx="6" />
              <text x="230" y="18" fill={CONNECTOR_COLOR} fontSize="11.5" textAnchor="middle">확정기여형</text>
              {/* 확정급여형 영역 */}
              <rect x="336" y="26" width="392" height="104" fill="none" stroke="#4E9E7A" strokeWidth="2" rx="6" />
              <text x="560" y="18" fill={CONNECTOR_COLOR} fontSize="11.5" textAnchor="middle">확정급여형</text>

              <rect x="46" y="60" width="96" height="40" fill="#2A3038" stroke="#4A5058" rx="4" />
              <text x="94" y="85" fill="#EDE7D9" fontSize="12.5" textAnchor="middle">고 용 주</text>

              <rect x="352" y="60" width="96" height="40" fill="#2A3038" stroke="#4A5058" rx="4" />
              <text x="400" y="85" fill="#EDE7D9" fontSize="12.5" textAnchor="middle">금융기관</text>
              <text x="400" y="52" fill={CONNECTOR_COLOR} fontSize="10.5" textAnchor="middle">보관 &amp; 운용</text>

              <rect x="632" y="60" width="96" height="40" fill="#2A3038" stroke="#4A5058" rx="4" />
              <text x="680" y="85" fill="#EDE7D9" fontSize="12.5" textAnchor="middle">종 업 원</text>

              <text x="247" y="68" fill="#C7C2B4" fontSize="10.5" textAnchor="middle">근속기간중 Contribution</text>
              <line x1="152" y1="80" x2="342" y2="80" stroke={BLUE_COLOR} strokeWidth="1.6" markerEnd="url(#fa-eb-ar)" />
              <text x="247" y="97" fill="#C7C2B4" fontSize="10.5" textAnchor="middle">기여(불입)</text>

              <text x="540" y="68" fill="#C7C2B4" fontSize="10.5" textAnchor="middle">퇴직시 Benefit</text>
              <line x1="458" y1="80" x2="622" y2="80" stroke={BLUE_COLOR} strokeWidth="1.6" markerEnd="url(#fa-eb-ar)" />
              <text x="540" y="97" fill="#C7C2B4" fontSize="10.5" textAnchor="middle">급여(지급)</text>

              {/* 하단 대응표 */}
              <text x="14" y="176" fill="#C7C2B4" fontSize="11">(추가의무 없음)</text>
              <ellipse cx="220" cy="171" rx="66" ry="19" fill="#2A3038" stroke="#4A5058" />
              <text x="220" y="176" fill="#EDE7D9" fontSize="12" textAnchor="middle">확정기여형</text>
              <ellipse cx="380" cy="171" rx="48" ry="19" fill="#2A3038" stroke="#4A5058" />
              <text x="380" y="176" fill="#EDE7D9" fontSize="12" textAnchor="middle">확정</text>
              <ellipse cx="620" cy="171" rx="58" ry="19" fill="#2A3038" stroke="#4A5058" />
              <text x="620" y="176" fill="#EDE7D9" fontSize="12" textAnchor="middle">변동가능</text>
              <line x1="286" y1="171" x2="332" y2="171" stroke="#4A5058" />
              <line x1="428" y1="171" x2="562" y2="171" stroke="#4A5058" />

              <text x="14" y="226" fill="#C7C2B4" fontSize="11">(추가의무 존재)</text>
              <ellipse cx="220" cy="221" rx="66" ry="19" fill="#2A3038" stroke="#4A5058" />
              <text x="220" y="226" fill="#EDE7D9" fontSize="12" textAnchor="middle">확정급여형</text>
              <ellipse cx="380" cy="221" rx="48" ry="19" fill="#2A3038" stroke="#4A5058" />
              <text x="380" y="226" fill="#EDE7D9" fontSize="11" textAnchor="middle">변동가능</text>
              <ellipse cx="620" cy="221" rx="58" ry="19" fill="#2A3038" stroke="#4A5058" />
              <text x="620" y="226" fill="#EDE7D9" fontSize="12" textAnchor="middle">확정</text>
              <line x1="286" y1="221" x2="332" y2="221" stroke="#4A5058" />
              <line x1="428" y1="221" x2="562" y2="221" stroke="#4A5058" />
            </svg>
          </div>

          <div style={{ ...body, marginBottom: 6 }}>
            (2) <K>확정기여형</K> 퇴직급여제도 : 기업이 별개의 실체인 기금에 고정 기여금을 납부하고,
            기금의 책임하에 종업원에게 퇴직급여를 지급하는 제도로{" "}
            <K>보험수리적위험과 투자위험의 부담자가 종업원임</K>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 18 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 100, textAlign: "center" }}>기 여 시</td>
                <td style={td}>(차) 퇴직급여(비용인식) ×××</td>
                <td style={td}>(대) 현　금 ×××</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>결 산 일</td>
                <td colSpan={2} style={{ ...td, textAlign: "center" }}>회계처리 없음</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>지 급 시</td>
                <td colSpan={2} style={{ ...td, textAlign: "center" }}>회계처리 없음</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, marginBottom: 6 }}>
            (3) <K>확정급여형</K> 퇴직급여제도 : 확정기여제도 이외의 모든 퇴직급여제도로{" "}
            <K>보험수리적위험과 투자위험의 부담자가 기업임</K>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 100, textAlign: "center" }}>기 여 시</td>
                <td style={td}>(차) 사외적립자산 ×××</td>
                <td style={td}>(대) 현　금 ×××</td>
              </tr>
              <tr>
                <td rowSpan={2} style={{ ...tdL, textAlign: "center" }}>결 산 일</td>
                <td style={td}>(차) 퇴직급여(비용인식) ×××</td>
                <td style={td}>(대) 확정급여채무 ×××</td>
              </tr>
              <tr>
                <td style={td}>(차) 사외적립자산 ×××</td>
                <td style={td}>(대) 퇴직급여(비용차감) ×××</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>지 급 시</td>
                <td style={td}>(차) 확정급여채무 ×××</td>
                <td style={td}>(대) 사외적립자산 ×××</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 6. 확정급여형 퇴직급여제도 (DB형) */}
        <ContentBox
          accent={ACCENT}
          label={<>6. 확정급여형 퇴직급여제도 <span style={memo}>(DB형)</span></>}
        >
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>포괄손익계산서</div>
          <div style={{ marginBottom: 14, paddingLeft: 8 }}>
            <div style={sumRow}>당기<K>근</K>무원가 + 확정급여채무에 대한 <K>이</K>자원가</div>
            <div style={sumRow}>− 사외적립자산에 대한 이자<K>수</K>익</div>
            <div style={sumRow}>± <K>과</K>거근무원가와 제도<K>정</K>산으로 인한 손익</div>
            <div style={sumTot}>= 당기손익으로 인식할 (순)퇴직급여</div>
          </div>
          <div style={{ marginBottom: 18, paddingLeft: 8 }}>
            <div style={sumRow}>확정급여채무의 <K>재측정요소</K></div>
            <div style={sumRow}>± 사외적립자산의 <K>재측정요소</K></div>
            <div style={sumRow}>± 자산인식상한효과의 <K>재측정요소</K></div>
            <div style={sumTot}>= 기타포괄손익으로 인식할 (순)퇴직급여</div>
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            재무상태표 (과소적립시) <span style={memo}>— 기말 잔액</span>
          </div>
          <div style={{ marginBottom: 14, paddingLeft: 8 }}>
            <div style={sumRow}>
              보고기간 말 현재 확정급여채무의 현재가치 <span style={memo}>: 부채 항목</span>
            </div>
            <div style={sumRow}>
              − 보고기간 말 현재 사외적립자산의 공정가치 <span style={memo}>: 부채차감</span>
            </div>
            <div style={sumTot}>= 재무상태표에 인식할 순확정급여부채</div>
          </div>
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>재무상태표 (과다적립시)</div>
          <div style={{ marginBottom: 18, paddingLeft: 8 }}>
            <div style={sumRow}>보고기간 말 현재 사외적립자산의 공정가치</div>
            <div style={sumRow}>− 보고기간 말 현재 확정급여채무의 현재가치</div>
            <div style={sumRow}>− 보고기간 말 현재 자산인식상한효과</div>
            <div style={sumTot}>= 재무상태표에 인식할 순확정급여자산</div>
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            (1) 확정급여채무로 인한 퇴직급여의 증가 <span style={memo}>: 퇴직금 추계액</span>
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 4 }}>
            {step("계산")}① 이자원가효과 : 확정급여채무의 <VK>가중평균</VK> 장부금액 ×{" "}
            <K>기초할인율</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup>
          </div>
          <div style={{ ...arrow, marginBottom: 10 }}>
            ⇒ 급여의 지급, 과거근무원가나 제도의 정산이 기중에 발생하는 경우 가중평균 확정급여채무액을
            계산하여 이자비용을 계산해야 하며, 재무범주의 손익으로 분류함
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 10 }}>
            ② 근무원가효과 : 당 회계기간에 종업원의 용역제공에 따른 근무에 대한 보상원가로{" "}
            영업범주의 손익으로 분류함
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 4 }}>
            {step("계산")}③ 재측정손익효과 : 종업원의 이직률, 조기퇴직률, 사망률, 임금상승률, 급여 또는
            의료원가가 실제로는 당초 예상보다 높거나 낮은 경우, 혹은 이에 대한 추정치 변경 및 현재가치
            할인율의 변경에 따른 확정급여채무의 <K>예측치 못한 증감 효과</K>인 보험수리적손익 → 당기손익에
            반영하지 않고, <K>기타포괄손익</K>으로 인식
          </div>
          <div style={arrow}>
            ⇒ 보고기간 말 퇴직금추계액인 확정급여채무는 <K>예측단위적립방식</K>에 의해서 추정함. 반면에,
            일반기업회계기준에서는 보고기간 말에 종업원이 퇴사한다고 가정할 때 지급할 것으로 예상하는
            금액인 즉시청산방식에 의해서 추정함
          </div>
          <div style={{ ...arrow, marginBottom: 8 }}>
            ⇒ 기말의 확정급여채무를 할인하기 위해 사용하는 할인율은{" "}
            보고기간 말 현재 우량회사채의 시장수익률을 참조하여 결정함. 회사채에 대해 거래층이
            두터운 시장이 없는 경우에는 보고기간 말 현재 국공채의 시장수익률을 사용함
          </div>
          <div style={{ ...memo, marginBottom: 16 }}>＊1 기초할인율 : not 기말 R</div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            [확정급여채무의 회계처리] <span style={memo}>: 증가 3개 + 감소 1개</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 100, textAlign: "center" }}>급여지급시</td>
                <td style={td}>(차) 확정급여채무 ×××</td>
                <td style={td}>(대) 사외적립자산 ×××</td>
              </tr>
              <tr>
                <td rowSpan={3} style={{ ...tdL, textAlign: "center" }}>보고기간 말</td>
                <td style={td}>(차) 이자비용(재무범주) ×××</td>
                <td style={td}>(대) 확정급여채무 ×××</td>
              </tr>
              <tr>
                <td style={td}>(차) 퇴직급여(영업범주) ×××</td>
                <td style={td}>(대) 확정급여채무 ×××</td>
              </tr>
              <tr>
                <td style={td}>(차) 재측정손익 ×××</td>
                <td style={td}>(대) 확정급여채무 ×××</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 7. 사외적립자산 · 재측정손익의 후속처리 */}
        <ContentBox accent={ACCENT} label="7. 사외적립자산과 재측정손익의 후속회계처리">
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>
            (2) 사외적립자산으로 인한 퇴직급여의 감소 <span style={memo}>: 연금운용자산 금액</span>
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 4 }}>
            {step("계산")}① 이자수익효과 : 사외적립자산의 <VK>가중평균</VK> 장부금액 ×{" "}
            <K>기초할인율</K>
          </div>
          <div style={{ ...arrow, marginBottom: 10 }}>
            ⇒ 급여의 지급이나 적립의 납입, 제도의 정산이 기중에 발생하는 경우 가중평균 사외적립자산액을
            계산하여 이자수익을 계산해야 하며, 확정급여채무의 이자비용과 상계하여{" "}
            재무범주의 손익으로 분류함
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 16 }}>
            {step("계산")}② 재측정손익효과 : 사외적립자산의{" "}
            <K>실제수익과 이자수익의 차이</K>로 당기손익에 반영하지 않고,{" "}
            <K>기타포괄손익으로 인식</K>
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            [사외적립자산의 회계처리] <span style={memo}>: 증가 3개 + 감소 1개</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 18 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 100, textAlign: "center" }}>기여금불입</td>
                <td style={td}>(차) 사외적립자산 ×××</td>
                <td style={td}>(대) 현　금 ×××</td>
              </tr>
              <tr>
                <td style={{ ...tdL, textAlign: "center" }}>급여지급시</td>
                <td style={td}>(차) 확정급여채무 ×××</td>
                <td style={td}>(대) 사외적립자산 ×××</td>
              </tr>
              <tr>
                <td rowSpan={2} style={{ ...tdL, textAlign: "center" }}>보고기간 말</td>
                <td style={td}>(차) 사외적립자산 ×××</td>
                <td style={td}>(대) 이자수익(재무범주) ×××</td>
              </tr>
              <tr>
                <td style={td}>(차) 사외적립자산 ×××</td>
                <td style={td}>(대) 재측정손익 ×××</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>
            (3) 재측정손익의 후속회계처리 방법
          </div>
          <div style={{ ...body, marginBottom: 14 }}>
            재측정손익을 발생한 기간에 즉시 기타포괄손익으로 인식하여 포괄손익계산서에 인식하며,
            기타포괄손익으로 인식한 재측정손익의 누계액은{" "}
            <K>후속기간에 당기손익으로 재분류하지 아니하며,</K> 자본 내의 다른 항목(이익잉여금 등)으로{" "}
            대체가능
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>[재측정손익의 회계처리]</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 110, textAlign: "center" }}>향후대체가능</td>
                <td style={td}>(차) 재측정손익누계액 ×××</td>
                <td style={td}>(대) 미처분이익잉여금 ×××</td>
              </tr>
            </tbody>
          </table>
        </ContentBox>

        {/* 암기할 틀 — 확정급여제도의 흐름 */}
        <FrameBox accent={ACCENT} label="암기할 틀 — 확정급여제도의 흐름">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 700, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: 120 }} rowSpan={2}>구 분</th>
                  <th style={th} rowSpan={2}>기 초</th>
                  <th style={th} rowSpan={2}>기여금<br />납부</th>
                  <th style={th} rowSpan={2}>급여<br />지급</th>
                  <th style={th} colSpan={2}>당기손익</th>
                  <th style={{ ...th, color: BLUE_COLOR }} rowSpan={2}>
                    기타포괄
                    <br />
                    재측정손익
                  </th>
                  <th style={th} rowSpan={2}>기 말</th>
                </tr>
                <tr>
                  <th style={th}>이자 + 수익</th>
                  <th style={th}>근무</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdL}>확정급여채무</td>
                  <td style={{ ...td, textAlign: "center" }}>(×××)</td>
                  <td style={{ ...td, textAlign: "center" }}>−</td>
                  <td style={{ ...td, textAlign: "center" }}><K>×××</K></td>
                  <td style={{ ...td, textAlign: "center" }}><K>(×××)</K></td>
                  <td style={{ ...td, textAlign: "center" }}><K>(×××)</K></td>
                  <td style={{ ...td, textAlign: "center", color: BLUE_COLOR }}><K>(×××)</K></td>
                  <td style={{ ...td, textAlign: "center" }}>(×××)</td>
                </tr>
                <tr>
                  <td style={tdL}>사외적립자산</td>
                  <td style={{ ...td, textAlign: "center" }}>×××</td>
                  <td style={{ ...td, textAlign: "center" }}><K>×××</K></td>
                  <td style={{ ...td, textAlign: "center" }}><K>(×××)</K></td>
                  <td style={{ ...td, textAlign: "center" }}><K>×××</K></td>
                  <td style={{ ...td, textAlign: "center" }}>−</td>
                  <td style={{ ...td, textAlign: "center", color: BLUE_COLOR }}><K>×××</K></td>
                  <td style={{ ...td, textAlign: "center" }}>×××</td>
                </tr>
                <tr>
                  <td style={{ ...tdL, color: "#EDE7D9" }}>= 순확정급여부채</td>
                  <td style={{ ...td, textAlign: "center" }}>(×××)</td>
                  <td style={{ ...td, textAlign: "center" }}>×××</td>
                  <td style={{ ...td, textAlign: "center" }}>−</td>
                  <td style={{ ...td, textAlign: "center" }}>(×××)</td>
                  <td style={{ ...td, textAlign: "center" }}>×××</td>
                  <td style={{ ...td, textAlign: "center", color: BLUE_COLOR }}>(×××)</td>
                  <td style={{ ...td, textAlign: "center" }}>(×××)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ ...memo, marginTop: 10 }}>
            ⇒ 기타포괄 재측정손익 열은 역산함 (기초 · 기여금 · 급여 · 당기손익을 채운 뒤 기말과
            맞춘다)
          </div>
        </FrameBox>

        {/* 8. 특수항목 */}
        <ContentBox accent={ACCENT} label="8. 확정급여형 퇴직급여제도의 특수항목">
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>
            {step("if")}(1) 과거근무원가
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 4 }}>
            ① 퇴직급여제도를 당기에 새로 도입하거나 변경함에 따라 종업원의{" "}
            과거기간 근무용역에 대한 확정급여채무의 현재가치가 변동하는 경우 그 변동액
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 6 }}>
            ② 관련 채무를 인식하고, 즉시 <K>당기손익으로 인식</K>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>1</sup>
          </div>
          <div style={{ ...memo, marginBottom: 12 }}>＊1 당기손익으로 인식 : not 전기손익, OCI 손익</div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>[과거근무원가 인식방법]</div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 20 }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 130, textAlign: "center" }}>과거근무원가발생</td>
                <td style={td}>(차) 퇴직급여(즉시비용) ×××</td>
                <td style={td}>(대) 확정급여채무 ×××</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>
            {step("if")}(2) 제도의 정산 <span style={memo}>(순확정급여부채의 제거)</span>
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 4 }}>
            ① 확정급여제도에 따라 발생한 급여의 일부나 전부에 대한 법적의무나 의제의무를{" "}
            더 이상 부담하지 않기로 하는 거래
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 6 }}>
            ② 정산으로 인한 효과는 정산일에 즉시 당기손익으로 인식
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>2</sup>
          </div>
          <div style={{ ...memo, marginBottom: 10 }}>＊2 즉시 당기손익으로 인식 : not OCI 손익</div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 6 }}>
            ③ 예를 들어, 20×2년 초에 확정급여채무와 사외적립자산이 각각 ₩5,000,000과 ₩3,800,000인
            상태에서 현금 ₩1,300,000을 지급하고 제도를 정산하는 경우의 회계처리는 아래와 같다.
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 20 }}>
            <tbody>
              <tr>
                <td rowSpan={2} style={{ ...tdL, width: 100, textAlign: "center" }}>정 산 일</td>
                <td style={td}>(차) 확정급여채무 5,000,000 ①</td>
                <td style={td}>(대) 사외적립자산 3,800,000 ②</td>
              </tr>
              <tr>
                <td style={td}>
                  　　 퇴직급여(상환손실) 100,000 ④
                </td>
                <td style={td}>　　 현　금 1,300,000 ③</td>
              </tr>
            </tbody>
          </table>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 4 }}>
            {step("중요암")}(3) 순확정급여자산 <span style={memo}>: 초과적립시</span>
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 4 }}>
            ① 순확정급여부채가 부(−)의 금액이 되는 경우 재무상태표에{" "}
            순확정급여자산으로 인식
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 4 }}>
            ② 순확정급여자산은 제도로부터의 환급이나 제도에 대한 미래기여금절감의 형태로 이용가능한{" "}
            경제적효익의 현재가치를 한도로 인식
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 6 }}>
            ③ <K>자산인식상한을 초과하는 순확정급여자산에 대한 평가손실과 환입은</K> 재측정요소로 보아{" "}
            <VK>기타포괄손익으로 인식</VK>
            <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>3</sup>
          </div>
          <div style={{ ...memo, marginBottom: 14 }}>
            ＊3 초과적립액의 일부가 회수불가능한 경우
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            [순확정급여자산의 자산인식상한관련 회계처리]
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ ...tdL, width: 100, textAlign: "center" }}>보고기간 말</td>
                <td style={td}>
                  (차) 재측정손실
                  <sup style={{ color: CRITICAL_COLOR, fontSize: 9 }}>4</sup> ×××
                </td>
                <td style={td}>
                  (대) 자산인식상한효과(손실충당금)
                  <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>5</sup> ×××
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...memo, marginTop: 10, lineHeight: 1.8 }}>
            ＊4 재측정손실 : not NI 손실
            <br />
            ＊5 순확정급여자산의 자산인식한도 초과분 — 자산차감 항목
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-employee-benefit" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.13 투자목적 금융자산
=================================================== */

function FaFinRecognitionContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5, textAlign: "center", verticalAlign: "middle" };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const arrow = { ...body, marginBottom: 6, paddingLeft: 16, textIndent: -16 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.13 투자목적 금융자산" title="금융상품의 인식" />

        {/* 1. 금융자산의 계정분류 */}
        <ContentBox accent={ACCENT} label="1. 금융자산의 계정분류">
          <div style={{ overflowX: "auto", marginBottom: 14 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구분</th>
                  <th style={th}>계약상 현금흐름</th>
                  <th style={th}>사업모형</th>
                  <th style={th}>금융자산의 계정분류</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdL} rowSpan={4}>채무상품</td>
                  <td style={{ ...td, verticalAlign: "middle" }} rowSpan={3}>
                    원금과 이자만으로
                    <br />
                    구성된 현금흐름
                  </td>
                  <td style={td}>현금흐름 수취목적</td>
                  <td style={td}>상각후원가 측정 금융자산</td>
                </tr>
                <tr>
                  <td style={td}>현금흐름 수취와 매도목적</td>
                  <td style={td}>기타포괄손익-공정가치 측정 금융자산</td>
                </tr>
                <tr>
                  <td style={td}>매도등 기타의 목적</td>
                  <td style={td}>당기손익-공정가치 측정 금융자산</td>
                </tr>
                <tr>
                  <td style={td}>원리금 이외로 구성</td>
                  <td style={td}>매도등 기타의 목적</td>
                  <td style={td}>당기손익-공정가치 측정 금융자산</td>
                </tr>
                <tr>
                  <td style={tdL}>지분상품</td>
                  <td style={td}>원리금 이외로 구성</td>
                  <td style={td}>매도등 기타의 목적</td>
                  <td style={td}>당기손익-공정가치 측정 금융자산</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={arrow}>
            ⇒ 계약상 현금흐름의 특성에서 <K>기본대여계약과 관련 없는</K> 계약상 현금흐름의{" "}
            <K>위험이나 변동성에 노출시키는 계약조건</K>은{" "}
            <K>원리금 지급만으로 구성되는 계약상 현금흐름으로 볼 수 없음</K> (예 전환가능채권,
            스왑계약채권, 선도계약채권) : <span style={memo}>채무상품이다 ⇎ 원리금만으로 구성된다</span>
          </div>
          <div style={arrow}>
            ⇒ 사업모형이 계약상 현금흐름을 <K>수취하기 위해</K> 금융자산을 보유하는 것이더라도
            금융상품을 만기까지 보유할 필요는 없으며, <K>부수적으로 매도할 수 있</K>음
          </div>
          <div style={arrow}>
            ⇒ 사업모형이 <K>매도등 기타의 목적</K>인 경우에도 <K>부수적으로</K> 계약상현금흐름을{" "}
            <K>수취</K>할 수 있음
          </div>
        </ContentBox>

        {/* 2. 금융자산의 계정분류 요약 */}
        <ContentBox accent={ACCENT} label="2. 금융자산의 계정분류 요약">
          <div style={{ overflowX: "auto", marginBottom: 14 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>금융자산의 종류</th>
                  <th style={th}>관련 상황</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdL} rowSpan={3}>채무상품</td>
                  <td style={td}>상각후원가 측정 금융자산</td>
                  <td style={td}>원리금만을 수취할 목적으로 취득한 경우</td>
                </tr>
                <tr>
                  <td style={td}>기타포괄손익-공정가치 측정 금융자산</td>
                  <td style={td}>원리금만을 수취하면서 매도할 목적으로 취득한 경우</td>
                </tr>
                <tr>
                  <td style={td}>당기손익-공정가치 측정 금융자산</td>
                  <td style={td}>매도 등 목적으로 취득한 경우 또는 선택한 경우</td>
                </tr>
                <tr>
                  <td style={tdL} rowSpan={2}>지분상품</td>
                  <td style={td}>당기손익-공정가치 측정 금융자산</td>
                  <td style={td}>매도 등 목적으로 취득한 경우</td>
                </tr>
                <tr>
                  <td style={td}>기타포괄손익-공정가치 측정 금융자산</td>
                  <td style={td}>최초인식시점에 기타포괄손익인식을 선택한 경우</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={arrow}>
            ⇒ <Ex>말문제</Ex>
            <K>채무상품의 당기손익인식 지정</K> : 인식이나 측정상의 회계불일치를 제거할 목적으로
            채무상품은 최초시점에 공정가치 변동손익을 당기손익으로 인식하는 것이 선택가능하며,{" "}
            <K>향후 취소 불가능</K>
          </div>
          <div style={arrow}>
            ⇒ <Ex>말문제</Ex>
            <K>지분상품의</K> <VK>기타포괄손익인식 지정</VK> : 지분상품을 단기매매목적으로 취득한 것이
            아니며, 사업결합에서 취득자가 인식하는 조건부 대가가 아닌 경우에는 최초시점에 공정가치
            변동손익을 기타포괄손익으로 인식하는 것이 선택가능하며, <K>향후 취소 불가능</K>
          </div>
          <div style={arrow}>
            ⇒ <K>단기매매항목</K>으로 분류되는 금융자산 : ① 주로 단기간 내에 매각하거나 ②
            최초인식시점에 최근의 실제 운용형태가 단기적 이익획득 목적이라는 증거가 있거나 ③{" "}
            <K>위험회피목적이 아닌 파생상품의 경우</K>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-fin-recognition" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaFinMeasurementContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5, textAlign: "center", verticalAlign: "middle" };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const arrow = { ...body, marginBottom: 6, paddingLeft: 16, textIndent: -16 };

  // 손글씨 도식의 화살표 — 빨강 ±NI, 파랑 ±OCI, 분홍 무인식
  const NONE_COLOR = "#C58BB0";
  const cell = { padding: "8px 6px", borderBottom: "1px solid #2A3038", color: "#C7C2B4", fontSize: 12, whiteSpace: "nowrap", textAlign: "center" };
  const head = { ...cell, color: CONNECTOR_COLOR, fontFamily: mono, fontSize: 11, borderBottom: `1px solid ${CONNECTOR_COLOR}` };
  const nameC = { ...cell, textAlign: "left", color: "#EDE7D9", fontWeight: 700, fontFamily: mono };
  const arr = (t, c) => (
    <td style={{ ...cell, color: c, fontFamily: mono, fontSize: 10.5, fontWeight: 700 }}>
      {t}
      <div style={{ fontSize: 13, lineHeight: 1 }}>→</div>
    </td>
  );
  const NI = arr("±NI", CRITICAL_COLOR);
  const OCI = arr("±OCI", BLUE_COLOR);
  const NO = arr("무인식", NONE_COLOR);
  const section = (t) => (
    <tr>
      <td colSpan={10} style={{ ...cell, textAlign: "left", color: CONNECTOR_COLOR, fontFamily: serif, fontWeight: 700, fontSize: 13, paddingTop: 16 }}>
        {t}
      </td>
    </tr>
  );
  const note = (t) => (
    <tr>
      <td colSpan={4} style={{ ...cell, borderBottom: "1px solid #2A3038" }} />
      <td colSpan={6} style={{ ...cell, textAlign: "left", color: CONNECTOR_COLOR, fontSize: 11.5 }}>└ {t}</td>
    </tr>
  );
  const row = (name, a, b, c, d, e, f) => (
    <tr>
      <td style={nameC}>{name}</td>
      <td style={cell}>구입가격+거래원가</td>
      {NI}
      <td style={cell}>{a}</td>
      {b}
      <td style={cell}>{c}</td>
      {d}
      <td style={cell}>{e}</td>
      {NI}
      <td style={cell}>처분가격−거래원가</td>
    </tr>
  );
  const heads = (arr5) => (
    <tr>
      <td style={head} />
      {arr5.map((h, i) => (
        <React.Fragment key={i}>
          {i > 0 && <td style={head} />}
          <td style={head}>{h}</td>
        </React.Fragment>
      ))}
    </tr>
  );
  const jeCell = { padding: "4px 10px", fontSize: 12.5, color: "#C7C2B4", fontFamily: mono, whiteSpace: "nowrap" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.13 투자목적 금융자산" title="금융자산의 최초인식과 후속측정" />

        {/* 1. 금융자산의 측정 방법 */}
        <ContentBox accent={ACCENT} label="1. 금융자산의 측정 방법">
          <div style={{ overflowX: "auto", marginBottom: 18 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 760 }}>
              <tbody>
                {section("채무상품")}
                {heads(["취득시지급액", "최초인식금액", "후속측정", "제거시측정", "제거시수령액"])}
                {row("FVPL자산", "공정가치 + −", NI, "공정가치", NI, "공정가치")}
                {row("FVOCI자산", "공정가치+거래원가", OCI, "공정가치", OCI, "공정가치")}
                {note(<>∓OCI손익 → ±NI손익 : 재분류조정 수행</>)}
                {row("AC자산", "공정가치+거래원가", NO, "상각후원가", NO, "상각후원가")}

                {section("지분상품")}
                {row("FVPL자산", "공정가치 + −", NI, "공정가치", NI, "공정가치")}
                {row("FVOCI자산", "공정가치+거래원가", OCI, "공정가치", OCI, "공정가치")}
                {note(<>∓기포누 → ±이익잉여금 : 직접대체 수행</>)}

                {section(
                  <>
                    재평가 유형자산{" "}
                    <span style={{ color: MNEMONIC_BG, fontFamily: "'Noto Sans KR', sans-serif", fontSize: 11.5, marginLeft: 8 }}>
                      지분상품 FVOCI자산과 다름에 유의
                    </span>
                  </>
                )}
                <tr>
                  <td style={head} />
                  <td style={head}>취득시지급액</td>
                  <td style={head} colSpan={3} />
                  <td style={head}>후속측정</td>
                  <td style={head} colSpan={3} />
                  <td style={head}>제거시수령액</td>
                </tr>
                <tr>
                  <td style={nameC}>토지</td>
                  <td style={cell}>구입가격+거래원가</td>
                  <td colSpan={3} style={{ ...cell, fontFamily: mono, fontSize: 10.5, fontWeight: 700 }}>
                    <span style={{ color: BLUE_COLOR }}>+OCI</span> / <span style={{ color: CRITICAL_COLOR }}>−NI</span>
                    <div style={{ fontSize: 13, lineHeight: 1, color: BLUE_COLOR }}>————→</div>
                  </td>
                  <td style={cell}>공정가치</td>
                  <td colSpan={3} style={{ ...cell, color: CRITICAL_COLOR, fontFamily: mono, fontSize: 10.5, fontWeight: 700 }}>
                    ±NI
                    <div style={{ fontSize: 13, lineHeight: 1 }}>————→</div>
                  </td>
                  <td style={cell}>처분가격−거래원가</td>
                </tr>
                {note(<>−기포누 → +이익잉여금 : 직접대체 수행</>)}
              </tbody>
            </table>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
            {[
              {
                t: "금융자산의 인식시",
                dr: [["②", "금융자산", false]],
                cr: [["현금(총)", "①", false], ["취득손익", "③", true]],
              },
              {
                t: "금융자산의 제거시",
                dr: [["③", "현금(순)", false]],
                cr: [["금융자산", "①", false], ["처분손익", "②", true]],
              },
            ].map((je) => (
              <div key={je.t} style={{ flex: "1 1 300px" }}>
                <div style={{ fontFamily: serif, fontSize: 13, fontWeight: 700, color: "#EDE7D9", textAlign: "center", paddingBottom: 6, borderBottom: "1px solid #3A4048" }}>
                  {je.t}
                </div>
                <div style={{ display: "flex" }}>
                  <div style={{ flex: 1, borderRight: "1px solid #3A4048", paddingTop: 6 }}>
                    {je.dr.map(([n, a], i) => (
                      <div key={i} style={jeCell}>
                        {n} {a} xxx
                      </div>
                    ))}
                  </div>
                  <div style={{ flex: 1, paddingTop: 6 }}>
                    {je.cr.map(([a, n, red], i) => (
                      <div key={i} style={{ ...jeCell, color: red ? CRITICAL_COLOR : jeCell.color }}>
                        {a} xxx {n}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ContentBox>

        {/* 2. 보유기간 중 배당과 이자의 인식 */}
        <ContentBox accent={ACCENT} label="2. 보유기간 중 배당과 이자의 인식">
          <div style={{ overflowX: "auto", marginBottom: 14 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구분</th>
                  <th style={th}>관련 상황</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdL} rowSpan={2}>
                    <div style={{ ...memo, fontWeight: 400 }}>시점</div>
                    지분상품
                  </td>
                  <td style={td}>현금배당</td>
                  <td style={td}>현금으로 수령하는 경우 배당선언일에 당기손익으로 인식</td>
                </tr>
                <tr>
                  <td style={td}>
                    <K>주식배당과 무상증자</K>
                  </td>
                  <td style={td}>
                    주식을 수령하는 경우 회계처리 없으며 <K>1주당 장부금액만 조정</K>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...tdL, textAlign: "left", borderTop: `2px solid ${MNEMONIC_BG}` }} colSpan={2}>
                    <div style={{ ...memo, fontWeight: 400 }}>기간</div>
                    채무상품에 대한 이자수익
                  </td>
                  <td style={{ ...td, borderTop: `2px solid ${MNEMONIC_BG}` }}>
                    취득 이후 기간부터 유효이자율법을 적용하여 당기손익으로 인식
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={arrow}>
            ⇒ 채무상품이 <K>당기손익-공정가치측정 금융자산으로 분류되는 경우</K>{" "}
            <VK>표시이자만을 이자수익으로 인식</VK>하고, 공정가치 평가를 수행함
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-fin-measurement" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaFinImpairmentContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const td = { ...frameTd, fontSize: 12.5, whiteSpace: "nowrap" };
  const tdL = { ...frameTdLabel, fontSize: 12.5, fontFamily: mono, verticalAlign: "middle" };
  const arrow = { ...body, marginBottom: 6, paddingLeft: 16, textIndent: -16 };
  const item = { ...body, marginBottom: 8, paddingLeft: 26, textIndent: -26 };
  const fn = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊{n}</sup>;
  const red = { color: CRITICAL_COLOR };
  const green = { color: MNEMONIC_BG, fontWeight: 700 };
  const sec = { ...frameTdLabel, fontSize: 12.5, color: CONNECTOR_COLOR, background: "#12181F", fontFamily: serif };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.13 투자목적 금융자산" title="금융자산의 손상" badge="중요" />

        {/* 1. 금융자산의 손상 (정리 도식) */}
        <ContentBox accent={ACCENT} label="1. 금융자산의 손상 정리">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 720 }}>
              <thead>
                <tr>
                  <th style={th} rowSpan={2}>구분</th>
                  <th style={th} rowSpan={2}>손상인식 여부</th>
                  <th style={th} rowSpan={2} colSpan={2}>손상인식 상황</th>
                  <th style={th} colSpan={2}>손상인식금액 (기대신용손실)</th>
                  <th style={th} rowSpan={2}>손상후 이자수익</th>
                </tr>
                <tr>
                  <th style={{ ...th, color: MNEMONIC_BG }}>신용손실</th>
                  <th style={{ ...th, color: MNEMONIC_BG }}>발생확률</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={sec} colSpan={7}>채무상품</td>
                </tr>
                <tr>
                  <td style={tdL}>FVPL자산</td>
                  <td style={td}>필요없음</td>
                  <td style={td} colSpan={5} />
                </tr>
                <tr>
                  <td style={tdL} rowSpan={3}>
                    FVOCI자산
                    <br />
                    AC자산
                  </td>
                  <td style={{ ...td, ...red, verticalAlign: "middle", fontWeight: 700 }} rowSpan={3}>
                    손상인식
                  </td>
                  <td style={{ ...td, verticalAlign: "middle" }} rowSpan={2}>
                    신용위험 상태
                    <div style={{ ...green, fontSize: 11, marginTop: 6 }}>↓ 악화시</div>
                  </td>
                  <td style={td}>유의적 (X)</td>
                  <td style={td}>PV(현금부족액)</td>
                  <td style={td}>× 12개월 확률</td>
                  <td style={{ ...td, ...red, verticalAlign: "middle" }} rowSpan={2}>
                    → 손상전 총장부금액 × 최초R
                  </td>
                </tr>
                <tr>
                  <td style={td}>유의적 (O)</td>
                  <td style={td}>PV(현금부족액)</td>
                  <td style={td}>× 전체 확률</td>
                </tr>
                <tr>
                  <td style={{ ...td, borderTop: `2px solid ${CONNECTOR_COLOR}` }} colSpan={2}>
                    신용손상 상태
                  </td>
                  <td style={{ ...td, borderTop: `2px solid ${CONNECTOR_COLOR}` }}>PV(현금부족액)</td>
                  <td style={{ ...td, borderTop: `2px solid ${CONNECTOR_COLOR}` }}>× 100%</td>
                  <td style={{ ...td, ...red, borderTop: `2px solid ${CONNECTOR_COLOR}` }}>
                    → 손상후 상각후원가 × 최초R
                  </td>
                </tr>
                <tr>
                  <td style={sec} colSpan={7}>지분상품</td>
                </tr>
                <tr>
                  <td style={tdL}>FVPL자산</td>
                  <td style={td}>해당없음</td>
                  <td style={td} colSpan={5} />
                </tr>
                <tr>
                  <td style={tdL}>FVOCI자산</td>
                  <td style={td}>해당없음</td>
                  <td style={td} colSpan={5} />
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2. 금융자산 손상차손의 의의 */}
        <ContentBox accent={ACCENT} label="2. 금융자산 손상차손의 의의">
          <div style={item}>
            (1) 금융자산손상의 정의 : 최초인식 후 해당 금융자산에서{" "}
            <K>예상되는 기대신용손실을 당기손익으로 조기에 인식</K>
            {fn(1)}하는 것
          </div>
          <div style={item}>
            (2) 금융자산의 신용손실과 기대신용손실 : <K>신용손실</K>은 현금부족액{fn(2)}을{" "}
            <VK>최초 유효이자율로 할인한 현재가치</VK>
            {fn(3)}이며, 기대신용손실은 개별 채무불이행 발생 위험으로 가중평균한 신용손실임
          </div>
          <div style={item}>
            (3) 금융자산 중 손상대상 : 채무상품 중 상각후원가측정 금융자산과 기타포괄손익
            공정가치측정 금융자산이 손상회계처리의 대상임.{" "}
            <K>당기손익 공정가치측정 채무상품의 경우</K> 손상의 효과가 이미 해당 금융자산의
            평가손실로 당기손익에 반영되기에 <K>손상회계처리의 대상이 아니며,</K>{" "}
            <K>지분상품의</K> 경우에는 신용손실위험이 없으므로 <K>손상회계처리의 대상이 아님</K>
          </div>
          <div style={item}>
            (4) <K>금융자산의 총장부금액</K> : 최초 인식시점에 측정한 금융자산에서 회수된 원금을
            차감하고, 최초 인식금액과 만기금액의 차액에 유효이자율법을 적용하여 계산한 상각누계액을
            가감한 금액이며, <K>손실충당금을 조정하기 전의 금액</K>
          </div>
          <div style={{ ...item, marginBottom: 6 }}>
            (5) <K>금융자산의 상각후원가</K> : 금융자산의{" "}
            <K>총장부금액에서 손실충당금을 조정한 후의 금액</K>
          </div>
          <div style={{ ...memo, marginTop: 6 }}>＊1 예상되는 기대신용손실 : not 가치의 현저한 하락 반영</div>
          <div style={memo}>＊2 현금부족액 : 원리금의 회수 불확실</div>
          <div style={memo}>＊3 최초 유효이자율 : not 손상시 시장이자율</div>
        </ContentBox>

        {/* 3. 상각후원가 측정 금융자산의 손상 */}
        <ContentBox accent={ACCENT} label="3. 상각후원가 측정 금융자산의 손상">
          <div style={item}>
            (1) <K>신용위험</K>이 발생한 경우 : 신용위험이 <K>유의적이지 않은</K> 경우에는{" "}
            <K>12개월 기준 기대신용손실</K>을 인식하며, 신용위험이 <K>유의적인 경우</K>에는{" "}
            <K>전체기간 기준 기대신용손실</K>을 인식
          </div>
          <div style={arrow}>
            ⇒ 신용위험으로 인한 손상차손 인식후{" "}
            <VK>이자수익은 손실충당금 차감전 총장부금액에 최초 유효이자율을 적용</VK>하여 인식
          </div>
          <div style={{ ...arrow, marginBottom: 14 }}>
            ⇒ 매출채권, 계약자산과 리스채권, 취득시 신용이 손상된 금융자산의 경우 12개월
            기대신용손실을 인식하지 않고, 전체기간 기대신용손실에 해당하는 금액으로 손실충당금을
            측정하는 것이 가능
          </div>

          <div style={item}>
            (2) <K>신용이 손상</K>된 경우 : 전체기간 기준 기대신용손실을 인식하며, 신용이 손상된
            경우에는 손상차손으로 인식할 <K>기대신용손실을 신용손실과 동일한 금액</K>을 인식{" "}
            <span style={memo}>← 손상확률 100% 간주</span>
          </div>
          <div style={arrow}>
            ⇒ 신용의 손상으로 인한 손상차손 인식후{" "}
            <VK>이자수익은 손실충당금 차감후 상각후원가에 최초 유효이자율을 적용하여</VK> 인식
          </div>
          <div style={arrow}>
            ⇒ 신용손상 후에 인식할 유효이자수익 : 상각후원가×유효이자율 = 총장부금액×유효이자율 −
            손실충당금×유효이자율
          </div>
        </ContentBox>

        {/* 4. 기타포괄손익 공정가치 측정 금융자산의 손상 */}
        <ContentBox accent={ACCENT} label="4. 기타포괄손익 공정가치 측정 금융자산의 손상">
          <div style={item}>
            (1) 신용위험이 발생한 경우 : 신용위험이 유의적이지 않은 경우에는 12개월 기준
            기대신용손실을 인식하며, 신용위험이 유의적인 경우에는 전체기간 기준 기대신용손실을 인식
          </div>
          <div style={arrow}>
            ⇒ 손상차손을 인식하기 전에 <K>공정가치 변동손익을 기타포괄손익으로 인식</K>하고, 이후{" "}
            <K>기타포괄평가손익 중 신용위험으로 인한 손상차손 효과는 당기손익으로 대체함</K>
          </div>
          <div style={arrow}>
            ⇒ <Ex>유의</Ex>
            기타포괄손익 공정가치 측정 금융자산의 경우 <K>이자수익</K>의 인식, <VK>손상관련 손익</VK>의
            인식과 <K>처분관련 손익</K>의 인식시{" "}
            <K>당기손익에 미치는 효과는 상각후원가 측정 금융자산과 동일하게 계산함</K>
          </div>
          <div style={arrow}>
            ⇒ 기타포괄손익 공정가치 측정 금융자산의 <K>기타포괄손익평가손익의 누계액은</K> 채무상품의{" "}
            <K>기말 공정가치와 기말 상각후원가</K>
            {fn(1)}
            <K>의 차이와 동일한 금액</K>
          </div>
          <div style={arrow}>
            ⇒ 신용위험으로 인한 손상차손 인식후 이자수익은 손실충당금 차감전 총장부금액에 최초
            유효이자율을 적용하여 인식
          </div>
          <div style={arrow}>
            ⇒ <Ex>유의</Ex>
            기타포괄손익 공정가치 측정 금융자산의 경우 이자수익의 인식, 손상관련 손익의 인식과
            처분관련 손익의 인식시 당기손익에 미치는 효과는 상각후원가 측정 금융자산과 동일하게 계산함
          </div>
          <div style={{ ...memo, marginTop: 6 }}>＊1 기말 상각후원가 : 손상반영 후</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-fin-impairment" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.14 복합금융상품
=================================================== */

/** 발행자 ↔ 보유자 거래 도식 (고정 px 좌표)
    v.type: "split-down"(위 꼭짓점 → 아래로 갈라짐) / "split-up"(아래 꼭짓점 → 위로 갈라짐) / "merge-down"(위 두 점 → 아래 꼭짓점) */
function FaCbFlow({ lt, rt, top, bottom, topMemo, bottomMemo, v }) {
  const W = 340;
  const H = 168;
  const cy = 85;
  const circ = (cx, lines) => (
    <g>
      <circle cx={cx} cy={cy} r={44} fill="#232A33" stroke="#3A4048" strokeWidth={1.5} />
      {lines.length === 1 ? (
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize={12.5} fill="#C7C2B4">{lines[0]}</text>
      ) : (
        <>
          <text x={cx} y={cy - 4} textAnchor="middle" fontSize={12} fill="#C7C2B4">{lines[0]}</text>
          <text x={cx} y={cy + 14} textAnchor="middle" fontSize={12} fill="#C7C2B4">{lines[1]}</text>
        </>
      )}
    </g>
  );
  const head = (x1, y1, x2, y2, color) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    const ux = dx / L, uy = dy / L, len = 7, hw = 3.5;
    const bx = x2 - ux * len, by = y2 - uy * len;
    return (
      <polygon
        points={`${x2},${y2} ${bx - uy * hw},${by + ux * hw} ${bx + uy * hw},${by - ux * hw}`}
        fill={color}
      />
    );
  };
  const P = CONNECTOR_COLOR;
  const B = BLUE_COLOR;
  const vLines = () => {
    if (!v) return null;
    const lines = [];
    if (v.type === "split-down") {
      lines.push([170, 72, 148, 100, true], [170, 72, 192, 100, true]);
    } else if (v.type === "split-up") {
      lines.push([170, 100, 148, 72, true], [170, 100, 192, 72, true]);
    } else {
      lines.push([148, 72, 170, 100, false], [192, 72, 170, 100, true]);
    }
    return (
      <g>
        {lines.map(([a, b, c, d, h], i) => (
          <g key={i}>
            <line x1={a} y1={b} x2={c} y2={d} stroke={P} strokeWidth={1.4} />
            {h && head(a, b, c, d, P)}
          </g>
        ))}
        {v.l && <text x={146} y={90} textAnchor="end" fontSize={10.5} fill={P}>{v.l}</text>}
        {v.r && <text x={194} y={90} textAnchor="start" fontSize={10.5} fill={P}>{v.r}</text>}
      </g>
    );
  };
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ flexShrink: 0 }}>
      {circ(48, lt)}
      {circ(292, rt)}
      {topMemo && (
        <g>
          <text x={170} y={16} textAnchor="middle" fontSize={11} fill={P}>{topMemo}</text>
          <line x1={112} y1={24} x2={228} y2={24} stroke={P} strokeWidth={1.2} />
        </g>
      )}
      <text x={170} y={52} textAnchor="middle" fontSize={12} fill="#EDE7D9">{top}</text>
      <line x1={250} y1={64} x2={98} y2={64} stroke={B} strokeWidth={2} />
      {head(250, 64, 96, 64, B)}
      <line x1={92} y1={106} x2={242} y2={106} stroke={B} strokeWidth={2} />
      {head(92, 106, 246, 106, B)}
      <text x={170} y={126} textAnchor="middle" fontSize={12} fill="#EDE7D9">{bottom}</text>
      {bottomMemo && (
        <g>
          <line x1={112} y1={136} x2={228} y2={136} stroke={P} strokeWidth={1.2} />
          <text x={170} y={154} textAnchor="middle" fontSize={11} fill={P}>{bottomMemo}</text>
        </g>
      )}
      {vLines()}
    </svg>
  );
}

function FaCompoundContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const arrow = { ...body, marginBottom: 6, paddingLeft: 16, textIndent: -16 };
  const item = { ...body, marginBottom: 8, paddingLeft: 26, textIndent: -26 };
  const fn = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊{n}</sup>;
  const colHead = {
    fontFamily: mono, fontSize: 11.5, color: CONNECTOR_COLOR, textAlign: "center",
    borderBottom: `1.5px solid ${CONNECTOR_COLOR}`, paddingBottom: 4,
  };
  const eq = { fontSize: 13.5, color: "#EDE7D9", textAlign: "center", padding: "8px 4px", whiteSpace: "nowrap" };
  const flows = { display: "flex", flexWrap: "wrap", gap: 12, overflowX: "auto", margin: "8px 0 14px" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.14 복합금융상품"
          title={<>복합금융상품 <span style={{ ...memo, fontSize: 14, fontWeight: 400 }}>(발행자 입장)</span></>}
        />

        {/* 1. 복합금융상품의 공정가치 배분 */}
        <ContentBox accent={ACCENT} label="1. 복합금융상품의 공정가치 배분">
          <div style={{ overflowX: "auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "auto 20px auto 20px auto", alignItems: "center", columnGap: 6, minWidth: 560 }}>
              <div style={colHead}>1st 제시 (With)</div>
              <div />
              <div style={colHead}>2nd 계산 (Without)</div>
              <div />
              <div style={colHead}>3rd 차액 (only)</div>

              <div style={eq}>복합금융상품 총공정가치</div>
              <div style={{ ...eq, padding: 0 }}>=</div>
              <div style={{ ...eq, border: `2px solid ${BLUE_COLOR}`, borderRadius: 3 }}>부채요소 공정가치</div>
              <div style={{ ...eq, padding: 0 }}>+</div>
              <div style={eq}>자본요소 공정가치</div>
            </div>

            <div style={{ ...body, marginTop: 6, marginLeft: 200, minWidth: 480 }}>
              <div>
                <span style={memo}>↑</span> └ PV(<K>미래CF</K>) By 일반사채가정 시장이자율
              </div>
              <div style={{ paddingLeft: 28 }}>
                <div>
                  ├ 1. 보장R = 표시R : 표시이자 + 액면금액 + &nbsp;·
                  <span style={{ ...memo, color: BLUE_COLOR, marginLeft: 12 }}>┐ 동일CF</span>
                </div>
                <div>
                  └ 2. 보장R ≠ 표시R : 표시이자 + 액면금액 + <K>상환할증금</K>
                  <span style={{ ...memo, color: BLUE_COLOR, marginLeft: 12 }}>┘</span>
                </div>
                <div style={{ ...memo, paddingLeft: 118 }}>
                  표시이자율(표시이자 ~ 액면금액) + 상환할증률(액면금액 ~ 상환할증금) = 보장수익률
                </div>
              </div>
            </div>
          </div>
        </ContentBox>

        {/* 2. 복합금융상품의 종류 */}
        <ContentBox accent={ACCENT} label="2. 복합금융상품의 종류">
          <div style={item}>
            (1) <K>전환사채</K> : 사채보유자의 의사표시로 주식전환권을 행사하여 보통주로 전환할 수 있는
            금융상품으로 <K>사채부분은 부채</K>이며 <K>주식전환권부분은 자본</K>임
          </div>
          <div style={flows}>
            <FaCbFlow
              lt={["전환사채", "발행자"]} rt={["전환사채", "보유자"]}
              top="❶ 현금수령" bottom="❷ 사채+전환권" topMemo="차변" bottomMemo="대변"
              v={{ type: "split-down", l: "우선", r: "잔여" }}
            />
            <FaCbFlow
              lt={["전환사채", "발행자"]} rt={["전환사채", "보유자"]}
              top="❸ 사채+전환권" bottom="❹ 보통주식발행" topMemo="차변" bottomMemo="대변"
              v={{ type: "merge-down" }}
            />
          </div>

          <div style={item}>
            (2) <K>신주인수권부사채</K> : 사채보유자의 의사표시로 신주인수권을 행사하여 보통주를 인수할 수
            있는 권리가 부여된 금융상품으로 사채부분은 부채이며 주식인수권부분은 자본임
          </div>
          <div style={{ ...flows, marginBottom: 0 }}>
            <FaCbFlow
              lt={["신주사채", "발행자"]} rt={["신주사채", "보유자"]}
              top="❶ 현금수령" bottom="❷ 사채+인수권" topMemo="차변" bottomMemo="대변"
              v={{ type: "split-down", l: "우선", r: "잔여" }}
            />
            <FaCbFlow
              lt={["신주사채", "발행자"]} rt={["신주사채", "보유자"]}
              top="❸ 현금+인수권" bottom="❹ 보통주식발행" topMemo="차변" bottomMemo="대변"
              v={{ type: "merge-down" }}
            />
          </div>
        </ContentBox>

        {/* 3. 자본가치의 분리인식 방법 */}
        <ContentBox accent={ACCENT} label="3. 자본가치의 분리인식 방법">
          <div style={item}>
            (1) <Ex>차액</Ex>최초시점 자본요소의 공정가치 : 복합금융상품 발행금액인 총공정가치에서
            부채요소에 대하여 별도로 결정한 금액을 차감한 <K>잔액을 자본요소에 배분</K>
          </div>
          <div style={item}>
            (2) <Ex>계산</Ex>최초시점 부채요소의 공정가치 : 최초인식시점에서 부채요소의 공정가치는 계약상
            정해진 미래현금흐름인 표시이자, 액면금액과 상환할증금을 해당 금융상품과 동일한 조건 및
            유사한 신용상태를 가지며 실질적으로 동일한 현금흐름을 제공하지만 <VK>전환권이 없는</VK>{" "}
            <K>채무상품에 적용되는 그 시점의 시장이자율로 할인한 현재가치</K>로 계산
          </div>
          <div style={{ ...item, marginBottom: 2 }}>
            (3) 후속시점 공정가치 재측정여부 : 최초인식일 이후에는 전환권을 행사할 가능성이 변동해도
            전환상품의 부채요소와 자본요소의 <K>분류를 수정하지 않음</K>
          </div>
          <div style={{ ...memo, paddingLeft: 26, lineHeight: 1.8 }}>
            ┌ 부채요소 : 상각후원가법 유지
            <br />└ 자본요소 : 원가법 유지
          </div>
        </ContentBox>

        {/* 4. 전환권과 신주인수권 행사불능에 대한 안전장치 */}
        <ContentBox accent={ACCENT} label="4. 전환권과 신주인수권 행사불능에 대한 안전장치">
          <div style={item}>
            (1) <K>보장수익률</K> : 전환사채와 신주인수권부사채의 발행자가 만기 현금상환시 투자자에게{" "}
            <K>보장한 액면가</K>
            {fn(1)}
            <K> 대비 수익률</K>
          </div>
          <div style={item}>
            (2) 상환할증금{fn(2)} : 투자자가 주식을 인수하지 못하고, 현금으로 상환 받는 경우 이에 대한
            보상으로 만기 현금 상환시 액면금액에 추가하여 지급하는 금액으로 미지급이자의 미래가치 개념임
          </div>
          <div
            style={{
              border: `1.5px solid ${BLUE_COLOR}`, borderRadius: 3, padding: "12px 14px",
              margin: "10px 0 10px", textAlign: "center",
            }}
          >
            <div style={{ fontSize: 13, color: "#EDE7D9", lineHeight: 1.9 }}>
              상환할증금 = [전환사채의 액면금액 × (보장수익률 − 표시이자율)] × 연금미래가치계수
              <sup style={{ fontSize: 9, color: "#8A8F98" }}>*1</sup>
            </div>
            <div style={{ fontSize: 12, color: "#C7C2B4" }}>
              <sup style={{ fontSize: 9, color: "#8A8F98" }}>*1</sup> <K>보장수익률을 적용한</K>
              {fn(3)} 연금의 미래가치계수
            </div>
          </div>
          <div style={memo}>＊1 액면가 : not 발행가액</div>
          <div style={memo}>＊2 상환할증금 : 권리미행사보상금</div>
          <div style={memo}>＊3 보장수익률을 적용한 : not 일반사채시장이자율</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-compound" accent={ACCENT} />
      </div>
    </div>
  );
}

/** 전환사채 풀이 — 현금흐름 시점과 두 할인율 (고정 px 좌표) */
function FaCbTimeline({ rateLabel = "전환권 포함 시장R", equityLabel = "전환권대가" } = {}) {
  const W = 560;
  const H = 244;
  const P = "#C7C2B4";
  const L = "#8A8F98";
  const ticks = [230, 330, 440, 530];
  // 빈칸 모드에서 외울 부분(할인율·결과)만 가린다
  const blank = React.useContext(BlankContext);
  const hid = blank ? { visibility: "hidden" } : undefined;
  const headL = (x, y) => <polyline points={`${x + 8},${y - 5} ${x},${y} ${x + 8},${y + 5}`} fill="none" stroke={L} strokeWidth={1.4} />;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      <line x1={230} y1={26} x2={530} y2={26} stroke={L} strokeWidth={1.6} />
      {ticks.map((x) => (
        <line key={x} x1={x} y1={18} x2={x} y2={34} stroke={L} strokeWidth={1.6} />
      ))}
      {[330, 440, 530].map((x) => (
        <text key={x} x={x} y={54} textAnchor="middle" fontSize={12} fill={P}>표시이자</text>
      ))}
      <text x={530} y={74} textAnchor="middle" fontSize={12} fill={P}>액면금액</text>
      <text x={530} y={94} textAnchor="middle" fontSize={12} fill={P}>상환할증금</text>

      <polyline points="410,110 392,146 104,146" fill="none" stroke={L} strokeWidth={1.4} />
      {headL(104, 146)}
      <text x={250} y={138} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#EDE7D9" style={hid}>{rateLabel}</text>
      <text x={94} y={151} textAnchor="end" fontSize={13} fill="#EDE7D9">총공정가치</text>

      <polyline points="440,160 422,192 104,192" fill="none" stroke={L} strokeWidth={1.4} />
      {headL(104, 192)}
      <text x={250} y={184} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#EDE7D9" style={hid}>일반사채 시장R</text>
      <text x={94} y={197} textAnchor="end" fontSize={13} fill="#EDE7D9">− 일반사채</text>

      <line x1={6} y1={210} x2={98} y2={210} stroke={L} strokeWidth={1.2} />
      <text x={94} y={232} textAnchor="end" fontSize={13} fontWeight={700} fill="#EDE7D9" style={hid}>{equityLabel}</text>
    </svg>
  );
}

function FaConvertibleBondContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const arrow = { ...body, marginBottom: 6, paddingLeft: 16, textIndent: -16 };
  const sub = { ...body, color: "#EDE7D9", marginBottom: 4 };
  const para = { ...body, marginBottom: 8, paddingLeft: 14 };
  const cbTh = { padding: "4px 10px", fontFamily: mono, fontSize: 11.5, fontWeight: 400, color: "#EDE7D9", whiteSpace: "nowrap", textAlign: "center" };
  const cbLine = { borderBottom: "1.5px solid #8A8F98" };
  const cbTd = { padding: "8px 10px", fontFamily: mono, color: "#C7C2B4", whiteSpace: "nowrap", textAlign: "center" };
  const cbLabel = { ...cbTd, textAlign: "left", color: "#EDE7D9", fontFamily: "inherit", fontWeight: 700 };
  const cbArr = { ...cbTd, fontSize: 11, color: "#8A8F98", lineHeight: 1.4 };
  const item = { ...body, marginBottom: 8, paddingLeft: 26, textIndent: -26 };
  const fn = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊{n}</sup>;
  const important = (
    <span
      style={{
        fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF",
        background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginRight: 6,
      }}
    >
      중요
    </span>
  );
  const stars = <span style={{ color: CRITICAL_COLOR, fontSize: 12, marginRight: 4 }}>★★</span>;
  const over = (label, children) => (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "bottom" }}>
      <span style={{ ...memo, fontSize: 10.5, lineHeight: 1.2 }}>{label}</span>
      <span style={{ borderTop: `1.5px solid ${CONNECTOR_COLOR}`, paddingTop: 2 }}>{children}</span>
    </span>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.14 복합금융상품" title="전환사채" />

        {/* 1. 암기할 틀 — 전환사채 문제풀이 */}
        <FrameBox accent={ACCENT} label="암기할 틀 — 전환사채 문제풀이">
          <div style={{ ...sub, marginBottom: 8 }}>문제에서 찾아야 할 것</div>
          <div
            style={{
              display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 220px))", gap: "4px 24px",
              ...body, paddingLeft: 14, marginBottom: 16,
            }}
          >
            <div>1. <K>액면발행일</K></div>
            <div>4. <K>만기보장수익률</K></div>
            <div>2. <K>만기일</K></div>
            <div>5. <K>전환사채 액면이자율</K></div>
            <div>3. <K>액면금액</K></div>
            <div>6. <K>일반사채 시장이자율</K></div>
          </div>

          <div style={{ borderTop: "1px solid #2A3038", margin: "4px 0 14px" }} />

          <div style={{ overflowX: "auto", marginBottom: 12 }}>
            <FaCbTimeline />
          </div>

          <div style={{ borderTop: "1px solid #2A3038", margin: "4px 0 14px" }} />

          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 620, fontSize: 12.5 }}>
              <thead>
                <tr>
                  <th style={cbTh} />
                  <th style={{ ...cbTh, ...cbLine }}>×1.1.1</th>
                  <th style={cbTh} />
                  <th style={cbTh} />
                  <th style={{ ...cbTh, ...cbLine }}>×3.1.1</th>
                  <th style={{ ...cbTh, ...cbLine }}>현금재매입</th>
                  <th style={{ ...cbTh, ...cbLine }}>수수료</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={cbLabel}>
                    <span style={{ fontSize: 11, color: "#8A8F98", marginRight: 6 }}>(R)</span>부채요소
                  </td>
                  <td style={cbTd}>×××</td>
                  <td style={cbArr}>
                    <K>× 1+R</K>
                    <div>(×××) →</div>
                  </td>
                  <td style={cbArr}>
                    <K>× 1+R</K>
                    <div>(×××) →</div>
                  </td>
                  <td style={cbTd}>×××</td>
                  <td style={cbTd}>
                    <span style={{ color: BLUE_COLOR, fontSize: 11, marginRight: 6 }}>(R)</span>×××
                  </td>
                  <td style={cbTd}>×××</td>
                </tr>
                <tr>
                  <td style={cbLabel}>자본요소</td>
                  <td style={cbTd}>×××</td>
                  <td style={cbArr}>→</td>
                  <td style={cbArr}>→</td>
                  <td style={cbTd}>×××</td>
                  <td style={cbTd}>×××</td>
                  <td style={cbTd}>×××</td>
                </tr>
                <tr>
                  <td style={cbLabel}>총금액</td>
                  <td style={{ ...cbTd, ...cbLine }}>×××</td>
                  <td style={cbTd} />
                  <td style={cbTd} />
                  <td style={{ ...cbTd, ...cbLine }}>×××</td>
                  <td style={{ ...cbTd, ...cbLine }}>×××</td>
                  <td style={{ ...cbTd, ...cbLine }}>×××</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: 12.5, color: CRITICAL_COLOR, marginTop: 12, lineHeight: 1.8 }}>
            ※ <K c={CRITICAL_COLOR}>조기상환 100% 기준으로 계산후 마지막에 재계산</K>
          </div>
        </FrameBox>

        {/* 2. 전환사채의 액면발행 */}
        <ContentBox accent={ACCENT} label="2. 전환사채의 액면발행">
          <div style={sub}>(1) 발행일</div>
          <div style={{ ...para, fontSize: 13, color: "#EDE7D9", overflowX: "auto", whiteSpace: "nowrap" }}>
            총공정가치 = {over("부채요소", <>PV(표시이자+액면금액) + PV(상환할증금)</>)} +{" "}
            {over("자본요소", <>전환권대가</>)}
          </div>
          <div style={para}>
            전환사채의 발행가액 중 일반사채를 가정한 전환사채의 현재가치에 해당하는 금액은 부채로 인식하고
            차액은 자본항목인 전환권대가로 인식
          </div>
          <div style={{ ...arrow, paddingLeft: 30 }}>
            ⇒ <Ex>2차</Ex>액면금액은 반드시 보통주로 전환해야하며, 만기까지 표시이자만의 지급의무가 있는
            전환사채를 발행하는 경우 부채요소는 표시이자만의 현재가치로 산정해야 함
          </div>
          <div style={{ ...arrow, paddingLeft: 30, marginBottom: 14 }}>
            ⇒ <Ex>2차</Ex>보통주의 시장가격에 따라 전환될 주식의 수량이 변동하는 전환사채를 발행한 경우
            주식결제약정의 자본의 분류조건인 '확정대확정 요건'을 만족하지 않기에 전환권대가는 자본이 아닌
            파생상품부채요소로 분류함
          </div>

          <div style={sub}>(2) 이자지급일</div>
          <div style={{ ...para, marginBottom: 14 }}>
            기초부채의 장부금액에 일반사채의 시장이자율을 적용하여 계산한 유효이자를 이자비용으로 인식하고,
            부채요소는 상각후원가법으로 후속측정함
          </div>

          <div style={sub}>
            {stars}(3) 전환일
          </div>
          <div style={para}>
            전환권을 행사한 부분에 해당하는{" "}
            <K>전환사채 장부금액인 상각후원가와 전환권대가의 합계금액을 주식의 발행가액 인식</K>
          </div>
          <div style={{ ...arrow, paddingLeft: 30 }}>
            ⇒ <Ex>장부금액 대체</Ex>전환사채가 전환되는 경우 발행자는 부채를 제거하고 자본으로 인식하므로,
            전환사채의 전환에 따라 인식할 손익은 없음
          </div>
          <div style={{ ...arrow, paddingLeft: 30 }}>
            ⇒ <Ex>유의</Ex>
            <K>출자전환의 경우 공정가치법을 적용</K>하여 차이금액을 당기손익으로 인식하지만,
            전환사채전환의 경우 장부금액법을 적용하여 전환시 당기손익효과가 없음
          </div>
          <div style={{ ...arrow, paddingLeft: 30, marginBottom: 14 }}>
            ⇒ 최초인식시점의 자본요소인 전환권대가는 자본의 다른 항목인 주식발행초과금으로 대체될 수
            있으며, 계속하여 자본으로 유지됨
          </div>

          <div style={sub}>(4) 만기상환일</div>
          <div style={para}>
            만기에 미전환된 전환사채의 장부금액인 액면금액과 상환할증금의 합계액을 현금으로 지급하므로
            만기상환시에는 사채상환손익이 인식되지 아니함. <K>전환권대가는 만기에 소멸하므로</K>{" "}
            <K>자본거래이익</K>
            {fn(1)}인 전환권대가소멸이익으로 계정대체가능함
          </div>
          <div style={{ ...memo, marginTop: 6 }}>＊1 자본거래이익 : not NI이익</div>
        </ContentBox>

        {/* 3. 전환사채의 특수상황 */}
        <ContentBox accent={ACCENT} label="3. 전환사채의 특수상황">
          <div style={item}>
            (1) <Ex>자본책임</Ex>전환사채의 할인발행 : 복합금융상품의 총공정가치가 액면금액이하(할인발행)인
            경우 이를 전액 <K>자본요소에서 차감함</K>
          </div>
          <div style={{ ...item, marginBottom: 2 }}>
            (2) <Ex>공동책임</Ex>전환사채의 발행원가 : 복합금융상품의 발행과 관련된 거래원가는 배분된
            발행금액에 비례하여 <K>부채요소와 자본요소에서 각각 차감함</K>
          </div>
          <div style={{ ...memo, paddingLeft: 26, marginBottom: 8 }}>↕ (1)과 다른상황</div>
          <div style={item}>
            (3) <Ex>부채책임</Ex>전환조건의 변경 : 변경된 조건하에서 전환으로 인하여 보유자가 수취하게 되는
            대가의 공정가치와 원래의 조건하에서 전환으로 인하여 보유자가 수취하였을 대가의 공정가치의
            차이인 <K>조건변경의 증분공정가치를 조건변경손실로 당기손익으로 즉시 인식</K>
          </div>
          <div style={item}>
            (4) {important}
            <Ex>공동책임</Ex>전환사채의 재매입 : 재매입시 지급한 대가를 부채요소에 대한 대가와 자본요소에
            대한 대가로 구분하여{" "}
            <K>각각 손익거래인 사채상환손익과 자본거래인 전환권대가청산손익</K>으로 구분하여 인식
          </div>
          <div style={{ ...arrow, paddingLeft: 42 }}>
            ⇒ 전환사채의 재매입을 위하여 지급한 대가를 부채요소의 대가와 자본요소의 대가로 각각 배분하는
            방법은 전환사채가 발행되는 시점에 발행금액을 각 요소별로 배분한 방법과 일관되게{" "}
            <K>부채요소를 먼저 재매입하고 잔여금액으로 자본요소를 재매입한 것으로 처리함</K>
          </div>
          <div style={{ ...arrow, paddingLeft: 42 }}>
            ⇒ <Ex>유의</Ex>조기상환을 위하여 추가로 <K>거래원가를 지급한 경우</K>에는 발행시점의
            거래원가와 동일한 논리로 <K>부채요소와 자본요소의 공정가치 비율로 배분함</K>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, overflowX: "auto", margin: "8px 0 14px" }}>
            <FaCbFlow
              lt={["전환사채", "발행자"]} rt={["전환사채", "보유자"]}
              top="❶ 현금수령" bottom="❷ 사채+전환권" topMemo="발행시"
              v={{ type: "split-down", l: "우선", r: "잔여" }}
            />
            <FaCbFlow
              lt={["전환사채", "발행자"]} rt={["전환사채", "보유자"]}
              top="❸ 사채+전환권" bottom="❹ 현금지급" bottomMemo="재매입"
              v={{ type: "split-up", l: "우선", r: "잔여" }}
            />
          </div>

          <div style={item}>
            (5) 회계연도 중 전환권 행사 : 실제 권리가 행사된 날에 주주로서의 권리를 획득하게 되므로,{" "}
            <K>권리행사일 현재의 사채 장부금액을 주식의 발행가액</K>으로 인식{" "}
            <span style={memo}>: 이자비용계산유의</span>
          </div>
          <div style={{ ...arrow, paddingLeft: 42 }}>
            ⇒ 전환일까지 발생한 미지급 표시이자에 대한 처리방법은 문제에 제시된 단서에 따라야 함.
            지급의무가 소멸하는 경우 주식의 발행금액으로 대체되며, 지급의무가 소멸하지 않는 경우 현금으로
            지급함
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-convertible-bond" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaBondWarrantContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const sub = { ...body, color: "#EDE7D9", marginBottom: 4 };
  const para = { ...body, marginBottom: 8, paddingLeft: 14 };
  const cbTh = { padding: "4px 10px", fontFamily: mono, fontSize: 11.5, fontWeight: 400, color: "#EDE7D9", whiteSpace: "nowrap", textAlign: "center" };
  const cbLine = { borderBottom: "1.5px solid #8A8F98" };
  const cbTd = { padding: "8px 10px", fontFamily: mono, color: "#C7C2B4", whiteSpace: "nowrap", textAlign: "center" };
  const cbLabel = { ...cbTd, textAlign: "left", color: "#EDE7D9", fontFamily: "inherit", fontWeight: 700 };
  const cbArr = { ...cbTd, fontSize: 11, color: "#8A8F98", lineHeight: 1.4 };
  const rTag = <span style={{ fontSize: 11, color: "#8A8F98", marginRight: 6 }}>(R)</span>;
  const star = (n) => <span style={{ color: CRITICAL_COLOR, fontSize: 12, marginRight: 4 }}>{"★".repeat(n)}</span>;
  const over = (label, children) => (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "bottom" }}>
      <span style={{ ...memo, fontSize: 10.5, lineHeight: 1.2 }}>{label}</span>
      <span style={{ borderTop: `1.5px solid ${CONNECTOR_COLOR}`, paddingTop: 2 }}>{children}</span>
    </span>
  );
  const th = { ...frameTh, textAlign: "center" };
  const td = { ...frameTd, textAlign: "center", fontFamily: mono, fontSize: 12, whiteSpace: "nowrap" };
  const tdL = { ...frameTd, whiteSpace: "nowrap" };
  const split = { borderTop: `2px solid ${CRITICAL_COLOR}` };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.14 복합금융상품" title="신주인수권부사채" />

        {/* 1. 암기할 틀 — 신주인수권부사채 문제풀이 */}
        <FrameBox accent={ACCENT} label="암기할 틀 — 신주인수권부사채 문제풀이">
          <div style={{ ...sub, marginBottom: 8 }}>문제에서 찾아야 할 것</div>
          <div
            style={{
              display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 220px))", gap: "4px 24px",
              ...body, paddingLeft: 14, marginBottom: 16,
            }}
          >
            <div>1. <K>액면발행일</K></div>
            <div>4. <K>만기보장수익률</K></div>
            <div>2. <K>만기일</K></div>
            <div>5. <K>전환사채 액면이자율</K></div>
            <div>3. <K>액면금액</K></div>
            <div>6. <K>일반사채 시장이자율</K></div>
          </div>

          <div style={{ borderTop: "1px solid #2A3038", margin: "4px 0 14px" }} />

          <div style={{ overflowX: "auto", marginBottom: 12 }}>
            <FaCbTimeline rateLabel="신주권 포함 시장R" equityLabel="신주권대가" />
          </div>

          <div style={{ borderTop: "1px solid #2A3038", margin: "4px 0 14px" }} />

          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 620, fontSize: 12.5 }}>
              <thead>
                <tr>
                  <th style={cbTh} />
                  <th style={{ ...cbTh, ...cbLine }}>×1.1.1</th>
                  <th style={cbTh} />
                  <th style={cbTh} />
                  <th style={{ ...cbTh, ...cbLine }}>×3.1.1</th>
                  <th style={{ ...cbTh, ...cbLine }}>현금재매입</th>
                  <th style={{ ...cbTh, ...cbLine }}>수수료</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={cbLabel}>{rTag}액면사채</td>
                  <td style={cbTd}>×××</td>
                  <td style={cbArr}>
                    <K>× 1+R</K>
                    <div>(×××) →</div>
                  </td>
                  <td style={cbArr}>
                    <K>× 1+R</K>
                    <div>(×××) →</div>
                  </td>
                  <td style={cbTd}>×××</td>
                  <td style={cbTd}>
                    <span style={{ color: BLUE_COLOR, fontSize: 11, marginRight: 6 }}>(R)</span>×××
                  </td>
                  <td style={cbTd}>×××</td>
                </tr>
                <tr>
                  <td style={cbLabel}>{rTag}할증금</td>
                  <td style={cbTd}>×××</td>
                  <td style={cbArr}>
                    <K>× 1+R</K>
                    <div>→</div>
                  </td>
                  <td style={cbArr}>
                    <K>× 1+R</K>
                    <div>→</div>
                  </td>
                  <td style={cbTd}>×××</td>
                  <td style={cbTd}>
                    <span style={{ color: BLUE_COLOR, fontSize: 11, marginRight: 6 }}>(R)</span>×××
                  </td>
                  <td style={cbTd}>×××</td>
                </tr>
                <tr>
                  <td style={cbLabel}>신주권대가</td>
                  <td style={cbTd}>×××</td>
                  <td style={cbArr}>→</td>
                  <td style={cbArr}>→</td>
                  <td style={cbTd}>×××</td>
                  <td style={cbTd}>×××</td>
                  <td style={cbTd}>×××</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: 12.5, color: CRITICAL_COLOR, marginTop: 12, lineHeight: 1.8 }}>
            ※ <K c={CRITICAL_COLOR}>조기상환 100% 기준으로 계산후 마지막에 재계산</K>
          </div>
        </FrameBox>

        {/* 2. 신주인수권부사채의 액면발행 */}
        <ContentBox accent={ACCENT} label="2. 신주인수권부사채의 액면발행">
          <div style={sub}>(1) 발행일</div>
          <div style={{ ...para, fontSize: 13, color: "#EDE7D9", overflowX: "auto", whiteSpace: "nowrap" }}>
            총공정가치 ={" "}
            {over(
              "부채요소",
              <>
                {over("미소멸 부채", <>PV(표시이자+액면금액)</>)} + {over("소멸", <>PV(상환할증금)</>)}
              </>
            )}{" "}
            + {over("자본요소(소멸)", <>신주인수권대가</>)}
          </div>
          <div style={{ ...para, marginBottom: 14 }}>
            신주인수권부사채의 발행가액 중 일반사채를 가정한 신주인수권부사채의 현재가치에 해당하는 금액은
            부채로 인식하고, 차액은 자본항목인 신주인수권대가로 인식
          </div>

          <div style={sub}>(2) 이자지급일</div>
          <div style={{ ...para, marginBottom: 14 }}>
            기초부채의 장부금액에 일반사채의 시장이자율을 적용하여 계산한 유효이자를 이자비용으로 인식하고,
            부채요소는 상각후원가법으로 측정
          </div>

          <div style={sub}>
            {star(1)}(3) 권리행사일
          </div>
          <div style={{ ...para, marginBottom: 14 }}>
            신주인수권의 행사에 따라 <K>납입되는 행사가액</K>과 <K>소멸하는 상환할증금의 현재가치</K>, 그리고
            신주인수권을 행사한 부분에 해당하는 <K>신주인수권대가의 합계금액</K>을 주식의 발행가액으로 인식
          </div>

          <div style={sub}>
            {star(2)}(4) 권리행사일 이후의 이자비용
          </div>
          <div style={para}>권리행사 후에는 새로운 장부금액에 최초 유효이자율을 곱하여 이자비용을 산정함</div>
          <div style={{ ...para, color: "#EDE7D9", marginBottom: 4 }}>
            [권리행사후 전환사채와 신주인수권부사채 : 권리행사비율 60%를 가정]
          </div>
          <div style={{ overflowX: "auto", paddingLeft: 14, marginBottom: 14 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 560, fontSize: 12.5 }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>전환사채</th>
                  <th style={th}>신주인수권부사채</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel} rowSpan={2}>권리행사 전</td>
                  <td style={tdL}>액면사채 유효이자비용</td>
                  <td style={td}>이자비용×100%</td>
                  <td style={td}>이자비용×100%</td>
                </tr>
                <tr>
                  <td style={tdL}>상환할증금 유효이자비용</td>
                  <td style={td}>이자비용×100%</td>
                  <td style={td}>이자비용×100%</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, ...split }} rowSpan={3}>권리행사 후</td>
                  <td style={{ ...tdL, ...split }}>액면사채 유효이자비용</td>
                  <td style={{ ...td, ...split }}>이자비용×40%</td>
                  <td style={{ ...td, ...split }}>이자비용×100%</td>
                </tr>
                <tr>
                  <td style={tdL}>상환할증금 유효이자비용</td>
                  <td style={td}>이자비용×40%</td>
                  <td style={td}>이자비용×40%</td>
                </tr>
                <tr>
                  <td style={tdL}>자본항목</td>
                  <td style={td}>전환권대가×40%</td>
                  <td style={td}>신주인수권대가×40%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={sub}>(5) 상환일</div>
          <div style={para}>
            만기에 미행사된 신주인수권부사채의 장부금액(액면금액+상환할증금)과 행사된 신주인수권부사채의
            장부금액(액면금액)을 현금으로 지급하므로 만기상환시에는 사채상환손익이 인식되지 아니함.
            신주인수권대가는 만기에 소멸하므로 이를 자본거래이익인 신주인수권대가소멸이익으로 계정대체가능
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-bond-warrant" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaConvertiblePreferredContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const sub = { ...body, color: "#EDE7D9", marginBottom: 4 };
  const para = { ...body, marginBottom: 8, paddingLeft: 14 };
  const frac = (top, bottom) => (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle" }}>
      <span style={{ padding: "0 6px 3px" }}>{top}</span>
      <span style={{ borderTop: "1px solid #8A8F98", padding: "3px 6px 0", color: "#C7C2B4" }}>{bottom}</span>
    </span>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.14 복합금융상품" title="전환우선주" />

        {/* 1. 전환우선주 */}
        <ContentBox accent={ACCENT} label="1. 전환우선주">
          <div style={sub}>(1) 전환우선주</div>
          <div style={para}>
            주식보유자의 의사표시로 주식전환권을 행사하여 보통주로 전환할 수 있는 금융상품으로 복합계약이지만
            부채요소와 자본요소가 결합된 복합금융상품은 아님
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, overflowX: "auto", margin: "8px 0 12px" }}>
            <FaCbFlow lt={["우선주", "발행자"]} rt={["우선주", "보유자"]} top="❶ 현금수령" bottom="❷ 우선주+전환권" />
            <FaCbFlow lt={["우선주", "발행자"]} rt={["우선주", "보유자"]} top="❸ 우선주+전환권" bottom="❹ 보통주식발행" />
          </div>
          <div
            style={{
              border: `1.5px solid ${BLUE_COLOR}`, borderRadius: 3, padding: "14px 16px",
              margin: "4px 0 16px", overflowX: "auto",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: "#EDE7D9", minWidth: 600 }}>
              <div style={{ textAlign: "center", lineHeight: 1.7 }}>
                전환우선주의
                <br />
                총공정가치
              </div>
              <div>=</div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch" }}>
                <div style={{ textAlign: "center", paddingBottom: 4, borderBottom: "1px solid #8A8F98", marginBottom: 6 }}>
                  하나의 자본요소로 병합인식
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {frac("우선주부분 : 자본요소", "확정금액의 현금결제의무 없음")}
                  <span>+</span>
                  {frac("전환권부분 : 자본요소", "확정수량의 주식결제약정")}
                </div>
              </div>
            </div>
          </div>

          <div style={sub}>
            <Ex>말문제</Ex>(2) 발행시 : 전환권의 가치를 인식하지 않고, <K>일반우선주와 동일하게 회계처리</K>
          </div>
          <div style={{ paddingLeft: 14, marginBottom: 14 }}>
            <FaJeTable
              rows={[
                ["발행시", [["현금", "×××"]], [["우선주자본금", "×××"], ["주식발행초과금", "×××"]]],
              ]}
            />
          </div>

          <div style={sub}>(3) 권리행사시 : 우선주의 장부금액을 보통주의 발행가액으로 인식</div>
          <div style={{ paddingLeft: 14 }}>
            <FaJeTable
              rows={[
                ["전환 시", [["우선주자본금", "×××"]], [["보통주자본금", "×××", "*1"]], "*1 발행하는 보통주의 액면금액"],
              ]}
            />
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-convertible-preferred" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.15 주식기준보상
=================================================== */

/** 분개 표 — rows: [시점, [[차변계정, 금액, 번호]...], [[대변계정, 금액, 번호]...], 각주] */
function FaJeTable({ rows }) {
  const cell = { padding: "6px 10px", fontSize: 12.5, color: "#C7C2B4", verticalAlign: "top", whiteSpace: "nowrap" };
  const num = { color: BLUE_COLOR, marginLeft: 6 };
  const side = (tag, list) =>
    list.map(([acct, amt, n], i) => (
      <div key={i} style={{ display: "flex", gap: 10 }}>
        <span style={{ width: 28, color: "#8A8F98" }}>{i === 0 ? tag : ""}</span>
        <span style={{ flex: 1 }}>{acct}</span>
        <span style={{ fontFamily: mono }}>
          {amt}
          {n && <span style={num}>{n}</span>}
        </span>
      </div>
    ));
  return (
    <div style={{ overflowX: "auto", margin: "8px 0 4px" }}>
      <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse", borderTop: "1.5px solid #8A8F98", borderBottom: "1.5px solid #8A8F98" }}>
        <tbody>
          {rows.map(([when, dr, cr, foot], i) => (
            <tr key={i} style={{ borderTop: i ? "1px solid #3A4048" : "none" }}>
              <td style={{ ...cell, color: "#EDE7D9", borderRight: "1px solid #3A4048", width: 90 }}>{when}</td>
              <td style={{ ...cell, width: "48%" }}>
                {side("(차)", dr)}
                {foot && <div style={{ fontSize: 11.5, color: "#8A8F98", paddingLeft: 38 }}>{foot}</div>}
              </td>
              <td style={cell}>{side("(대)", cr)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FaSbpTypesContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const item = { ...body, marginBottom: 8, paddingLeft: 26, textIndent: -26 };
  const flows = { display: "flex", flexWrap: "wrap", gap: 12, overflowX: "auto", margin: "4px 0 10px" };
  const X = "×××";
  const n = (c) => <span style={{ color: BLUE_COLOR }}>{c}</span>;
  const typeHead = { fontFamily: serif, fontSize: 14, fontWeight: 700, color: "#EDE7D9", marginBottom: 8 };
  const colHead = {
    fontFamily: mono, fontSize: 11, color: CONNECTOR_COLOR, textAlign: "center",
    borderBottom: `1.5px solid ${CONNECTOR_COLOR}`, paddingBottom: 3, whiteSpace: "nowrap",
  };
  const jTd = { padding: "4px 8px", fontSize: 12.5, color: "#C7C2B4", whiteSpace: "nowrap", fontFamily: mono };
  const jWhen = { ...jTd, color: "#EDE7D9", fontFamily: "inherit" };
  const jBar = { ...jTd, borderLeft: "1px solid #8A8F98" };
  // 분개의 금액 — 최초측정 / 후속측정 / 제거시 세로칸을 헤더와 똑같이 맞춘다
  const AMT = "96px 60px 96px 60px 96px";
  const chain = (steps) => (
    <div style={{ display: "grid", gridTemplateColumns: AMT, alignItems: "end", fontSize: 13, color: "#EDE7D9", whiteSpace: "nowrap" }}>
      {steps.map((s, i) =>
        typeof s === "string" ? (
          <span key={i} style={{ textAlign: "center", lineHeight: 1.6 }}>{s}</span>
        ) : (
          <span key={i} style={{ fontFamily: mono, fontSize: 10.5, color: s.c, textAlign: "center", lineHeight: 1.1 }}>
            {s.t}
            <div style={{ fontSize: 13 }}>→</div>
          </span>
        )
      )}
    </div>
  );

  const journal = (rows) => (
    <table style={{ borderCollapse: "collapse" }}>
      <tbody>
        {rows.map(([when, dn, dr, cr, cn, red], i) => (
          <tr key={i}>
            <td style={{ ...jWhen, verticalAlign: "top" }}>{i === 0 ? "┬ " : i === rows.length - 1 ? "└ " : "├ "}{when} :</td>
            <td style={{ ...jTd, verticalAlign: "top" }}>{n(dn)} {dr} {X}</td>
            <td style={jBar}>
              {(Array.isArray(cr) ? cr : [[cr, cn]]).map(([a, k], j) => (
                <div key={j}>
                  <span style={red ? { color: CRITICAL_COLOR } : undefined}>{a} {X}</span> {n(k)}
                </div>
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.15 주식기준보상" title="주식기준보상거래의 유형" />

        {/* 1. 주식기준보상거래의 기본개념 */}
        <ContentBox accent={ACCENT} label="1. 주식기준보상거래의 기본개념">
          <div style={{ overflowX: "auto" }}>
            <div style={{ minWidth: 760 }}>
              <div style={{ display: "grid", gridTemplateColumns: "390px auto", justifyContent: "start", columnGap: 24, marginBottom: 6 }}>
                <div style={{ ...colHead, alignSelf: "end" }}>분개의 시기</div>
                <div>
                  <div style={{ ...colHead, marginBottom: 6 }}>분개의 금액</div>
                  <div style={{ display: "grid", gridTemplateColumns: AMT }}>
                    <div style={colHead}>최초측정</div>
                    <div />
                    <div style={colHead}>후속측정</div>
                    <div />
                    <div style={colHead}>제거시</div>
                  </div>
                </div>
              </div>

              {/* 주식결제형 */}
              <div style={{ ...typeHead, marginTop: 12 }}>주식결제형</div>
              <div style={{ display: "grid", gridTemplateColumns: "390px auto", justifyContent: "start", columnGap: 24 }}>
                <div>
                  {journal([
                    ["용역수령시", "①", "용역자산", "미교부주식", "②"],
                    ["주식 발행시", "③", "미교부주식", [["자본금", "④"], ["주발초", "⑤"]]],
                    ["의무소멸시", "③", "미교부주식", "자본이익", "④"],
                  ])}
                </div>
                <div>
                  {chain(["FV법", { t: "무인식", c: CRITICAL_COLOR }, "원가법", { t: "무인식", c: CRITICAL_COLOR }, "원가법"])}
                  <div style={{ ...body, fontSize: 12, marginTop: 8, borderLeft: `2px solid ${MNEMONIC_BG}`, paddingLeft: 10 }}>
                    <div>1순위 : 수령한 재화나 용역의 FV</div>
                    <div style={{ ...memo, color: MNEMONIC_BG, paddingLeft: 12 }}>↓ 모르면</div>
                    <div>
                      2순위 : <K>제공한 자본(옵션) FV</K>
                      <span style={{ ...memo, marginLeft: 6 }}>＊아래 참고</span>
                    </div>
                    <div style={{ ...memo, color: MNEMONIC_BG, paddingLeft: 12 }}>↓ 모르면</div>
                    <div>3순위 : 제공한 자본(옵션) 내재가치</div>
                  </div>
                </div>
              </div>
              <div style={{ ...body, color: MNEMONIC_BG, marginTop: 6 }}>
                ↳ 추가상황 : 성과조건부거래, 현금청산, 계약조건의 변경
              </div>

              {/* 현금결제형 */}
              <div style={{ ...typeHead, marginTop: 18 }}>현금결제형</div>
              <div style={{ display: "grid", gridTemplateColumns: "390px auto", justifyContent: "start", columnGap: 24 }}>
                <div>
                  {journal([
                    ["용역구입시", "①", "용역자산", "미지급현금", "②"],
                    ["현금 지급시", "③", "미지급현금", "현금", "④"],
                    ["의무소멸시", "③", "미지급현금", "NI이익", "④", true],
                  ])}
                </div>
                <div>
                  {chain(["FV법", { t: "±NI", c: CRITICAL_COLOR }, "FV법", { t: "±NI", c: CRITICAL_COLOR }, "내재가치"])}
                  <div style={{ ...body, fontSize: 12, marginTop: 8, borderLeft: `2px solid ${MNEMONIC_BG}`, paddingLeft: 10 }}>
                    1순위 : 제공한 부채(옵션) FV
                  </div>
                </div>
              </div>
              <div style={{ ...body, color: MNEMONIC_BG, marginTop: 6, marginBottom: 16 }}>
                ↳ 추가상황 : 주식결제형으로 대체
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid #2A3038", paddingTop: 12 }}>
                <div style={{ fontSize: 13, color: "#EDE7D9", whiteSpace: "nowrap" }}>
                  <span style={memo}>＊</span>
                  <K>제공한 자본의 공정가치</K>
                </div>
                <div style={{ ...body, borderLeft: "1px solid #8A8F98", paddingLeft: 12 }}>
                  <div>┌ 주식을 제공한 경우 : 시장주가를 관측하여 측정</div>
                  <div>└ 주선권을 제공한 경우 : 옵션가격결정모형을 이용하여 계산하여 측정</div>
                </div>
              </div>
            </div>
          </div>
        </ContentBox>

        {/* 2. 주식결제형 주식기준보상거래 */}
        <ContentBox accent={ACCENT} label="2. 주식결제형 주식기준보상거래">
          <div style={item}>
            (1) 기업이 재화나 용역을 제공받는 대가로 기업의 지분상품인 주식인수권이나 주식을 부여하는
            보상거래로 보상원가 상당액에 해당하는 <K>자본항목을 인식</K>
          </div>
          <div style={flows}>
            <FaCbFlow lt={["기업"]} rt={["종업원등"]} top="❶ 재화·용역수령" bottom="❷ 주식인수권제공" />
            <FaCbFlow lt={["기업"]} rt={["종업원등"]} top="❸ 주식인수권행사" bottom="❹ 보통주식발행" />
          </div>
          <div style={item}>
            (2) 주식결제형 <K>주식선택권</K>과 주식결제형 <K>미가득주식</K>으로 구분 가능함
          </div>
          <FaJeTable
            rows={[
              ["재화용역수령", [["관련자산", "×××", "①"]], [["미지급주식", "×××", "②"]]],
              ["추후주식발행", [["미지급주식", "×××", "③"]], [["자본금", "×××", "④"], ["주식발행초과금", "×××", "⑤"]]],
            ]}
          />
        </ContentBox>

        {/* 3. 현금결제형 주식기준보상거래 */}
        <ContentBox accent={ACCENT} label="3. 현금결제형 주식기준보상거래">
          <div style={item}>
            (1) 기업이 재화나 용역을 제공받는 대가로 기업의 지분상품의 가격에 기초한 금액만큼 현금이나 그
            밖의 자산을 지급하여야 하는 보상거래로 보상원가 상당액에 해당하는 <K>부채항목을 인식</K>
          </div>
          <div style={flows}>
            <FaCbFlow lt={["기업"]} rt={["종업원등"]} top="❶ 재화·용역구입" bottom="❷ 주가보상권제공" />
            <FaCbFlow lt={["기업"]} rt={["종업원등"]} top="❸ 주가보상권행사" bottom="❹ 현금보상지급" />
          </div>
          <div style={item}>
            (2) 현금결제형 <K>주가차액보상권</K>과 현금결제형 <K>가상주식</K>으로 구분 가능함
          </div>
          <FaJeTable
            rows={[
              ["재화용역구입", [["관련자산", "×××", "②"]], [["미지급현금", "×××", "①"]]],
              ["추후현금지급", [["미지급현금", "×××", "③"]], [["현금", "×××", "④"]]],
            ]}
          />
        </ContentBox>

        {/* 4. 선택형 주식기준보상거래 */}
        <ContentBox accent={ACCENT} label="4. 선택형 주식기준보상거래">
          <div style={item}>
            (1) 기업이 제공받는 재화나 용역에 대한 대가의 결제방식으로, 기업 또는 재화나 용역의 공급자가
            약정에 따라 현금 지급이나 지분상품발행 중 하나를 선택할 수 있는 보상거래로 선택권한의
            보유여부에 따라 <K>부채나 자본항목을 인식</K>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-sbp-types" accent={ACCENT} />
      </div>
    </div>
  );
}

/** 보상원가 측정 — 원칙(제3자)과 예외(종업원) 방향 도식 (고정 px 좌표) */
function FaSbpCostFlow() {
  const W = 640;
  const H = 180;
  const L = "#C7C2B4";
  const P = CONNECTOR_COLOR;
  const up = (x, y) => <polygon points={`${x},${y} ${x - 4},${y + 8} ${x + 4},${y + 8}`} fill={L} />;
  const box = (x, label) => (
    <g>
      <rect x={x} y={30} width={280} height={36} rx={3} fill="#2A3038" stroke="#3A4048" />
      <text x={x + 14} y={53} fontSize={12.5} fill="#EDE7D9">{label}</text>
      <text x={x + 240} y={53} fontSize={12} fill="#C7C2B4" textAnchor="end">×××</text>
      <circle cx={x + 256} cy={70} r={13} fill="#3A4048" stroke="#8A8F98" />
      <text x={x + 256} y={74} fontSize={10.5} fill="#EDE7D9" textAnchor="middle">FV</text>
    </g>
  );
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      <text x={20} y={20} fontSize={11} fill={P}>자산증가</text>
      <text x={620} y={20} fontSize={11} fill={P} textAnchor="end">자본증가</text>
      {box(20, "(차) 자산 or 용역비용")}
      {box(340, "(대) 주식선택권")}

      {/* 원칙 : 차변(재화·용역) FV → 대변 */}
      <polyline points="276,83 276,112 520,112 520,74" fill="none" stroke={L} strokeWidth={1.3} />
      {up(520, 67)}
      <text x={398} y={104} fontSize={12} fill="#EDE7D9" textAnchor="middle">원칙 : 제3자와의 거래</text>

      {/* 예외 : 대변(주식선택권) FV → 차변 */}
      <polyline points="596,83 596,146 160,146 160,74" fill="none" stroke={L} strokeWidth={1.3} />
      {up(160, 67)}
      <text x={378} y={168} fontSize={12} fill="#EDE7D9" textAnchor="middle">예외 : 종업원과의 거래</text>
    </svg>
  );
}

/** 기업 ↔ 종업원 흐름 (기간 / 시점) */
function FaSbpEmployeeFlow() {
  const W = 520;
  const H = 222;
  const L = "#C7C2B4";
  const rows = [
    ["1. 용역수령 (기간)", 44, "L"],
    ["2. 주선권 제공 (기간)", 86, "R"],
    ["3. 주선권 회수 (시점)", 136, "L"],
    ["4. 현금수령 (시점)", 172, "L"],
    ["5. 주식발행 (시점)", 208, "L"],
  ];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      <text x={36} y={128} fontSize={16} fontWeight={700} fill="#EDE7D9" textAnchor="middle">기업</text>
      <text x={482} y={128} fontSize={16} fontWeight={700} fill="#EDE7D9" textAnchor="middle">종업원</text>
      {rows.map(([t, y, d]) => (
        <g key={t}>
          <text x={260} y={y - 8} fontSize={12} fill="#EDE7D9" textAnchor="middle">{t}</text>
          <line x1={84} y1={y} x2={436} y2={y} stroke={L} strokeWidth={1.5} />
          {d === "L" ? (
            <polyline points={`92,${y - 5} 84,${y} 92,${y + 5}`} fill="none" stroke={L} strokeWidth={1.5} />
          ) : (
            <polyline points={`428,${y - 5} 436,${y} 428,${y + 5}`} fill="none" stroke={L} strokeWidth={1.5} />
          )}
        </g>
      ))}
    </svg>
  );
}

/** 중도 현금청산 — 금액 구간 도식 (고정 px 좌표) */
function FaSbpSettleFlow() {
  const W = 640;
  const H = 150;
  const B = BLUE_COLOR;
  const P = CONNECTOR_COLOR;
  const ticks = [220, 400, 580];
  const boxes = [
    ["부여일 공정가치", "₩600"],
    ["청산일 공정가치", "₩660"],
    ["현금청산금액", "₩700"],
  ];
  const segs = [
    [10, 220, "주식보상비용(급여)", "₩600", CRITICAL_COLOR],
    [220, 400, "자본거래손실", "₩60", BLUE_COLOR],
    [400, 580, "주식보상비용(급여)", "₩40", CRITICAL_COLOR],
  ];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      {ticks.map((x, i) => (
        <g key={x}>
          <text x={x} y={18} fontSize={11.5} fill={P} textAnchor="middle">{boxes[i][1]}</text>
          <rect x={x - 70} y={26} width={140} height={34} rx={2} fill="#2A3038" stroke="#8A8F98" />
          <text x={x} y={48} fontSize={12.5} fill="#EDE7D9" textAnchor="middle">{boxes[i][0]}</text>
          <line x1={x} y1={60} x2={x} y2={112} stroke="#8A8F98" strokeWidth={1.3} />
        </g>
      ))}
      {segs.map(([a, b, t, amt, c]) => (
        <g key={a}>
          <text x={(a + b) / 2} y={90} fontSize={12} fill="#EDE7D9" textAnchor="middle">{t}</text>
          <line x1={a + 4} y1={104} x2={b - 2} y2={104} stroke={B} strokeWidth={2} />
          <polygon points={`${b - 1},104 ${b - 9},100 ${b - 9},108`} fill={B} />
          <text x={(a + b) / 2} y={130} fontSize={12} fontWeight={700} fill={c} textAnchor="middle">{amt}</text>
        </g>
      ))}
    </svg>
  );
}

/** 암기할 틀 — 누적보상비용 (P × Q × 1/n). mod=true 면 조건변경 증분 칸까지 */
function FaSbpCumFrame({ accent, cash = false, mod = false }) {
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const td = { ...frameTd, fontSize: 12.5, textAlign: "center", verticalAlign: "middle" };
  const tdL = { ...frameTdLabel, fontSize: 12.5, verticalAlign: "middle" };
  const P = cash ? "보고기간말 FV" : "부여일 FV";
  const rows = [
    ["×1말 누적비용", "1", "0"],
    ["×2말 누적비용", "2", "1"],
  ];
  return (
    <FrameBox
      accent={accent}
      label={mod ? "암기할 틀 — 계약조건변경 누적보상비용" : "암기할 틀 — 누적보상비용"}
    >
      <div style={{ overflowX: "auto", marginBottom: 12 }}>
        <table style={{ width: "100%", minWidth: mod ? 680 : 480, borderCollapse: "collapse" }}>
          <thead>
            {mod ? (
              <>
                <tr>
                  <th style={th} rowSpan={2}>시 점</th>
                  <th style={th} colSpan={3}>기존계약</th>
                  <th style={th} rowSpan={2} />
                  <th style={th} colSpan={3}>증분 (조건변경)</th>
                  <th style={th} rowSpan={2}>누적보상비용</th>
                </tr>
                <tr>
                  <th style={th}>기존P</th>
                  <th style={th}>Q</th>
                  <th style={th}>1/n</th>
                  <th style={th}>증분P</th>
                  <th style={th}>Q</th>
                  <th style={th}>1/n</th>
                </tr>
              </>
            ) : (
              <tr>
                <th style={th}>시 점</th>
                <th style={th}>P</th>
                <th style={th}>Q</th>
                <th style={th}>1/n</th>
                <th style={th}>누적보상비용</th>
              </tr>
            )}
          </thead>
          <tbody>
            {rows.map(([when, k, r], i) => (
              <tr key={when}>
                <td style={tdL}>
                  {when}
                  {mod && i === 0 && <div style={{ ...memo, fontWeight: 400 }}>(조건변경일)</div>}
                </td>
                <td style={td}>{cash ? <VK>{P}</VK> : <K>{P}</K>}</td>
                <td style={td}>× <K>인원 × 개수</K></td>
                <td style={td}>× <K>{k}/총기간</K></td>
                {mod && (
                  <>
                    <td style={td}>+</td>
                    <td style={td}><K>변경후 FV − 변경전 FV</K></td>
                    <td style={td}>× <K>인원 × 개수</K></td>
                    <td style={td}>× {r === "0" ? <VK>0/잔여기간</VK> : <K>{r}/잔여기간</K>}</td>
                  </>
                )}
                <td style={td}>×××</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ ...body, marginBottom: 4 }}>
        ⇒ 당기 주식보상비용 = <K>당기말 누적보상비용 − 전기말 누적보상비용</K>
      </div>
      <div style={{ ...body, fontSize: 12, borderTop: "1px solid #2A3038", paddingTop: 10, marginTop: 8 }}>
        {mod ? (
          <>
            <div>• 기존P : 부여일 공정가치 그대로 — <K>재측정하지 않음</K></div>
            <div>• Q : 매 연도말 <K>기대가득수량</K> (기존·증분 같은 Q 사용)</div>
            <div>• 증분P : <K>조건변경일</K>에 측정한 변경후 FV − 변경전 FV</div>
            <div>• 증분 1/n : 분모는 <K>조건변경일 ~ 가득일 잔여기간</K>, 변경일 당일은 0</div>
            <div>• 행사수량 증가 : 증분P = 추가분의 변경일 FV, 증분 Q = <K>추가된 수량</K></div>
            <div>• 불리한 계약변경 : 증분 칸 <VK>없음</VK> — 기존계약만 계속 인식</div>
          </>
        ) : (
          <>
        {cash ? (
          <div>• P : 매 보고기간말 <VK>공정가치로 재측정</VK> — 가득 후에도 <K>결제될 때까지</K> 계속 <span style={memo}>(not 부여일 FV)</span></div>
        ) : (
          <div>• P : 부여일 공정가치 그대로 — <K>재측정하지 않음</K> <span style={memo}>(가득 후 비용 없음)</span></div>
        )}
        <div>• Q : 매 연도말 <K>기대가득수량</K>, 가득기간 종료시 <K>실제 가득수량</K></div>
        <div>• 1/n : <K>경과기간 / 총가득기간</K>{!cash && ", 즉시 가득이면 1/1"}</div>
        {cash && (
          <div>• 행사분 : 장부금액과 <K>내재가치(주가 − 행사가)</K> 지급액의 차이는 당기손익</div>
        )}
          </>
        )}
      </div>
    </FrameBox>
  );
}

/** 암기할 틀 — 현금결제형 → 주식결제형 조건변경 */
function FaSbpCashModFrame({ accent }) {
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const td = { ...frameTd, fontSize: 12.5, textAlign: "center", verticalAlign: "middle" };
  const tdL = { ...frameTdLabel, fontSize: 12.5, verticalAlign: "middle" };
  const rows = [
    ["×1말 누적비용", "현금결제형 (부채)", <VK>보고기간말 FV</VK>, "1", "×××"],
    ["×2말 대체 직전", "현금결제형 (부채)", <VK>조건변경일 현금 FV</VK>, "2", "Ⓐ"],
    ["×2말 대체 후", "주식결제형 (자본)", <K>조건변경일 주식 FV</K>, "2", "Ⓑ"],
    ["×3말 누적비용", "주식결제형 (자본)", <K>조건변경일 주식 FV</K>, "3", "×××"],
  ];
  return (
    <FrameBox accent={accent} label="암기할 틀 — 현금결제형 → 주식결제형 조건변경">
      <div style={{ overflowX: "auto", marginBottom: 12 }}>
        <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={th}>시 점</th>
              <th style={th}>구 분</th>
              <th style={th}>P</th>
              <th style={th}>Q</th>
              <th style={th}>1/n</th>
              <th style={th}>누적보상비용</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([when, kind, p, k, amt], i) => (
              <tr key={when} style={i === 2 ? { borderTop: `2px solid ${CRITICAL_COLOR}` } : undefined}>
                <td style={tdL}>{when}</td>
                <td style={td}>{kind}</td>
                <td style={td}>{p}</td>
                <td style={td}>× <K>인원 × 개수</K></td>
                <td style={td}>× <K>{k}/총기간</K></td>
                <td style={td}>{amt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ ...body, marginBottom: 2 }}>
        ⇒ 대체 차이 <K>Ⓑ − Ⓐ</K> : <VK>즉시 당기손익</VK> <span style={memo}>(not 자본거래이익)</span>
      </div>
      <div style={{ ...body, marginBottom: 4 }}>
        ⇒ 당기 주식보상비용 = <K>당기말 누적 − 전기말 누적</K> (대체연도는 대체 직전 Ⓐ까지 + 대체 차이)
      </div>
      <div style={{ ...body, fontSize: 12, borderTop: "1px solid #2A3038", paddingTop: 10, marginTop: 8 }}>
        <div>• 대체 전 P : 매 보고기간말 FV로 <VK>재측정</VK> (현금결제형)</div>
        <div>• 대체 후 P : <K>조건변경일</K>의 주식결제형 FV로 고정 <span style={memo}>(not 최초일 FV)</span></div>
        <div>• 대체 후 n : <K>기존에 제공받은 정도까지만</K> 자본 인식 — 가득기간이 연장·단축되면 <K>변경된 총기간</K> 반영</div>
      </div>
    </FrameBox>
  );
}

/** 현금결제형 보상원가 — 장기미지급비용(FV) → 차변 (고정 px 좌표) */
function FaSbpCashCostFlow() {
  const W = 640;
  const H = 130;
  const L = "#C7C2B4";
  const up = (x, y) => <polygon points={`${x},${y} ${x - 4},${y + 8} ${x + 4},${y + 8}`} fill={L} />;
  const box = (x, label, fv) => (
    <g>
      <rect x={x} y={20} width={280} height={36} rx={3} fill="#2A3038" stroke="#3A4048" />
      <text x={x + 14} y={43} fontSize={12.5} fill="#EDE7D9">{label}</text>
      <text x={x + 240} y={43} fontSize={12} fill="#C7C2B4" textAnchor="end">×××</text>
      {fv && (
        <g>
          <circle cx={x + 256} cy={60} r={13} fill="#3A4048" stroke="#8A8F98" />
          <text x={x + 256} y={64} fontSize={10.5} fill="#EDE7D9" textAnchor="middle">FV</text>
        </g>
      )}
    </g>
  );
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      {box(20, "(차) 자산 or 용역비용", false)}
      {box(340, "(대) 장기미지급비용", true)}
      <polyline points="596,73 596,96 160,96 160,64" fill="none" stroke={L} strokeWidth={1.3} />
      {up(160, 57)}
      <text x={378} y={116} fontSize={12} fill="#EDE7D9" textAnchor="middle">원칙</text>
    </svg>
  );
}

function FaSbpCashContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const arrow = { ...body, marginBottom: 6, paddingLeft: 16, textIndent: -16 };
  const item = { ...body, marginBottom: 8, paddingLeft: 26, textIndent: -26 };
  const tag = (t) => <span style={{ ...memo, fontSize: 12, fontWeight: 400, marginLeft: 8 }}>{t}</span>;
  const fn = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊{n}</sup>;
  const sup = (t) => <sup style={{ fontSize: 9 }}>{t}</sup>;
  const important = (
    <span
      style={{
        fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF",
        background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginRight: 6,
      }}
    >
      중요
    </span>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.15 주식기준보상" title="현금결제형 주식기준보상거래" />

        <FaSbpCumFrame accent={ACCENT} cash />
        <FaSbpCashModFrame accent={ACCENT} />

        {/* 1. 보상원가의 산정 */}
        <ContentBox accent={ACCENT} label={<>1. 보상원가의 산정 {tag("다름")}</>}>
          <div style={item}>
            (1) 보상원가의 최초인식 : 권리부여일에 부여한 보상의 공정가치를 측정하여 부채로 인식
          </div>
          <div style={item}>
            (2) 공정가치의 후속측정 : 부채가 <VK>결제될 때까지</VK> 매 보고기간말과 최종결제일에 부채의
            공정가치를 재측정하고, <K>재측정손익은 당기손익으로 인식</K>
          </div>
          <div style={{ overflowX: "auto", marginTop: 6 }}>
            <FaSbpCashCostFlow />
          </div>
        </ContentBox>

        {/* 2. 보상수량의 산정 */}
        <ContentBox accent={ACCENT} label={<>2. 보상수량의 산정 {tag("동일")}</>}>
          <div style={item}>
            (1) 가득기간 진행중 : 가득될 것으로 예상되는 수량에 대한 최선의 추정치인 기대가득수량을 기준으로
            인식함
          </div>
          <div style={{ ...item, marginBottom: 2 }}>(2) 가득기간 종료시 : 실제 가득된 수량을 기준으로 인식함</div>
        </ContentBox>

        {/* 3. 총보상원가의 인식방법 */}
        <ContentBox accent={ACCENT} label={<>3. 총보상원가의 인식방법 {tag("동일")}</>}>
          <div style={item}>
            (1) 즉시 가득되는 경우 : 총보상원가 전부를 부여일에 즉시 인식하고 그에 상응하여 부채의 증가를 인식
          </div>
          <div style={{ ...item, marginBottom: 2 }}>
            (2) 용역제공조건이 있는 경우 : 총보상원가를 가득기간에 배분하여 인식하며, 그에 상응하여 부채항목의
            증가를 인식
          </div>
        </ContentBox>

        {/* 4. 권리행사시 : 현금결제 */}
        <ContentBox accent={ACCENT} label={<>4. 권리행사시 : 현금결제 {tag("다름")}</>}>
          <div style={{ ...body, marginBottom: 6 }}>
            행사시 장기미지급비용 장부금액과 현금지급액인{" "}
            <K>행사일의 내재가치(주식가격−행사가격)의 차이는 당기손익으로 인식</K>
          </div>
          <FaJeTable
            rows={[
              ["용역제공일", [["주식보상비용", "×××"]], [["장기미지급비용", "×××"]]],
              [
                "권리행사일",
                [["장기미지급비용", <>×××{sup("*1")}</>], ["주식보상비용", "×××"]],
                [["현금", <>×××{sup("*2")}</>]],
                <>
                  {sup("*1")} 행사일의 장부금액 　 {sup("*2")} 행사일의 주가−행사가격
                </>,
              ],
            ]}
          />
        </ContentBox>

        {/* 5. 권리소멸시 */}
        <ContentBox accent={ACCENT} label="5. 권리소멸시">
          <div style={{ ...body, marginBottom: 6 }}>
            권리행사가능기간이 종료되어 가득된 부채가 추후 소멸되는 경우에는 기인식한 보상원가를{" "}
            <K>전액 당기손익으로 환입</K>
          </div>
          <FaJeTable
            rows={[
              [
                "권리소멸일",
                [["장기미지급비용", <>×××{sup("*1")}</>]],
                [
                  [
                    <>
                      주식보상비용환입
                      <span style={{ color: CRITICAL_COLOR, fontSize: 11 }}>(채무면제)</span>
                      {fn(1)}
                    </>,
                    "×××",
                  ],
                ],
                <>{sup("*1")} 소멸시점의 장부금액(전기말 공정가치)</>,
              ],
            ]}
          />
          <div style={{ ...memo, marginTop: 6 }}>＊1 주식보상비용환입 : not 자본거래이익</div>
        </ContentBox>

        {/* 6. 현금결제형에서 주식결제형으로의 조건변경 */}
        <ContentBox
          accent={ACCENT}
          label={<>{important}6. 현금결제형에서 주식결제형으로의 조건변경 : 출자전환과 유사</>}
        >
          <div style={item}>
            <span style={{ ...memo, marginRight: 6 }}>1단계</span>(1) 주식결제형의 공정가치 측정 :{" "}
            <K>조건변경일</K>
            {fn(1)}에 부여된 지분상품의 공정가치를 측정한 후 재화나 용역을{" "}
            <K>기존에 제공받은 정도까지만</K> 조건변경일에 자본으로 인식하고, 이후에는 자본요소의 재측정을
            수행하지 않음
          </div>
          <div style={item}>
            <span style={{ ...memo, marginRight: 6 }}>2단계</span>(2) 현금결제형 청산손익의 인식 : 조건변경일
            현재의 현금결제형 관련 <K>부채를 제거한 후</K> 인식된 주식결제형 자본의{" "}
            <K>차이는 즉시 당기손익</K>
            {fn(2)}
            <K>으로 인식</K>
          </div>
          <div style={arrow}>
            ⇒ 현금결제형이 주식결제형으로 조건이 변경되면서 가득기간이 연장되거나 단축되는 경우 이를 반영하여
            주식결제형 주식보상비용을 산정함
          </div>
          <div style={{ ...memo, marginTop: 6 }}>＊1 조건변경일 : not 최초일</div>
          <div style={memo}>＊2 당기손익 : not 자본거래이익</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-sbp-cash" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaSbpChoiceContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const arrow = { ...body, marginBottom: 6, paddingLeft: 16, textIndent: -16 };
  const item = { ...body, marginBottom: 8, paddingLeft: 26, textIndent: -26 };
  const sub = { ...body, color: "#EDE7D9", marginBottom: 4 };
  const td = { ...frameTd, fontSize: 12.5, textAlign: "center" };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const tag = (t) => <span style={{ ...memo, fontSize: 12, fontWeight: 400, marginLeft: 8 }}>{t}</span>;
  const fn = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊{n}</sup>;
  const sup = (t) => <sup style={{ fontSize: 9 }}>{t}</sup>;
  const pm = (t) => <span style={{ ...memo, marginRight: 4 }}>{t}</span>;
  const recog = (t, dashed) => (
    <span style={{ color: CRITICAL_COLOR, fontSize: 11, marginRight: 6, whiteSpace: "nowrap" }}>
      <span style={{ borderBottom: `1.5px ${dashed ? "dashed" : "solid"} ${CRITICAL_COLOR}` }}>{t}</span> →
    </span>
  );
  const green = { borderTop: `3px solid ${MNEMONIC_BG}` };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.15 주식기준보상"
          title={
            <>
              선택형 주식기준보상거래{" "}
              <span style={{ ...memo, fontSize: 14, fontWeight: 400 }}>: 실질에 따름</span>
            </>
          }
        />

        {/* 1. 선택형 주식기준보상거래 — 선택권한별 정리 */}
        <ContentBox accent={ACCENT} label="1. 선택형 주식기준보상거래">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 680, borderCollapse: "collapse", fontSize: 12.5 }}>
              <thead>
                <tr>
                  <th style={th}>선택권한</th>
                  <th style={th}>거래의 실질</th>
                  <th style={th}>(차)</th>
                  <th style={th}>(대)</th>
                  <th style={th} />
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdL} rowSpan={3}>회사 선택형</td>
                  <td style={{ ...td, textAlign: "left" }}>
                    <span style={memo}>*</span>일반적인 경우(원칙)
                  </td>
                  <td style={{ ...td, fontFamily: mono }}>용역자산 ×××</td>
                  <td style={{ ...td, fontFamily: mono, textAlign: "left" }}>
                    <K>미교부주식 ×××</K>
                    <div style={{ ...memo, fontFamily: "inherit" }}>
                      ↳ if 초과결제시 : <span style={{ color: CRITICAL_COLOR }}>NI손실로 인식</span>
                    </div>
                  </td>
                  <td style={{ ...td, textAlign: "left" }}>
                    <span style={memo}>← 주식결제형 간주</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...td, textAlign: "left" }} colSpan={4}>
                    <span style={memo}>↓ 현금결제의무존재시</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...td, textAlign: "left" }}>특수한 경우(예외)</td>
                  <td style={{ ...td, fontFamily: mono }}>용역자산 ×××</td>
                  <td style={{ ...td, fontFamily: mono, textAlign: "left" }}>미지급현금 ×××</td>
                  <td style={{ ...td, textAlign: "left" }}>
                    <span style={memo}>← 현금결제형 강제</span>
                  </td>
                </tr>
                <tr>
                  <td style={tdL} rowSpan={2}>종업원 선택형</td>
                  <td style={{ ...td, textAlign: "left" }} rowSpan={2}>
                    <span style={memo}>**</span>복합결제의무 존재
                  </td>
                  <td style={{ ...td, fontFamily: mono }} rowSpan={2}>용역자산 ×××</td>
                  <td style={{ ...td, fontFamily: mono, textAlign: "left" }}>미지급현금 ×××</td>
                  <td style={{ ...td, textAlign: "left" }}>
                    <span style={memo}>← 현금결제형 기본</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...td, fontFamily: mono, textAlign: "left" }}>전환권대가 ×××</td>
                  <td style={{ ...td, textAlign: "left" }}>
                    <span style={memo}>← 주식전환권 추가</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2. 회사가 결제방식을 선택 */}
        <ContentBox
          accent={ACCENT}
          label={<>2. 회사가 결제방식을 선택할 수 있는 주식기준보상거래 (상환우선주와 동일논리) {tag("강제")}</>}
        >
          <div style={item}>
            (1) <Ex>예외</Ex>현금지급의무가 있는 경우 : 현금결제형 주식기준보상거래로 보아{" "}
            <K>보상원가 전액을 부채요소로 회계처리</K>
          </div>
          <div style={{ ...arrow, paddingLeft: 42, marginBottom: 12 }}>
            ⇒ 법률에 의해 주식발행이 금지되었거나, 현금으로 결제한 과거의 실무관행이 있거나
            현금결제정책이 명백히 규정되어 있는 경우, 혹은 종업원이 현금결제를 요구할 때마다 일반적으로
            기업이 이를 수용하는 경우라면 현금지급의무가 있는 것으로 간주함{" "}
            <span style={memo}>: 주식발행이 불가능한 상황임</span>
          </div>
          <div style={item}>
            (2) <Ex>원칙</Ex>현금지급의무가 없는 경우 : 현금을 지급해야 하는 현재의무가 없는 경우에는{" "}
            <K>주식결제형 주식기준보상거래로 보아</K> 보상원가 전액을 자본요소로 회계처리
          </div>
          <div style={{ ...arrow, paddingLeft: 42, marginBottom: 2 }}>
            ⇒ 권리행사일에 기업이 주식발행을 선택하는 경우 주식결제형과 동일하게 회계처리하고, 현금지급을
            선택하는 경우 주식결제형의 현금청산으로 회계처리를 수행함
          </div>
        </ContentBox>

        {/* 3. 종업원이 결제방식을 선택 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              <span style={{ color: CRITICAL_COLOR, marginRight: 4 }}>★★</span>3. 종업원이 결제방식을 선택할 수
              있는 주식기준보상거래 (전환사채와 동일논리) {tag("선택")}
            </>
          }
        >
          <div style={sub}>
            <Ex>최초시</Ex>(1) 권리부여일
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 6 }}>
            부채요소인 거래상대방의 현금결제요구권과 자본요소인{fn(1)} 거래상대방의 지분상품결제요구권이
            포함된 <VK>복합금융상품을 부여한 것으로 간주</VK>
          </div>
          <div style={{ ...arrow, paddingLeft: 30 }}>
            ⇒ 선택형주식기준보상거래의 총공정가치를 <K>현금결제형에 우선배분</K>하고,{" "}
            <K>잔여금액을 주식결제형인 전환권에 배분</K>한 후 현금결제요소는 재측정하면서 주식보상비용을
            안분하며, 주식결제요소는 재측정을 수행하지 않으면서 주식보상비용으로 안분함
          </div>
          <div style={{ ...arrow, paddingLeft: 30 }}>
            ⇒ 1단계 부여한 보상의 총공정가치 (간접측정) : Max [ 현금결제형 공정가치 or 주식결제형 공정가치 ]
          </div>
          <div style={{ ...arrow, paddingLeft: 30 }}>
            ⇒ 2단계 부여한 보상의 총공정가치 (증분배분) : (우선)현금결제형 공정가치 + (잔여)전환권대가 공정가치
          </div>
          <div style={{ ...memo, paddingLeft: 14, marginBottom: 12 }}>＊1 자본요소인 : 전환권 요소</div>

          <div style={{ ...body, color: "#EDE7D9", paddingLeft: 14, marginBottom: 6 }}>
            [전환사채와 주식기준보상거래와의 비교]
          </div>
          <div style={{ overflowX: "auto", paddingLeft: 14, marginBottom: 16 }}>
            <table style={{ width: "100%", minWidth: 600, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>재무상태표 분류</th>
                  <th style={th}>최초인식</th>
                  <th style={th}>후속측정</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdL} rowSpan={2}>전환사채</td>
                  <td style={{ ...td, textAlign: "left" }}>일반사채 부분</td>
                  <td style={td}>부 채</td>
                  <td style={td}>{pm("우선")}공정가치</td>
                  <td style={td}>{recog("미인식", true)}상각후원가</td>
                </tr>
                <tr>
                  <td style={{ ...td, textAlign: "left" }}>전환권대가 부분</td>
                  <td style={td}>자 본</td>
                  <td style={td}>{pm("잔여")}공정가치</td>
                  <td style={td}>최초원가</td>
                </tr>
                <tr>
                  <td style={{ ...tdL, ...green }} rowSpan={2}>
                    종업원선택형
                    <br />
                    주식기준보상거래
                  </td>
                  <td style={{ ...td, ...green, textAlign: "left" }}>현금결제 부분</td>
                  <td style={{ ...td, ...green }}>부 채</td>
                  <td style={{ ...td, ...green }}>{pm("우선")}공정가치</td>
                  <td style={{ ...td, ...green }}>{recog("인식", false)}공정가치</td>
                </tr>
                <tr>
                  <td style={{ ...td, textAlign: "left" }}>주식전환권 부분</td>
                  <td style={td}>자 본</td>
                  <td style={td}>{pm("잔여")}공정가치</td>
                  <td style={td}>최초원가</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={sub}>
            <Ex>안분시</Ex>(2) 가득기간 중의 회계처리{" "}
            <span style={memo}>— 현금결제부분 : 재측정 후 안분 / 전환권부분 : 최초금액 안분</span>
          </div>
          <div style={{ ...body, paddingLeft: 14, marginBottom: 14 }}>
            부여한 복합금융상품의 대가로 제공받는 재화나 용역은 각각의 구성요소별로 구분하여 측정을 수행하며,
            가득기간에 걸쳐 주식보상비용을 인식
          </div>

          <div style={sub}>(3) 권리행사일의 회계처리</div>
          <div style={{ ...item, paddingLeft: 40 }}>
            ① 거래상대방이 주식결제선택시 : 부채를 발행되는 지분상품의 대가로 보아 자본으로 직접 대체
          </div>
          <div style={{ ...item, paddingLeft: 40 }}>
            ② 거래상대방이 현금결제선택시 : 현금지급액은 모두 부채의 상환액으로 보며, 이미 인식한 자본요소는
            계속 자본항목으로 인식
          </div>
          <FaJeTable
            rows={[
              [
                <>재화·용역<br />수령일</>,
                [["주식보상비용", <>×××{sup("*1")}</>]],
                [["장기미지급비용", <>×××{sup("*2")}</>], ["전환권대가", <>×××{sup("*3")}</>]],
                <>
                  {sup("*1")} 재화나 용역의 총공정가치
                  <br />
                  {sup("*2")} 부채요소의 매 연도말 공정가치
                  <br />
                  {sup("*3")} 자본요소의 부여일 공정가치
                </>,
              ],
              [
                <>주식결제시<div style={memo}>(전환권 행사)</div></>,
                [["장기미지급비용", <>×××{sup("*1")}</>], ["전환권대가", <>×××{sup("*2")}</>]],
                [["자본금", "×××"], ["주식발행초과금", "×××"]],
                <>
                  {sup("*1")} 부채요소의 결제일 공정가치
                  <br />
                  {sup("*2")} 자본요소의 부여일 공정가치
                </>,
              ],
              [
                <>현금결제시<div style={memo}>(현금권 행사)</div></>,
                [["장기미지급비용", <>×××{sup("*1")}</>]],
                [["현금", "×××"]],
              ],
              [
                "",
                [["전환권대가", <>×××{sup("*2")}</>]],
                [["자본소멸이익", "×××"]],
                <>
                  {sup("*1")} 부채요소의 결제일 공정가치(내재가치)
                  <br />
                  {sup("*2")} 자본요소의 부여일의 공정가치
                </>,
              ],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-fa-sbp-choice" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaSbpEquityContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const arrow = { ...body, marginBottom: 6, paddingLeft: 16, textIndent: -16 };
  const item = { ...body, marginBottom: 8, paddingLeft: 26, textIndent: -26 };
  const td = { ...frameTd, fontSize: 12.5 };
  const tdL = { ...frameTdLabel, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5, textAlign: "center" };
  const tag = (t) => <span style={{ ...memo, fontSize: 12, fontWeight: 400, marginLeft: 8 }}>{t}</span>;
  const important = (
    <span
      style={{
        fontFamily: mono, fontSize: 10.5, fontWeight: 700, color: "#FFFFFF",
        background: CRITICAL_COLOR, borderRadius: 3, padding: "2px 6px", marginRight: 6,
      }}
    >
      중요
    </span>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.15 주식기준보상" title="주식결제형 주식기준보상거래" />

        <FaSbpCumFrame accent={ACCENT} />
        <FaSbpCumFrame accent={ACCENT} mod />

        {/* 1. 보상원가의 산정 */}
        <ContentBox accent={ACCENT} label={<>1. 보상원가의 산정 {tag("단위 P")}</>}>
          <div style={item}>
            (1) 보상원가의 최초인식 : 제공받는 <K>보상의 공정가치를 측정하여 자본으로 인식</K>
          </div>
          <div style={item}>
            (2) 보상원가의 후속측정 : 자본을 후속적으로 <VK>재측정하지 아니함</VK>{" "}
            <span style={memo}>(예외 : 내재가치 측정시)</span>
          </div>
          <div style={{ overflowX: "auto", margin: "6px 0 14px" }}>
            <FaSbpCostFlow />
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            [공정가치 측정 우선순위 : 현물출자논리와 동일]
          </div>
          <div style={{ overflowX: "auto", marginBottom: 14 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>우선순위</th>
                  <th style={th}>공정가치 측정 대상</th>
                  <th style={th}>최초인식의 금액</th>
                  <th style={th}>후속 재측정</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...tdL, textAlign: "center" }}>1순위</td>
                  <td style={td}>제공받는 재화나 용역</td>
                  <td style={td}>직접적 측정 : <K>제공받는 재화나 용역</K>의 공정가치</td>
                  <td style={td}>재측정을 금지</td>
                </tr>
                <tr>
                  <td style={{ ...tdL, textAlign: "center" }}>2순위</td>
                  <td style={td}>부여한 지분상품</td>
                  <td style={td}>간접적 측정 : <K>부여한 지분상품</K>의 공정가치</td>
                  <td style={td}>재측정을 금지</td>
                </tr>
                <tr>
                  <td style={{ ...tdL, textAlign: "center" }}>3순위</td>
                  <td style={td}>부여한 지분상품</td>
                  <td style={td}>보충적 측정 : 부여한 지분상품의 <K>내재가치</K></td>
                  <td style={td}><VK>내재가치 재측정</VK></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={arrow}>
            ⇒ <Ex>2순위</Ex>부여한 지분상품이 <K>행사가액이 없는 주식인 경우</K> 공정가치는 기업 주식의
            공정가치인 <K>시장가격으로 측정</K>하며, 부여한 주식이 가득된 뒤에 배당제한이나 양도제한이
            있으면, 이를 고려하여 공정가치를 측정함
          </div>
          <div style={{ ...arrow, marginBottom: 2 }}>
            ⇒ <Ex>2순위</Ex>부여한 지분상품이 <K>행사가액이 있는 주식선택권인 경우 공정가치는</K> 동일한
            조건의 옵션이 시장에서 거래되지 않으므로, <K>옵션가격결정모형을 적용</K>하여 추정함
          </div>
          <div style={{ ...memo, paddingLeft: 16, marginBottom: 4 }}>↓ 불가능하다면</div>
          <div style={arrow}>
            ⇒ <Ex>3순위</Ex>부여한 지분상품이 행사가액이 있는 옵션인 주식선택권인 경우 공정가치를 신뢰성
            있게 추정할 수 없을 수 있으며, 이 경우 <K>주식인수권의 내재가치로 최초 측정</K>하고, 이후 매
            보고기간 말과 최종결제일에 내재가치를 재측정하고 내재가치의 변동액은 당기손익으로 인식
          </div>
        </ContentBox>

        {/* 2. 보상수량의 산정 */}
        <ContentBox accent={ACCENT} label={<>2. 보상수량의 산정 {tag("Q")}</>}>
          <div style={item}>
            (1) 가득기간 진행중 : 가득될 것으로 예상되는 수량에 대한 최선의 추정치인{" "}
            <K>기대가득수량을 기준</K>으로 인식함
          </div>
          <div style={{ ...item, marginBottom: 2 }}>
            (2) 가득기간 종료시 : <VK>실제 가득된 수량을 기준</VK>으로 인식함{" "}
            <span style={memo}>← (1)에서 조정필수</span>
          </div>
        </ContentBox>

        {/* 3. 총보상원가의 인식방법 */}
        <ContentBox accent={ACCENT} label={<>3. 총보상원가의 인식방법 {tag("1/n")}</>}>
          <div style={item}>
            (1) 즉시 가득되는 경우 : 총보상원가를 부여일에 즉시 인식하고 그에 상응하여 자본항목의 증가를
            해당시점에 인식
          </div>
          <div style={item}>
            (2) <K>용역제공조건</K>이 있는 경우 : 총보상원가를 용역제공기간에 배분하여 인식하며, 그에
            상응하여 자본항목의 증가를 <K>해당기간에 인식</K>
          </div>
        </ContentBox>

        {/* 4. 권리행사시 : 주식결제 */}
        <ContentBox accent={ACCENT} label={<>4. 권리행사시 : 주식결제 {tag("제거시")}</>}>
          <div style={item}>
            (1) 신주발행시 : 권리행사로 <K>납입되는 금액과</K> 자본항목에 계상되어 있는 <K>주식선택권</K>
            (부여일의 공정가치)<K>의 합계액을</K> <K>주식의 발행가액</K>으로 인식{" "}
            <span style={memo}>← not 발행일의 주가를 적용</span>
          </div>
          <div style={{ overflowX: "auto", marginTop: 10 }}>
            <FaSbpEmployeeFlow />
          </div>
        </ContentBox>

        {/* 5. 권리소멸시 */}
        <ContentBox accent={ACCENT} label="5. 권리소멸시">
          <div style={{ ...body, marginBottom: 6 }}>
            가득된 권리가 소멸하는 경우에는 <K>보상원가를 환입하지 않고</K>, 이미 인식한 자본항목은{" "}
            <K>계속 자본항목으로 인식</K>
          </div>
          <FaJeTable
            rows={[
              [
                "권리소멸일",
                [["주식선택권(자본조정)", <>3,000<sup style={{ fontSize: 9 }}>*1</sup></>]],
                [["자본소멸이익(자본잉여금)", "3,000"]],
                <><sup style={{ fontSize: 9 }}>*1</sup> 부여일의 공정가치</>,
              ],
            ]}
          />
          <div style={{ ...arrow, marginTop: 10 }}>
            ⇒ <Ex>유의</Ex>하지만, 종업원에게 부여한 권리가 가득기간 중 종업원의 퇴사로 인해 소멸하는
            경우에는 <K>보상원가를 환입하여 당기손익에 반영</K>함{" "}
            <span style={memo}>← 누적개념으로 자동계산</span>
          </div>
        </ContentBox>

        {/* 6. 주식결제형 주식기준보상거래의 특수상황 */}
        <ContentBox accent={ACCENT} label="6. 주식결제형 주식기준보상거래의 특수상황">
          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            (1) 성과조건의 주식기준보상거래
          </div>
          <div style={{ overflowX: "auto", marginBottom: 10 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>성과조건의 유형</th>
                  <th style={th}>최초인식시 보상원가</th>
                  <th style={th}>후속사건의 반영여부</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdL}>
                    <span style={{ ...memo, fontWeight: 400, marginRight: 6 }}>비주가연계 →</span>
                    비시장성과조건
                  </td>
                  <td style={td}>최선의 추정치를 이용하여 추정</td>
                  <td style={td}>
                    <span style={{ ...memo, marginRight: 6 }}>조정반영 →</span>
                    추정치를 변경하는 것이 필수
                  </td>
                </tr>
                <tr>
                  <td style={tdL}>
                    <span style={{ ...memo, fontWeight: 400, marginRight: 6 }}>주가연계 →</span>
                    시장성과조건
                  </td>
                  <td style={td}>
                    <span style={{ ...memo, marginRight: 6 }}>(=)</span>
                    최선의 추정치를 이용하여 추정
                  </td>
                  <td style={td}>
                    <span style={{ ...memo, marginRight: 6 }}>조정금지 → (≠)</span>
                    추정치를 변경하는 것이 금지
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ ...arrow, marginBottom: 16 }}>
            ⇒ 시장조건의 경우 부여일에 해당 시장성과조건을 고려하여 옵션의 공정가치를 추정하므로 후속적으로
            발생하는 조건의 변경효과를 추가로 인식하지 않음
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            (2) {important}주식결제형의 중도 현금청산 <span style={memo}>(재매입)</span>
          </div>
          <div style={{ overflowX: "auto", marginBottom: 10 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구분</th>
                  <th style={th}>인식 방법</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...tdL, borderBottom: `2px solid ${CRITICAL_COLOR}` }}>1단계 : 미인식 잔여보상비용의 인식</td>
                  <td style={{ ...td, borderBottom: `2px solid ${CRITICAL_COLOR}` }}>
                    자본항목이 즉시 가득된 것으로 보아 <K>잔여보상비용을 즉시 인식</K>
                  </td>
                </tr>
                <tr>
                  <td style={tdL}>2단계 : 자본항목 현금청산손익 인식</td>
                  <td style={td}>
                    자본항목의 장부금액과 지급하는 현금의 차이는 <K>자본거래손익 인식</K>
                  </td>
                </tr>
                <tr>
                  <td style={tdL}>3단계 : 초과결제손익의 인식</td>
                  <td style={td}>
                    자본항목의 청산일 공정가치를 <VK>초과한 결제액은 당기손익 인식</VK>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={arrow}>
            ⇒ <Ex>유의</Ex>중도 청산되는 경우 가득기간 종료일의 예상수량이 아닌 중도청산일 현재의{" "}
            <K>실제수량을 기준으로</K> 잔여보상원가를 비용으로 인식해야 함
          </div>
          <div style={{ overflowX: "auto", marginTop: 10, marginBottom: 16 }}>
            <FaSbpSettleFlow />
          </div>

          <div style={{ ...body, color: "#EDE7D9", marginBottom: 6 }}>
            (3) {important}주식결제형의 계약조건변경{" "}
            <span style={memo}>: 행사가액 ↓↑, 행사수량 ↑↓, 가득기간 ↓↑ By 기존계약비용</span>
          </div>
          <div style={{ overflowX: "auto", marginBottom: 6 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>관련된 회계처리</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdL} rowSpan={3}>종업원에게<br />유리한 계약변경</td>
                  <td style={td}>행사가격의 인하</td>
                  <td style={td}>기존비용 기존기간동안 인식 + <VK>증분비용 잔여기간동안 인식</VK></td>
                </tr>
                <tr>
                  <td style={td}>행사수량의 증가</td>
                  <td style={td}>기존비용 기존기간동안 인식 + <VK>증분비용 잔여기간동안 인식</VK></td>
                </tr>
                <tr>
                  <td style={td}>가득기간의 축소</td>
                  <td style={td}>기존비용 축소기간에 걸쳐 인식</td>
                </tr>
                <tr>
                  <td style={tdL} rowSpan={3}>종업원에게<br />불리한 계약변경</td>
                  <td style={td}>행사가격의 인상</td>
                  <td style={td}>기존비용 기존기간동안 인식</td>
                </tr>
                <tr>
                  <td style={td}>행사수량의 감소</td>
                  <td style={td}>
                    <K>기존비용 즉시 당기손익 인식 후 자본거래소멸이익</K>
                    <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup> <K>인식</K>
                  </td>
                </tr>
                <tr>
                  <td style={td}>가득기간의 연장</td>
                  <td style={td}>기존비용 기존기간에 걸쳐 인식</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={memo}>＊1 자본거래소멸이익 : not NI이익</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-sbp-equity" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.16 주당이익
=================================================== */

/** 분수 표기 — 분자 / 분모 (아래 캡션 선택) */
function EpsFrac({ top, bottom, caption, dotted }) {
  return (
    <span
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        verticalAlign: "middle",
        lineHeight: 1.6,
        ...(dotted ? { border: "1px dashed #3A4048", borderRadius: 8, padding: "6px 12px" } : null),
      }}
    >
      <span style={{ borderBottom: "1px solid #8A8F98", padding: "0 6px", whiteSpace: "nowrap" }}>{top}</span>
      <span style={{ padding: "0 6px", whiteSpace: "nowrap" }}>{bottom}</span>
      {caption && <span style={{ fontSize: 11.5, color: "#8A8F98", marginTop: 2, whiteSpace: "nowrap" }}>{caption}</span>}
    </span>
  );
}

function FaEpsContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const sub = { fontFamily: serif, fontSize: 13.5, fontWeight: 700, color: "#EDE7D9", margin: "4px 0 6px" };
  const item = { ...body, paddingLeft: 18 };
  const arrowItem = { ...body, paddingLeft: 22, textIndent: -22, marginTop: 6 };
  const hand = { fontFamily: mono, fontSize: 12, color: "#9DB4D6", marginLeft: 6 };
  const fx = { display: "flex", alignItems: "center", gap: 10, flexWrap: "nowrap", fontSize: 12.5, color: "#EDE7D9" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.16 주당이익"
          title="주당이익"
          sub={<span style={{ color: CONNECTOR_COLOR }}>VS 주당실제배당</span>}
        />

        {/* 1. 주당이익의 종류 */}
        <ContentBox accent={ACCENT} label="1. 주당이익의 종류">
          <div style={sub}>
            <span style={{ ...memo, marginRight: 6 }}>실제</span>
            (1) 기본주당이익 :<span style={hand}>Best-EPS</span>
          </div>
          <div style={item}>① 기본주당계속영업이익 : 유통중인 보통주식 1주가 창출한 계속영업이익</div>
          <div style={item}>② 기본주당순이익 : 유통중인 보통주식 1주가 창출한 당기순이익</div>

          <div style={{ ...body, color: "#8A8F98", marginTop: 12, marginBottom: 8 }}>[주당계속영업이익과 주당순이익]</div>
          <div style={{ overflowX: "auto", marginBottom: 14 }}>
            <div style={fx}>
              <EpsFrac dotted top="세후계속영업이익 − 우선주배당" bottom="보통주식수" caption="기본주당계속영업이익" />
              <span>±</span>
              <EpsFrac dotted top="중단영업손익" bottom="보통주식수" caption="기본주당중단영업손익" />
              <span>=</span>
              <EpsFrac dotted top="당기순이익 − 우선주배당" bottom="보통주식수" caption="기본주당순이익" />
            </div>
          </div>

          <div style={sub}>
            <span style={{ ...memo, marginRight: 6 }}>가정</span>
            (2) 희석주당이익 :<span style={hand}>Worst-EPS</span>
          </div>
          <div style={item}>① 희석주당계속영업이익 : 잠재적보통주까지 고려한 보통주식 1주가 창출한 계속영업이익</div>
          <div style={item}>② 희석주당순이익 : 잠재적보통주까지 고려한 보통주식 1주가 창출한 당기순이익</div>

          <div style={{ overflowX: "auto", marginTop: 12 }}>
            <table style={{ borderCollapse: "collapse", fontSize: 12.5, minWidth: 600, width: "100%" }}>
              <thead>
                <tr>
                  <th style={frameTh}>주당이익의 종류</th>
                  <th style={{ ...frameTh, textAlign: "center" }}>분 자</th>
                  <th style={{ ...frameTh, textAlign: "center" }}>분 모</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>기본주당순이익</td>
                  <td style={frameTd}>당기순이익</td>
                  <td style={{ ...frameTd, verticalAlign: "middle" }} rowSpan={2}>유통보통주식수</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>기본주당계속영업이익</td>
                  <td style={frameTd}>당기순이익 − 중단영업이익</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>희석주당순이익</td>
                  <td style={frameTd}>당기순이익 + 잠재주증분이익</td>
                  <td style={{ ...frameTd, verticalAlign: "middle" }} rowSpan={2}>유통보통주식수 + 증분보통주식수</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>희석주당계속영업이익</td>
                  <td style={frameTd}>당기순이익 − 중단영업이익 + 잠재주증분이익</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2. 주당이익의 표시방법 */}
        <ContentBox accent={ACCENT} label="2. 주당이익의 표시방법">
          <div style={{ ...memo, marginBottom: 6 }}>말문제</div>
          <div style={sub}>(1) 단일포괄손익계산서 작성시</div>
          <div style={item}>
            기본주당이익과 희석주당이익을 계속영업이익과 당기순이익에 대하여 계산하여 포괄손익계산서에 표시하며,
            비교목적으로 공시하는 모든 기간에 대하여 주당이익을 표시
          </div>
          <div style={{ ...sub, marginTop: 12 }}>(2) 별개의 손익계산서와 포괄손익계산서 작성시</div>
          <div style={item}>
            기본주당이익과 희석주당이익을 계속영업이익과 당기순이익에 대하여 계산하여 별개의 손익계산서에만 표시하며,
            비교목적으로 공시하는 모든 기간에 대하여 주당이익을 표시
          </div>
          <div style={arrowItem}>
            ➠ 이<K>익의 분배에 대해 서로 다른 권리를 가지는 보통주가 존재하</K>는 경우 <K>보통주 종류별로</K> 이에 대한
            기본주당이익과 희석주당이익을 <K>포괄손익계산서에 표시</K>
          </div>
          <div style={arrowItem}>
            ➠ 기본주당이익과 희석주당이익이 <K>부의 금액인 주당손실인 경우에도 표시</K>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-eps" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaEpsBasicContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const sub = { fontFamily: serif, fontSize: 13.5, fontWeight: 700, color: "#EDE7D9", margin: "14px 0 4px" };
  const item = { ...body, paddingLeft: 18 };
  const arrowItem = { ...body, paddingLeft: 40, textIndent: -22, marginTop: 4 };
  const star = (n) => <span style={{ color: CRITICAL_COLOR, fontSize: 12, marginRight: 4 }}>{"★".repeat(n)}</span>;
  const tag = (t) => <span style={{ ...memo, marginRight: 6 }}>{t}</span>;
  const sup = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊{n}</sup>;

  // 손글씨 노트 색 — 노트의 형광펜은 빈칸 대상이 아닌 표시용 배경으로 옮긴다
  const NOTE_GREEN = "#4E9E7A";
  const NOTE_PURPLE = "#B07FD1";
  const chip = (bg) => ({ background: bg, color: "#12181F", borderRadius: 4, padding: "0 5px", fontWeight: 700 });
  const LIME = "#B9D97A";
  const SKY = "#8FBCE6";
  const ORANGE = "#E8B77A";
  const noteHead = { color: NOTE_GREEN, fontSize: 12, fontWeight: 700, borderBottom: `1px solid ${NOTE_GREEN}`, display: "inline-block", marginBottom: 6 };
  const noteRow = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 2, whiteSpace: "nowrap" };
  const pName = { color: NOTE_PURPLE };
  const paren = { color: NOTE_GREEN, fontSize: 11.5, marginLeft: 6 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.16 주당이익"
          title="기본주당이익"
          sub={<span style={{ color: CONNECTOR_COLOR }}>보통주만 대상</span>}
        />

        <FaEpsBasicFrame accent={ACCENT} />

        {/* 1. 기본주당이익의 계산논리 (손글씨 노트) */}
        <ContentBox accent={ACCENT} label="1. 기본주당이익의 계산논리">
          <div style={{ overflowX: "auto" }}>
            <div style={{ minWidth: 720 }}>
              {/* 분자 쪽 : 자본거래손실 */}
              <div style={{ display: "flex", gap: 28 }}>
                <div>
                  <div style={noteHead}>자본거래손실(특수)</div>
                  <div style={noteRow}><span style={chip(LIME)}>우선주 재매입손실</span> : 해당손실 비용간주</div>
                  <div style={noteRow}><span style={pName}>우선주 유도전환손실</span> : 해당손실 비용간주</div>
                  <div style={noteRow}><span style={pName}>할증배당상각손실</span> : 해당손실 비용간주</div>
                </div>
                <div style={{ borderLeft: `1px solid ${NOTE_PURPLE}`, paddingLeft: 14 }}>
                  <div style={noteHead}>자본거래손실(기본)</div>
                  <div style={noteRow}><span style={pName}>비누적적 우선주</span> : 결의분만 비용간주</div>
                  <div style={noteRow}><span style={chip(LIME)}>누적적 우선주</span> : 미결의시에도 1회분만 비용간주</div>
                  <div style={noteRow}><span style={chip(LIME)}>참가적 우선주</span> : 참가비율 고려하여 비용간주</div>
                  <div style={noteRow}><span style={pName}>기중변동 우선주</span> : 우선주 배당지급기준일 고려하여 비용간주</div>
                </div>
              </div>
              <div style={{ color: NOTE_PURPLE, fontSize: 12, margin: "4px 0 2px 300px" }}>↓ 모두 우선주배당으로</div>

              {/* 기본 EPS 산식 */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "6px 0 8px", fontSize: 13.5, color: "#EDE7D9" }}>
                <span style={{ fontWeight: 700 }}>기본 EPS =</span>
                <EpsFrac
                  top={<><span style={{ color: "#D9766B" }}>당기순이익</span> − <span style={chip(SKY)}>우선주배당</span></>}
                  bottom={<span style={chip(ORANGE)}>가중평균유통보통주식수</span>}
                />
              </div>

              {/* 분모 쪽 : 가중평균유통보통주식수 */}
              <div style={{ color: NOTE_PURPLE, fontSize: 12, marginLeft: 120 }}>↑</div>
              <div style={{ marginLeft: 120, borderLeft: `1px solid ${NOTE_PURPLE}`, paddingLeft: 14 }}>
                <div style={noteRow}>
                  <span style={chip(LIME)}>원칙</span> : 해당일자 기준 가중평균
                  <span style={paren}>(유상증자, 신주인수권, 전환권, 조건부 발행보통주 등)</span>
                </div>
                <div style={noteRow}>
                  <span style={chip(LIME)}>예외</span> : 원본가산 가중평균
                  <span style={paren}>(기존주주에 대한 무상증자, 주식배당, 주식분할 등)</span>
                </div>
                <div style={noteRow}>
                  <span style={{ color: SKY, fontWeight: 700, marginRight: 2 }}>**</span>
                  <span style={chip(LIME)}>예외</span> : <span style={chip(ORANGE)}>FV유상증자</span>
                  <span style={{ ...memo, color: NOTE_PURPLE }}> (해당일자 기준)</span> +{" "}
                  <span style={chip(ORANGE)}>무상증자</span>
                  <span style={{ ...memo, color: NOTE_PURPLE }}> (원본가산)</span>
                  <span style={paren}>(기존주주에 대한 저가유상증자)</span>
                </div>
                <div style={noteRow}>
                  <span style={pName}>예외</span> : 발행일부터 보통주인 것으로 간주
                  <span style={paren}>(반드시 보통주로 전환되는 전환권)</span>
                </div>
                <div style={noteRow}>
                  <span style={pName}>예외</span> : 발행해도 보통주가 아닌것으로 간주
                  <span style={paren}>(조건부 재매입가능 보통주)</span>
                </div>
              </div>
            </div>
          </div>
        </ContentBox>

        {/* 2. 기본주당순이익과 기본주당계속영업이익 */}
        <ContentBox accent={ACCENT} label="2. 기본주당순이익과 기본주당계속영업이익">
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", fontSize: 13, color: "#EDE7D9" }}>
              <tbody>
                <tr>
                  <td style={{ padding: "10px 10px 10px 0", whiteSpace: "nowrap" }}>기본주당순이익</td>
                  <td style={{ padding: "0 8px" }}>=</td>
                  <td style={{ padding: "8px 0" }}>
                    <EpsFrac top={<>당기순이익{sup(2)} − 우선주배당{sup(1)}</>} bottom="총유통주식수 − 우선주식수" />
                  </td>
                  <td style={{ padding: "0 8px" }}>=</td>
                  <td><EpsFrac top="보통주당기순이익" bottom="유통보통주식수" /></td>
                </tr>
                <tr>
                  <td style={{ padding: "10px 10px 10px 0", whiteSpace: "nowrap" }}>기본주당계속영업이익</td>
                  <td style={{ padding: "0 8px" }}>=</td>
                  <td style={{ padding: "8px 0" }}>
                    <EpsFrac top="계속영업이익 − 우선주배당" bottom="총유통주식수 − 우선주식수" />
                  </td>
                  <td style={{ padding: "0 8px" }}>=</td>
                  <td><EpsFrac top="보통주계속영업이익" bottom="유통보통주식수" /></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ ...memo, marginTop: 8 }}>＊1 우선주배당 : 비용간주</div>
          <div style={memo}>＊2 당기순이익 ∓ 중단영업 NI → 계속영업이익</div>
        </ContentBox>

        {/* 3. 가중평균유통보통주식수의 계산 (분모) */}
        <ContentBox accent={ACCENT} label="3. 가중평균유통보통주식수의 계산">
          <div style={{ ...memo, marginBottom: 2 }}>분모</div>

          <div style={sub}>{tag("원칙")}(1) 유상증자, 신주인수권 행사, 주식선택권 행사</div>
          <div style={item}>
            자원의 변동을 유발하면서 주식수가 변동하는 경우 <K>주식발행일을 기준으로 가중평균</K>함
          </div>

          <div style={sub}>
            {tag("예외")}{star(1)}(2) <span style={{ ...memo, fontWeight: 400 }}>기존주주에 대한</span>{" "}
            <K>무상증자</K>, <K>주식배당</K>, 주식분할, 주식병합
          </div>
          <div style={item}>
            자원의 실질적인 변동을 유발하지 않으면서 주식수가 변동하는 경우 <K>원본 주식발행일을 기준으로 가중평균</K>함
          </div>
          <div style={arrowItem}>
            ➠ 유통되는 보통주식수나 잠재적보통주식수가 자본금전입, 무상증자, 주식분할로 증가하였거나 주식병합으로
            감소하였다면, <VK>비교표시하는</VK> <K>모든 기본주당이익과 희석주당이익을 소급하여 재공시</K>
          </div>
          <div style={arrowItem}>
            ➠ 무상증자 등이 보고기간 후와 재무제표의 발행이 승인된 날 사이에 발생한 경우에도 당기와 표시되는
            과거기간의 주당이익을 새로운 유통보통주식수에 근거하여 재계산하여 공시
          </div>

          <div style={sub}>{tag("예외")}{star(2)}(3) 기존주주에 대한 저가유상증자</div>
          <div style={item}>
            공정가치에 의한 <K>유상증자와 무상증자가 혼합된 성격으로 보아</K> 각각의 논리에 따라 가중평균함
          </div>
          <div style={arrowItem}>
            ➠ 주주우선배정 신주발행의 경우 행사가격이 주식의 공정가치보다 작은 것이 일반적이므로 무상증자 요소를
            수반하며, 주주우선배정 신주발행이 기존의 모든 주주에게 부여되는 경우에만 무상증자효과를 반영하는 것임
          </div>
          <div style={arrowItem}>
            {tag("유의")}➠ 제3자 배정에 의한 신주발행과 <K>신주인수권이나 주식선택권</K>의 행사로 신주가 발행되는
            경우에는 기존주주에 대한 보상이 아니므로 <K>무상증자효과를 반영하지 아니함</K>
          </div>

          <div style={sub}>{tag("원칙")}(4) 전환사채와 전환우선주</div>
          <div style={item}>전환으로 발행되는 보통주는 <K>전환일을 기준</K>으로 가중평균</div>
          <div style={arrowItem}>
            ➠ 전환금융상품의 전환간주일이 기초이거나 기말인 경우에도 분모인 가중평균유통보통주식수의 계산은
            전환일을 기준으로 계산하며, 분자인 보통주귀속이익 계산을 위해 우선주배당을 계산할 때만 간주일을 고려함
          </div>
          <div style={arrowItem}>
            {tag("2차")}➠ 보통주로 반드시 전환하여야 하는 전환금융상품은 계약체결시점부터 기본주당이익을 계산하기
            위한 보통주식수에 포함 (예 : 4월 1일에 반드시 보통주로 전환되는 전환권 100개 부여시 : 가산 100주×9/12)
          </div>

          <div style={sub}>{tag("원칙")}(5) 자기주식 취득과 유상감자</div>
          <div style={item}>
            유통주식수를 줄이는 경우에는 <K>취득시점부터 처분시점까지의 기간을</K> <VK>차감하여</VK> <K>가중평균</K>함
          </div>
          <div style={arrowItem}>
            {tag("유의")}➠ 취득시점에 유통보통주식수 계산시 차감하였으므로 <K>취득한 자기주식을 소각하는 경우</K>에는{" "}
            <K>유통보통주식수 계산시 고려하면 안됨</K>
          </div>

          <div style={sub}>{tag("원칙")}(6) 조건부발행보통주</div>
          <div style={item}>
            조건부발행보통주는 모든 <K>필요조건이 충족된 날에 발행된 것</K>으로 간주하여 가중평균함
          </div>
          <div style={arrowItem}>
            {tag("2차")}➠ 단순히 일정기간이 경과한 후 보통주를 발행하기로 하는 계약 등의 경우 기간의 경과에는
            불확실성이 없으므로 조건부발행보통주로 보지 아니함
          </div>
          <div style={arrowItem}>
            {tag("2차")}➠ 조건부로 재매입할 수 있는 보통주를 발행한 경우 이에 대한 재매입가능성이 없어지는 시점부터
            기본주당이익을 계산하기 위한 보통주식수에 포함함 (예 : 4월 1일에 보통주 100주 발행했지만, 8월 1일까지 전량
            재매입가능 : 가산 100주×5/12)
          </div>

          <div style={{ ...body, color: "#8A8F98", marginTop: 16, marginBottom: 8 }}>[가중평균유통보통주식수의 계산]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", fontSize: 12.5, minWidth: 520, width: "100%" }}>
              <thead>
                <tr>
                  <th style={{ ...frameTh, textAlign: "center" }}>상 황</th>
                  <th style={{ ...frameTh, textAlign: "center" }}>가중평균 보통주식수</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTdLabel}>원 칙</td>
                  <td style={frameTd}>해당일자 기준 가중평균</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>무상증자, 주식배당, 주식분할, 주식병합</td>
                  <td style={frameTd}>원본가산 가중평균</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>공정가치미만의 유상증자</td>
                  <td style={frameTd}>공정가치 유상증자 효과 + 무상증자 효과</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 4. 보통주 귀속이익의 계산 (분자) */}
        <ContentBox accent={ACCENT} label="4. 보통주 귀속이익의 계산">
          <div style={{ ...memo, marginBottom: 2 }}>분자</div>
          <div style={sub}>(1) 보통주귀속 당기순이익 : 법인세차감후 당기순이익 − 우선주귀속이익</div>
          <div style={sub}>(2) 보통주귀속 계속영업이익 : 법인세차감후 계속영업이익 − 우선주귀속이익</div>
          <div style={sub}>
            (3) 우선주귀속이익 <span style={{ ...memo, fontWeight: 400 }}>(비용간주)</span>
          </div>
          <div style={item}>
            ① 비누적적 우선주배당 : 당해 회계기간과 관련하여 결의된 배당금을 비용으로 간주하여 당기순이익에서 차감
          </div>
          <div style={item}>
            {star(2)}② 누적적 우선주배당 : <K>배당결의 여부와 관계없이</K> <K>정해진 배당률에 의한 금액을 비용으로 간주</K>하여
            당기순이익에서 차감
          </div>
          <div style={item}>
            ③ 참가적 우선주배당 : <K>참가적 비율을 이용하여</K> 우선주 귀속배당을 계산한 후 <K>이를 비용으로 간주</K>하여
            당기순이익에서 차감
          </div>
          <div style={item}>
            {star(2)}④ 우선주 재매입손익 : 공개매수 방식으로{" "}
            <K>우선주를 재매입할 때 우선주의 장부금액을 초과(미달)하는 지급액은 비용(수익)으로 간주</K>하여
            당기순이익에서 차감(가산)
          </div>
          <div style={item}>
            ⑤ 전환우선주 유도전환 : 처음의 전환조건에 따라 발행될 보통주의 공정가치를 초과하여 지급하는 보통주나 그 밖의
            대가의 공정가치는 비용으로 간주하여 당기순이익에서 차감
          </div>
          <div style={item}>
            ⑥ 할증배당우선주 : 우선주를 공정가치보다 할인(할증)하여 발행하고, 초기에 낮은(높은) 배당을 지급하는 우선주의
            경우 유효이자율법을 적용한 주식할인(할증)발행차금 상각액을 비용(수익)으로 간주하여 당기순이익에서 차감(가산)
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-eps-basic" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.16 암기할 틀 — 기본주당이익 / 희석주당이익 문제풀이 (계산기 M+ 방식)
=================================================== */
function FaEpsFrameStyles() {
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  return {
    body,
    sub: { fontFamily: serif, fontSize: 13.5, fontWeight: 700, color: "#EDE7D9", margin: "4px 0 8px" },
    th: { ...frameTh, fontSize: 11.5, textAlign: "center" },
    td: { ...frameTd, fontSize: 12.5 },
    tdL: { ...frameTdLabel, fontSize: 12.5 },
    calc: { ...frameTd, fontSize: 12.5, fontFamily: mono, color: "#9DB4D6", whiteSpace: "nowrap" },
    memo: { color: CONNECTOR_COLOR, fontSize: 11 },
    hr: { borderTop: "1px solid #2A3038", margin: "14px 0" },
    step: { ...body, display: "flex", gap: 8 },
  };
}

function FaEpsBasicFrame({ accent }) {
  const s = FaEpsFrameStyles();
  return (
    <FrameBox accent={accent} label="암기할 틀 — 기본주당이익 문제풀이">
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13.5, color: "#EDE7D9", marginBottom: 8 }}>
        <span style={{ fontWeight: 700 }}>기본 EPS =</span>
        <EpsFrac top={<>당기순이익 − <K>우선주배당</K></>} bottom={<K>가중평균유통보통주식수</K>} />
      </div>
      <div style={s.body}>
        ⇒ 분자 : <K>누적적</K> 우선주는 결의 여부와 무관하게 <K>1년분</K> 차감 / <K>비누적적</K>은 <K>결의분만</K> 차감
      </div>

      <div style={s.hr} />
      <div style={s.sub}>분모 : 날짜순으로 한 줄씩 → 계산기 메모리에 누적</div>
      <div style={s.step}><span>1.</span><span>기초 유통주식수부터 시작 : <K>기초 발행주식 − 기초 자기주식</K></span></div>
      <div style={s.step}><span>2.</span><span>사건마다 아래 표대로 입력 — 월수는 <K>그 날부터 기말까지</K></span></div>
      <div style={s.step}><span>3.</span><span>무상증자·주식배당은 <K>그때까지 쌓인 메모리 전체</K>에 비율을 곱해 더함 → <VK>기초(발행일)로 소급</VK>이 저절로 됨</span></div>
      <div style={{ ...s.step, marginBottom: 10 }}><span>4.</span><span>마지막 <K>MR</K> = 가중평균유통보통주식수</span></div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 640 }}>
          <thead>
            <tr>
              <th style={{ ...s.th, width: "24%" }}>사건</th>
              <th style={{ ...s.th, width: "30%" }}>계산기 입력</th>
              <th style={s.th}>포인트</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={s.tdL}>기초 유통주식</td>
              <td style={s.calc}>주식수 × 12/12 M+</td>
              <td style={s.td}>자기주식은 처음부터 뺌</td>
            </tr>
            <tr>
              <td style={s.tdL}>유상증자 (공정가치)</td>
              <td style={s.calc}>주식수 × 잔여월/12 M+</td>
              <td style={s.td}>납입일 기준</td>
            </tr>
            <tr>
              <td style={s.tdL}>무상증자 · 주식배당 · 주식분할</td>
              <td style={s.calc}>MR × 비율 M+</td>
              <td style={s.td}><K>월수 안 곱함</K> — 메모리 전체에 소급 <span style={s.memo}>(병합이면 M−)</span></td>
            </tr>
            <tr>
              <td style={{ ...s.tdL, color: CRITICAL_COLOR }}>유상증자 (시가 미만)</td>
              <td style={s.calc}>① 공정가치분 × 잔여월/12 M+<br />② MR × 무상비율 M+</td>
              <td style={s.td}>
                ① 공정가치분 = 발행주식 × <K>발행가 ÷ 증자직전 공정가치</K><br />
                ② 무상비율 = (발행주식 − 공정가치분) ÷ (<K>증자직전 유통주식 + 공정가치분</K>)
              </td>
            </tr>
            <tr>
              <td style={s.tdL}>자기주식 취득</td>
              <td style={s.calc}>주식수 × 잔여월/12 M−</td>
              <td style={s.td}>재발행(처분)은 M+</td>
            </tr>
            <tr>
              <td style={s.tdL}>자기주식 소각</td>
              <td style={{ ...s.calc, textAlign: "center" }}>—</td>
              <td style={s.td}><VK>무시</VK> : 취득할 때 이미 빠짐</td>
            </tr>
            <tr>
              <td style={s.tdL}>전환 · 신주인수권 행사</td>
              <td style={s.calc}>전환주식수 × 잔여월/12 M+</td>
              <td style={s.td}>실제 전환일 기준 <span style={s.memo}>(우선주는 전환비율로 나눔)</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div style={{ ...s.body, marginTop: 10 }}>
        ⇒ <VK>주의</VK> : 무상비율의 분모는 <K>가중 안 한 주식수</K>(그날 유통주식수) — 메모리 값(가중된 값)을 쓰면 틀림
      </div>
    </FrameBox>
  );
}

function FaEpsDilutedFrame({ accent }) {
  const s = FaEpsFrameStyles();
  return (
    <FrameBox accent={accent} label="암기할 틀 — 희석주당이익 문제풀이">
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13.5, color: "#EDE7D9", marginBottom: 8 }}>
        <span style={{ fontWeight: 700 }}>희석 EPS =</span>
        <EpsFrac top={<>기본 분자 + <K>이익조정액</K></>} bottom={<>기본 분모 + <K>증분주식수</K></>} />
      </div>
      <div style={s.body}>
        ⇒ <K>기본주당이익을 먼저 끝내고</K>, 잠재적보통주마다 분자·분모에 얹음 — 기본 틀 그대로 재사용
      </div>

      <div style={s.hr} />
      <div style={s.sub}>잠재적보통주별 조정</div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 660 }}>
          <thead>
            <tr>
              <th style={{ ...s.th, width: "20%" }}>종류</th>
              <th style={{ ...s.th, width: "25%" }}>분자 (+)</th>
              <th style={{ ...s.th, width: "30%" }}>분모 증분주식수 (+)</th>
              <th style={s.th}>기간</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={s.tdL}>전환사채</td>
              <td style={s.td}><K>이자비용 × (1 − 법인세율)</K></td>
              <td style={s.td}>전환가능주식수</td>
              <td style={s.td} rowSpan={2}>기초(발행일) ~ <K>전환일</K>(전환분) / <K>기말</K>(미전환분)</td>
            </tr>
            <tr>
              <td style={s.tdL}>전환우선주</td>
              <td style={s.td}><K>우선주배당</K> <span style={s.memo}>(기본에서 뺀 것 되돌림)</span></td>
              <td style={s.td}>전환가능주식수</td>
            </tr>
            <tr>
              <td style={s.tdL}>신주인수권 (BW)</td>
              <td style={s.td}><K>상환할증금 이자비용 × (1 − 법인세율)</K> <span style={s.memo}>(할증금 없으면 0)</span></td>
              <td style={s.td} rowSpan={2}>
                <K>자기주식법</K> : 주식수 × (1 − <K>행사가 ÷ 평균시가</K>)<br />
                <span style={s.memo}>행사가 ≥ 평균시가면 반희석 → 제외 / 미가득 주식선택권은 행사가에 남은 용역 FV 가산</span>
              </td>
              <td style={s.td} rowSpan={2}>발행일 ~ <K>행사일</K>(행사분) / <K>기말</K>(미행사분)</td>
            </tr>
            <tr>
              <td style={s.tdL}>옵션 · 주식선택권</td>
              <td style={s.td}><K>주식보상비용 × (1 − 법인세율)</K> <span style={s.memo}>(일반 옵션은 0)</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ ...s.body, marginTop: 10 }}>
        ⇒ 기중 전환·행사분은 <K>전환일 이후는 이미 기본 분모</K>에 들어 있음 → 희석에는 <K>그 이전 기간만</K> 더함 (기간이 겹치지 않게)
      </div>
      <div style={s.body}>
        ⇒ 잠재적보통주가 여러 개면 <K>주당 이익조정액(분자 ÷ 분모) 작은 순</K>으로 하나씩 넣고, EPS가 커지면(<VK>반희석</VK>) 거기서 제외 <span style={s.memo}>— 판단 기준은 계속영업이익</span>
      </div>
    </FrameBox>
  );
}

/* ===================================================
   CH.16 희석주당이익
=================================================== */

function FaEpsDilutedContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const sub = { fontFamily: serif, fontSize: 13.5, fontWeight: 700, color: "#EDE7D9", margin: "14px 0 4px" };
  const item = { ...body, paddingLeft: 18 };
  const arrowItem = { ...body, paddingLeft: 40, textIndent: -22, marginTop: 4 };
  const hand = { fontFamily: mono, fontSize: 12, color: "#9DB4D6" };
  const tag = (t) => <span style={{ ...memo, marginRight: 6 }}>{t}</span>;
  const sup = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊{n}</sup>;
  const side = (t) => <span style={{ ...hand, marginLeft: 10 }}>→ {t}</span>;

  // 희석 EPS 산식 — 분자 한 줄 / 분모 한 줄, 기본 EPS 칸 + 증분 EPS 칸
  const fTd = { padding: "2px 8px", whiteSpace: "nowrap", textAlign: "center" };
  const num = { ...fTd, borderBottom: "1px solid #8A8F98" };
  const mid = { ...fTd, verticalAlign: "middle" };
  const formula = (label, totTop, baseTop, mark) => [
    <tr key={label + "-t"}>
      <td rowSpan={2} style={{ ...mid, textAlign: "left", paddingLeft: 0 }}>{label}</td>
      <td rowSpan={2} style={mid}>=</td>
      <td rowSpan={2} style={mid}><EpsFrac top={totTop} bottom="총유통가능보통주식수" /></td>
      <td rowSpan={2} style={mid}>=</td>
      <td style={{ ...num, paddingTop: 12 }}>{baseTop}{mark}</td>
      <td style={{ ...num, paddingTop: 12 }}>+</td>
      <td style={{ ...num, paddingTop: 12 }}>증분보통주이익</td>
    </tr>,
    <tr key={label + "-b"}>
      <td style={fTd}>유통보통주식수</td>
      <td style={fTd}>+</td>
      <td style={fTd}>증분보통주식수</td>
    </tr>,
  ];

  // 기간 도식 (고정 px) — 1/1 = 330, 12/31 = 800, 한 달 = 470/12
  const X0 = 330, X1 = 800;
  const mx = (m) => X0 + ((X1 - X0) * m) / 12;
  const BL = "#6FA8C7";
  const span = (x1, x2, y, t, k) => {
    const c = (x1 + x2) / 2, w = t.length * 9 + 14;
    return (
      <g key={k}>
        <line x1={x1 + 2} y1={y} x2={x2 - 2} y2={y} stroke={BL} strokeWidth="1.3" strokeDasharray="2 3"
          markerStart="url(#dilArrS)" markerEnd="url(#dilArrE)" />
        <rect x={c - w / 2} y={y - 11} width={w} height={22} fill="#171D24" />
        <text x={c} y={y + 5} textAnchor="middle" fill="#C7C2B4" fontSize="13">{t}</text>
      </g>
    );
  };
  const leftRow = (y, a, b, pre, iff, k) => (
    <g key={k}>
      {pre && <text x="8" y={y + 5} fill="#9DB4D6" fontSize="11.5">{pre}</text>}
      <text x="120" y={y + 5} textAnchor="middle" fill="#C7C2B4" fontSize="13">{a}</text>
      <line x1="150" y1={y} x2="205" y2={y} stroke="#8A8F98" strokeDasharray="1.5 2.5" markerEnd="url(#dilArrG)" />
      <text x="240" y={y + 5} textAnchor="middle" fill="#C7C2B4" fontSize="13">{b}</text>
      {iff && <text x="268" y={y + 5} fill={CONNECTOR_COLOR} fontSize="12" fontStyle="italic">if</text>}
    </g>
  );
  const axis = (oy, ticks) => (
    <g>
      <text x={mx(6)} y={oy + 14} textAnchor="middle" fill="#EDE7D9" fontSize="13">보통주전환일</text>
      {ticks.map(([m, t]) => (
        <g key={t}>
          <text x={mx(m)} y={oy + 32} textAnchor="middle" fill="#C7C2B4" fontSize="12.5">{t}</text>
          <line x1={mx(m)} y1={oy + 38} x2={mx(m)} y2={oy + 46} stroke="#8A8F98" />
        </g>
      ))}
      <line x1={X0} y1={oy + 42} x2={X1} y2={oy + 42} stroke="#8A8F98" />
    </g>
  );
  const colHead = (oy, a, b) => (
    <g>
      <text x="120" y={oy + 32} textAnchor="middle" fill="#C7C2B4" fontSize="12.5">{a}</text>
      <line x1="90" y1={oy + 38} x2="150" y2={oy + 38} stroke="#8A8F98" />
      <text x="240" y={oy + 32} textAnchor="middle" fill="#C7C2B4" fontSize="12.5">{b}</text>
      <line x1="210" y1={oy + 38} x2="270" y2={oy + 38} stroke="#8A8F98" />
    </g>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.16 주당이익" title="희석주당이익" />

        <FaEpsDilutedFrame accent={ACCENT} />

        {/* 1. 희석주당이익의 개념 */}
        <ContentBox accent={ACCENT} label="1. 희석주당이익의 개념">
          <div style={{ ...sub, marginTop: 4 }}>(1) 희석주당이익</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", fontSize: 13, color: "#EDE7D9", marginTop: 4 }}>
              <tbody>
                <tr>
                  <td colSpan={4} />
                  <td colSpan={3} style={{ ...fTd, ...hand, fontSize: 12.5, borderBottom: "1px solid #9DB4D6" }}>희석 EPS</td>
                </tr>
                <tr>
                  <td colSpan={4} />
                  <td style={{ ...fTd, ...memo, fontSize: 12, paddingTop: 6 }}>기본 EPS</td>
                  <td />
                  <td style={{ ...fTd, ...memo, fontSize: 12, paddingTop: 6 }}>증분 EPS</td>
                </tr>
                {formula("희석주당순이익", "총보통주당기순이익", "보통주당기순이익", sup(1))}
                {formula("희석주당계속영업이익", "총보통주계속영업이익", "보통주계속영업이익", null)}
              </tbody>
            </table>
          </div>
          <div style={{ ...memo, marginTop: 8 }}>＊1 보통주당기순이익 ∓ 중단 NI → 보통주계속영업이익</div>

          <div style={sub}>(2) 잠재적보통주의 종류</div>
          <div style={item}>
            ① 보통주로 전환할 수 있는 채무증권(전환사채) 또는 지분증권(전환우선주){side("1:1 증가")}
          </div>
          <div style={item}>② 옵션(신주인수권)과 주식매입권(주식선택권){side("1:1 미만의 증가")}</div>
          <div style={item}>③ 계약상 조건이 충족되면 발행될 보통주(조건부발행보통주) 등{side("1:1 증가")}</div>
        </ContentBox>

        {/* 2. 증분보통주식수의 계산 */}
        <ContentBox accent={ACCENT} label="2. 증분보통주식수의 계산">
          <div style={{ ...sub, marginTop: 4 }}>(1) 유통가능 잠재적 보통주</div>
          <div style={{ overflowX: "auto" }}>
            <svg viewBox="0 0 820 372" style={{ width: "100%", minWidth: 700, display: "block" }}
              xmlns="http://www.w3.org/2000/svg">
              <defs>
                <marker id="dilArrE" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill={BL} />
                </marker>
                <marker id="dilArrS" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
                  <path d="M8,0 L0,4 L8,8 Z" fill={BL} />
                </marker>
                <marker id="dilArrG" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#8A8F98" />
                </marker>
              </defs>

              {/* 위 : 기초부터 있던 잠재적보통주 */}
              {colHead(0, "1/1", "12/31")}
              {axis(0, [[0, "1/1"], [6, "7/1"], [12, "12/31"]])}
              {leftRow(70, "보통주", "보통주", null, false, "a1")}
              {leftRow(108, "잠재주", "보통주", "기행사된 :", true, "a2")}
              {leftRow(146, "잠재주", "잠재주", "미행사된 :", true, "a3")}
              <path d={`M${X0},89 H${mx(6)} V127 H${X1} V165 H${X0} Z`} fill="none" stroke="#C7C2B4" strokeWidth="1" />
              {span(X0, X1, 70, "보통주×12/12", "s1")}
              {span(X0, mx(6), 108, "증분주×6/12", "s2")}
              {span(mx(6), X1, 108, "보통주×6/12", "s3")}
              {span(X0, X1, 146, "증분주×12/12", "s4")}

              {/* 아래 : 기중(3/1)에 발행된 잠재적보통주 */}
              {colHead(196, "3/1", "12/31")}
              {axis(196, [[0, "1/1"], [2, "3/1"], [6, "7/1"], [12, "12/31"]])}
              {leftRow(296, "잠재주", "보통주", null, false, "b1")}
              {leftRow(334, "잠재주", "잠재주", null, false, "b2")}
              <path d={`M${mx(2)},277 H${mx(6)} V315 H${X1} V353 H${mx(2)} Z`} fill="none" stroke="#C7C2B4" strokeWidth="1" />
              {span(mx(2), mx(6), 296, "증분주×4/12", "t1")}
              {span(mx(6), X1, 296, "보통주×6/12", "t2")}
              {span(mx(2), X1, 334, "증분주×10/12", "t3")}
            </svg>
          </div>

          <div style={sub}>(2) 보통주<K>전환권</K></div>
          <div style={item}>
            전환권을 <K>행사한 것으로 가정한 주식수만큼</K> 주식이 발행된다고 가정하여 유통보통주식수에 가산
          </div>

          <div style={sub}>(3) 보통주<K>인수권</K></div>
          <div style={item}>
            권리 행사시{" "}
            <K>발행하여야 할 보통주식수와 회계기간의 평균시장가격으로 발행한 것으로 가정하여 환산한 보통주식수의</K>{" "}
            <VK>차이를 추가로 발행하는 것</VK>으로 간주하여 유통보통주식수에 가산
          </div>
          <div style={{ overflowX: "auto", margin: "10px 0 6px 18px" }}>
            <table style={{ borderCollapse: "collapse", fontSize: 13, color: "#EDE7D9", border: "1px solid #2A3038" }}>
              <tbody>
                <tr>
                  <td style={{ padding: "10px 8px 6px 14px", whiteSpace: "nowrap" }}>인수권의 잠재적보통주식수</td>
                  <td style={{ padding: "0 8px" }}>=</td>
                  <td style={{ padding: "10px 14px 6px 0", whiteSpace: "nowrap" }}>
                    발행가능주식수 − (발행가능주식수 × 행사가격 ÷ 평균시장가격)
                  </td>
                </tr>
                <tr>
                  <td />
                  <td style={{ padding: "0 8px" }}>=</td>
                  <td style={{ padding: "6px 14px 6px 0", whiteSpace: "nowrap" }}>
                    발행가능주식수 × ( 1 − <EpsFrac top="행사가격" bottom="평균시장가격" /> )
                  </td>
                </tr>
                <tr>
                  <td />
                  <td style={{ padding: "0 8px" }}>=</td>
                  <td style={{ padding: "6px 14px 10px 0", whiteSpace: "nowrap" }}>
                    발행가능주식수 × ( <EpsFrac top="평균시장가격 − 행사가격" bottom="평균시장가격" /> )
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={arrowItem}>
            {tag("2차 유의")}➠ <K>주식기준보상약정의 경우</K> 기초기준으로 <K>미가득된 상태라면</K>{" "}
            <K>미래에 유입될 재화나 용역의 공정가치를 행사가격에 추가로 포함하여 잠재적 보통주식수 산정</K>
          </div>
          <div style={arrowItem}>
            ➠ 보통주인수권은 행사가격이 보통주 평균시장가격보다 낮은 경우에만 희석효과 있음 (예 내가격상태)
          </div>

          <div style={sub}>(4) <K>조건부발행보통주</K></div>
          <div style={item}>
            기중에 조건이 충족된 경우 <K>기초부터 충족된 것으로 간주</K>하여 유통보통주식수에 가산함
          </div>
          <div style={arrowItem}>
            ➠ 조건이 충족되지 않은 경우 해당기간 말에 조건이 충족된 것으로 가정하여 발행할 보통주식수를
            유통보통주식수에 가산함 (예 2년간의 순이익 합계가 ₩100을 초과하는 경우 100주를 추가로 발행하기로 하는
            약정에서 1차년도의 순이익이 이미 ₩100을 초과한 경우 : 증분 100주×12/12)
          </div>

          <div style={sub}>{tag("2차")}(5) 특수한 잠재적보통주</div>
          <div style={item}>
            ① 매입옵션 : 기업이 자신의 보통주에 기초한 풋옵션이나 콜옵션을 매입하여 보유하는 경우에는 반희석효과가
            있으므로 희석주당이익의 계산에 포함하지 아니함
          </div>
          <div style={item}>
            ② 매도옵션 : 기업이 자신의 보통주에 기초한 풋옵션을 매도하거나 선도매입계약으로 인해 자기주식을 매입해야
            하는 경우에는 희석효과가 있는 경우에만 희석주당이익의 계산에 반영함
          </div>
          <div style={item}>
            ③ 발행자 선택결제형 : 기업의 선택에 따라 보통주나 현금으로 결제할 수 있는 계약을 한 경우에 기업은 그
            계약이 보통주로 결제될 것으로 가정하고 잠재적보통주를 계산
          </div>
          <div style={item}>
            ④ 보유자 선택결제형 : 보유자의 선택에 따라 보통주나 현금으로 결제하게 되는 계약의 경우에는 기초기준으로
            주식결제와 현금결제 중 희석효과가 더 큰 방법으로 결제된다고 가정하여 잠재적보통주를 계산
          </div>
        </ContentBox>

        {/* 3. 증분이익의 계산 */}
        <ContentBox accent={ACCENT} label="3. 증분이익의 계산">
          <div style={{ ...memo, marginBottom: 2 }}>(증분분자) : 기인식비용 세후금액</div>
          <div style={{ ...sub, marginTop: 8 }}>(1) 전환우선주 행사가정시</div>
          <div style={item}>
            해당연도의 전환우선주 배당금 → 이미 세후금액이므로 <K>법인세효과를 반영할 필요가 없음</K>
          </div>
          <div style={arrowItem}>
            {tag("2차")}➠ 전환우선주가 유도 전환되어 추가로 지급한 금액이 있는 경우 추가지급액으로 인하여 전환우선주의
            희석효과가 달라질 수 있으므로, 유도전환으로 전환된 우선주와 전환되지 않은 우선주를 구분하여 희석효과를 판단
          </div>
          <div style={sub}>(2) 전환사채 행사가정시</div>
          <div style={item}>해당연도의 전환사채 <K>총이자비용</K> × (1 − 법인세율)</div>
          <div style={sub}>(3) 신주인수권 행사가정시</div>
          <div style={item}>
            해당연도의 <K>상환할증금 이자비용</K> × (1 − 법인세율) ← 전환사채와 달리 상환할증금 이자비용만 고려함
          </div>
          <div style={sub}>(4) 주식선택권 행사가정시</div>
          <div style={item}>해당연도의 주식보상비용 × (1 − 법인세율)</div>
        </ContentBox>

        {/* 4. 희석효과의 판단 */}
        <ContentBox accent={ACCENT} label="4. 희석효과의 판단">
          <div style={{ ...sub, marginTop: 4 }}>{tag("말문제")}(1) 희석효과 판단을 위한 기준이익</div>
          <div style={item}>
            <K>계속영업이익</K>{sup(1)} ← 중단영업이익이 있는 경우에만 해당함
          </div>
          <div style={sub}>(2) 희석효과 판단의 순서</div>
          <div style={item}>
            주당계속영업이익을 최대한 희석할 수 있도록 희석효과가 가장 큰 잠재적보통주부터 순차적으로 고려함. 즉,{" "}
            <K>증분주식 1주당 이익이 가장 작은 희석성 잠재적보통주부터</K> 희석주당이익의 계산에 포함시킴
          </div>
          <div style={{ ...memo, marginTop: 8 }}>＊1 계속영업이익 : 당기순이익</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-eps-diluted" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.05 농림어업자산
=================================================== */

function FaAgricultureContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const caption = { ...body, fontSize: 12, color: "#8A8F98", margin: "14px 0 6px" };
  const item = { ...body, paddingLeft: 22, textIndent: -22, marginBottom: 6 };
  const arrowItem = { ...body, paddingLeft: 22, textIndent: -22, marginTop: 8 };
  const tag = (t) => <span style={{ ...memo, marginRight: 6 }}>{t}</span>;
  const sup = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊{n}</sup>;
  const tbl = { width: "100%", borderCollapse: "collapse", fontSize: 12.5 };
  const thC = { ...frameTh, textAlign: "center" };
  const midLabel = { ...frameTdLabel, verticalAlign: "middle" };

  // 분개 표 — rows: [시점, [[차변계정, 번호], ...], [[대변계정, 번호], ...], 각주]
  const jTd = { padding: "4px 8px", fontSize: 12.5, color: "#C7C2B4", whiteSpace: "nowrap", verticalAlign: "top" };
  const X = (no) => (
    <span style={{ fontFamily: mono, fontSize: 12 }}>
      ××× <span style={{ color: "#8A8F98" }}>{no}</span>
    </span>
  );
  const journal = (rows) => (
    <div style={{ overflowX: "auto" }}>
      <table style={{ ...tbl, minWidth: 620, tableLayout: "fixed" }}>
        <colgroup>
          <col style={{ width: 110 }} /><col style={{ width: 40 }} /><col /><col style={{ width: 70 }} />
          <col style={{ width: 40 }} /><col /><col style={{ width: 70 }} />
        </colgroup>
        <tbody>
          {rows.flatMap(([when, drs, crs, note], i) => {
            const n = Math.max(drs.length, crs.length);
            const span = n + (note ? 1 : 0);
            const top = { borderTop: "1px solid #2A3038" };
            const out = Array.from({ length: n }).map((_, j) => (
              <tr key={i + "-" + j} style={j === 0 ? top : undefined}>
                {j === 0 && (
                  <td rowSpan={span} style={{ ...jTd, color: "#EDE7D9", borderRight: "1px solid #2A3038" }}>{when}</td>
                )}
                <td style={jTd}>{j === 0 ? "(차)" : ""}</td>
                <td style={jTd}>{drs[j] ? drs[j][0] : ""}</td>
                <td style={{ ...jTd, textAlign: "right" }}>{drs[j] ? X(drs[j][1]) : ""}</td>
                <td style={jTd}>{j === 0 ? "(대)" : ""}</td>
                <td style={jTd}>{crs[j] ? crs[j][0] : ""}</td>
                <td style={{ ...jTd, textAlign: "right" }}>{crs[j] ? X(crs[j][1]) : ""}</td>
              </tr>
            ));
            if (note)
              out.push(
                <tr key={i + "-n"}>
                  <td />
                  <td colSpan={5} style={{ ...jTd, color: "#8A8F98", fontSize: 12, whiteSpace: "normal" }}>{note}</td>
                </tr>
              );
            return out;
          })}
          <tr style={{ borderTop: "1px solid #2A3038" }}><td colSpan={7} style={{ padding: 0 }} /></tr>
        </tbody>
      </table>
    </div>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.05 재고자산과 농림어업자산" title="농림어업자산" />

        {/* 1. 동물과 식물의 계정분류 */}
        <ContentBox accent={ACCENT} label="1. 동물과 식물의 계정분류">
          <div style={{ ...memo, marginBottom: 8 }}>분류유의</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ ...tbl, minWidth: 620 }}>
              <thead>
                <tr>
                  <th style={thC} colSpan={2}>보유목적</th>
                  <th style={thC}>계정분류</th>
                  <th style={thC}>관련 기준서</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={frameTd} colSpan={2}>영업활동에 판매할 목적 (예 판매용동물)</td>
                  <td style={{ ...frameTd, textAlign: "center" }}>재고자산</td>
                  <td style={frameTd}>제1002호 재고자산</td>
                </tr>
                <tr>
                  <td style={frameTd} colSpan={2}>영업활동에 사용할 목적 (예 관람용동물)</td>
                  <td style={{ ...frameTd, textAlign: "center" }}>유형자산</td>
                  <td style={frameTd}>제1016호 유형자산</td>
                </tr>
                <tr>
                  <td style={{ ...frameTd, verticalAlign: "middle" }} rowSpan={2}>농림어업활동<br />목적</td>
                  <td style={frameTd}>생산전용 식물자산 (예 사과나무)</td>
                  <td style={{ ...frameTd, textAlign: "center" }}>유형자산</td>
                  <td style={frameTd}>제1016호 유형자산</td>
                </tr>
                <tr>
                  <td style={frameTd}>기타의 생물자산 (예 젖소, 목재용나무)</td>
                  <td style={{ ...frameTd, textAlign: "center" }}>생물자산</td>
                  <td style={frameTd}>제1041호 농림어업</td>
                </tr>
                <tr>
                  <td style={frameTd} colSpan={2}>생산용식물에서 자라는 생산물 (예 수확전 사과)</td>
                  <td style={{ ...frameTd, textAlign: "center" }}>생물자산</td>
                  <td style={frameTd}>제1041호 농림어업</td>
                </tr>
                <tr>
                  <td style={frameTd} colSpan={2}>생물자산에서 수확한 수확물 (예 우유, 목재)</td>
                  <td style={{ ...frameTd, textAlign: "center" }}>재고자산</td>
                  <td style={frameTd}>제1002호 재고자산</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={arrowItem}>
            ➠ 농림어업활동 : 판매목적 또는 수확물이나 추가적인 생물자산으로의 전환목적으로 생물자산의 생물적 변환과
            수확을 관리하는 활동을 말하며, 관리하지 않은 자원을 수확하는 것(예 원양어업과 천연림 벌채)은
            농림어업활동에 해당하지 않음
          </div>
          <div style={arrowItem}>
            ➠ <K>유형자산인 식물</K> : <K>생산용 외의 대체적인 용도가 없는 식물</K>로 한 회계기간을 초과하여 수확물을
            생산하고, 그 자체가 수확물로 판매될 가능성이 거의 없는 생산용식물은 유형자산으로 분류함
          </div>
          <div style={arrowItem}>
            {tag("유의")}➠ <K>유형자산이 아닌 식물</K> : 목재로 사용하기 위해 재배하는 나무(예 참나무와 자작나무), 과일과
            목재 모두를 얻기 위해 재배하는 나무(예 밤나무와 호두나무)는 생물자산으로 분류하며, 수확물을 생산하기 위해
            재배하지만 한해살이 식물(예 옥수수와 밀)은 자산인식요건 만족시 생물자산으로 분류함
          </div>
        </ContentBox>

        {/* 2. 유형자산인 생산용식물 */}
        <ContentBox accent={ACCENT} label="2. 유형자산인 생산용식물">
          <div style={item}>
            (1) 성숙되기 전 생산용식물은 건설중인 유형자산으로 분류하여 측정하며, 성숙된 후 <K>생산용식물</K>은
            사용중인 <K>유형자산으로 분류한 후 내용연수에 따라 감가상각</K>을 수행
          </div>
          <div style={item}>
            (2) 생산용식물에서 <K>자라고 있는 생산물은 생물자산</K>{sup(1)}이며, 수확하는 경우 수확물재고로 분류
          </div>
          <div style={{ ...memo, paddingLeft: 22 }}>＊1 생물자산 : not 재공품 계정</div>

          <div style={caption}>[생산용식물자산의 취득과 사용]</div>
          {journal([
            ["사용준비시점", [["건설중인자산", "②"]], [["현　　금", "①"]]],
            ["사용개시시점", [["식물자산", "②"]], [["건설중인자산", "①"]]],
            ["보고기간 말", [["감가상각비", "①"]], [["감가상각누계액", "②"]]],
            ["수확물창출중", [["생물자산", "①"]], [["생물취득이익", "②"]]],
            ["수확물창출완료", [["수확물재고", "④"]], [["생물자산", "③"], ["수확물취득이익", "⑤"]]],
          ])}
        </ContentBox>

        {/* 3. 별도자산인 생물자산 */}
        <ContentBox accent={ACCENT} label="3. 별도자산인 생물자산">
          <div style={{ overflowX: "auto" }}>
            <table style={{ ...tbl, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={thC} colSpan={2}>구 분</th>
                  <th style={thC}>회계처리 방법</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...midLabel, textAlign: "center" }} rowSpan={3}>생물<br />자산</td>
                  <td style={frameTd}>최초인식</td>
                  <td style={frameTd}>취득시점의 순공정가치</td>
                </tr>
                <tr>
                  <td style={frameTd}>후속측정</td>
                  <td style={frameTd}>보고기간 말의 순공정가치</td>
                </tr>
                <tr>
                  <td style={frameTd}>최초인식시 공정가치를 측정할 수 없는 경우</td>
                  <td style={frameTd}>취득원가를 기준으로 감가상각을 수행</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={arrowItem}>
            ➠ 생물자산은 생물적 변환과정에 따라 가치가 증감하므로, 미래 경제적 효익을 가장 충실하게 표현할 수 있는
            측정기준이 공정가치이며, 이는 역사적원가보다 더 목적적합하고, 표현이 충실한 정보를 제공
          </div>
          <div style={arrowItem}>
            ➠ 생물자산을 외부에서 구입하는 경우 취득원가와 순공정가치의 차이로 손실이 발생할 수 있으며, 생물자산을
            내부적으로 창출하는 경우에는 이익이 발생할 수 있음
          </div>
          <div style={arrowItem}>
            {tag("유의")}➠ <K>생물자산을</K> 최초로 인식하는 시점에 <K>공정가치를 신뢰성 있게 측정할 수 없으면,</K>{" "}
            <K>취득원가에서 감가상각누계액을 차감한 금액으로 측정</K>한 후 공정가치를 신뢰성 있게 측정할 수 있게
            되면, 순공정가치로 후속측정
          </div>

          <div style={caption}>[농림어업활동과 관련된 정부보조금]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ ...tbl, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={thC} colSpan={2}>구 분</th>
                  <th style={thC}>정부보조금의 인식방법</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTd, verticalAlign: "middle" }} rowSpan={2}>
                    순공정가치로 측정하는<br />생물자산 관련 보조금
                  </td>
                  <td style={frameTd}>
                    {tag("유의")}<K>준수조건이 없는 경우</K>
                  </td>
                  <td style={frameTd}><K>수취할 수 있게 되는 시점</K>에 수익인식</td>
                </tr>
                <tr>
                  <td style={frameTd}>
                    <span style={{ ...memo, marginRight: 6, visibility: "hidden" }}>유의</span>
                    <K>준수조건이 있는 경우</K>
                  </td>
                  <td style={frameTd}><K>관련 조건을 충족하는 시점</K>에 수익인식</td>
                </tr>
                <tr>
                  <td style={frameTd} colSpan={2}>감가상각을 수행하는 생물자산관련 보조금</td>
                  <td style={frameTd}>감가상각비와 비례하여 정부보조금을 수익인식</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 4. 수확물재고 */}
        <ContentBox accent={ACCENT} label="4. 수확물재고">
          <div style={body}>
            생물자산에서 수확된 수확물재고의 경우에도 <K>수확시점에 순공정가치로 측정하여 재고자산</K>으로 인식한 후
            수확시점의 손익은 <K>당기손익으로 인식</K>
          </div>
          <div style={{ overflowX: "auto", marginTop: 10 }}>
            <table style={{ ...tbl, minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={thC} colSpan={2}>구 분</th>
                  <th style={thC}>회계처리 방법</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...midLabel, textAlign: "center" }} rowSpan={2}>수확물재고</td>
                  <td style={frameTd}>최초인식</td>
                  <td style={frameTd}>수확시점의 순공정가치</td>
                </tr>
                <tr>
                  <td style={frameTd}>후속측정</td>
                  <td style={frameTd}>
                    재고자산과 동일한 논리로 저가법 적용
                    <span style={{ ...memo, marginLeft: 8 }}>not 순공정가치, but 순실현가치</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={caption}>[생물자산과 수확물의 취득]</div>
          {journal([
            ["생물자산취득", [["생물자산", "②"]], [["현　　금", "①"], ["생물자산취득이익", "③"]], "② 취득시 생물자산의 순공정가치"],
            ["생물자산평가", [["생물자산", "①"]], [["생물자산평가이익", "②"]], "① 보고기간 말 생물자산의 순공정가치 − 평가전 생물자산의 장부금액"],
            ["생물자산대체", [["수확물재고", "①"]], [["생물자산", "②"], ["수확물취득이익", "③"]]],
            ["내부창출수확", [["수확물재고", "①"]], [["수확물취득이익", "②"]]],
            ["수확물판매시", [["현　　금", "①"], ["매출원가", "④"]], [["매출수익", "②"], ["수확물재고", "③"]]],
          ])}
        </ContentBox>

        <NotesSection storageKey="notes-fa-agriculture" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   CH.17 리스 — 리스회계
=================================================== */
function FaLeaseJe({ dr, cr, none }) {
  const amt = { fontFamily: mono, fontSize: 12.5, color: "#C7C2B4", textAlign: "right", whiteSpace: "nowrap" };
  const acc = { fontSize: 12.5, color: "#EDE7D9", whiteSpace: "nowrap" };
  if (none) return <div style={{ ...acc, textAlign: "center" }}>회계처리 없음</div>;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "auto 52px 14px auto 52px", alignItems: "center", columnGap: 8 }}>
      <span style={acc}>{dr}</span>
      <span style={amt}>1,000</span>
      <span style={{ color: "#5B6470", textAlign: "center" }}>|</span>
      <span style={acc}>{cr}</span>
      <span style={amt}>1,000</span>
    </div>
  );
}

function FaLeaseSituationTable({ accent }) {
  const G = `2px solid ${accent}`;
  const head = {
    fontSize: 12.5,
    fontWeight: 700,
    color: CONNECTOR_COLOR,
    textAlign: "center",
    padding: "0 6px 6px",
    borderBottom: `1.5px solid ${CONNECTOR_COLOR}`,
  };
  const cell = { fontSize: 12.5, color: "#EDE7D9", textAlign: "center", padding: "10px 8px", lineHeight: 1.5 };
  const arrow = { color: CONNECTOR_COLOR, fontSize: 14, textAlign: "center", padding: "10px 2px", width: 22 };
  const je = { padding: "14px 18px", verticalAlign: "middle" };
  const sep = { borderBottom: `2px dotted ${accent}` };
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", margin: "0 auto" }}>
        <thead>
          <tr>
            <th colSpan={4} style={{ ...head, fontWeight: 700 }}>관련상황</th>
            <th style={{ width: 18 }} />
            <th style={head}>기업(임대)</th>
            <th style={{ width: 18 }} />
            <th style={head}>고객(임차)</th>
          </tr>
          <tr><td colSpan={8} style={{ height: 10 }} /></tr>
        </thead>
        <tbody>
          <tr>
            <td rowSpan={4} style={{ ...cell, border: G, width: 34, lineHeight: 2.1 }}>
              임<br />대<br />차<br />약<br />정
            </td>
            <td style={{ ...cell, borderTop: G, borderBottom: G, borderLeft: G }}>인수<br />조건</td>
            <td style={{ ...arrow, borderTop: G }}>→</td>
            <td rowSpan={2} style={{ ...cell, border: G }}>금융<br />리스</td>
            <td rowSpan={2} />
            <td rowSpan={2} style={{ ...je, ...sep }}><FaLeaseJe dr="리스채권" cr="현금" /></td>
            <td rowSpan={2} style={sep} />
            <td rowSpan={2} style={{ ...je, ...sep }}><FaLeaseJe dr="사용권자산" cr="리스부채" /></td>
          </tr>
          <tr>
            <td rowSpan={3} style={{ ...cell, borderLeft: G, borderBottom: G }}>반환<br />조건</td>
            <td style={arrow}>→</td>
          </tr>
          <tr>
            <td style={arrow}>→</td>
            <td style={{ ...cell, border: G }}>운용<br />리스</td>
            <td />
            <td style={{ ...je, ...sep }}><FaLeaseJe dr="운용리스자산" cr="현금" /></td>
            <td style={sep} />
            <td style={{ ...je, ...sep }}><FaLeaseJe dr="사용권자산" cr="리스부채" /></td>
          </tr>
          <tr>
            <td style={{ ...arrow, borderBottom: G }}>→</td>
            <td style={{ ...cell, border: G }}>임대<br />용역</td>
            <td />
            <td style={je}><FaLeaseJe dr="유형자산" cr="현금" /></td>
            <td />
            <td style={je}><FaLeaseJe none /></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const faLeaseSt = (() => {
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  return {
    body,
    memo: { color: CONNECTOR_COLOR, fontSize: 11 },
    sub: { fontFamily: serif, fontSize: 13.5, fontWeight: 700, color: "#EDE7D9", margin: "14px 0 6px" },
    item: { ...body, paddingLeft: 18, marginBottom: 6 },
    arrowItem: { ...body, paddingLeft: 40, textIndent: -22, marginBottom: 6 },
    cap: { ...body, color: "#8A8F98", margin: "14px 0 8px" },
    sup: { color: CONNECTOR_COLOR, fontSize: 9 },
    fn: { color: CONNECTOR_COLOR, fontSize: 11, marginTop: 8 },
    th: { ...frameTh, fontSize: 11.5, textAlign: "center" },
    td: { ...frameTd, fontSize: 12.5, whiteSpace: "nowrap" },
    tdC: { ...frameTd, fontSize: 12.5, whiteSpace: "nowrap", textAlign: "center", verticalAlign: "middle" },
  };
})();

/* 손글씨 메모 (보라) — 항목 앞 여백 메모 */
function FaLeaseMemo({ children, style }) {
  return <span style={{ color: CONNECTOR_COLOR, fontSize: 11, marginRight: 6, ...style }}>{children}</span>;
}

/* 여러 항목에 걸친 손글씨 괄호 메모 (예 : 인수조건이기에 ①~②) */
function FaLeaseBracket({ note, children }) {
  return (
    <div style={{ marginLeft: 8, marginBottom: 6 }}>
      <div style={{ color: CONNECTOR_COLOR, fontSize: 11, marginBottom: 2 }}>{note}</div>
      <div style={{ borderLeft: `1.5px solid ${CONNECTOR_COLOR}`, paddingLeft: 4 }}>{children}</div>
    </div>
  );
}

function FaLeaseChip({ children }) {
  return (
    <span
      style={{
        display: "inline-block",
        background: MNEMONIC_BG,
        color: "#FFFFFF",
        borderRadius: 3,
        padding: "2px 8px",
        fontSize: 11.5,
        fontWeight: 700,
        marginLeft: 8,
      }}
    >
      {children}
    </span>
  );
}

/* [리스제공자와 리스이용자간의 회계처리흐름] — 고정 px 좌표 */
function FaLeaseFlowDiagram() {
  const W = 780, H = 300;
  const circ = [
    { x: 95, y: 150, t: ["A사"] },
    { x: 295, y: 150, t: ["현대", "캐피탈"] },
    { x: 195, y: 255, t: ["현대", "자동차"] },
    { x: 485, y: 150, t: ["A사"] },
    { x: 685, y: 150, t: ["금호", "렌트카"] },
    { x: 585, y: 255, t: ["현대", "자동차"] },
  ];
  const R = 36;
  const lbl = (x, y, children, extra) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translateX(-50%)",
        whiteSpace: "nowrap",
        fontSize: 11.5,
        color: "#C7C2B4",
        ...extra,
      }}
    >
      {children}
    </div>
  );
  const ledger = (x, head, l, r) => (
    <>
      {lbl(x, 0, head, { color: "#8A8F98" })}
      <div style={{ position: "absolute", left: x - 85, top: 20, width: 170, borderTop: "1px solid #5B6470" }} />
      {lbl(x, 24, <>{l}<span style={{ color: "#5B6470", margin: "0 8px" }}>|</span>{r}</>)}
    </>
  );
  const B = BLUE_COLOR;
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ position: "relative", width: W, height: H, margin: "0 auto" }}>
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <marker id="faLeaseArrB" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill={B} />
            </marker>
            <marker id="faLeaseArrP" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill={CONNECTOR_COLOR} />
            </marker>
          </defs>
          {circ.map((c, i) => (
            <circle key={i} cx={c.x} cy={c.y} r={R} fill="#1A2129" stroke={B} strokeWidth="1.2" />
          ))}
          {/* 금융리스 */}
          <line x1="135" y1="138" x2="252" y2="138" stroke={B} strokeWidth="1.3" strokeDasharray="3 3" markerEnd="url(#faLeaseArrB)" />
          <line x1="135" y1="162" x2="252" y2="162" stroke={B} strokeWidth="1.3" markerEnd="url(#faLeaseArrB)" />
          <line x1="272" y1="182" x2="226" y2="226" stroke={B} strokeWidth="1.3" markerEnd="url(#faLeaseArrB)" />
          <line x1="164" y1="226" x2="118" y2="182" stroke={B} strokeWidth="1.3" markerEnd="url(#faLeaseArrB)" />
          {/* 운용리스 */}
          <line x1="525" y1="112" x2="642" y2="112" stroke={CONNECTOR_COLOR} strokeWidth="1.3" markerEnd="url(#faLeaseArrP)" />
          <line x1="525" y1="140" x2="642" y2="140" stroke={B} strokeWidth="1.3" strokeDasharray="3 3" markerEnd="url(#faLeaseArrB)" />
          <line x1="642" y1="164" x2="528" y2="164" stroke={B} strokeWidth="1.3" strokeDasharray="3 3" markerEnd="url(#faLeaseArrB)" />
          <line x1="606" y1="222" x2="652" y2="180" stroke={B} strokeWidth="1.3" markerEnd="url(#faLeaseArrB)" />
          <line x1="672" y1="190" x2="626" y2="232" stroke={B} strokeWidth="1.3" markerEnd="url(#faLeaseArrB)" />
        </svg>

        {circ.map((c, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: c.x - R,
              top: c.y - R,
              width: R * 2,
              height: R * 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              color: "#EDE7D9",
              lineHeight: 1.35,
            }}
          >
            {c.t.map((t, j) => <span key={j}>{t}</span>)}
          </div>
        ))}

        {ledger(95, "리스이용자", "사용권 ××", "채무 ××")}
        {ledger(295, <><K>금융리스</K> 제공자</>, "채권 ××", "현금 ××")}
        {ledger(485, "리스이용자", "사용권 ××", "채무 ××")}
        {ledger(685, <><K>운용리스</K> 제공자</>, "차량 ×× ", "현금 ××")}

        {lbl(195, 118, "① 대행구매요청")}
        {lbl(195, 166, "❹ 원리금지급")}
        {lbl(298, 204, "❷ 현금지급", { transform: "none" })}
        {lbl(92, 204, "❸ 자산제공", { transform: "translateX(-100%)" })}

        {lbl(585, 92, "⑤ 사용료 지급", { color: CONNECTOR_COLOR })}
        {lbl(585, 120, "③ 임차요청")}
        {lbl(585, 168, "④ 임대제공")}
        {lbl(612, 190, "❷ 자산제공", { transform: "translateX(-100%)" })}
        {lbl(668, 214, "❶ 현금지급", { transform: "none" })}
      </div>
    </div>
  );
}

/* [리스제공자와 리스이용자의 리스관련 현금흐름] */
function FaLeaseCashBoxes() {
  const tab = {
    display: "inline-block",
    background: "#2A3038",
    color: "#C7C2B4",
    borderRadius: 4,
    padding: "2px 22px",
    fontSize: 11.5,
    position: "relative",
    top: -11,
  };
  const frame = (tabText, content, w) => (
    <div style={{ border: "1px solid #3A4048", borderRadius: 3, padding: "0 12px 10px", textAlign: "center", minWidth: w }}>
      <span style={tab}>{tabText}</span>
      <div style={{ fontSize: 12.5, color: "#EDE7D9", marginTop: -4, whiteSpace: "nowrap" }}>{content}</div>
    </div>
  );
  const cell = (title, note, boxes) => (
    <div>
      <div
        style={{
          fontSize: 12,
          color: "#C7C2B4",
          textAlign: "center",
          borderBottom: "1px solid #5B6470",
          paddingBottom: 3,
          marginBottom: 16,
          marginLeft: 46,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: CONNECTOR_COLOR, fontSize: 11, width: 38, flexShrink: 0 }}>{note} :</span>
        {boxes}
      </div>
    </div>
  );
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "340px 400px", columnGap: 30, rowGap: 22, minWidth: 770 }}>
        {cell("자산이전시 리스제공자 현금흐름", "수령", frame("리스료", "정기리스료 + 소유권이전 or 염가매수", 280))}
        {cell(
          "자산회수시 리스제공자 현금흐름",
          "수령",
          <>
            {frame("리스료", "정기리스료 + 보증잔존가치", 200)}
            <span style={{ color: "#EDE7D9" }}>+</span>
            {frame("무보증", "무보증잔존가치", 110)}
          </>
        )}
        {cell("자산인수시 리스이용자 현금흐름", "지급", frame("리스료", "정기리스료 + 소유권이전 or 염가매수", 280))}
        {cell("자산반환시 리스이용자 현금흐름", "지급", frame("리스료", "정기리스료 + 보증지급예상액", 200))}
      </div>
    </div>
  );
}

/* [금융리스제공자와 리스이용자의 현금흐름구조] — 고정 px 좌표 */
function FaLeaseNetInvestDiagram() {
  const W = 780, H = 420;
  const t = (x, y, s, extra) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
        whiteSpace: "nowrap",
        fontSize: 12,
        color: "#EDE7D9",
        ...extra,
      }}
    >
      {s}
    </div>
  );
  const box = (x, y, w, h, lines) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        border: "1px solid #5B6470",
        background: "#1A2129",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingLeft: 10,
        fontSize: 12,
        color: "#EDE7D9",
        lineHeight: 1.6,
        boxSizing: "border-box",
      }}
    >
      {lines.map((l, i) => <span key={i}>{l}</span>)}
    </div>
  );
  const tab = (x, y, w, s) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: 22,
        background: "#2A3038",
        border: "1px solid #5B6470",
        borderRadius: 4,
        fontSize: 11.5,
        color: "#C7C2B4",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
      }}
    >
      {s}
    </div>
  );
  const G = "#8A8F98";
  const red = CRITICAL_COLOR;
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ position: "relative", width: W, height: H, margin: "0 auto" }}>
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <marker id="faLeaseArrG" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill={G} />
            </marker>
          </defs>
          {/* 리스총투자 바깥 틀 */}
          <path d="M250,14 L640,14 L640,216 L510,216 L510,78 L250,78 Z" fill="none" stroke={G} strokeWidth="1.5" />
          {/* 안쪽 틀 */}
          <path d="M262,26 L628,26 L628,160 L522,160 L522,66 L262,66 Z" fill="none" stroke="#5B6470" strokeWidth="1" />
          <rect x="522" y="172" width="106" height="32" fill="none" stroke="#5B6470" />
          {/* 공정가치 + 직접원가 → (By 내재이자율) → 리스총투자 */}
          <line x1="202" y1="124" x2="270" y2="124" stroke={G} strokeWidth="1.2" />
          <line x1="368" y1="124" x2="410" y2="124" stroke={G} strokeWidth="1.2" />
          <line x1="410" y1="124" x2="446" y2="84" stroke={G} strokeWidth="1.2" markerEnd="url(#faLeaseArrG)" />
          {/* 리스총투자 → (By 내재이자율) → 리스순투자 */}
          <polyline points="476,78 476,208 368,208" fill="none" stroke={G} strokeWidth="1.2" />
          <line x1="270" y1="208" x2="206" y2="208" stroke={G} strokeWidth="1.2" markerEnd="url(#faLeaseArrG)" />
          {/* 이용자 틀 */}
          <path d="M262,262 L628,262 L628,398 L522,398 L522,300 L262,300 Z" fill="none" stroke="#5B6470" strokeWidth="1" />
          <polyline points="476,300 476,362 368,362" fill="none" stroke={G} strokeWidth="1.2" />
          <line x1="270" y1="362" x2="206" y2="362" stroke={G} strokeWidth="1.2" markerEnd="url(#faLeaseArrG)" />
          {/* 제시 (점선) */}
          <polyline points="632,109 668,109 668,345" fill="none" stroke={G} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="668" y1="345" x2="636" y2="345" stroke={G} strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#faLeaseArrG)" />
          {/* 손글씨 빨간 선 : 인수조건 / 반환조건 경계 */}
          <line x1="500" y1="125" x2="760" y2="125" stroke={red} strokeWidth="1.2" />
          <line x1="500" y1="361" x2="760" y2="361" stroke={red} strokeWidth="1.2" />
          <line x1="700" y1="118" x2="700" y2="88" stroke={red} strokeWidth="1.2" />
          <path d="M696,92 L700,86 L704,92" fill="none" stroke={red} strokeWidth="1.2" />
          <line x1="700" y1="132" x2="700" y2="162" stroke={red} strokeWidth="1.2" />
          <path d="M696,158 L700,164 L704,158" fill="none" stroke={red} strokeWidth="1.2" />
        </svg>

        {tab(390, 3, 110, "리스총투자")}
        {t(330, 46, "정기리스료")}
        {t(440, 46, "정기리스료")}
        {[["정기리스료", 45], ["소유권이전", 77], ["염가매수액", 109], ["보증잔존가", 141]].map(([s, y]) => (
          <React.Fragment key={s}>{t(575, y, s)}</React.Fragment>
        ))}
        {t(575, 188, "무보증잔존")}

        {t(20, 76, "제공자", { color: CONNECTOR_COLOR, fontSize: 11, transform: "translate(0, -50%)" })}
        {box(20, 94, 182, 60, ["리스자산 공정가치", "리스개설 직접원가"])}
        {t(319, 124, "By 내재이자율", { color: "#C7C2B4" })}
        {box(20, 184, 182, 46, [<span style={{ paddingTop: 12 }}>리스채권 공정가치</span>])}
        {tab(44, 173, 110, "리스순투자")}
        {t(319, 208, "By 내재이자율", { color: "#C7C2B4" })}

        {t(330, 281, "정기리스료")}
        {t(440, 281, "정기리스료")}
        {[["정기리스료", 281], ["소유권이전", 313], ["염가매수액", 345], ["지급예상액", 377]].map(([s, y]) => (
          <React.Fragment key={s}>{t(575, y, s)}</React.Fragment>
        ))}
        {t(20, 324, "이용자", { color: CONNECTOR_COLOR, fontSize: 11, transform: "translate(0, -50%)" })}
        {box(20, 344, 182, 36, ["리스부채 공정가치"])}
        {t(319, 362, "By 내재이자율", { color: "#C7C2B4" })}

        {t(680, 236, "제", { color: "#C7C2B4", fontSize: 11.5 })}
        {t(680, 252, "시", { color: "#C7C2B4", fontSize: 11.5 })}
        {t(738, 104, "인수조건", { color: red, fontSize: 11 })}
        {t(738, 146, "반환조건", { color: red, fontSize: 11 })}
        {t(738, 345, "인수조건", { color: red, fontSize: 11 })}
        {t(738, 377, "반환조건", { color: red, fontSize: 11 })}
      </div>
    </div>
  );
}

function FaLeaseContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const { body, memo, sub, item, arrowItem, cap, sup, fn, th, td, tdC } = faLeaseSt;
  const hm = (s) => <div style={{ color: CONNECTOR_COLOR, fontSize: 10.5, fontWeight: 400 }}>{s}</div>;

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.17 리스" title="리스회계" />

        {/* 1. 관련상황별 회계처리 (손글씨 표) */}
        <ContentBox accent={ACCENT} label="1. 관련상황별 회계처리">
          <FaLeaseSituationTable accent={ACCENT} />
        </ContentBox>

        {/* 2. 리스의 의의 (1) */}
        <ContentBox
          accent={ACCENT}
          label={<>2. 리스의 의의 — (1) 리스의 정의와 리스계약의 식별<FaLeaseChip>식 · 효 · 지</FaLeaseChip></>}
        >
          <div style={item}>
            ① 리스제공자가 리스대상인 기초자산의 <K>사용권</K>
            <sup style={sup}>＊1</sup>을 리스이용자에게 일정기간 동안 이전하고 대가를 교환하는 계약이나 계약의 일부
          </div>
          <div style={item}>
            ② 공급자가 고객에게 <Mn>식</Mn>별되는 자산의 <K>사용 통제권</K>을 일정기간동안 이전하고, 이에 대한 대가를
            수령한다면 해당 계약은 리스계약이거나 리스를 포함하는 계약으로 분류함
          </div>
          <div style={item}>
            ③ 리스자산의 사용으로 생기는 경제적 <Mn>효</Mn>익의 대부분을 얻을 권리를 고객이 보유하며, 해당 자산의 사용을{" "}
            <Mn>지</Mn>시할 권리를 고객이 보유하는 경우 고객에게 자산의 사용통제권이 이전된 것으로 판단
          </div>
          <div style={arrowItem}>
            ➠ <K>공급자가 자산대체권 보유시</K> : 자산이 식별되더라도 공급자가 그 자산을 대체할 실질적 권리를 사용기간
            내내 가지면 고객은 <K>식별되는 자산이 없는 것</K>이므로 <K>리스계약으로 보지 않음</K>
          </div>
          <div style={arrowItem}>
            ➠ <FaLeaseMemo>반환조건시</FaLeaseMemo>
            <K>공급자가 자산방어권 보유시</K> : 공급자가 보유하는 방어권은 일반적으로 고객의 사용권 범위를 정하지만
            방어권만으로는 고객이 자산의 사용을 지시할 권리를 가지는 것을 막지 못하기에 <K>리스계약으로 볼 수 있음</K>
          </div>

          <div style={cap}>[자산의 임대차계약에 대한 회계처리]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 640 }}>
              <thead>
                <tr>
                  <th style={th}>{hm("1차 판단")}자산에 대한 임대차계약</th>
                  <th style={th}>거래의 유형</th>
                  <th style={th}>{hm("2차 판단")}리스유형 결정</th>
                  <th style={th}>제공자 입장</th>
                  <th style={th}>이용자 입장</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowSpan={2} style={tdC}>식별, 효익, 지시 요건 충족함</td>
                  <td rowSpan={2} style={tdC}>리스기준서 적용</td>
                  <td style={tdC}>위험과 보상의 이전</td>
                  <td style={tdC}>금융리스의 제공</td>
                  <td rowSpan={2} style={tdC}>리스의 이용</td>
                </tr>
                <tr>
                  <td style={tdC}>위험과 보상의 보유</td>
                  <td style={tdC}>운용리스의 제공</td>
                </tr>
                <tr>
                  <td style={tdC}>식별, 효익, 지시 요건 불충족</td>
                  <td colSpan={2} style={tdC}>수익기준서와 유형자산기준서 적용</td>
                  <td style={tdC}>일반자산의 임대</td>
                  <td style={tdC}>일반자산의 임차</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ ...item, marginTop: 14 }}>
            ④ 리스계약에 비리스요소가 포함되어 있는 경우 계약의 각 리스요소를 비리스요소와 분리하여 리스로
            회계처리하며, 리스이용자의 경우 리스요소의 상대적 개별 가격과 비리스요소의 총 개별 가격에 기초하여
            총계약대가를 각 리스요소에 배분
          </div>
          <div style={fn}>＊1 사용권 : not 소유권</div>
        </ContentBox>

        {/* 3. 리스의 의의 (2) */}
        <ContentBox accent={ACCENT} label="3. 리스의 의의 — (2) 리스의 분류">
          <div style={item}>
            ① 공급자인 <K>리스제공자 입장</K>에서 리스거래의 경제적 실질은 금융거래인 <K>금융리스</K>와 임대거래인{" "}
            <K>운용리스</K>로 구분 가능함
          </div>
          <div style={item}>
            ② 고객인 <VK>리스이용자는</VK> 리스거래로 대상자산을 통제하고 있으므로 <VK>모든 리스에 대하여</VK>{" "}
            사용권자산과 리스부채를 인식하는 <VK>금융거래로만 분류함</VK>
          </div>
          <div style={cap}>[리스제공자와 리스이용자간의 회계처리흐름]</div>
          <FaLeaseFlowDiagram />
        </ContentBox>

        {/* 4. 리스계약의 용어 (1) */}
        <ContentBox accent={ACCENT} label="4. 리스계약의 용어 — (1) 리스약정일과 리스개시일, 리스기간">
          <div style={item}>
            ① 리스약정일 : 리스계약체결일과 리스의 주요 조건에 대하여 리스제공자와 리스이용자가 합의한 날 중 이른 날
          </div>
          <div style={item}>
            ② <K>리스개시일</K> : 리스제공자가 리스이용자에게 기초자산을 사용할 수 있게 하는 날을 말하며, 리스 관련
            자산과 부채의 <K>최초인식일</K>
          </div>
          <div style={item}>
            ③ <K>리스기간</K> : 리스이용자가 기초자산 사용권을 갖는 해지불능기간 + 행사가능성이 상당히 확실한 리스기간{" "}
            <K>연장선택권의 대상 기간</K> + 행사하지 않을 가능성이 상당히 확실한 리스기간{" "}
            <K>종료선택권의 대상 기간</K>
          </div>
        </ContentBox>

        {/* 5. 리스계약의 용어 (2) */}
        <ContentBox accent={ACCENT} label="5. 리스계약의 용어 — (2) 리스총투자와 리스순투자">
          <div style={{ ...memo, marginBottom: 6 }}>금융리스에서 사용하는 용어</div>
          <div style={item}>
            <FaLeaseMemo>(+)</FaLeaseMemo>① <K>리스총투자</K> : 금융리스에서 <K>리스제공자가 받게 될</K>{" "}
            <K>리스료와 무보증잔존가치</K>의 합계액으로 금융리스제공자가 수령할 원금과 이자의 합계금액임
          </div>
          <div style={item}>
            <FaLeaseMemo>(−)</FaLeaseMemo>② <K>리스순투자</K> : 금융리스에서 리스총투자인{" "}
            <K>리스료와 무보증잔존가치의 합계액을</K> <K>리스의 내재이자율로 할인한 금액</K>으로 금융리스제공자가 수령할
            원금임
          </div>
        </ContentBox>

        {/* 6. 리스계약의 용어 (3)(4) */}
        <ContentBox accent={ACCENT} label="6. 리스계약의 용어 — (3) 리스료 · (4) 무보증잔존가치">
          <div style={sub}>
            (3) <K>리스료</K>
            <sup style={sup}>＊1</sup>
          </div>
          <div style={item}>
            기초자산 사용권과 관련하여 <K>리스기간에</K> <K>리스이용자가 리스제공자에게 지급하는 금액</K>으로 다음의
            항목으로 구성됨
          </div>
          <div style={item}>
            <FaLeaseMemo>인수조건 :</FaLeaseMemo>① 고정리스료 : 리스이용자가 리스제공자에게 고정적으로 지급하는 금액으로
            리스제공자가 지급하고 리스이용자가 수령하는 리스인센티브는 차감한 금액 (예 <K>정기리스료</K>와{" "}
            <K>소유권이전약정금액</K>
            <sup style={sup}>＊2</sup>)
          </div>
          <div style={item}>
            <FaLeaseMemo>인수조건 :</FaLeaseMemo>② 매수선택권의 행사가격 : 리스이용자가 매수선택권을 행사할 것이 상당히
            확실한 경우에 매수선택권의 행사가격 (예 <K>염가매수선택권의 행사가격</K>
            <sup style={sup}>＊3</sup>)
          </div>
          <div style={arrowItem}>
            ➠ 리스기간이 리스이용자의 종료선택권 행사를 반영하여 결정된 경우에는 그 리스를 종료하기 위하여 부담하는
            금액인 종료선택권 행사금액도 리스이용자가 지급하는 리스료에 포함
          </div>
          <div style={item}>
            ③ 변동리스료 : 변동리스료 중 소비자물가지수나 기준금리에 연동되어 변동하는 리스료로 시간의 경과가 아닌
            리스개시일 후 사실이나 상황의 변화 때문에 달라지는 리스료
          </div>
          <div style={arrowItem}>
            ➠ 리스료를 산정할 때 사용한 지수나 요율의 변동이 아닌 다른 이유로 미래의 리스료가 변동될 경우(예 매출액의
            일정률, 약정 주행거리 초과분)에는 이를 리스부채의 측정시 사용하는 리스료로 보지 않음
          </div>
          <div style={item}>
            <FaLeaseMemo>반환조건 :</FaLeaseMemo>④ 보증잔존가치 : 리스제공자와 특수 관계에 있지 않은 당사자가
            리스제공자에게 제공한 리스종료일의 기초자산 가치가 적어도 특정 금액이 될 것이라는 보증으로 리스제공자와
            리스이용자의 보증잔존가치의 범주가 다름
          </div>
          <div style={arrowItem}>
            ➠ <K>리스제공자의 보증잔존가치</K> : 잔존가치보증에 따라 리스이용자가 리스제공자에게 제공하는{" "}
            <K>잔존가치 보증금액</K> (보증의 당사자는 리스이용자의 특수관계자와 리스제공자와 특수 관계에 있지 않고 보증
            의무를 이행할 재무적 능력이 있는 제3자까지 포함)
            <span style={{ ...memo, marginLeft: 6 }}>← 고정금액</span>
          </div>
          <div style={arrowItem}>
            ➠ <K>리스이용자의 보증잔존가치</K> : 잔존가치보증에 따라 이용자가 <VK>지급할 것으로 예상하는 금액</VK>{" "}
            (최소예상 지급액 : 없음, 최대예상지급액 : 보증잔존가치)
            <span style={{ ...memo, marginLeft: 6 }}>← 변동금액</span>
          </div>

          <div style={sub}>
            <FaLeaseMemo>반환조건 :</FaLeaseMemo>(4) <K>무보증잔존가치</K>
          </div>
          <div style={item}>
            리스기간 종료시점의 잔존가치 중 보증잔존가치를 제외한 나머지 부분을 말하며, 무보증잔존가치는 리스이용자가
            지급하는 금액이 아니므로 <VK>리스료의 범주에 포함되지 않음</VK>
          </div>

          <div style={cap}>[리스관련 현금흐름의 용어정의]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 640 }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>인수여부</th>
                  <th style={th}>관련용어</th>
                  <th style={th}>리스관련 현금흐름</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowSpan={5} style={tdC}>리스<br />총투자</td>
                  <td rowSpan={2} style={tdC}>리스이용자<br />인수조건</td>
                  <td rowSpan={4} style={tdC}>리 스 료</td>
                  <td style={td}>리스기간 중의 정기적리스료</td>
                </tr>
                <tr>
                  <td style={td}>리스기간 종료시점의 소유권이전약정금액 or 염가매수선택권행사가액</td>
                </tr>
                <tr>
                  <td rowSpan={3} style={tdC}>리스이용자<br />반환조건</td>
                  <td style={td}>리스기간 중의 정기적리스료</td>
                </tr>
                <tr>
                  <td style={td}>리스기간 종료시점의 보증잔존가치</td>
                </tr>
                <tr>
                  <td style={tdC}>무보증잔존가치</td>
                  <td style={td}>리스기간 종료시점의 무보증잔존가치</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={cap}>[참고] 리스료에 포함되는 보증잔존가치</div>
          <div style={{ border: "1px solid #3A4048", borderRadius: 3, padding: "10px 14px", background: "#12181F" }}>
            <div style={item}>
              (1) 기초자산 반환조건의 리스계약에서 리스기간 종료시점에 기초자산의 공정가치가 ₩100,000으로 추정되며, 이
              금액 중에서 리스이용자가 ₩60,000의 잔존가치를 보증한 경우 보증잔존가치인 ₩60,000은 리스제공자의 리스료에
              포함된다. 이 경우 리스료에 포함되지 않은 ₩40,000을 무보증잔존가치라고 한다.
            </div>
            <div style={item}>
              (2) 반면에 리스이용자 입장에서는 ₩60,000의 잔존가치를 보증하였지만, 기초자산의 잔존가치가 ₩100,000으로
              추정된다면 잔존가치 보증에 따라 리스이용자가 추가로 지급할 금액은 없으므로, 리스개시일에 리스이용자의
              리스료에 포함되는 금액은 없다.
            </div>
            <div style={{ ...item, marginBottom: 0 }}>
              (3) 하지만 리스개시일 이후 기초자산의 공정가치가 ₩40,000으로 하락하였다면, 잔존가치보증에 따라
              리스이용자가 추가로 지급할 것으로 예상되는 금액인 ₩20,000은 후속적으로 리스료에 포함하여 인식해야 한다.
            </div>
          </div>

          <div style={{ ...cap, marginTop: 18 }}>[리스제공자와 리스이용자의 리스관련 현금흐름]</div>
          <FaLeaseCashBoxes />

          <div style={fn}>＊1 리스료 : 넓은 의미</div>
          <div style={{ ...fn, marginTop: 2 }}>＊2 소유권이전약정금액 : 선도약정시</div>
          <div style={{ ...fn, marginTop: 2 }}>＊3 염가매수선택권의 행사가격 : 콜옵션시 (내가격)</div>
        </ContentBox>

        {/* 7. 리스계약의 용어 (5) */}
        <ContentBox accent={ACCENT} label="7. 리스계약의 용어 — (5) 공정가치와 리스개설직접원가">
          <div style={item}>
            ① 공정가치 : 합리적인 판단력과 거래의사가 있는 독립된 당사자 사이의 거래에서 자산이 교환되거나 부채가
            결제될 수 있는 금액으로, 일반적으로 신규취득자산의 리스인 경우 해당 리스자산의 취득원가는 공정가치와
            동일한 금액임
          </div>
          <div style={item}>
            ② <K>리스개설직접원가</K>
            <sup style={sup}>＊1</sup> : 리스를 체결하지 않았더라면 부담하지 않았을 <K>리스계약체결의 증분원가로</K>{" "}
            제조자 또는 판매자인 금융리스제공자가 부담하는 원가는 제외함
          </div>

          <div style={cap}>[리스의 거래원가]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>리스제공자</th>
                  <th style={th}>리스이용자</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={td}>직접금융리스</td>
                  <td style={td}>리스채권의 최초인식금액에 포함하여 인식</td>
                  <td rowSpan={3} style={tdC}>사용권자산에 가산하여<br />감가상각비로 인식</td>
                </tr>
                <tr>
                  <td style={td}>판매형금융리스</td>
                  <td style={td}>매출수익에 대응하여 판매수수료비용 인식</td>
                </tr>
                <tr>
                  <td style={td}>운용리스</td>
                  <td style={td}>운용리스자산에 가산후 감가상각비로 비용</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={fn}>＊1 리스개설직접원가 : 최초인식시 부대비용</div>
        </ContentBox>

        {/* 8. 리스계약의 용어 (6) */}
        <ContentBox accent={ACCENT} label="8. 리스계약의 용어 — (6) 리스제공자의 내재이자율과 리스이용자의 증분차입이자율">
          <div style={item}>
            ① 리스제공자의 <K>내재이자율</K>
            <sup style={sup}>＊1</sup> : <K>리스료 및 무보증잔존가치</K>의 현재가치 합계액을{" "}
            <K>기초자산의 공정가치와</K> <K>리스제공자의 리스개설직접원가</K>의 합계액과 <K>일치시키는 할인율</K>
          </div>
          <div style={item}>
            ② 리스이용자의 증분차입이자율 : 리스이용자가 비슷한 경제적 환경에서 비슷한 기간에 걸쳐 비슷한 담보로
            사용권자산과 가치가 비슷한 자산 획득에 필요한 자금을 차입한다면 지급해야 하는 이자율
          </div>
          <div style={cap}>[금융리스제공자와 리스이용자의 현금흐름구조]</div>
          <FaLeaseNetInvestDiagram />
          <div style={fn}>＊1 내재이자율 : 동일 : 유효이자율</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-lease" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaLeaseLessorContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const { body, memo, sub, item, arrowItem, cap, sup, fn, th, td, tdC } = faLeaseSt;
  const X = "×××";
  const nm = (s) => <span style={{ ...memo, fontSize: 10, marginLeft: 6 }}>{s}</span>;

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.17 리스"
          title="리스제공자의 리스회계처리"
          sub={<span style={{ color: CONNECTOR_COLOR }}>(2개의 모형)</span>}
        />

        {/* 1. 리스제공자의 리스분류 */}
        <ContentBox
          accent={ACCENT}
          label={<>1. 리스제공자의 리스분류<FaLeaseChip>염 · 소 · P · 리 · 범</FaLeaseChip></>}
        >
          <div style={item}>
            (1) 리스약정일에 <K>기초자산의 소유에 따른 위험과 보상의 대부분을 이전하는 리스는 금융리스</K>로 분류하며,{" "}
            <K>그렇지 않은 리스는 운용리스</K>로 분류
          </div>
          <div style={sub}>(2) 위험과 보상의 대부분이 이전되는 경우 : 금융리스로 분류되는 사례</div>
          <FaLeaseBracket note="인수조건이기에">
            <div style={item}>
              ① 소유권이전 약정기준 : 리스기간 종료시점 이전에 기초자산의 <Mn>소</Mn>유권이 리스이용자에게 이전되는
              리스의 경우
            </div>
            <div style={item}>
              ② 염가매수선택권 약정기준 : 리스이용자가 선택권을 행사할 수 있는 날의 공정가치보다 충분히 낮을 것으로
              예상되는 가격으로 기초자산을 <Mn>염</Mn>가매수할 수 있는 선택권을 가지고 있고, 그 선택권을 행사할 것이
              리스약정일 현재 상당히 확실한 경우
            </div>
          </FaLeaseBracket>
          <FaLeaseBracket note="반환조건일지라도">
            <div style={item}>
              ③ 리스기간 기준 : 기초자산의 소유권이 이전되지는 않더라도 <Mn>리</Mn>스기간이 기초자산의 경제적
              내용연수의 상당 부분을 차지하는 경우 (예 일반적으로 75%기준)
            </div>
            <div style={item}>
              ④ 공정가치 회수기준 : 리스약정일 현재 리스료의 <Mn>현</Mn>재가치가 적어도 기초자산 공정가치의 대부분에
              해당하는 경우 (예 일반적으로 90%기준)
            </div>
            <div style={item}>
              ⑤ <Mn>범</Mn>용성 기준 : 기초자산이 특수하여 해당 리스이용자만이 주요한 변경 없이 사용할 수 있는 경우
            </div>
          </FaLeaseBracket>
          <div style={arrowItem}>
            ➠ 리스기간 종료시점에 기초자산의 소유권을 확정금액이 아닌 그 시점의 공정가치에 해당하는 변동 지급액으로
            이전하는 경우나 변동리스료가 있고 그 결과로 리스제공자가 기초자산의 소유에 따른 위험과 보상의 대부분을
            이전하지 않는 경우에는 이를 운용리스로 분류
          </div>
          <div style={arrowItem}>
            ➠ 리스는 <K>리스약정일에 분류하며</K>
            <sup style={sup}>＊1</sup> 리스계약조건에 변경이 있는 경우에만 분류를 다시 판단함. 추정의 변경(예
            기초자산의 내용연수 또는 잔존가치 추정치의 변경)이나 상황의 변화(예 리스이용자의 채무불이행)는 회계 목적상
            리스를 새로 분류하는 원인이 되지 않음
          </div>

          <div style={cap}>[인수조건과 반환조건 vs 금융리스와 운용리스]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 700 }}>
              <thead>
                <tr>
                  <th style={th}>자산인수여부</th>
                  <th style={th}>리스유형의 판단기준</th>
                  <th style={th}>리스제공자입장</th>
                  <th style={th}>관련회계처리</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowSpan={2} style={td}>리스기간 종료시<br />이용자가 자산인수</td>
                  <td style={tdC}>소유권이전약정 조건</td>
                  <td rowSpan={5} style={tdC}>금융리스의 제공</td>
                  <td rowSpan={5} style={tdC}>(차) 리스채권 {X}　　(대) 현 금 {X}</td>
                </tr>
                <tr>
                  <td style={tdC}>염가매수선택권 조건</td>
                </tr>
                <tr>
                  <td rowSpan={4} style={td}>리스기간 종료시<br />이용자가 자산반환</td>
                  <td style={tdC}>리스기간의 기간조건</td>
                </tr>
                <tr>
                  <td style={tdC}>현재가치의 금액조건</td>
                </tr>
                <tr>
                  <td style={tdC}>범용성부재 기준충족</td>
                </tr>
                <tr>
                  <td style={tdC}>그 이외의 조건</td>
                  <td style={tdC}>운용리스의 제공</td>
                  <td style={tdC}>(차) 운용자산 {X}　　(대) 현 금 {X}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={fn}>＊1 리스약정일 : not 리스개시일 판단</div>
        </ContentBox>

        {/* 2. 직접금융리스의 제공자 */}
        <ContentBox accent={ACCENT} label="2. 직접금융리스의 제공자 : 제조자 또는 판매자가 아닌 리스제공자">
          <div style={{ ...sub, marginTop: 0 }}>(1) 리스기간 개시일</div>
          <div style={item}>
            <FaLeaseMemo>차변</FaLeaseMemo>① <K>리스채권의 인식</K> : 리스제공자가 수취할 리스총투자인{" "}
            <K>리스료와 무보증잔존가치</K>의 <K>합계액을 내재이자율로 할인한 현재가치</K>와 동일한 금액인 리스순투자를
            리스채권으로 인식
          </div>
          <div style={item}>
            ② 리스개설직접원가의 인식 : 내재이자율의 정의상 <K>자동적으로 리스채권액에 포함</K>
          </div>

          <div style={sub}>(2) 리스기간 중</div>
          <div style={item}>
            ① 리스채권에 대하여 <K>유효이자율법을 적용하여 이자수익 인식</K>한 후, 정기리스료를 수령하는 회계처리를
            수행함
          </div>
          <div style={item}>
            <FaLeaseMemo>손상유의</FaLeaseMemo>② 리스제공자가 리스자산을 현물로 회수하는 조건의 금융리스계약인 경우에
            리스기간 종료시점의 <K>추정 잔존가치가 하락할 수 있음</K>. 이로 인해 무보증잔존가치가 감소하여, 리스채권
            회수손실이 예상되는 경우 <VK>최초 내재이자율로 할인</VK>한 <K>감소금액의 현재가치를 즉시 손상차손</K>으로
            인식
          </div>
          <div style={arrowItem}>
            ➠ 리스기간 종료시점의 추정잔존가치의 하락으로 보증잔존가치까지 감소할 수도 있음. 하지만, 이 부분은
            리스제공자가 리스이용자로부터 잔존가치 보증에 따른 현금을 회수하기에 손상차손을 인식할 필요 없음
          </div>

          <div style={sub}>
            (3) 리스기간 종료일 :<span style={{ ...memo, marginLeft: 6 }}>인수 or 반환</span>
          </div>
          <div style={item}>
            리스계약의 종류에 따라 리스제공자는 리스채권 잔액에 해당하는 금액을 현금으로 수령하거나 리스자산을
            반환받으면서 리스계약을 종료함
          </div>
        </ContentBox>

        {/* 3. 운용리스의 제공자 */}
        <ContentBox accent={ACCENT} label="3. 운용리스의 제공자">
          <div style={{ ...sub, marginTop: 0 }}>(1) 리스기간 개시일</div>
          <div style={item}>
            리스기간개시일에 리스대상자산을 운용리스자산으로 인식하며, 운용리스의 협상 및 계약단계에서 발생한
            리스개설직접원가는 운용리스자산의 장부금액에 가산
          </div>
          <FaJeTable
            rows={[
              [
                "리스개시일",
                [
                  [<>운용리스자산(원본자산){nm("n = 내용연수")}</>, X],
                  [<>운용리스자산(직접원가){nm("n = 리스기간")}</>, X],
                ],
                [
                  ["현 금", X],
                  ["현 금", X],
                ],
              ],
            ]}
          />

          <div style={sub}>(2) 리스기간 중</div>
          <div style={item}>
            ① 운용리스료 수익 : <K>리스기간에 걸쳐</K> 수령하는 정기리스료의 합계를 <K>정액기준</K>
            <sup style={sup}>＊1</sup> <K>등으로 수익인식</K>
          </div>
          <div style={arrowItem}>
            ➠ 운용리스자산에 대한 운용리스기간 종료시점의 보증잔존가치 금액은 반드시 현금으로 수령하는 금액은
            아니기에 이를 운용리스료수익에 포함시키는 것은 타당하지 않음
          </div>
          <div style={item}>
            ② 운용리스자산에 대한 <K>감가상각비</K> : 리스제공자의 운용리스자산의 감가상각은 리스제공자가 소유한 다른
            유사자산의 일반 감가상각 정책과 일관성 있게 해당 자산의 <K>내용연수 동안 비용으로 인식</K>
          </div>
          <div style={item}>
            ③ 운용리스개설직접원가에 대한 감가상각비 : 운용리스자산의 장부금액으로 인식된 리스개설직접원가는
            리스료수익에 대응하여 <VK>운용리스기간 동안 비용</VK>으로 인식
          </div>
          <FaJeTable
            rows={[
              [
                "회계기간 말",
                [
                  ["현 금", X],
                  ["감가상각비 (원본자산)", X],
                  ["감가상각비 (직접원가)", X],
                ],
                [
                  ["운용리스료수익", X],
                  ["감가상각누계액", X],
                  ["감가상각누계액", X],
                ],
              ],
            ]}
          />
          <div style={fn}>＊1 정액기준 : not 현금주의</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-lease-lessor" accent={ACCENT} />
      </div>
    </div>
  );
}

function FaLeaseLesseeContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const { body, memo, sub, item, arrowItem, cap, sup, fn } = faLeaseSt;
  const X = "×××";
  const cell = { padding: "6px 10px", fontSize: 12.5, color: "#C7C2B4", whiteSpace: "nowrap" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="중급재무회계 · CH.17 리스"
          title="리스이용자의 리스회계처리"
          sub={<span style={{ color: CONNECTOR_COLOR }}>: 단일모형</span>}
        />

        {/* 1. 리스이용자의 리스분류 */}
        <ContentBox accent={ACCENT} label="1. 리스이용자의 리스분류">
          <div style={item}>
            리스이용자는 <K>모든 리스계약에 대하여</K> 기초자산의 사용권을 나타내는 <K>사용권자산</K>과 리스료
            지급의무를 나타내는 <K>리스부채</K>를 각각 인식
          </div>
          <div style={arrowItem}>
            ➠ <FaLeaseMemo>예외</FaLeaseMemo>리스이용자는 <K>12개월 이하의 단기리스</K>나{" "}
            <K>$5,000 이하의 소액자산 리스</K>에는 예외적으로 사용권자산과 리스부채를 인식하지 않으며, 이후에 리스료를
            지급하는 시점에 비용으로 인식함
          </div>
          <div style={{ overflowX: "auto", margin: "8px 0 4px" }}>
            <table
              style={{
                width: "100%",
                minWidth: 560,
                borderCollapse: "collapse",
                borderTop: "1.5px solid #8A8F98",
                borderBottom: "1.5px solid #8A8F98",
              }}
            >
              <tbody>
                <tr>
                  <td style={{ ...cell, color: "#EDE7D9", borderRight: "1px solid #3A4048", width: 90 }}>리스개시일</td>
                  <td colSpan={2} style={{ ...cell, textAlign: "center" }}>회계처리 없음</td>
                </tr>
                <tr style={{ borderTop: "1px solid #3A4048" }}>
                  <td style={{ ...cell, color: "#EDE7D9", borderRight: "1px solid #3A4048" }}>리스지급일</td>
                  <td style={{ ...cell, width: "48%" }}>
                    (차) 리스료비용 <span style={{ fontFamily: mono, marginLeft: 20 }}>{X}</span>
                    <span style={{ color: BLUE_COLOR, marginLeft: 6 }}>②</span>
                  </td>
                  <td style={cell}>
                    (대) 현 금 <span style={{ fontFamily: mono, marginLeft: 20 }}>{X}</span>
                    <span style={{ color: BLUE_COLOR, marginLeft: 6 }}>①</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2. 리스이용자의 회계처리 (1) */}
        <ContentBox accent={ACCENT} label="2. 리스이용자의 회계처리 — (1) 리스기간개시일">
          <div style={item}>
            <FaLeaseMemo>대변</FaLeaseMemo>① 리스부채의 인식 : 리스개시일 현재 <K>지급되지 않은</K> <VK>리스료</VK>
            <sup style={sup}>＊1</sup>를 <K>내재이자율로 할인한 현재가치</K>로 리스부채를 측정
          </div>
          <div style={arrowItem}>
            ➠ 리스제공자와는 달리 리스이용자가 리스계약의 내재이자율을 쉽게 산정할 수 없는 경우에는{" "}
            <K>리스이용자의 증분차입이자율로</K> 리스료를 할인
          </div>
          <div style={arrowItem}>
            ➠ <FaLeaseMemo>반환조건</FaLeaseMemo>리스자산을 반환하는 조건의 계약인 경우 리스이용자의 리스료에 포함되는
            금액은 보증잔존가치 전체가 아니라,{" "}
            <K>잔존가치보증에 따라 리스이용자가 지급할 것으로 예상되는 금액임</K>
          </div>
          <div style={item}>
            <FaLeaseMemo>차변</FaLeaseMemo>② 사용권자산의 인식 : 리스개시일에 사용권자산을{" "}
            <K>취득원가로 측정하여 인식</K>
          </div>
          <div style={arrowItem}>
            ➠ 사용권자산의 취득원가 : 선지급 리스료 − 리스인센티브 수령액 + 리스부채의 최초 측정금액 +
            리스이용자부담 리스개설직접원가 + 복구원가의 추정치
          </div>
          <div style={arrowItem}>➠ 사용권자산의 표시방법 : 다른 자산과 구분하여 표시하거나 공시</div>
          <FaJeTable
            rows={[
              [
                "리스개시일",
                [["사용권자산", X, "⑤"]],
                [
                  ["현 금", X, "①"],
                  ["리스부채", X, "②"],
                  ["현 금", X, "③"],
                  ["복구충당부채", X, "④"],
                ],
              ],
            ]}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              columnGap: 16,
              fontSize: 11.5,
              color: "#8A8F98",
              lineHeight: 1.8,
              paddingLeft: 100,
            }}
          >
            <span>① 리스료 선지급액 − 리스인센티브 수령액</span>
            <span>② PV(리스료) by 내재이자율 or 증분차입이자율</span>
            <span>③ 리스이용자가 부담한 리스개설직접원가</span>
            <span>④ 복구원가 추정액</span>
          </div>
          <div style={fn}>＊1 리스료 : 제외 : 무보증</div>
        </ContentBox>

        {/* 3. 리스이용자의 회계처리 (2)(3) */}
        <ContentBox accent={ACCENT} label="3. 리스이용자의 회계처리 — (2) 리스기간 중 · (3) 리스기간 종료일">
          <div style={{ ...sub, marginTop: 0 }}>(2) 리스기간 중</div>
          <div style={item}>
            ① 이자비용의 인식 : 리스부채에 대하여 <K>유효이자율법을 적용하여 이자비용</K> 인식한 후 정기리스료를
            지급하는 회계처리 수행
          </div>
          <div style={item}>② 감가상각비의 인식 : 사용권자산에 대하여 유형자산과 동일하게 감가상각비를 인식</div>
          <div style={arrowItem}>
            ➠ 사용권자산 <K>인수시 감가상각</K> : 감가상각기간은 <VK>자산의 내용연수</VK>이며, 잔존가치는 기초자산의
            내용연수 종료시점의 추정잔존가치를 이용
          </div>
          <div style={arrowItem}>
            ➠ 사용권자산 <K>반환시 감가상각</K> : 감가상각기간은 <VK>리스기간과</VK> 자산의 내용연수 중 짧은
            기간이며, 잔존가치는 없음
          </div>
          <div style={arrowItem}>
            ➠ 재평가모형적용 여부 : 사용권자산이 재평가모형을 적용하는 유형자산의 유형에 관련되는 경우에 그 유형에
            관련되는 모든 사용권자산에 재평가모형을 적용하기로 선택할 수 있음
          </div>
          <div style={arrowItem}>
            ➠ 공정가치모형적용 여부 : 사용권자산이 투자부동산 정의를 충족하고, 투자부동산에 대하여 공정가치모형을
            적용하고 있는 경우 사용권자산에도 공정가치모형을 적용함. 이 경우 사용권자산에 대한 감가상각비를 인식하지
            않음
          </div>

          <div style={sub}>
            (3) 리스기간 종료일 :<span style={{ ...memo, marginLeft: 6 }}>인수 or 반환</span>
          </div>
          <div style={item}>
            리스계약의 종류에 따라 리스이용자는 리스부채잔액에 해당하는 금액을 현금으로 지급하고 리스자산을
            인수하거나, 리스자산을 반환하면서 리스계약을 종료함
          </div>
        </ContentBox>

        {/* 4. 리스부채의 재평가 */}
        <ContentBox
          accent={ACCENT}
          label={<>4. 리스부채의 재평가 : 기존의 계약조건에 따른 리스료의 변동 <span style={{ color: CRITICAL_COLOR }}>★★</span></>}
        >
          <div style={{ ...sub, marginTop: 0 }}>
            (1) 추정의 변경으로 인해 <K>사용기간에 변동이 없는 경우</K> : <K>기존할인율</K>을 적용
          </div>
          <div style={item}>
            ① <K>지수나 요율</K>로 인한 변동 : 리스료를 산정할 때 사용한 지수나 요율, 이율의 변동으로 수정리스료가
            발생하는 경우
          </div>
          <div style={item}>
            ② <K>보증잔존가치</K>로 인한 변동 : 잔존가치보증에 따라 지급할 것으로 예상되는 금액에 변동으로 수정리스료가
            발생하는 경우
          </div>
          <div style={arrowItem}>
            ➠ 수정리스료를 기존 할인율인 내재이자율로 할인하여 리스부채를 재측정. 수정된 리스부채를 기준으로 리스부채와
            사용권자산의 장부금액을 조정
          </div>
          <div style={arrowItem}>
            ➠ 수정리스료가 변동이자율의 변동으로 생긴 경우에 이자율 변동을 반영하는 수정 할인율을 사용하여 리스부채를
            재측정
          </div>

          <div style={sub}>
            (2) 추정의 변경으로 인해 <K>사용기간에 변동이 있는 경우</K> : <K>수정할인율을 이용</K>
          </div>
          <div style={item}>
            ① <K>연장선택권</K>의 행사로 인한 변동 : 리스기간 연장선택권이나 종료선택권의 행사여부에 대한 평가의 변동으로
            수정리스료가 발생하는 경우
          </div>
          <div style={item}>
            ② <K>매수선택권</K>의 행사로 인한 변동 : 리스자산 매수선택권의 행사여부에 대한 평가의 변동으로 수정리스료가
            발생하는 경우
          </div>
          <div style={arrowItem}>
            ➠ 수정리스료를 수정할인율인 남은 기간의 내재이자율로 할인하여 리스부채를 재측정. 수정된 리스부채를 기준으로
            리스부채와 사용권자산의 장부금액을 조정
          </div>
          <div style={arrowItem}>
            ➠ 리스의 내재이자율을 쉽게 산정할 수 없는 경우에는 재평가시점의 증분차입이자율을 수정 할인율로 산정가능
          </div>

          <div style={sub}>
            (3) <K>성과조건부</K>로 변동이 있는 경우
          </div>
          <div style={item}>
            리스이용자의 성과나 리스자산의 사용정도에 따라 수정 리스료가 발생하는 경우 리스부채를 재측정하지 않으며,{" "}
            <K>추가지급액을 즉시 당기손익</K>으로 인식
          </div>
          <div style={arrowItem}>
            ➠ 변동리스료가 매출액의 일정비율이나 특정 주행거리 초과로 인해 발생한다면 관련 금액을 추정하는 것도
            불확실하며, 관련 지급액을 리스이용자의 미래 행위에 따라 회피할 수도 있다. 따라서 이로 인한 리스료의 변동은
            리스료의 범주에 포함하지 않으며, 관련 지급액을 즉시 당기손익으로 인식함
          </div>

          <div style={cap}>[변동리스료의 회계처리]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 640 }}>
              <thead>
                <tr>
                  <th style={faLeaseSt.th}>리스료 변동의 원인</th>
                  <th style={faLeaseSt.th}>관련 회계처리</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={faLeaseSt.td}>지수나 요율, 잔존가치보증의 변경</td>
                  <td style={faLeaseSt.td}>수정리스료를 기존의 할인율을 이용하여 리스부채를 재측정</td>
                </tr>
                <tr>
                  <td style={faLeaseSt.td}>연장선택권, 매수선택권의 행사가능성 변경</td>
                  <td style={faLeaseSt.td}>수정리스료를 수정된 할인율을 이용하여 리스부채를 재측정</td>
                </tr>
                <tr>
                  <td style={faLeaseSt.td}>성과나 추가사용으로 인한 변경</td>
                  <td style={faLeaseSt.td}>관련금액을 지급시점에 당기손익으로 인식</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-lease-lessee" accent={ACCENT} />
      </div>
    </div>
  );
}

/* [별도리스로 분류해야 하는 / 하지 않는 리스계약변경] — 고정 px 좌표 */
function FaLeaseModFlow() {
  const W = 760, H = 150, R = 38;
  const pairs = [
    { x1: 80, x2: 300, title: "별도리스로 분류해야 하는 리스계약변경", top: "❷ 적절대가증액", bot: "❶ 리스범위확장" },
    { x1: 460, x2: 680, title: "별도리스로 분류하지 않는 리스계약변경", top: "❷ 부적절대가변동", bot: "❶ 리스범위변동" },
  ];
  const B = BLUE_COLOR;
  const lbl = (x, y, s, extra) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translateX(-50%)",
        whiteSpace: "nowrap",
        fontSize: 11.5,
        color: "#C7C2B4",
        ...extra,
      }}
    >
      {s}
    </div>
  );
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ position: "relative", width: W, height: H, margin: "0 auto" }}>
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <marker id="faLeaseModArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill={B} />
            </marker>
          </defs>
          {pairs.map((p, i) => (
            <g key={i}>
              <line x1={p.x1 - 50} y1="22" x2={p.x2 + 50} y2="22" stroke="#5B6470" />
              <circle cx={p.x1} cy="90" r={R} fill="#1A2129" stroke="#5B6470" />
              <circle cx={p.x2} cy="90" r={R} fill="#1A2129" stroke="#5B6470" />
              <line x1={p.x2 - R - 10} y1="78" x2={p.x1 + R + 10} y2="78" stroke={B} strokeWidth="1.3" markerEnd="url(#faLeaseModArr)" />
              <line x1={p.x1 + R + 10} y1="102" x2={p.x2 - R - 10} y2="102" stroke={B} strokeWidth="1.3" markerEnd="url(#faLeaseModArr)" />
            </g>
          ))}
        </svg>
        {pairs.map((p, i) => (
          <React.Fragment key={i}>
            {lbl((p.x1 + p.x2) / 2, 2, p.title, { color: "#EDE7D9", fontSize: 12 })}
            {lbl((p.x1 + p.x2) / 2, 56, p.top)}
            {lbl((p.x1 + p.x2) / 2, 108, p.bot)}
            {[
              [p.x1, ["리스", "제공자"]],
              [p.x2, ["리스", "이용자"]],
            ].map(([x, t], j) => (
              <div
                key={j}
                style={{
                  position: "absolute",
                  left: x - R,
                  top: 90 - R,
                  width: R * 2,
                  height: R * 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  color: "#EDE7D9",
                  lineHeight: 1.35,
                }}
              >
                {t.map((s) => <span key={s}>{s}</span>)}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function FaLeaseModContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const { memo, sub, item, arrowItem, th, td, tdC } = faLeaseSt;
  const star = (n) => <span style={{ color: CRITICAL_COLOR, marginLeft: 6 }}>{"★".repeat(n)}</span>;

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.17 리스" title="리스계약의 변경" />

        {/* 1. 별도리스로 분류되는 경우 */}
        <ContentBox accent={ACCENT} label="1. 별도리스로 분류되는 경우 계약변경">
          <div style={{ ...memo, marginBottom: 6 }}>말문제용</div>
          <div style={item}>
            기초자산 사용권이 추가되어 <K>리스의 범위가 확장됨</K> & <K>적절한 금액만큼 리스대가가 증액됨</K> ➠
            리스제공자와 리스이용자 모두 변경전의 리스와 구분하여 <K>별도 리스로 회계처리</K>
          </div>
          <div style={{ marginTop: 14 }}>
            <FaLeaseModFlow />
          </div>
        </ContentBox>

        {/* 2. 별도리스가 아닌 리스제공자의 리스계약변경 */}
        <ContentBox accent={ACCENT} label="2. 별도리스가 아닌 리스제공자의 리스계약변경">
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 680 }}>
              <thead>
                <tr>
                  <th colSpan={2} style={th}>구 분</th>
                  <th rowSpan={2} style={th}>관련 회계처리</th>
                </tr>
                <tr>
                  <th style={th}>변경전계약</th>
                  <th style={th}>변경후계약</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowSpan={2} style={tdC}>금융리스</td>
                  <td style={tdC}>금융리스</td>
                  <td style={td}>현금흐름변경을 반영하여 리스채권을 재측정 (금융리스채권 → 금융리스채권)</td>
                </tr>
                <tr>
                  <td style={tdC}>운용리스</td>
                  <td style={td}>계약변경일부터 새로운 운용리스로 회계처리 (금융리스채권 → 운용리스자산)</td>
                </tr>
                <tr>
                  <td rowSpan={2} style={tdC}>운용리스</td>
                  <td style={tdC}>금융리스</td>
                  <td style={td}>계약변경일부터 새로운 금융리스로 회계처리 (운용리스자산 → 금융리스채권)</td>
                </tr>
                <tr>
                  <td style={tdC}>운용리스</td>
                  <td style={td}>계약변경일부터 새로운 운용리스로 회계처리 (운용리스자산 → 운용리스자산)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ ...arrowItem, marginTop: 12 }}>
            ➠ 변경전 금융리스에서 변경후 금융리스로 변경되는 경우에는 금융상품기준서의 계약상 현금흐름의 변경 규정에
            따라 제거조건 만족여부를 판단하고 리스채권의 재측정을 수행
          </div>
          <div style={arrowItem}>
            ➠ 변경전 금융리스에서 변경후 운용리스로 변경되는 경우에는 리스변경 유효일 직전의 리스채권을 운용리스자산의
            장부금액으로 대체
          </div>
          <div style={arrowItem}>
            ➠ 변경전 운용리스에서 변경후 금융리스로 변경되는 경우에는 리스변경 유효일 직전의 운용리스자산의 장부금액과
            최초 측정된 리스채권과의 차이는 당기손익으로 인식
          </div>
        </ContentBox>

        {/* 3. 별도리스가 아닌 리스이용자의 리스계약변경 */}
        <ContentBox accent={ACCENT} label={<>3. 별도리스가 아닌 리스이용자의 리스계약변경{star(2)}</>}>
          <div style={{ ...memo, marginBottom: 6 }}>← 수정할인율 이용 (not 기존 R)</div>
          <div style={{ ...sub, marginTop: 0 }}>
            (1) <K>리스의 범위를 좁히지 않은 경우</K>
          </div>
          <div style={item}>
            리스이용자는 금융리스와 운용리스를 구분하지 않으므로 변경된 리스기간과 리스료를 산정한 후{" "}
            <K>수정할인율로 수정 리스료를 할인하여 리스부채를 다시 측정</K>하고 사용권자산의 금액을 조정
          </div>
          <div style={sub}>
            <span style={{ color: CRITICAL_COLOR, marginRight: 6 }}>★★</span>(2) <K>리스의 범위를 좁히는 경우</K> :
            사용범위나 사용기간의 축소
          </div>
          <div style={item}>
            <FaLeaseMemo>1단계</FaLeaseMemo>① <VK>먼저 좁힘효과 인식</VK> : 리스의 일부나 전부의 종료와{" "}
            <K>해지를 반영하기 위하여</K> 사용권자산과 리스부채를 좁힘비율만큼 감액하며 좁힘에 따른 손익을 인식
          </div>
          <div style={arrowItem}>
            ➠ 범위의 좁힘이 사용범위의 축소인 경우 : 사용권자산과 리스부채 모두 축소비율만큼 장부금액을 감액
          </div>
          <div style={arrowItem}>
            ➠ 범위의 좁힘이 사용기간의 축소인 경우 : 사용권자산은 축소기간만큼 장부금액을 감액하지만, 리스부채는
            축소된 기간의 리스료의 현재가치만큼 장부금액을 감액함
          </div>
          <div style={item}>
            <FaLeaseMemo>2단계</FaLeaseMemo>② 이<VK>후 재측정효과 인식</VK> : 변경된 리스기간과 리스료를 산정한 후{" "}
            <K>수정할인율로</K> 수정 리스료를 할인하여 리스부채를 다시 측정하고 사용권자산의 금액을 조정
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-lease-modification" accent={ACCENT} />
      </div>
    </div>
  );
}

/* [판매형리스의 리스료 계산구조] — 고정 px 좌표 */
function FaLeaseSalesDiagram() {
  const W = 780, H = 250;
  const G = "#8A8F98";
  const P = CONNECTOR_COLOR;
  const t = (x, y, s, extra) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
        whiteSpace: "nowrap",
        fontSize: 12,
        color: "#EDE7D9",
        ...extra,
      }}
    >
      {s}
    </div>
  );
  const hand = { color: P, fontSize: 11 };
  const box = (x, y, w, h, lines) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        border: "1px solid #5B6470",
        background: "#1A2129",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingLeft: 10,
        fontSize: 12,
        color: "#EDE7D9",
        lineHeight: 1.6,
        boxSizing: "border-box",
      }}
    >
      {lines.map((l, i) => <span key={i}>{l}</span>)}
    </div>
  );
  const tab = (x, y, w, s) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: 22,
        background: "#2A3038",
        border: "1px solid #5B6470",
        borderRadius: 4,
        fontSize: 11.5,
        color: "#C7C2B4",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
      }}
    >
      {s}
    </div>
  );
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ position: "relative", width: W, height: H, margin: "0 auto" }}>
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <marker id="faLeaseSalesArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill={G} />
            </marker>
          </defs>
          <path d="M250,34 L640,34 L640,236 L510,236 L510,98 L250,98 Z" fill="none" stroke={G} strokeWidth="1.5" />
          <path d="M262,46 L628,46 L628,180 L522,180 L522,86 L262,86 Z" fill="none" stroke="#5B6470" strokeWidth="1" />
          <rect x="522" y="192" width="106" height="32" fill="none" stroke="#5B6470" />
          {/* 공정가치 → (By 내재이자율) → 리스총투자 */}
          <line x1="202" y1="144" x2="270" y2="144" stroke={G} strokeWidth="1.2" />
          <line x1="368" y1="144" x2="410" y2="144" stroke={G} strokeWidth="1.2" />
          <line x1="410" y1="144" x2="446" y2="104" stroke={G} strokeWidth="1.2" markerEnd="url(#faLeaseSalesArr)" />
          {/* 리스총투자 → (By 시장이자율) → 리스순투자 */}
          <polyline points="476,98 476,224 368,224" fill="none" stroke={G} strokeWidth="1.2" />
          <line x1="270" y1="224" x2="206" y2="224" stroke={G} strokeWidth="1.2" markerEnd="url(#faLeaseSalesArr)" />
          {/* 손글씨 선 : 염가매수액 / 보증잔존가 경계 */}
          <line x1="500" y1="145" x2="700" y2="145" stroke={P} strokeWidth="1.2" />
        </svg>

        {t(445, 10, "3rd", hand)}
        {tab(375, 23, 140, "낮은 리스총투자")}
        {t(330, 66, "정기리스료")}
        {t(440, 66, "정기리스료")}
        {[["정기리스료", 65], ["소유권이전", 97], ["염가매수액", 129], ["보증잔존가", 161]].map(([s, y]) => (
          <React.Fragment key={s}>{t(575, y, s)}</React.Fragment>
        ))}
        {t(575, 208, "무보증잔존")}
        {t(698, 113, ": 현금 회수", { ...hand, transform: "translate(0, -50%)", left: 648 })}
        {t(698, 161, ": 현금 간주", { ...hand, transform: "translate(0, -50%)", left: 648 })}
        {t(698, 208, ": 현물 간주", { ...hand, transform: "translate(0, -50%)", left: 648 })}

        {t(20, 110, "1st", { ...hand, transform: "translate(0, -50%)" })}
        {box(20, 120, 182, 52, ["리스자산 공정가치", <span style={{ color: P, fontSize: 11, textDecoration: "line-through", textDecorationColor: CRITICAL_COLOR, textDecorationThickness: 1.5 }}>리스개설 직접원가</span>])}
        {t(319, 128, "2nd", hand)}
        {t(319, 144, "By 내재이자율", { color: "#C7C2B4" })}
        {t(319, 162, "(낮게)", hand)}

        {t(20, 196, "5th", { ...hand, transform: "translate(0, -50%)" })}
        {box(20, 206, 182, 38, [<span style={{ paddingTop: 8 }}>리스채권 공정가치</span>])}
        {tab(50, 195, 100, "리스순투자")}
        {t(319, 208, "4th", hand)}
        {t(319, 224, "By 시장이자율", { color: "#C7C2B4" })}
        {t(319, 242, "(적정)", hand)}
      </div>
    </div>
  );
}

function FaLeaseSpecialContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const { memo, sub, item, arrowItem, cap, sup, fn } = faLeaseSt;
  const X = "×××";
  const star = <span style={{ color: CRITICAL_COLOR, marginLeft: 6 }}>★</span>;
  const nm = (s) => <span style={{ ...memo, fontSize: 10, marginLeft: 6 }}>{s}</span>;
  const footGrid = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    columnGap: 16,
    fontSize: 11.5,
    color: "#8A8F98",
    lineHeight: 1.8,
    paddingLeft: 100,
  };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="중급재무회계 · CH.17 리스" title="특수한 형태의 리스" />

        {/* 1. 판매형금융리스 */}
        <ContentBox
          accent={ACCENT}
          label={<>1. 판매형금융리스 : 리스제공자가 제조자 또는 판매자인 경우{star}</>}
        >
          <div style={{ ...memo, marginBottom: 6 }}>← 매출수익 과대계상</div>
          <div style={{ ...sub, marginTop: 0 }}>(1) 리스기간 개시일의 손익</div>
          <div style={item}>
            ① 리스채권 최초 인식액 : PV (리스총투자 :{" "}
            <span style={{ borderTop: `1px solid ${CONNECTOR_COLOR}`, paddingTop: 1 }}>리스료 + 무보증잔존가치</span>
            <sup style={sup}>＊1</sup>) By <K>시장이자율</K>
          </div>
          <div style={item}>
            ② 매출수익 인식액 : 리스채권 인식금액 − <VK>PV (무보증잔존가치)</VK> → 매출한도 : 리스자산 공정가치
          </div>
          <div style={item}>③ 매출원가 인식액 : 리스자산 장부금액 − <VK>PV (무보증잔존가치)</VK></div>
          <div style={item}>
            <FaLeaseMemo>누락유의</FaLeaseMemo>④ 판매수수료 : 판매형리스의 협상 및 계약단계에서 발생한 원가는{" "}
            <K>개시일에 즉시 비용</K>인식
          </div>

          <div style={cap}>[판매형리스의 리스료 계산구조]</div>
          <FaLeaseSalesDiagram />

          <div style={sub}>(2) 리스기간 중</div>
          <div style={item}>
            ① 리스채권에 대하여 유효이자법을 적용하여 이자수익 인식한 후, 정기리스료를 수령하는 회계처리를 수행함
          </div>
          <div style={item}>
            ② 리스제공자가 리스자산을 회수하는 조건의 리스계약인 경우에 추정 무보증잔존가치가 감소하여, 리스채권의
            회수손실이 예상되는 경우 시장이자율로 할인한 감소금액의 현재가치를 즉시 손상차손으로 인식
          </div>
          <FaJeTable
            rows={[
              [
                "리스개시일",
                [
                  ["리스채권", X, "①"],
                  ["매출원가", X, "④"],
                  ["판매수수료", X, "⑥"],
                  [<>매 출{nm("← if 무보증 존재시")}</>, X, "⑦"],
                ],
                [
                  ["매 출", X, "②"],
                  ["재고자산", X, "③"],
                  ["현 금", X, "⑤"],
                  ["매출원가", X, "⑧"],
                ],
              ],
              [
                "리스기간중",
                [["현 금", X, "②"]],
                [
                  ["이자수익", X, "①"],
                  ["리스채권", X, "③"],
                ],
              ],
            ]}
          />

          <div style={sub}>(3) 리스기간 종료일</div>
          <div style={item}>
            리스계약의 종류에 따라 리스제공자는 리스채권 잔액에 해당하는 금액을 현금으로 수령하거나 리스자산을 반환
            받으면서 리스계약을 종료함
          </div>
          <div style={fn}>＊1 리스료 + 무보증잔존가치 : By 내재R</div>
        </ContentBox>

        {/* 2. 판매후리스 */}
        <ContentBox
          accent={ACCENT}
          label={<>2. 판매후리스 : 리스이용자가 보유중인 자산을 리스하는 경우{star}</>}
        >
          <div style={{ ...memo, marginBottom: 6 }}>: 처분이익 과대계상 방지</div>
          <div style={{ ...sub, marginTop: 0 }}>
            (1) 자산이전이 판매가 아닌 경우 : 담보차입거래로 분류
            <span style={{ ...memo, marginLeft: 6, fontFamily: "inherit", fontWeight: 400 }}>← 판매후 리스 + 인수조건</span>
          </div>
          <div style={item}>
            ① 자산판매후 재매입조건이 있는 경우 리스이용자는 이전한 자산을 계속 인식하고,{" "}
            <K>이전금액인 현금 수령액과 같은 금액으로 금융부채를 인식</K>
          </div>
          <div style={item}>
            ② 자산구매후 재판매조건이 있는 경우 리스제공자는 이전된 자산을 인식하지 않고, 이전금액인 현금지급액과 같은
            금액으로 금융자산을 인식
          </div>
          <div style={cap}>[리스이용자와 리스제공자 : 판매에 해당하지 않는 경우]</div>
          <FaJeTable
            rows={[
              ["리스이용자", [["현 금", X, "①"]], [["금융부채", X, "②"]]],
              ["리스제공자", [["금융자산", X, "②"]], [["현 금", X, "①"]]],
            ]}
          />

          <div style={sub}>
            <span style={{ color: CRITICAL_COLOR, marginRight: 6 }}>★</span>(2) 자산이전이 판매에 해당하는 경우 :
            판매자인 리스이용자
            <span style={{ ...memo, marginLeft: 6, fontFamily: "inherit", fontWeight: 400 }}>← 판매후 리스 + 반환조건</span>
          </div>
          <div style={item}>
            <FaLeaseMemo>말문제</FaLeaseMemo>① 권리를 이전한 부분 : 구매자인 리스제공자에게 이전한 권리에 관련되는
            처분손익 금액만을 당기손익인식
          </div>
          <div style={item}>
            ② <K>권리를 보유한 부분</K> : <K>판매된 자산의 종전 장부금액에</K> <VK>비례하여</VK>{" "}
            <K>판매후리스에서 생기는 사용권자산</K>
            <sup style={sup}>＊1</sup>
            <K>을 측정</K>
          </div>
          <div style={arrowItem}>
            ➠ 당기손익인식 처분손익 : (판매된 자산공정가치 − 판매된 자산장부금액) × (1 − 리스료의 현재가치 ÷ 판매된
            자산공정가치)
          </div>
          <div style={arrowItem}>
            ➠ <FaLeaseMemo>유의</FaLeaseMemo>판매가액 <K>&gt;</K> 공정가치인 경우 :{" "}
            <K>초과금액은 리스제공자가 리스이용자에게 제공한 추가 금융</K>
            <sup style={sup}>＊2</sup>이므로, 자산처분손익을 계산하기 위한 최초인식 리스부채의 장부금액에서 차감 (예
            리스료의 현재가치 − 공정가치 초과액)
          </div>
          <div style={arrowItem}>
            ➠ 판매가액 <K>&lt;</K> 공정가치인 경우 : <K>미달금액은</K> 리스이용자가 리스제공자에게{" "}
            <K>지급한 리스료의 선급</K>
            <sup style={sup}>＊3</sup>이므로, 자산처분손익을 계산하기 위한 최초인식 리스부채의 장부금액에서 가산 (예
            리스료의 현재가치 + 공정가치 미달액)
          </div>
          <div style={cap}>[리스이용자 : 공정가치 판매에 해당하는 경우]</div>
          <FaJeTable
            rows={[
              [
                "리스개시일",
                [
                  ["현 금", X, "②"],
                  ["사용권자산", X, "④"],
                ],
                [
                  ["차량운반구", X, "①"],
                  ["리스부채", X, "③"],
                  ["자산처분이익", X, "⑤"],
                ],
              ],
            ]}
          />
          <div style={footGrid}>
            <span>① 처분자산의 장부금액</span>
            <span>② 처분자산공정가치</span>
            <span>③ 리스료의 현재가치</span>
            <span>④ 처분자산장부금액 × 리스부채 ÷ 처분자산공정가치</span>
            <span style={{ gridColumn: "1 / 3" }}>⑤ 자산총처분이익 × (1 − 리스부채 ÷ 자산공정가치)</span>
          </div>

          <div style={sub}>(3) 자산이전이 판매에 해당하는 경우 : 구매자인 리스제공자</div>
          <div style={item}>
            리스제공자 입장에서 자산 취득의 회계처리를 수행하고, 리스이용자와 체결한 리스에 대하여는 리스분류기준에 따라
            금융리스나 운용리스로 회계처리
          </div>
          <div style={cap}>[리스제공자 : 공정가치 판매에 해당하는 경우]</div>
          <FaJeTable
            rows={[
              ["금융리스시", [["리스채권", X, "②"]], [["현 금", X, "①"]]],
              ["운용리스시", [["운용리스자산", X, "②"]], [["현 금", X, "①"]]],
            ]}
          />
          <div style={fn}>＊1 사용권자산 : not 원가</div>
          <div style={{ ...fn, marginTop: 2 }}>＊2 추가 금융 : 추가 차입</div>
          <div style={{ ...fn, marginTop: 2 }}>＊3 선급 : 부채 상환</div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-lease-special" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   중급재무회계 CH.18 법인세회계 — 공용 소품 (워크북 18-1~18-9)
=================================================== */
const FA18_EYE = "중급재무회계 · CH.18 법인세회계";
const FA18_HL = "rgba(230, 200, 70, 0.35)"; // 손글씨 노트 안의 형광펜 (빈칸 대상 아님)

/* 분개표 — rows : { when, dr:[[계정, 금액, 꼬리표]], cr:[...], foot, lineAfter } */
function FaTaxJe({ rows, minWidth = 560 }) {
  const cell = { padding: "6px 10px", fontSize: 12.5, color: "#C7C2B4", verticalAlign: "top", whiteSpace: "nowrap" };
  const tagSt = { color: "#8A8F98", marginLeft: 6, fontSize: 11.5 };
  const side = (tag, list) =>
    list.map(([acct, amt, t], i) => (
      <div key={i} style={{ display: "flex", gap: 10 }}>
        <span style={{ width: 28, color: "#8A8F98" }}>{i === 0 ? tag : ""}</span>
        <span style={{ flex: 1 }}>{acct}</span>
        <span style={{ fontFamily: mono }}>
          {amt}
          {t && <span style={tagSt}>{t}</span>}
        </span>
      </div>
    ));
  return (
    <div style={{ overflowX: "auto", margin: "8px 0 4px" }}>
      <table
        style={{
          width: "100%",
          minWidth,
          borderCollapse: "collapse",
          borderTop: "1.5px solid #8A8F98",
          borderBottom: "1.5px solid #8A8F98",
        }}
      >
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              style={{
                borderTop: i ? (rows[i - 1].lineAfter ? `3px solid ${rows[i - 1].lineAfter}` : "1px solid #3A4048") : "none",
              }}
            >
              <td style={{ ...cell, color: "#EDE7D9", borderRight: "1px solid #3A4048", width: 120 }}>{r.when}</td>
              <td style={{ ...cell, width: "46%" }}>
                {side("(차)", r.dr)}
                {r.foot && <div style={{ fontSize: 11.5, color: "#8A8F98", paddingLeft: 38 }}>{r.foot}</div>}
              </td>
              <td style={cell}>{side("(대)", r.cr || [])}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* 교재 인쇄 아이콘 「2차」 */
function Fa18Tag({ children }) {
  return (
    <span
      style={{
        fontFamily: mono,
        fontSize: 10.5,
        fontWeight: 700,
        color: BLUE_COLOR,
        border: `1px solid ${BLUE_COLOR}`,
        borderRadius: 3,
        padding: "1px 5px",
        margin: "0 4px",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

/* 손글씨 노트 — 법인세 기간배분회계의 개념 (고정 격자) */
function Fa18ConceptNote() {
  const red = "#D9776F";
  const pur = CONNECTOR_COLOR;
  const navy = "#7F9CD6";
  const c = { padding: "5px 6px", fontSize: 12.5, whiteSpace: "nowrap", textAlign: "center" };
  const op = { ...c, color: "#C7C2B4", width: 24 };
  const hl = (t) => <span style={{ background: FA18_HL, borderRadius: 2, padding: "0 2px" }}>{t}</span>;
  return (
    <div
      style={{
        border: `1px dashed ${pur}`,
        borderRadius: 4,
        padding: "10px 12px 12px",
        marginBottom: 14,
        overflowX: "auto",
      }}
    >
      <div style={{ color: navy, fontSize: 12, marginBottom: 6 }}>✎ 법인세 기간배분회계의 개념</div>
      <table style={{ borderCollapse: "collapse", minWidth: 560 }}>
        <tbody>
          <tr>
            <td style={{ ...c, color: red, borderBottom: `1.5px solid ${red}` }}>발생주의개념</td>
            <td style={op}></td>
            <td style={{ ...c, color: pur, borderBottom: `1.5px solid ${pur}` }}>세무조정</td>
            <td style={op}></td>
            <td style={{ ...c, color: navy, borderBottom: `1.5px solid ${navy}` }}>확정주의개념</td>
          </tr>
          <tr>
            <td style={{ ...c, color: red }}>법인세비용차감전이익</td>
            <td style={op}>±</td>
            <td style={{ ...c, color: pur }}>소득금액조정</td>
            <td style={op}>=</td>
            <td style={{ ...c, color: navy }}>과세대상소득</td>
          </tr>
          <tr>
            <td style={c}></td>
            <td style={op}></td>
            <td style={{ ...c, color: pur }}>× 세율</td>
            <td style={op}></td>
            <td style={{ ...c, color: navy }}>× 세율</td>
          </tr>
          <tr>
            <td style={{ ...c, color: red, borderBottom: `1.5px solid ${red}` }}>법인세비용</td>
            <td style={op}>=</td>
            <td style={c}>
              <span
                style={{
                  display: "inline-block",
                  border: `1.5px solid ${navy}`,
                  background: "rgba(230, 200, 70, 0.55)",
                  color: "#12181F",
                  fontWeight: 700,
                  padding: "2px 10px",
                }}
              >
                법인세액조정
              </span>
            </td>
            <td style={op}>∓</td>
            <td style={{ ...c, color: navy }}>법인세납부액</td>
          </tr>
          <tr>
            <td style={{ ...c, color: red }}>당기순이익</td>
            <td style={op}></td>
            <td colSpan={3} style={{ ...c, textAlign: "left", color: navy, lineHeight: 1.9 }}>
              ├ 인식{hl("시기")}차이 조정 : <span style={{ color: pur }}>± 유보소득 × 세율 → 법인세 {hl("기간간")} 배분</span>
              <br />└ 인식{hl("범위")}차이 조정 : <span style={{ color: pur }}>± 기타소득 × 세율 → 법인세 {hl("기간내")} 배분</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/* ===================================================
   내용: 법인세회계 (워크북 18-1~18-2)
=================================================== */
function FaTaxAcctContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const { body, memo, item, arrowItem, cap } = faLeaseSt;
  const X = "×××";
  const md = (t) => <span style={{ ...memo, marginRight: 6 }}>{t}</span>;

  // [법인세 부담액의 계산 절차]
  const steps = [
    ["", "결산서상 법인세차감전 이익", X, false, "B", ": 발생주의"],
    ["±", "손익거래 일시적차이 세무조정", X, true, "", "⇒ 법인세기간간배분 대상"],
    ["±", "손익거래 영구적차이 세무조정", X, false, "", ""],
    ["±", "자본거래 영구적차이 세무조정", "", true, "", "⇒ 법인세기간내배분 대상"],
    ["=", "각사업연도 소득금액", X, false, "", ""],
    ["−", "이월결손금의 공제", "(×××)", true, "", "⇒ 법인세기간간배분 대상"],
    ["−", "비과세소득과 소득공제", "(×××)", false, "", ""],
    ["=", "과세표준 (과세소득)", X, false, "T", ": 확정주의"],
    ["×", "법인세율", "19(9)%", false, "", ""],
    ["=", "산출세액", X, false, "", ""],
    ["−", "세액공제와 세액감면", "(×××)", true, "", "⇒ 법인세기간간배분 대상"],
    ["=", "총 법인세부담액 (당기법인세)", X, false, "", ""],
    ["−", "기납부세액 (선급법인세)", "(×××)", false, "", ""],
    ["=", "차감납부할세액 (당기법인세부채)", X, false, "", ""],
  ];
  const lineAfter = new Set([3, 6, 8, 12]);
  const sc = { padding: "4px 8px", fontSize: 12.5, color: "#C7C2B4", whiteSpace: "nowrap" };

  // 기간간 + 기간내 분개 (손글씨 상자)
  const PINK = "#D9776F";
  const GREEN = "#5DBB6A";
  const jl = (a, n) => (
    <div style={{ display: "flex", gap: 10, fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 }}>
      <span style={{ flex: 1 }}>{a}</span>
      <span style={{ fontFamily: mono }}>
        {X}
        {n && <span style={{ color: "#C7C2B4", marginLeft: 6, fontSize: 11.5 }}>{n}</span>}
      </span>
    </div>
  );

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={FA18_EYE} title="법인세회계" />

        {/* 1 */}
        <ContentBox accent={ACCENT} label="1. 법인세부담액 회계">
          <div style={item}>(1) 원천징수 및 중간예납시 : 선급법인세의 계정과목으로 자산으로 인식</div>
          <div style={item}>
            (2) 보고기간말 : 총법인세 부담액을 법인세비용으로 인식하고 선급법인세와의 차이인 추가납부세액을 당기법인세부채로
            인식하며, 환급세액이 존재하면 당기법인세자산으로 인식
          </div>
          <div style={item}>(3) 법인세 신고 및 납부일 : 당기법인세부채를 납부하고 부채의 상환으로 회계처리</div>
          <FaTaxJe
            rows={[
              { when: <>{md("x1.6.30")}중간예납일</>, dr: [["선급법인세", X, "②"]], cr: [["현금", X, "①"]] },
              {
                when: <>{md("x1.12.31")}보고기간말</>,
                dr: [["법인세비용", X, "⑤"]],
                cr: [
                  ["선급법인세", X, "③"],
                  ["당기법인세부채", X, "④"],
                ],
                lineAfter: GREEN,
              },
              { when: <>{md("x2.3.31")}신고납부일</>, dr: [["당기법인세부채", X, "⑥"]], cr: [["현금", X, "⑦"]] },
            ]}
          />

          <div style={cap}>[법인세 부담액의 계산 절차]</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", minWidth: 600 }}>
              <thead>
                <tr>
                  <th style={{ ...sc, width: 52 }}></th>
                  <th style={{ ...sc, borderBottom: "1px solid #8A8F98", fontWeight: 400 }} colSpan={2}>
                    구 분
                  </th>
                  <th style={{ ...sc, borderBottom: "1px solid #8A8F98", fontWeight: 400, textAlign: "right" }}>금 액</th>
                  <th style={sc}></th>
                </tr>
              </thead>
              <tbody>
                {steps.map(([op, label, amt, shade, bt, note], i) => (
                  <tr key={i} style={{ borderBottom: lineAfter.has(i) ? "1px solid #8A8F98" : "none" }}>
                    <td style={{ ...sc, ...memo, textAlign: "center", fontSize: 12 }}>
                      {bt ||
                        (i === 3 ? (
                          <span style={{ fontSize: 11 }}>세무조정 ↓</span>
                        ) : i > 0 && i < 7 ? (
                          "│"
                        ) : (
                          ""
                        ))}
                    </td>
                    <td style={{ ...sc, width: 20, background: shade ? "#1F262E" : "none" }}>{op}</td>
                    <td style={{ ...sc, background: shade ? "#1F262E" : "none" }}>{label}</td>
                    <td style={{ ...sc, textAlign: "right", fontFamily: mono, background: shade ? "#1F262E" : "none" }}>
                      {amt}
                    </td>
                    <td style={{ ...sc, color: note.startsWith(":") ? CONNECTOR_COLOR : "#C7C2B4", fontSize: 12 }}>
                      {note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2 */}
        <ContentBox accent={ACCENT} label="2. 법인세 기간배분 회계">
          <Fa18ConceptNote />
          <div style={item}>
            (1) 법인세 <K>기간간</K> 배분 : <K>±유보소득</K>×법인세율
            <div style={{ ...body, marginTop: 2 }}>
              법인세부담액(당기법인세)을 회계이익에 대응하여 포괄손익계산서에 법인세비용으로 배분하는 인식의 시기를
              조정해주는 과정
            </div>
          </div>
          <div style={item}>
            (2) 법인세 <K>기간내</K> 배분 : <K>±기타소득</K>×법인세율
            <div style={{ ...body, marginTop: 2 }}>
              법인세비용을 계속영업손익에 대한 법인세비용과 중단사업에 대한 법인세비용, 기타포괄손익이나 자본에 직접 인식되는
              거래나 사건에 대한 법인세비용으로 배분하여, 법인세를 발생원인별로 인식의 범위를 조정하는 과정
            </div>
          </div>

          <div style={{ overflowX: "auto", marginTop: 10 }}>
            <table
              style={{
                width: "100%",
                minWidth: 620,
                borderCollapse: "collapse",
                borderTop: "1.5px solid #8A8F98",
                borderBottom: "1.5px solid #8A8F98",
              }}
            >
              <tbody>
                <tr>
                  <td style={{ padding: "8px 10px", fontSize: 12.5, color: "#EDE7D9", textAlign: "center", width: 120, borderRight: "1px solid #3A4048" }}>
                    법인세
                    <br />
                    기간간배분
                  </td>
                  <td style={{ padding: "8px 10px", verticalAlign: "top" }}>
                    <div style={{ display: "flex", gap: 10 }}>
                      <span style={{ color: "#8A8F98", fontSize: 12.5, lineHeight: 1.9 }}>(차)</span>
                      <div style={{ flex: 1 }}>
                        {jl("법인세비용")}
                        {jl("이연법인세자산")}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "8px 10px", verticalAlign: "top" }}>
                    <div style={{ display: "flex", gap: 10 }}>
                      <span style={{ color: "#8A8F98", fontSize: 12.5, lineHeight: 1.9 }}>(대)</span>
                      <div style={{ flex: 1 }}>
                        {jl("선급법인세")}
                        {jl("당기법인세부채")}
                        {jl("이연법인세부채")}
                      </div>
                    </div>
                  </td>
                </tr>
                <tr style={{ borderTop: "1px solid #3A4048" }}>
                  <td style={{ padding: "8px 10px", fontSize: 12.5, color: "#EDE7D9", textAlign: "center", borderRight: "1px solid #3A4048" }}>
                    법인세
                    <br />
                    기간간배분
                    <br />+<br />
                    기간내배분
                  </td>
                  <td style={{ padding: "8px 10px", verticalAlign: "top" }}>
                    <div style={{ display: "flex", gap: 10 }}>
                      <span style={{ color: "#8A8F98", fontSize: 12.5, lineHeight: 1.9, paddingTop: 16 }}>(차)</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: PINK, fontSize: 11 }}>기간내배분</div>
                        <div style={{ border: `2px solid ${PINK}`, borderRadius: 3, padding: "2px 8px" }}>
                          {jl("법인세비용")}
                          {jl("중단영업손익")}
                          {jl("기타포괄손익")}
                          {jl("미처분이익잉여금")}
                          {jl("자본잉여금")}
                        </div>
                        <div style={{ border: `2px solid ${GREEN}`, borderRadius: 3, padding: "2px 8px", marginTop: 4 }}>
                          {jl("이연법인세자산", "④")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "8px 10px", verticalAlign: "top" }}>
                    <div style={{ display: "flex", gap: 10 }}>
                      <span style={{ color: "#8A8F98", fontSize: 12.5, lineHeight: 1.9, paddingTop: 16 }}>(대)</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: GREEN, fontSize: 11, textAlign: "right" }}>기간간배분</div>
                        <div style={{ border: `2px solid ${GREEN}`, borderRadius: 3, padding: "2px 8px" }}>
                          {jl("선급법인세", "①")}
                          {jl("당기법인세부채", "②")}
                          {jl("이연법인세부채", "③")}
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fa-tax-acct" accent={ACCENT} />
      </div>
    </div>
  );
}

/* 일시적차이 사례 표 — 미래소득 조정 열에 빨간 상자 + 아래 메모 */
function Fa18DiffTable({ rows, boxNote }) {
  const { th, td, tdC, memo } = faLeaseSt;
  const R = `2px solid ${CRITICAL_COLOR}`;
  const n = rows.length;
  return (
    <div style={{ overflowX: "auto", margin: "6px 0 4px" }}>
      <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={th}>구 분</th>
            <th style={th}>현재소득 조정</th>
            <th style={{ ...th, borderLeft: R, borderRight: R, borderTop: R }}>미래소득 조정</th>
            <th style={th}>적용세율</th>
            <th style={th}>이연법인세</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td style={td}>{r[0]}</td>
              <td style={tdC}>{r[1]}</td>
              <td style={{ ...tdC, borderLeft: R, borderRight: R, borderBottom: i === n - 1 ? R : tdC.border }}>{r[2]}</td>
              <td style={tdC}>{r[3]}</td>
              <td style={tdC}>{r[4]}</td>
            </tr>
          ))}
          <tr>
            <td style={{ border: "none" }}></td>
            <td style={{ border: "none" }}></td>
            <td style={{ border: "none", ...memo, padding: "4px 8px" }}>↳ {boxNote}</td>
            <td style={{ border: "none" }}></td>
            <td style={{ border: "none" }}></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/* ===================================================
   내용: 법인세 기간간배분 회계 (워크북 18-2~18-4, 18-8~18-9)
=================================================== */
function FaTaxInterperiodContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["재무회계"];
  const { body, memo, sub, item, arrowItem, cap, sup, fn } = faLeaseSt;
  const X = "×××";
  const step = (t) => <span style={{ ...memo, marginRight: 6, color: "#7F9CD6" }}>{t}</span>;
  const deductRows = [
    "매출채권 대손상각비 한도초과",
    "외화환산거래로 인한 환산손실",
    "재고자산 평가손실 한도초과",
    "유형자산 감가상각비 한도초과",
    "확정급여부채 퇴직급여 한도초과",
    "손실충당부채로 인식한 관련손실",
  ].map((k) => [k, "손불산입 · (+)유보", "손금산입 · (−)유보", "미래세율", "이연법인세자산"]);
  const addRows = [
    ["미수이자로 인한 이자수익", "익불산입 · (−)유보"],
    ["할부거래로 인한 매출수익", "익불산입 · (−)유보"],
    ["외화환산거래로 인한 환산이익", "익불산입 · (−)유보"],
    ["공정가치측정 금융자산의 평가이익", "익불산입 · (−)유보"],
    ["조세특례제한법상의 준비금", "손금산입 · (−)유보"],
    ["일시상각충당금의 전입", "손금산입 · (−)유보"],
  ].map(([k, c]) => [k, c, "익금산입 · (+)유보", "미래세율", "이연법인세부채"]);
  const { th, td } = faLeaseSt;

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={FA18_EYE} title="법인세 기간간배분 회계" />

        {/* 1 */}
        <ContentBox accent={ACCENT} label="1. 법인세 기간간배분 회계의 절차">
          <div style={item}>
            {step("1단계")}(1) 세법의 규정에 따라 당기법인세를 산정
            <div style={{ ...body, marginTop: 2 }}>
              회계이익에서 출발하여 세무조정을 반영하여 과세소득을 산정한 후 세율을 적용하여 당기법인세를 계산한 후 선급법인세
              상계액과 당기법인세부채 추가인식 금액을 결정
            </div>
          </div>
          <div style={arrowItem}>
            ➠ 당기법인세효과 : (법인세차감전 회계이익 ± 영구적차이조정 ± 일시적차이조정) × 당기법인세율
          </div>
          <div style={item}>
            {step("2단계")}(2) 일시적차이의 변동으로 인한 이연법인세의 변동금액을 산정
            <div style={{ ...body, marginTop: 2 }}>
              기말의 법인세 이연효과를 산정한 후 기초의 법인세 이연효과와 비교하여 이연법인세자산과 이연법인세부채의 변동금액을
              회계처리함
            </div>
          </div>
          <div style={arrowItem}>➠ 기초 이연법인세자산 · 부채 : 기초기준 차감(가산)할 일시적차이 × 기초법인세율</div>
          <div style={arrowItem}>➠ 기말 이연법인세자산 · 부채 : 기말기준 차감(가산)할 일시적차이 × 기말법인세율</div>
          <div style={arrowItem}>
            ➠ 이연법인세자산 · 부채의 변동효과 : 기말 이연법인세자산 · 부채 − 기초 이연법인세자산 · 부채
          </div>
          <div style={item}>
            {step("3단계")}(3) 법인세비용의 산정
            <div style={{ ...body, marginTop: 2 }}>
              과세소득을 기준으로 산정된 <K>당기법인세효과에</K> 일시적 차이의 변동금액을 기준으로 산정된{" "}
              <K>이연법인세 증감효과를 가감하여</K> 포괄손익계산서에 인식되는 <K>법인세비용을 산정</K>함
            </div>
          </div>
          <div style={arrowItem}>➠ 포괄손익계산서상 법인세비용 : 당기법인세효과 ± 이연법인세자산 · 부채의 변동효과</div>
          <div style={arrowItem}>
            ➠ 법인세기간배분 결과 인식된 법인세비용과 법인세차감전회계이익을 나눈 값인 유효세율을 주석으로 공시함
          </div>
          <div style={cap}>[법인세기간간배분의 회계처리]</div>
          <FaTaxJe
            rows={[
              {
                when: "보고기간말",
                dr: [
                  ["법인세비용", X],
                  ["이연법인세자산(부채)", X, "*2"],
                ],
                cr: [
                  ["선급법인세", X, "*1"],
                  ["당기법인세부채", X, "*1"],
                ],
                foot: "*1 당기법인세효과   *2 이연법인세자산 · 부채의 기초 대비 기말 변동액",
              },
            ]}
          />
        </ContentBox>

        {/* 2 */}
        <ContentBox accent={ACCENT} label="2. 보고기간 말 이연법인세자산 : 한도내의 금액만 인식">
          <div style={item}>
            (1) 이연법인세자산의 계산 : <K>보고기간 말</K> <VK>차감가능한</VK> <K>차감할 일시적차이</K> ×{" "}
            <K>소멸시점의 예상세율</K>
          </div>
          <div style={cap}>[차감할 일시적차이의 사례]</div>
          <Fa18DiffTable rows={deductRows} boxNote="한도유의" />
          <div style={item}>
            (2) 이연법인세자산의 인식요건 : <K>차감가능한 과세소득을 한도로</K> 함
            <div style={{ paddingLeft: 10 }}>
              ① 차감할 일시적차이가 차감될 수 있는 충분한 과세소득의 발생가능성
              <br />② 차감할 일시적차이가 차감될 수 있는 충분한 가산할 일시적차이의 존재
              <br />③ 차감할 일시적차이가 차감될 수 있는 적절한 세무정책의 존재
            </div>
          </div>
          <div style={item}>
            (3) 이연법인세자산의 손상과 환입
            <div style={{ paddingLeft: 10 }}>
              ① <K>차감가능한 과세소득의 발생가능성이 없는 경우</K> : 장부상 인식된 <K>이연법인세자산을 손상</K>시켜
              법인세비용으로 인식
              <br />② 차감가능한 과세소득의 발생가능성이 높아진 경우 : 손상된 이연법인세자산의 장부금액을 증가시키며 이를
              부의법인세비용으로 인식
            </div>
          </div>
          <div style={cap}>[이연법인세자산 손상의 회계처리]</div>
          <FaTaxJe
            rows={[
              {
                when: "자산손상",
                dr: [["법인세비용(손상)", X]],
                cr: [["이연법인세자산", X, "*1"]],
                foot: "*1 차감할 일시적차이×예상세율 〉 예상과세소득×예상세율",
              },
              {
                when: "자산환입",
                dr: [["이연법인세자산", X, "*2"]],
                cr: [["법인세비용(환입)", X]],
                foot: "*2 차감할 일시적차이×예상세율 〈 예상과세소득×예상세율",
              },
            ]}
          />
        </ContentBox>

        {/* 3 */}
        <ContentBox accent={ACCENT} label="3. 보고기간 말 이연법인세부채 : 한도없이 인식">
          <div style={item}>
            (1) 이연법인세부채의 계산 : <K>보고기간 말 가산할 일시적차이</K> × <K>소멸시점의 예상세율</K>
          </div>
          <div style={cap}>[가산할 일시적차이의 사례]</div>
          <Fa18DiffTable rows={addRows} boxNote="한도없이 모두 인식" />
          <div style={arrowItem}>
            <Ex />
            <Fa18Tag>2차</Fa18Tag>➠ 사업결합에서{" "}
            <K>영업권을 최초로 인식할 때 발생하는 가산할 일시적차이에 대하여는 이연법인세부채를 인식하지 않음</K>. 영업권은
            잔여금액으로 측정되므로 영업권에 대한 이연법인세부채의 인식은 다시 영업권의 장부금액을 증가시키기 때문임
          </div>
        </ContentBox>

        {/* 4 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              4. 법인세 기간간배분 회계의 특수상황 <span style={{ color: CONNECTOR_COLOR }}>유의</span>
            </>
          }
        >
          <div style={sub}>(1) 소득금액을 기준으로 법인세효과의 산정시 적용할 세율</div>
          <div style={item}>
            ① 일시적차이에 적용되는 <K>세율이 변경되는 경우</K> : 일시적차이가{" "}
            <K>소멸하는 기간의 확정된 미래세율을 적용</K>하여 계산
            <br />② 일시적차이에 적용되는 <K>세율이 누진세율인 경우</K> : 일시적차이가 소멸하는 기간의{" "}
            <K>평균세율을 적용</K>
            <sup style={sup}>＊1</sup>하여 계산
            <br />③ 일시적차이와 관련된 자산과 부채의 처리방법에 따라 세율이 달라지는 경우 : 당해 자산과 부채의
            예상처리방법에 따라 세율을 달리 적용하여 계산
          </div>
          <div style={fn}>＊1 평균세율 : not 한계세율적용</div>

          <div style={sub}>(2) 법인세관련 자산과 부채의 재무상태표 표시</div>
          <div style={item}>
            ① 당기법인세자산과 당기법인세부채 : <K>상계의 요건을 만족하는 경우</K> 당기법인세자산과 당기법인세부채를{" "}
            <K>상계하여</K> <VK>유동자산(부채)로 공시</VK>
          </div>
          <div style={arrowItem}>
            ➠ 당기법인세자산과 부채의 상계요건 : ① 법적으로 <K>집행가능한 상계권리를 가지고 있으며</K>, ②{" "}
            <K>순액으로</K> 결제하거나, 자산을 실현하는 동시에 부채를 <K>결제할 의도가 있음</K>{" "}
            <span style={memo}>→ 모두 만족시</span>
          </div>
          <div style={item}>
            ② 이연법인세자산과 이연법인세부채 : <K>상계의 요건을 만족하는 경우</K> 이연법인세자산과 이연법인세부채를{" "}
            <K>상계하여</K> <VK>비유동자산(부채)로 공시</VK>
          </div>
          <div style={arrowItem}>
            ➠ 이연법인세자산과 부채의 상계요건 : ①<sup style={sup}>＊2</sup> 당기법인세자산과 당기법인세부채를 상계할 수 있는
            법적으로 집행가능한 권리를 가지고 있으며, ② <K>동일한 과세당국</K>에 의해서 부과되는 법인세와 관련되어 있는 경우
          </div>
          <div style={fn}>＊2 ① : 당기 상계조건</div>

          <div style={sub}>(3) 현재가치적용의 여부</div>
          <div style={item}>
            비유동항목인 이연법인세자산과 이연법인세부채에 대해서는 금융요소를 분리시키는 <K>현재가치할인을 배제함</K>
          </div>
        </ContentBox>

        {/* 5 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              5. 미사용세무상 결손금과 세액공제 <span style={{ color: CONNECTOR_COLOR }}>말문제용</span>
            </>
          }
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 600, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>
                    구 분
                  </th>
                  <th style={th}>관련 회계처리</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, fontSize: 12.5 }} rowSpan={2}>
                    결손금의 공제
                  </td>
                  <td style={td}>
                    <K>결손금소급공제</K>를 하는 경우
                  </td>
                  <td style={td}>
                    <K>당기법인세자산을 인식</K>하고 법인세비용을 차감함
                  </td>
                </tr>
                <tr>
                  <td style={td}>
                    <K>결손금이월공제</K>를 하는 경우
                  </td>
                  <td style={td}>
                    <K>이연법인세자산을 인식</K>하고 법인세비용을 차감함
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, fontSize: 12.5 }} rowSpan={2}>
                    세액의 공제
                  </td>
                  <td style={td}>당기세액공제를 하는 경우</td>
                  <td style={td}>당기법인세부채를 차감하고 법인세비용을 차감함</td>
                </tr>
                <tr>
                  <td style={td}>이월세액공제를 하는 경우</td>
                  <td style={td}>이연법인세자산을 인식하고 법인세비용을 차감함</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={cap}>[결손금 소급공제와 이월공제]</div>
          <FaTaxJe
            rows={[
              {
                when: "소급공제시",
                dr: [["당기법인세자산", X, "*1"]],
                cr: [["법인세비용(수익)", X]],
                foot: "*1 소급공제신청액×과거세율",
              },
              {
                when: "이월공제시",
                dr: [["이연법인세자산", X, "*2"]],
                cr: [["법인세비용(수익)", X]],
                foot: "*2 이월공제예상액×미래세율",
              },
              { when: "당기세액공제", dr: [["당기법인세부채", X]], cr: [["법인세비용(수익)", X]] },
              { when: "이월세액공제", dr: [["이연법인세자산", X]], cr: [["법인세비용(수익)", X]] },
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-fa-tax-interperiod" accent={ACCENT} />
      </div>
    </div>
  );
}

export const FA_SUBSECTIONS = {
  "중급재무회계-1": [
    { key: "일반론", label: "재무회계 일반론", frame: null },
    { key: "개념체계", label: "재무보고를 위한 개념체계", frame: "fa-general", frameBox: false },
    { key: "재무보고목적", label: "일반목적 재무보고의 목적", frame: "fa-purpose", frameBox: false },
    { key: "질적특성", label: "유용한 재무정보의 질적특성", frame: "fa-quality", frameBox: false },
    { key: "일반목적재무제표", label: "일반목적 재무제표", frame: "fa-statements", frameBox: false },
    {
      key: "재무제표요소",
      label: "재무제표의 요소",
      frame: null,
      intro: "fa-elements",
      subs: [
        { key: "자산정의", label: "자산 정의의 세 가지 조건", frame: "fa-asset", frameBox: false },
        { key: "부채정의", label: "부채 정의의 세 가지 조건", frame: "fa-liability", frameBox: false },
        { key: "회계단위", label: "자산과 부채에 대한 회계단위의 선택", frame: "fa-unit", frameBox: false },
        { key: "자본특성", label: "자본의 특성", frame: "fa-capital", frameBox: false },
        { key: "수익비용", label: "수익과 비용의 특성", frame: "fa-income", frameBox: false },
      ],
    },
    { key: "인식제거", label: "재무제표 요소의 인식과 제거", frame: "fa-recognition", frameBox: false },
    { key: "측정기준", label: "재무제표 요소의 측정기준", frame: "fa-measurement", frameBox: false },
    { key: "분류", label: "재무제표 요소의 분류", frame: "fa-classification", frameBox: false },
  ],
  "중급재무회계-2": [
    { key: "자본유지", label: "자본과 자본유지개념", frame: "fa-capital-maintenance", frameBox: false },
    { key: "이익보고", label: "이익의 보고방법", frame: "fa-income-reporting", frameBox: false },
    { key: "공정가치", label: "공정가치 측정", frame: "fa-fair-value", frameBox: false },
  ],
  "중급재무회계-3": [
    { key: "전체재무제표", label: "전체재무제표", frame: "fa-full-statements", frameBox: false },
    { key: "재무상태표", label: "재무상태표", frame: "fa-balance-sheet", frameBox: false },
    {
      key: "포괄손익계산서",
      label: "포괄손익계산서",
      frame: "fa-income-statement", frameBox: false,
      badge: "개정사항",
    },
  ],
  "중급재무회계-4": [
    { key: "현금", label: "현금", frame: null },
    { key: "수취채권", label: "수취채권", frame: "fa-receivables", frameBox: false },
  ],
  "중급재무회계-5": [
    { key: "취득원가", label: "재고자산 취득원가의 결정", frame: "fa-inventory-cost", frameBox: false },
    { key: "원가배분", label: "재고자산의 원가배분", frame: "fa-inventory-allocation", frameBox: true },
    { key: "감모평가", label: "재고자산의 감모손실과 평가손실", frame: "fa-inventory-loss", frameBox: true, badge: "중요" },
    { key: "추정평가", label: "추정에 의한 재고자산 평가", frame: null },
    { key: "농림어업", label: "농림어업자산", frame: "fa-agriculture", frameBox: false },
  ],
  "중급재무회계-6": [
    { key: "취득원가", label: "유형자산의 취득원가", frame: "fa-ppe-cost", frameBox: false },
    { key: "감가상각", label: "감가상각", frame: "fa-depreciation", frameBox: false },
    { key: "후속원가", label: "후속원가", frame: "fa-subsequent-cost", frameBox: false },
    { key: "제거손상", label: "유형자산의 제거와 손상", frame: "fa-disposal-impairment", frameBox: false },
    { key: "재평가", label: "유형자산의 재평가모형", frame: "fa-revaluation", frameBox: false },
    { key: "투자부동산", label: "투자부동산", frame: "fa-investment-property", frameBox: false },
  ],
  "중급재무회계-7": [
    { key: "적격자산", label: "적격자산과 자본화가능차입원가", frame: "fa-qualifying-asset", frameBox: false },
    { key: "자본화절차", label: "차입원가자본화의 절차", frame: "fa-capitalization-steps", frameBox: false },
    { key: "외화차입금", label: "외화차입금의 차입원가 자본화", frame: "fa-foreign-borrowing", frameBox: false },
  ],
  "중급재무회계-8": [
    { key: "인식", label: "무형자산의 인식", frame: "fa-intangible-recognition", frameBox: false },
    { key: "회계처리", label: "무형자산의 회계처리", frame: "fa-intangible-accounting", frameBox: false },
    { key: "내부창출", label: "무형자산의 내부창출", frame: "fa-intangible-internal", frameBox: false },
  ],
  "중급재무회계-10": [
    { key: "충당부채", label: "충당부채, 우발부채 및 우발자산", frame: "fa-provision", frameBox: false },
    { key: "보고기간후사건", label: "보고기간후 사건", frame: null },
    { key: "종업원급여", label: "종업원급여", frame: "fa-employee-benefit", frameBox: true },
  ],
  "중급재무회계-9": [
    { key: "구분", label: "금융부채와 지분상품의 구분", frame: "fa-fl-equity", frameBox: false },
    { key: "사채", label: "상각후원가 측정 금융부채 : 사채", frame: "fa-bond", frameBox: true },
  ],
  "중급재무회계-13": [
    { key: "인식", label: "금융상품의 인식", frame: "fa-fin-recognition", frameBox: false },
    { key: "최초인식후속측정", label: "금융자산의 최초인식과 후속측정", frame: "fa-fin-measurement", frameBox: false },
    { key: "제거", label: "금융자산의 제거", frame: null },
    { key: "손상", label: "금융자산의 손상", frame: "fa-fin-impairment", frameBox: false },
    { key: "기타사항", label: "금융자산 관련 기타사항", frame: null },
  ],
  "중급재무회계-14": [
    { key: "복합금융상품", label: "복합금융상품", frame: "fa-compound", frameBox: false },
    { key: "전환사채", label: "전환사채", frame: "fa-convertible-bond", frameBox: true },
    { key: "신주인수권부사채", label: "신주인수권부사채", frame: "fa-bond-warrant", frameBox: true },
    { key: "전환우선주", label: "전환우선주", frame: "fa-convertible-preferred", frameBox: false },
  ],
  "중급재무회계-15": [
    { key: "유형", label: "주식기준보상거래의 유형", frame: "fa-sbp-types", frameBox: false },
    { key: "주식결제형", label: "주식결제형 주식기준보상거래", frame: "fa-sbp-equity", frameBox: true },
    { key: "현금결제형", label: "현금결제형 주식기준보상거래", frame: "fa-sbp-cash", frameBox: true },
    { key: "선택형", label: "선택형 주식기준보상거래", frame: "fa-sbp-choice", frameBox: false },
  ],
  "중급재무회계-16": [
    { key: "주당이익", label: "주당이익", frame: "fa-eps", frameBox: false },
    { key: "기본주당이익", label: "기본주당이익", frame: "fa-eps-basic", frameBox: true },
    { key: "희석주당이익", label: "희석주당이익", frame: "fa-eps-diluted", frameBox: true },
  ],
  "중급재무회계-17": [
    { key: "리스회계", label: "리스회계", frame: "fa-lease", frameBox: false },
    { key: "리스제공자", label: "리스제공자의 리스회계처리", frame: "fa-lease-lessor", frameBox: false },
    { key: "리스이용자", label: "리스이용자의 리스회계처리", frame: "fa-lease-lessee", frameBox: false },
    { key: "리스계약변경", label: "리스계약의 변경", frame: "fa-lease-modification", frameBox: false },
    { key: "특수리스", label: "특수한 형태의 리스", frame: "fa-lease-special", frameBox: false },
  ],
  "중급재무회계-18": [
    { key: "법인세회계", label: "법인세회계", frame: "fa-tax-acct", frameBox: false },
    { key: "기간간배분", label: "법인세 기간간배분 회계", frame: "fa-tax-interperiod", frameBox: false },
  ],
};

export const FA_SUBS_INTRO = {
  "fa-elements": <FaElementsIntro />,
  "중급재무회계-7": <FaBorrowingFrameIntro />,
};

export const FA_FRAMES = {
  "fa-tax-acct": FaTaxAcctContent,
  "fa-tax-interperiod": FaTaxInterperiodContent,
  "fa-general": FaGeneralContent,
  "fa-purpose": FaPurposeContent,
  "fa-quality": FaQualityContent,
  "fa-statements": FaStatementsContent,
  "fa-asset": FaAssetContent,
  "fa-liability": FaLiabilityContent,
  "fa-unit": FaUnitContent,
  "fa-capital": FaCapitalContent,
  "fa-income": FaIncomeContent,
  "fa-recognition": FaRecognitionContent,
  "fa-measurement": FaMeasurementContent,
  "fa-classification": FaClassificationContent,
  "fa-capital-maintenance": FaCapitalMaintenanceContent,
  "fa-income-reporting": FaIncomeReportingContent,
  "fa-fair-value": FaFairValueContent,
  "fa-full-statements": FaFullStatementsContent,
  "fa-balance-sheet": FaBalanceSheetContent,
  "fa-income-statement": FaIncomeStatementContent,
  "fa-receivables": FaReceivablesContent,
  "fa-inventory-cost": FaInventoryCostContent,
  "fa-inventory-allocation": FaInventoryAllocationContent,
  "fa-inventory-loss": FaInventoryLossContent,
  "fa-ppe-cost": FaPpeCostContent,
  "fa-depreciation": FaDepreciationContent,
  "fa-subsequent-cost": FaSubsequentCostContent,
  "fa-disposal-impairment": FaDisposalImpairmentContent,
  "fa-revaluation": FaRevaluationContent,
  "fa-investment-property": FaInvestmentPropertyContent,
  "fa-qualifying-asset": FaQualifyingAssetContent,
  "fa-capitalization-steps": FaCapitalizationStepsContent,
  "fa-foreign-borrowing": FaForeignBorrowingContent,
  "fa-intangible-recognition": FaIntangibleRecognitionContent,
  "fa-intangible-accounting": FaIntangibleAccountingContent,
  "fa-intangible-internal": FaIntangibleInternalContent,
  "fa-fl-equity": FaFinancialLiabilityContent,
  "fa-bond": FaBondContent,
  "fa-provision": FaProvisionContent,
  "fa-employee-benefit": FaEmployeeBenefitContent,
  "fa-fin-recognition": FaFinRecognitionContent,
  "fa-fin-measurement": FaFinMeasurementContent,
  "fa-fin-impairment": FaFinImpairmentContent,
  "fa-compound": FaCompoundContent,
  "fa-convertible-bond": FaConvertibleBondContent,
  "fa-bond-warrant": FaBondWarrantContent,
  "fa-convertible-preferred": FaConvertiblePreferredContent,
  "fa-sbp-types": FaSbpTypesContent,
  "fa-agriculture": FaAgricultureContent,
  "fa-eps": FaEpsContent,
  "fa-eps-basic": FaEpsBasicContent,
  "fa-eps-diluted": FaEpsDilutedContent,
  "fa-sbp-equity": FaSbpEquityContent,
  "fa-sbp-cash": FaSbpCashContent,
  "fa-sbp-choice": FaSbpChoiceContent,
  "fa-lease": FaLeaseContent,
  "fa-lease-lessor": FaLeaseLessorContent,
  "fa-lease-lessee": FaLeaseLesseeContent,
  "fa-lease-modification": FaLeaseModContent,
  "fa-lease-special": FaLeaseSpecialContent,
};

export { FinancialChapterScreen, FINANCIAL_ACCOUNTING_CATEGORIES };

/* ===================================================
   미리보기 시작 위치
   - 작업이 끝나면 null 로 되돌릴 것
=================================================== */
export const FA_START_AT = null;
