import React, { useState } from "react";
import {
  SUBJECT_COLOR,
  CHAPTER_WORKSHEETS,
  pageWrap,
  inner,
  divider,
  mono,
  serif,
  Breadcrumb,
  frameTh,
  frameTd,
  frameTdLabel,
  CONNECTOR_COLOR,
  CRITICAL_COLOR,
  K,
  VK,
  W,
  Star,
  Mn,
  MNEMONIC_BG,
  FrameBox,
  ContentBox,
  NotesSection,
  FrameHeader,
  Hl,
  HL_PINK,
  HL_BLUE,
  U,
  UL_RED,
  UL_BLUE,
} from "./common.jsx";

/* ===================================================
   상법 - 대분류 / 챕터 구조
=================================================== */
const LAW_CATEGORIES = {
  총칙: [
    "서론",
    "상인과 상행위",
    "상업사용인",
    "상호·상업장부·영업소",
    "상업등기",
    "영업양도",
  ],
  회사편: [
    "총설",
    "주식회사",
    "그 밖의 회사",
    "기업구조조정",
  ],
  상행위편: [
    "상행위 총론",
    "상행위 각론",
  ],
};

/* ===================================================
   화면: 상법 챕터 목록 (총칙 / 회사편 / 상행위편 탭)
=================================================== */
function LawChapterScreen({ onHome, onOpen, search, quiz = {}, onQuiz, QuizButton }) {
  const [tab, setTab] = useState("총칙");
  const ACCENT = SUBJECT_COLOR["상법"];
  const chapters = LAW_CATEGORIES[tab];

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={[{ label: "홈", onClick: onHome }, { label: "상법" }]} />
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 8 }}>
            ACCT 301 · 상법
          </div>
          <h1 style={{ fontFamily: serif, fontSize: 30, fontWeight: 700, margin: 0 }}>챕터를 선택하세요</h1>
          <div style={divider} />
        </div>

        {search}

        <button
          onClick={() => onOpen({ category: "회사편", num: 0, title: "두문자 모음" })}
          style={{
            width: "100%",
            textAlign: "left",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 18px",
            marginBottom: 22,
            background: "#171D24",
            border: "1px solid #2A3038",
            borderLeft: `4px solid ${ACCENT}`,
            borderRadius: 4,
          }}
        >
          <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, border: `1px solid ${ACCENT}`, borderRadius: 3, padding: "1px 7px", flexShrink: 0 }}>Chapter 0</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#EDE7D9", flex: 1 }}>두문자 모음</span>
          <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT, flexShrink: 0 }}>두문자 · 뜻 · 위치</span>
        </button>

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {Object.keys(LAW_CATEGORIES).map((t) => {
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
                <span style={{ marginLeft: 6, opacity: 0.7 }}>{LAW_CATEGORIES[t].length}</span>
              </button>
            );
          })}
        </div>

        <div style={{ border: "1px solid #2A3038", borderRadius: 4, overflow: "hidden" }}>
          {chapters.map((title, idx) => {
            const num = idx + 1;
            const has = !!CHAPTER_WORKSHEETS[`${tab}-${num}`];
            const qk = `${tab}-${num}`;
            return (
              <div key={num} style={{ display: "flex", borderTop: idx === 0 ? "none" : "1px solid #22282F", borderLeft: `4px solid ${has ? ACCENT : "transparent"}` }}>
              <button
                onClick={() => onOpen({ category: tab, num, title })}
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "13px 18px",
                  background: "#171D24",
                }}
              >
                <span style={{ fontFamily: mono, fontSize: 13, color: has ? ACCENT : "#5B6470", width: 24, flexShrink: 0 }}>
                  {String(num).padStart(2, "0")}
                </span>
                <span style={{ fontSize: 14, color: "#C7C2B4", flex: 1 }}>{title}</span>
                {has && <span style={{ fontFamily: mono, fontSize: 11, color: ACCENT }}>내용 있음</span>}
              </button>
              {quiz[qk] && QuizButton && <QuizButton accent={ACCENT} count={quiz[qk].Q.length} onClick={() => onQuiz({ category: tab, num, title })} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


/* ===================================================
   회사편 CH.01 총설 - 회사의 의의
=================================================== */
function LawCompanyMeaningContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const sub = { color: "#EDE7D9", fontWeight: 700, fontSize: 12.5, marginBottom: 8 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="회사편 · CH.01 총설"
          title="회사의 의의"
        />

        {/* Ⅰ-1 회사의 정의 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 회사 — 1. 회사의 정의">
          <div style={body}>
            <Star>
              회사란 <VK>상행위</VK>나 <VK>그 밖의 영리</VK>를 목적으로 하여 설립한 <K>법인</K>을 말한다(§169).
            </Star>
            <div style={{ ...memo, marginTop: 8 }}>· 상행위 : 기본적 상행위 §46</div>
            <div style={memo}>· 설립 = 법인을 만든다</div>
          </div>
        </ContentBox>

        {/* Ⅰ-2 (1) 영리성 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 회사 — 2. 회사의 특성 (1) 영리성(기업성)">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>기 업</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 의의 : 기업이란 <K>영리</K>를 목적으로 재화나 서비스의 생산 및 판매를{" "}
                      <K>반복</K>적으로 거래하는 경제적 조직체를 말한다.
                    </div>
                    <div style={{ marginBottom: 4 }}>② 종류</div>
                    <div style={{ paddingLeft: 12, marginBottom: 3 }}>
                      1. 개인기업 : 개인 1인이 기업을 운영하는 것
                    </div>
                    <div style={{ paddingLeft: 12 }}>
                      2. 공동기업 : 조합(組合)과 <K>법인기업</K>(회사는 사단법인의 일종)
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>영리목적</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 회사의 영리성 : 영리를 목적으로 하여 대외적 <K>영리활동 수행</K> + 영리활동을 통해 창출한{" "}
                      <W>이익</W>을 <K>구성원(사원)</K>에게 <W>분배 가능</W>(다수설)
                    </div>
                    <div style={{ marginBottom: 4 }}>② 다른 형태의 공동기업과 비교</div>
                    <div style={{ paddingLeft: 12, marginBottom: 3 }}>
                      1. 공법인 : <K>수단</K>으로써 영리사업의 수행이 <K>가능</K>하며 그 범위내에서{" "}
                      <K>상인</K>이 되어 <K>상법의 적용</K>을 받는다. 그러나 <K>이익분배가 불가능</K>하기 때문에{" "}
                      <K>회사가 될 수 없다</K>.
                      <div style={memo}>· 국가 · 지방자치단체 / 수단이지 목적 ×</div>
                      <div style={memo}>· 예 : 철도사업, 공영주차장사업</div>
                    </div>
                    <div style={{ paddingLeft: 12, marginBottom: 3 }}>
                      2. 비영리 사법인 : 공법인과 결론이 동일하다.(회사는 영리 사법인)
                    </div>
                    <div style={{ paddingLeft: 12 }}>
                      3. 조합 : 회사는 사단법인이기 때문에 조합은 회사가 될 수 없다.
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* Ⅰ-2 (2) 법인성 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 회사 — 2. 회사의 특성 (2) 법인성">
          <div style={sub}>① 의의</div>
          <div style={{ overflowX: "auto", marginBottom: 20 }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>인(人)</td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>
                      1. 의의 : 독자적으로 권리를 가질 수 있는 존재. <K>자연인과 법인</K>이 있다.
                    </div>
                    <div>
                      2. 권리능력 : 사람(人)이 권리를 가질 수 있는 능력(권리능력 보유 = 인격 보유)
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>법 인</td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>
                      일정한 <K>단체에 인격(법인격)</K>을 부여하여 스스로 권리의 주체가 될 수 있게 한 것.
                    </div>
                    <div style={{ marginBottom: 3 }}>
                      ※ 사단법인 : 사람(<K>사원</K>, 社員, 자본가)으로 구성된 단체(사단)에 법인격을 부여
                    </div>
                    <div>
                      ※ 재단법인 : 공익목적으로 출연한 재산을 기초로 하는 단체(재단)에 법인격을 부여
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>특 성</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      1. <W>법인격 독립</W> : 회사의 <K>권리 · 의무</K>는 사원의 권리 · 의무와{" "}
                      <K>엄격히 구분</K>된다.
                      <span style={memo}> (권리 · 의무 = 자산 · 부채)</span>
                    </div>
                    <div>
                      <Star>
                        2. 법인의 주소 : 회사의 <K>주소</K>는 <VK>본점소재지</VK>에 있는 것으로 한다(§171).
                      </Star>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={sub}>② 법인격의 취득과 상실</div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>취 득</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      1. 규정 : 회사는 <VK>본점</VK> 소재지에서 <VK>설립등기</VK>를 함으로써{" "}
                      <VK>성립</VK>한다(§172).
                      <span style={memo}> (성립 = 법인격 취득)</span>
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      2. 설립 : 법률에서 정한 사항을 <K>등기(설립등기)</K>하여 대외적으로 <K>공시</K>함으로써{" "}
                      <K>법인격을 취득</K>하는 것. 회사의 <K>성립</K>이라고도 한다.
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      3. 설립의 엄격성 : 관념적인 존재가 권리의 주체가 되는 만큼 그의 거래 상대방을 보호하기 위해{" "}
                      <K>법인의 설립은 엄격한 절차를 요구</K>한다(民§31).
                      <div style={memo}>· 법률에서 정한 설립절차를 엄격히 따라야 함</div>
                    </div>
                    <div style={{ marginBottom: 4 }}>
                      4. 설립절차 : <K>권리능력 없는 사단</K> → (설립절차 + 설립등기) → <K>사단법인(회사)</K>
                      <div style={memo}>· (설립절차 + 설립등기) = 법인격 취득</div>
                    </div>
                    <div>
                      ※ 설립등기전 <W>법인격 없는 사단</W>을 '설립중의 회사'라 한다.
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>상 실</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      1. 해산(解散) : 회사 내부에 일정한 사유가 발생하여 <K>본래의 활동을 중단</K>하게 되는 것.
                      해산한 회사는 청산절차에 들어간다.
                      <div style={memo}>· 일정한 사유 = 해산사유 / 본래의 활동(회사) = 영업활동</div>
                    </div>
                    <div>
                      2. 청산(淸算) : 해산한 회사의 <K>권리와 의무를 정리</K>하는 절차. 회사는{" "}
                      <K>청산절차가</K> <W>사실상 종결</W>하였을 때 <K>법인격을 상실</K>한다(대판79다2036).
                      <div style={memo}>· 권리와 의무 = 자산과 부채 / 사실상 종결 = 정리할 자산 · 부채 無</div>
                      <div style={memo}>· 법인격 상실 = 자연인의 사망</div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* Ⅰ-2 (3) 사단성 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 회사 — 2. 회사의 특성 (3) 사단성">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>의 의</td>
                  <td style={td}>
                    사원이 1인인 1인 회사를 법제화하기 위하여 '사단'이라는 표현을 삭제하였다(2011년).
                    그러나 여전히 회사는 사단의 일종으로서 다음의 구성요소를 갖추어야 한다.
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    목 적
                    <div style={memo}>(정관)</div>
                  </td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 의의 : 사단법인 <K>내부 운영의 기본 규칙</K>. 법인 운영의 효율을 기하고 내부적인 분쟁을
                      예방하기 위해 작성한다.
                    </div>
                    <div>
                      ② 작성 : 사원들이 작성. <W>정관</W>(定款)에는 회사의 목적을 포함하여 일정사항이 기재된다.
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>사 원</td>
                  <td style={td}>
                    회사는 <K>사원</K>(주식회사는 <K>주주</K>)을 구성원으로 한다.
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>기 관</td>
                  <td style={td}>
                    의사결정, 내부적인 업무집행 등을 수행할 <K>기관을 설치</K>하고 기관의 행위를 회사의 행위로 본다.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* Ⅱ-1 회사의 종류 */}
        <ContentBox accent={ACCENT} label="Ⅱ. 회사의 분류 — 1. 회사의 종류">
          <div style={body}>
            회사는 <K>합명회사</K>, <K>합자회사</K>, <K>유한책임회사</K>, <K>주식회사</K>와{" "}
            <K>유한회사</K>의 5종으로 한다(§170).
          </div>
        </ContentBox>

        {/* Ⅱ-3 그 밖의 분류 */}
        <ContentBox accent={ACCENT} label="Ⅱ. 회사의 분류 — 3. 그 밖의 분류">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>목 적</td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>
                      ① 상사회사 : <K>상행위</K>(§46)를 영업목적으로 하는 회사(§4)
                    </div>
                    <div>
                      ② 민사회사 : <K>상행위 이외</K>의 행위를 영업목적으로 하는 회사(§5②). <K>상법상 회사</K>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>상장여부</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 상장회사([상]) : 회사의 주식이 증권시장에 상장된 회사(다만,{" "}
                      <W>집합투자기구로서 일정한 주식회사는 제외</W>, §542의2①). 상법상 상장회사에 대한
                      특례규정(제13절)은 상장회사에 대하여 회사편의 다른 규정보다 우선하여 적용한다(§542의2②).
                    </div>
                    <div>② 비상장회사 : 상장회사가 아닌 회사</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>규 모</td>
                  <td style={td}>
                    <Star>
                      소규모회사([소]) : 자본금 총액이 <VK>10억원 미만</VK>인 주식회사(§292단서 등)
                    </Star>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-company-meaning" accent={ACCENT} />
      </div>
    </div>
  );
}


/* ===================================================
   회사편 CH.01 총설 - 회사의 구성원
=================================================== */
function LawCompanyMemberContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="회사편 · CH.01 총설"
          title="회사의 구성원"
        />

        {/* Ⅰ-1 사원의 출자 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 사원 — 1. 사원의 출자">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }}>의 의</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 출자 : 출자(出資)란 사업을 영위하기 위한 자본으로서, <K>재산이나 노무 또는 신용</K>을
                      회사에 출연하는 것을 말한다.
                    </div>
                    <div>
                      ② 사원의 출자의무 : 사원은 회사와 <K>입사(入社)계약</K>을 체결함으로써 그 지위를 취득하고
                      출자의무를 부담한다. 사원의 출자의무는 사원의 가장 본질적인 의무이다.
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>출자의 확정</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 주식회사 : 주식회사는 회사와 주주 사이에 일정한 계약(<VK>인수계약</VK>)을 체결함으로써
                      주주의 출자의무가 발생하고 그 내용이 확정된다(§303).
                    </div>
                    <div>
                      ② 그 밖의 회사 : <VK>정관</VK>에 각 사원의 출자가액을 기재함으로써 사원의 출자의무가
                      발생하고 그 내용이 확정된다.
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    출자의
                    <br />
                    목적(내용)
                  </td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 원칙 : <VK>금전이나 현물</VK>(금전 외의 일정한 재산)출자가 원칙이다.
                    </div>
                    <div>
                      ② 예외 : <K>출자가액과 무관하게</K> 책임을 부담하는{" "}
                      <Star>
                        <VK>무한책임사원</VK>은 <VK>노무와 신용을 출자</VK>의 목적으로 <K>할 수 있다</K>(§222)
                      </Star>
                      . 반면, 유한책임사원이나 주주는 노무와 신용을 출자의 목적으로 할 수 없다.
                      <div style={memo}>· 출자가액 = 출자한 재산가치</div>
                      <div style={memo}>· 무한책임사원 : 합명, 합자 / 유한책임사원 : 합자, (유), LLC / 주주 : (주)</div>
                      <div style={memo}>· 유한책임사원 — 좁은 의미 : 합자 / 넓은 의미 : (유), LLC, (주)</div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* Ⅰ-2 사원의 책임 */}
        <ContentBox accent={ACCENT} label={<>Ⅰ. 사원 — 2. 사원의 책임 <span style={{ color: CRITICAL_COLOR }}>★</span></>}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }}>의 의</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      회사의 재산으로 채무를 완전히 <K>변제할 수 없을 때</K> 이에 대하여{" "}
                      <K>사원이 2차 적인 책임</K>을 부담하는 경우를 사원의 책임이라 한다(협의의 책임).
                      <div style={memo}>· 1차 책임자 = 회사</div>
                    </div>
                    <div>
                      ※ 광의의 책임 : 사원의 출자로 회사의 재산을 갖추고 이를 통해 회사의 채무가 변제된다는
                      점에서 <K>사원의 출자의무</K>도 넓은 의미에서 사원의 책임 범주에 넣을 수 있을 것이다.
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>합명회사</td>
                  <td style={td}>
                    회사의 재산으로 회사의 채무를 <VK>완제할 수 없는 때</VK>에는 <K>각 사원은 연대하여 변제할 책임</K>
                    이 있다(§212①, 무한, 직접, 연대, 2차 책임).
                    <div style={memo}>· 조건부책임 · 보충적 책임</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>합자회사</td>
                  <td style={td}>
                    무한책임사원의 책임은 합명회사 사원과 동일하다. <VK>유한책임사원</VK>은 그{" "}
                    <VK>출자가액</VK>에서 이미 <VK>이행한 부분을 공제</VK>한 가액을 <K>한도</K>로 하여
                    회사채무를 변제할 책임이 있다(§279①, 유한, 직접, 연대, 2차책임).
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>주식회사</td>
                  <td style={td}>
                    주주의 책임은 그가 가진 주식의 <VK>인수가액</VK>을 <K>한도</K>로 한다(§331, 유한, 간접,
                    분할책임).
                    <div style={memo}>· 인수가액 = 출자금액</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>유한회사</td>
                  <td style={td}>
                    사원의 책임은 본법에 다른 규정이 있는 경우 외에는 그 <VK>출자금액</VK>을 <K>한도</K>로
                    한다(§553, 유한, 간접, 분할책임 / 주주 또는 유한책임회사 사원의 책임과 구체적인 범위가
                    다르다).
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>유한책임회사</td>
                  <td style={td}>
                    사원의 책임은 본법에 다른 규정이 있는 경우 외에는 그 <VK>출자금액</VK>을 <K>한도</K>로
                    한다(§287의7, 유한, 간접, 분할책임).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 회사의 기관 (3) 주식회사 */}
        <ContentBox accent={ACCENT} label="회사의 기관 — (3) 주식회사">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>
                    사원 회의체
                    <br />
                    (<W>주주총회</W>)
                  </td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 의사결정 : 주주총회는 엄격한 절차를 거쳐 <K>소집</K>이 되며 그 <K>결의</K>의 요건이나
                      방식에 대해서도 엄격한 규정을 두고 있다.
                    </div>
                    <div>
                      ② 감독 : 주주총회는 <K>이사와 감사</K>에 대한 <K>선 · 해임 권한</K>을 가진다.
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    업무집행기관
                    <br />
                    (<W>이사회</W>)
                  </td>
                  <td style={td}>
                    주주총회는 <K>수인의 이사</K>를 선임하고 그 이사들로 구성된 <K>이사회</K>가 회사의
                    업무집행에 대한 <K>의사결정기구</K>로의 역할을 한다. 이사회(또는 주주총회)의 결의 사항은
                    각 이사의 업무집행을 통해 실현되며 <K>이사회</K>는 각 이사들의 <K>업무집행을 감독</K>한다.
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>대표기관</td>
                  <td style={td}>
                    이사회는 <K>이사 중</K>에서 회사를 대표할 <W>대표이사</W>를 <K>선정</K>한다.
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>감독기관</td>
                  <td style={td}>
                    주주총회는 <W>감사</W>를 선임하며, 감사는 이사의 <K>업무집행을 감독</K>한다.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 회사의 기관 (4) 유한회사 */}
        <ContentBox accent={ACCENT} label="회사의 기관 — (4) 유한회사">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }}>원 칙</td>
                  <td style={td}>
                    유한회사의 기관구조는 <K>주식회사와 유사</K>하다.
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>예 외</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 사원총회 : 주식회사보다 사원총회의 소집절차를 완화하고 있으며, 결의요건도 주식회사와
                      차이가 있다.
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      ② 이사 : <K>각 이사</K>가 업무집행기관이자 대표기관이 된다.{" "}
                      <VK>이사회를 구성하지 않는다</VK>.
                    </div>
                    <div>
                      ③ 감사 : 유한회사는 <VK>정관의 규정</VK>에 의하여 <VK>감사를 둘 수 있다</VK>(§568, 임의기관).
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-company-member" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   회사편 CH.01 총설 - 회사의 법률관계
=================================================== */
function LawCompanyRelationContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow="회사편 · CH.01 총설"
          title="회사의 법률관계"
        />

        {/* Ⅰ-1 권리능력 */}
        <ContentBox accent={ACCENT} label={<>Ⅰ. 회사의 능력 — 1. 권리능력 <span style={{ color: CRITICAL_COLOR }}>★</span></>}>
          <div style={{ ...body, marginBottom: 12 }}>
            회사는 법인으로서 <K>권리능력을 보유</K>. 단, 자연인과 비교하여 <K>일정한 제한</K>이 있다.
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>권리능력의 제한</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 70 }} colSpan={2}>성 질</td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>
                      ① 제한 : 자연인 특유의 권리로서 신체나 생명에 관한 권리, <VK>친권 · 상속권</VK>
                    </div>
                    <div>
                      ② 인정 : <VK>유증을 받는 것</VK>, <W>명예권, 상호권</W>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 70 }} rowSpan={2}>법 률</td>
                  <td style={{ ...frameTdLabel, width: 96 }}>무한책임사원</td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>
                      ① 제한 : 회사는 다른 회사의 <VK>무한책임사원</VK>이 될 수 없다(§173).
                      <div style={memo}>· 무한책임사원 = 합명회사의 사원</div>
                    </div>
                    <div>
                      ② 인정 : <VK>유한책임사원</VK>, <VK>주주</VK>, <VK>유한책임회사의 업무집행자</VK>
                      (§287의15), <VK>발기인</VK>(통설)
                      <div style={memo}>· 유한책임회사의 업무집행자 : 법인 허용</div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>해산 후</td>
                  <td style={td}>
                    회사는 <VK>해산된 후</VK>에도 <VK>청산의 목적범위내</VK>에서 존속하는 것으로 본다(§245).
                    <div style={memo}>· 권리능력(법인격) 유지</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>목 적</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 쟁점 : 회사의 권리능력이 설립 근거 법률이나 <VK>정관</VK>상 영업목적에 제한되는가?
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      ② 판례(대판86다카1230) : <K>회사의 권리능력</K>은 회사의 설립근거가 된 법률과 회사의{" "}
                      <K>정관상의 목적</K>에 의하여 <VK>제한된다</VK>.(제한인정說, 주주와 채권자에게 유리한 해석)
                    </div>
                    <div>
                      ※ 다만, 그 목적 범위 내의 행위라 함은 정관에 명시된 목적 자체에 국한되는 것이 아니라 그
                      목적을 수행하는데 있어 <W>직접 또는 간접으로 필요한 행위는 모두 포함</W>된다. 이때
                      목적수행에 필요한지의 여부도 행위의 <W>객관적</W> 성질에 따라 <W>추상적</W>으로
                      판단할 것이지 행위자의 주관적, 구체적 의사에 따라 판단할 것이 아니다(상동판례).
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* Ⅰ-2 그 밖의 능력 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 회사의 능력 — 2. 그 밖의 능력">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 600, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th} colSpan={2}>구 분</th>
                  <th style={th}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 100 }} rowSpan={2}>
                    불법행위능력
                    <div style={memo}>(책임범위)</div>
                  </td>
                  <td style={{ ...frameTdLabel, width: 84 }}>대표기관 <span style={{ color: CRITICAL_COLOR }}>★</span></td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      회사를 ① <VK>대표하는 사원</VK>이 ② 그 <VK>업무집행</VK>으로 인하여, ③ 타인에게{" "}
                      <K>손해</K>를 가한 때에는 <VK>회사는 그 사원과 연대</VK>하여 배상할 책임이 있다(§210).
                    </div>
                    <div>
                      ※ 준용규정 : 이 규정은 합자회사의 대표사원, 주식회사와 유한회사의 대표이사(§389, 567),
                      유한책임회사의 대표업무집행자(§287의20), 해산후 회사의 대표청산인(§265, 613) 및
                      외국회사의 대표자(§614)에 준용된다.
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>그 외</td>
                  <td style={td}>
                    대표사원이 아닌 사원 또는 대표이사가 아닌 이사나 기타 피용자의 업무와 관련한 불법행위에
                    대하여 <VK>사용자배상책임</VK>(民§756)을 유추적용한다(대판94다29850, §210를 적용하지 않음).
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel} colSpan={2}>공법상능력</td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>
                      ① 인정 : 세법상 <W>납세의무자</W>와 소송법상 <W>소송당사자</W> 능력 인정
                    </div>
                    <div>
                      ② 불인정 : 형법상 일반적인 <W>범죄능력은 인정되지 않는다</W>(대판93도1483). 그러나{" "}
                      <W>벌금형은 부과할 수 있다</W>(§634의3).
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-company-relation" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ===================================================
   상법 소분류 구조
   예) "총칙-1": [{ key: "서론", label: "상법의 의의", frame: "law-intro", frameBox: false }]
=================================================== */


/* ===================================================
   회사편 CH.02 주식회사 - 서론
=================================================== */
function LawStockIntroContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사" title="서론" />

        {/* 1. 자본금의 의의 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 자본금 — 1. 자본금의 의의">
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              ① 구 성 : 자본금은 이 법에서 달리 규정한 경우 외에는 <W>발행주식의 액면총액</W>으로 한다(§451①).
            </div>
            <div>
              ② 의 의 : 회사 <W>채권자</W>를 위하여 회사가 보유하여야 할 <W>책임재산의 최저한도</W>
            </div>
          </div>
        </ContentBox>

        {/* 2. 자본금의 3원칙 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 자본금 — 2. 자본금의 3원칙">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>자본금<br />확정의 원칙</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 의 의 : ㉠ 자본금이 <W>정관</W>에 기재 ＋ ㉡ 그 자본금이 <K>전액 인수</K>
                      <span style={{ ...memo, marginLeft: 6 }}>출자자 확정</span>
                    </div>
                    <div>
                      ② 적 용 : 주식회사의 <VK>설립</VK>에 한하여 <W>적용</W>
                      (<W>신주발행</W>에는 <W>적용되지 않는다</W>).
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>자본금<br />충실의 원칙</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 의 의 : 회사가 자본금에 상당하는 <W>재산을 실질적으로 보유</W>
                    </div>
                    <div>
                      ② 적 용 : 명문의 규정은 없음. 단, 자본금 충실의 원칙이 반영된{" "}
                      <W>다양한 규정들이 존재</W>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>자본금<br />불변의 원칙</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 의 의 : 자본금의 변경에 엄격한 <K>법률적 절차</K>를 요구
                    </div>
                    <div>
                      ② 적 용 : 자본금의 <VK>감소</VK>에 한하여 적용
                      (자본금의 증가는 절차가 느슨하게 적용된다)
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* Ⅱ-1 무액면 주식 의의 */}
        <ContentBox accent={ACCENT} label="Ⅱ. 무액면 주식 — 1. 의의">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 480, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>주식의 기능</th>
                  <th style={th}>액면주식</th>
                  <th style={th}>무액면주식</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 150 }}>자본금의 구성단위</td>
                  <td style={{ ...td, textAlign: "center" }}>○</td>
                  <td style={{ ...td, textAlign: "center" }}>✕</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 150 }}>권리의 단위</td>
                  <td style={{ ...td, textAlign: "center" }}>○</td>
                  <td style={{ ...td, textAlign: "center" }}>○</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* Ⅱ-2 (1) 자본금의 구성 */}
        <ContentBox
          accent={ACCENT}
          label={<>Ⅱ. 무액면 주식 — 2. 관련 규정 (1) 자본금의 구성 <span style={{ color: CRITICAL_COLOR }}>★</span></>}
        >
          <div style={body}>
            <div style={{ marginBottom: 4 }}>
              ① 회사는 <VK>정관</VK>으로 정한 경우에는 주식의 <VK>전부</VK>를 무액면주식으로 발행할 수 있다(§329①본문).
              무액면주식을 발행하는 경우에는 액면주식을 발행할 수 없다(§329①단서). 즉, 액면주식과 무액면주식 중{" "}
              <W>어느 하나 만을</W> 발행할 수 있다.
            </div>
            <div style={{ ...memo, marginBottom: 8 }}>
              ＊ 정관 : 정관에 무액면주식 발행가능 규정이 있는 경우
            </div>
            <div style={{ marginBottom: 4 }}>
              ② 회사는 <VK>정관</VK>으로 정하는 바에 따라 발행된 액면주식을 무액면주식으로 <VK>전환</VK>하거나
              무액면주식을 액면주식으로 전환할 수 있다(§329④). 전환시에는{" "}
              <VK>주식병합 절차를 준용한다</VK>(§329⑤). 주식의 형태를 전환하는 경우에도{" "}
              <VK>자본금은 변경할 수 없다</VK>(§451③).
            </div>
            <div style={memo}>＊ 정관 : 정관에 액면 ⇄ 무액면 전환가능 규정이 있는 경우</div>
            <div style={memo}>＊ 주식병합 절차 : §440 ~ §443</div>
          </div>
        </ContentBox>

        {/* Ⅱ-2 (2) 자본금액 */}
        <ContentBox
          accent={ACCENT}
          label={<>Ⅱ. 무액면 주식 — 2. 관련 규정 (2) 자본금액 <span style={{ color: CRITICAL_COLOR }}>★</span></>}
        >
          <div style={body}>
            <div style={{ marginBottom: 8 }}>
              다음의 절차에 따라 주식 <VK>발행가액의 2분의 1 이상</VK>의 금액을 자본금으로 계상하여야 하며,
              주식 발행가액 중 자본금으로 계상하지 아니하는 금액은 <W>자본준비금</W>으로 계상한다(§451②).
            </div>
            <div style={{ ...memo, marginBottom: 4 }}>＊ 아래 ①②  : 무액면발행시 회사결정방식</div>
            <div style={{ marginBottom: 6 }}>
              ① 설립시 : 주식의 발행가액과 자본금으로 계상할 금액을 <W>정관</W>으로 달리 정하지 아니하면{" "}
              <W>발기인 전원의 동의</W>로 이를 정한다(§291제3호).
            </div>
            <div>
              ② 신주발행시 : <W>정관</W>에 규정이 없는 것은 <W>이사회</W>(또는 주주총회)가 결정한다(§416제2의2호).
            </div>
          </div>
        </ContentBox>

        {/* Ⅱ-2 (3) 주식매수선택권 */}
        <ContentBox accent={ACCENT} label="Ⅱ. 무액면 주식 — 2. 관련 규정 (3) 주식매수선택권 부여시 권면액">
          <div style={body}>
            무액면주식의 경우 <W>자본</W>으로 계상된 금액 중 <W>1주에 해당하는 금액을 권면액</W>으로 보아
            신주발행형 주식매수선택권의 행사가액을 결정한다(§340의2④제1호).
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-stock-intro" accent={ACCENT} />
      </div>
    </div>
  );
}


/* ===================================================
   회사편 CH.02 주식회사 - 주식회사의 설립 - 설립절차의 수행
=================================================== */
function LawIncorpProcedureContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 주식회사의 설립" title="설립절차의 수행" />

        {/* 1. 설립의 유형 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 설립절차의 수행 — 1. 설립의 유형">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>발기설립</td>
                  <td style={td}>
                    <W>발기인</W>이 설립시에 발행하는 주식의 <W>총수를 인수</W>하는 설립방식
                    (§295①, 정관상 발기인이 아닌 자는 설립시 출자 불가)
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>모집설립</td>
                  <td style={td}>
                    <W>발기인</W>이 설립시 발행하는 주식의 <W>일부만을 인수</W>하며 나머지는{" "}
                    <W>주주를 모집</W>(발기인이 아닌 제3자가 주식을 인수하고 출자)하는 설립방식(§301)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2-(1) 발기인 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 설립절차의 수행 — 2. 발기인과 발기인 조합 (1) 발기인">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>결 정</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 형식주의 : 발기인은 실제 설립사무에 종사하였는지와 관계없이{" "}
                      <VK>정관상 기명날인 또는 서명</VK>(§289①)이라는 형식에 따라 결정(통설)
                    </div>
                    <div>
                      ② 자격·수 : 제한 없음(<W>1인 설립</W>이 가능하며, 법인이나{" "}
                      <W>제한능력자</W>도 발기인 가능)
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>권 한</td>
                  <td style={td}>
                    <W>설립준비행위</W>(실체형성절차) ＋ <K>개업준비행위</K>(대판70다1357, 광의說)
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>의 무</td>
                  <td style={td}>
                    <div>
                      각 발기인은 <VK>서면</VK>에 의하여 <VK>주식을 인수</VK>하여야 한다(§293).
                    </div>
                    <div style={memo}>＊ 서면 : 주주청약서 ✕</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2-(2) 발기인조합 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              Ⅰ. 설립절차의 수행 — 2. 발기인과 발기인 조합 (2) 발기인조합{" "}
              <span
                style={{
                  display: "inline-block",
                  background: MNEMONIC_BG,
                  color: "#FFFFFF",
                  borderRadius: 3,
                  padding: "1px 7px",
                  fontSize: 10.5,
                  fontWeight: 700,
                  marginLeft: 2,
                }}
              >
                정 · 주 · 리
              </span>
            </>
          }
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }} colSpan={2}>의 의</td>
                  <td style={td}>
                    2인 이상의 발기인 → <W>발기인 조합구성</W>(<K>민법상 조합</K>에 해당, 대판97다56020)
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }} rowSpan={2}>
                    <Star>의사결정</Star>
                  </td>
                  <td style={{ ...frameTdLabel, width: 70 }}>원 칙</td>
                  <td style={td}>
                    발기인 (인원수의)<VK>과반수</VK>로 한다(민법의 원칙, 民§706).
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 70 }}>예 외</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① <Mn>정</Mn><VK>관의 작성</VK> : 발기인 <VK>전원</VK>의 동의(§289)
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      ② 설립시 <Mn>주</Mn><VK>식발행사항의 결정</VK> : [1] <VK>정관</VK>으로 달리 정하지 않은 경우 →
                      [2] <W>발기인</W> <VK>전원의 동의</VK>로 이를 결정(§291)
                    </div>
                    <div>
                      ③ <VK>발기설립시 </VK><Mn>이</Mn><VK>사와 감사의 선임</VK> : <VK>발기인 총회</VK>에서 발기인은{" "}
                      <VK>의결권의 과반수</VK>로 이사와 감사를 선임한다
                      (의결권은 <VK>인수된 주식 1주당 1개</VK>로 한다, §296①·②,{" "}
                      <VK>모집설립은 창립총회의 결의</VK>로 선임한다).
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 설립시 주식발행 결정사항 */}
        <FrameBox
          accent={ACCENT}
          label={<>※ 설립시 주식발행 결정사항 <span style={{ color: CRITICAL_COLOR }}>★</span></>}
        >
          <div style={body}>
            <div style={{ marginBottom: 6 }}>① 주식의 <K>종류와 수</K></div>
            <div style={{ marginBottom: 6 }}>
              ② <K>액면주식</K>의 경우에 액면 이상의 주식을 발행할 때에는 그 <K>수와 금액</K>
            </div>
            <div>
              ③ <K>무액면주식</K>을 발행하는 경우에는 주식의 <K>발행가액</K>과 주식의 발행가액 중{" "}
              <K>자본금으로 계상하는 금액</K>
            </div>
          </div>
        </FrameBox>

        {/* 3-(1) 설립중의 회사 의의 */}
        <ContentBox accent={ACCENT} label="Ⅰ. 설립절차의 수행 — 3. 설립중의 회사 (1) 의의">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>의 의</td>
                  <td style={td}>
                    실체형성단계에서 발기인이 수행하는 업무집행으로 인해 발생한 권리와 의무가 성립 후 회사로
                    이전하는 과정을 설명하기 위해 도입한 강학상 개념(대판90누2536).
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>법적성질</td>
                  <td style={td}>
                    <VK>권리능력 없는 사단</VK>(대판91누6108)
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 90 }}>
                    <Star>성립시기</Star>
                  </td>
                  <td style={td}>
                    <W>발기인</W>이 1주 이상 <VK>주식을 인수</VK>하는 때(주식인수시說, 대판70다1357)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 3-(2) 법률효과의 귀속과 이전 */}
        <ContentBox
          accent={ACCENT}
          label="Ⅰ. 설립절차의 수행 — 3. 설립중의 회사 (2) 법률효과(권리·의무)의 귀속과 이전"
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 100 }} rowSpan={2}>설립중 회사</td>
                  <td style={{ ...frameTdLabel, width: 70 }}>성립 전</td>
                  <td style={td}>
                    구체적 사정에 따라 <W>발기인 개인 또는 발기인조합에 귀속</W>(대판90누2536).
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 70 }}>성립 후</td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>① 설립관련행위</div>
                    <div style={{ paddingLeft: 12, marginBottom: 3 }}>
                      － 의 의 : 발기인이 ㉠ <W>설립중의 회사의 명의</W>로 ㉡ 그 <W>권한범위 내</W>의 행위를
                      ㉢ <W>설립중의 회사의 기관</W>으로서 한 법률행위
                    </div>
                    <div style={{ paddingLeft: 12, marginBottom: 6 }}>
                      － 귀 속 : <K>설립중 회사</K>에 귀속
                    </div>
                    <div>② 설립무관행위 : 발기인 또는 발기인 조합에 귀속</div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 100 }} colSpan={2}>설립등기 후</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 효 과 : (성립 후)회사가 성립하며 <W>발기인 조합과 설립중의 회사는 소멸</W>
                    </div>
                    <div style={{ marginBottom: 4 }}>② 권리와 의무의 이전(대판93다50215)</div>
                    <div style={{ paddingLeft: 12, marginBottom: 3 }}>
                      － 발기인 또는 발기인조합에 귀속된 권리와 의무 : <K>특별한 이전행위</K> 필요
                    </div>
                    <div style={{ paddingLeft: 12 }}>
                      － 설립중 회사에 귀속된 권리와 의무 : 별도의 이전 절차 없이 <K>포괄적으로 이전</K>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-incorp-procedure" accent={ACCENT} />
      </div>
    </div>
  );
}


function LawArticlesContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const chip = {
    display: "inline-block",
    background: MNEMONIC_BG,
    color: "#FFFFFF",
    borderRadius: 3,
    padding: "1px 7px",
    fontSize: 10.5,
    fontWeight: 700,
    marginLeft: 2,
  };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 주식회사의 설립" title="원시정관(原始定款)" />

        {/* 1. 작성일반 */}
        <ContentBox accent={ACCENT} label="제1. 작성 — 1. 작성일반">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }}>정 관</td>
                  <td style={td}>회사 구성원들 간의 자치법규(실질적 의의의 정관)</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }}>
                    <Star>효력발생</Star>
                  </td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 원 칙 : <VK>공증인의 인증</VK>(§292본문)
                    </div>
                    <div style={{ marginBottom: 4 }}>
                      ② 예 외 : <W>[소]</W><sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>{" "}
                      ＋ <W>발기설립</W>의 경우 각 발기인의 기명날인 또는 서명만으로 효력 발생
                      (§292단서, <VK>공증인의 인증을 생략</VK>)
                    </div>
                    <div style={{ ...memo, marginBottom: 8 }}>
                      ＊1 [소] : 소규모회사 ／ [소] ＋ 발 : 공 → ✕
                    </div>
                    <div>
                      ※ 설립 후 정관변경 : 설립 이후 정관은 <VK>주주총회 특별결의</VK>로 변경하며 이에
                      대해서는 <K>공증인의 인증 없이</K> 결의가 있는 때 정관변경의 효력이 발생한다.
                      이를 ‘변경 정관’이라고 한다.
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }}>기재사항</td>
                  <td style={td}>
                    <div style={{ marginBottom: 6 }}>
                      ① 절대적 기재사항 : 정관에 <W>반드시 기재</W>해야 하며 이를 기재하지 않는 경우
                      정관이 무효가 되어 결과적으로 회사가 설립될 수 없는(설립무효가 되는) 기재사항
                    </div>
                    <div style={{ marginBottom: 4 }}>
                      ② 상대적 기재사항 : 정관에 기재하지 않더라도 정관의 <W>효력</W>에 영향을 주지
                      않지만 이를 <W>기재하지 않으면</W> 이와 관련한 <W>일정한 법률관계</W>가{" "}
                      <W>회사에 귀속되지 않는</W><sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊2</sup>{" "}
                      기재사항
                    </div>
                    <div style={{ ...memo, marginBottom: 8 }}>
                      ＊2 회사에 귀속되지 않는 : 회사에 아무런 권리의무가 발생하지 않는
                    </div>
                    <div>
                      ③ 임의적 기재사항 : 정관에 이를 반드시 기재하지 않아도 되며 강행법규나 주식회사의
                      본질에 반하지 않는 한 그 기재를 허용하고 이로 인한 효력 발생도 인정하는 기재사항
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* ※ 정관 절대적 기재사항 정리 (두문자 순서) */}
        <FrameBox
          accent={ACCENT}
          label={
            <>
              ※ 정관 절대적 기재사항 정리 <span style={chip}>설총공 · 일본수상 · 발목</span>
            </>
          }
        >
          <div style={body}>
            <div>① <Mn>설</Mn>립시 발행하는 주식 <Mn>총</Mn>수</div>
            <div>② <Mn>공</Mn>고의 방법</div>
            <div>③ 액면 <Mn>일</Mn>주의 금액</div>
            <div>④ <Mn>본</Mn>점의 소재지</div>
            <div>⑤ <Mn>수</Mn>권자본(발행주식수한도)</div>
            <div>⑥ <Mn>상</Mn>호</div>
            <div>⑦ <Mn>발</Mn>기인의 성명 등</div>
            <div>⑧ <Mn>목</Mn>적</div>
          </div>
        </FrameBox>

        {/* 2. 정관의 절대적 기재사항 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              제1. 작성 — 2. 정관의 절대적 기재사항{" "}
              <span style={{ color: CRITICAL_COLOR }}>★</span>
            </>
          }
        >
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              ① 상 호 ／ ② 목 적 ／ ③ 본점의 소재지
              <span
                style={{
                  textDecoration: "line-through",
                  textDecorationColor: CRITICAL_COLOR,
                  color: "#8A8F98",
                }}
              >
                (지점소재지)
              </span>{" "}
              ／ ④ 공고의 방법
            </div>
            <div style={{ marginBottom: 6 }}>
              ⑤ <VK>(액면)1주의 금액</VK> ／ ⑥ 회사가 <W>발행할</W> 주식의 총수(수권자본,
              발행예정주식총수)
            </div>
            <div style={{ marginBottom: 12 }}>
              [⑦ <W>설립시</W> 발행하는 주식의 <W>총수</W> ／ ⑧ 발기인의 성명, 주소, 주민등록번호]
            </div>

            <div style={{ borderTop: `1px solid ${divider}`, paddingTop: 12, marginBottom: 6 }}>
              ※ 공고 : 공고(公告)란 관보(官報) 또는 일간신문에 회사의 일정한 사항을 공시(公示)하는
              것을 말한다(§289③본문). 다만, 회사는 그 공고를 <VK>정관</VK>으로 정하는 바에 따라{" "}
              <VK>전자적 방법</VK>으로 할 수 있다(§289③단서). 회사가 전자적 방법으로 공고하려는
              경우에는 회사의 <K>인터넷 홈페이지</K>에 게재하는 방법으로 하여야 하며 해당 인터넷
              홈페이지 주소를 등기하여야 한다(령§6①, ②).
            </div>
            <div>
              ※ 액면 1주의 금액 : 액면가는 <VK>균일</VK>하여야 한다(§329②). 또한 액면주식 1주의
              금액은 <VK>100원 이상</VK>
              <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>으로 하여야 한다(§329③).
            </div>
            <div style={{ ...memo, marginTop: 6 }}>
              ＊1 100원 이상 : 주식분할시에도 그대로 적용
            </div>
          </div>
        </ContentBox>

        {/* 변태설립사항 — 의의 · 종류 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              제2. 변태설립사항 — 1. 의의 (1) 종류 <span style={chip}>현 · 재 · 설 · 특</span>
            </>
          }
        >
          <div style={{ ...body, marginBottom: 12 }}>
            의 의 : 설립에 있어서 <W>자본충실을 위협할</W> 수 있는 사항(§290)
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 660, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={frameTh}>취 지</th>
                  <th style={frameTh}>변태설립사항</th>
                  <th style={frameTh}>
                    <span style={{ color: CRITICAL_COLOR }}>★</span> 검사인조사 갈음
                  </th>
                  <th style={frameTh}>검사인의 조사 생략(§299②)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }} rowSpan={2}>
                    물건가치<br />과다평가위험
                  </td>
                  <td style={{ ...frameTdLabel, width: 100 }}>
                    <Mn>현</Mn>물출자
                  </td>
                  <td style={{ ...td, width: 130 }} rowSpan={2}>
                    <VK>감정인</VK>의 감정
                  </td>
                  <td style={td}>
                    － 자본금의 <W>1/5 이하</W> and <W>5천만원</W> 이하
                    <span style={{ ...memo, marginLeft: 6 }}>(소액)</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 100 }}>
                    <Mn>재</Mn>산인수
                  </td>
                  <td style={td}>
                    － 거래소의 <W>시세있는 유가증권</W>
                    <span style={{ ...memo, marginLeft: 6 }}>([상])</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }} rowSpan={2}>
                    발기인 과다비용<br />지출위험
                  </td>
                  <td style={{ ...frameTdLabel, width: 100 }}>
                    <Mn>설</Mn>립비용
                  </td>
                  <td style={{ ...td, width: 130 }} rowSpan={2}>
                    <VK>공증인</VK>의 조사
                  </td>
                  <td style={{ ...td, textAlign: "center" }} rowSpan={2}>
                    생략 불가
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 100 }}>
                    <Mn>특</Mn>별이익
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 변태설립사항 — 규제 */}
        <ContentBox accent={ACCENT} label="제2. 변태설립사항 — 1. 의의 (2) 규제">
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              ① 상대적 기재사항 : <VK>정관에 기재</VK> → 회사에 <W>효력</W>발생(§290)
            </div>
            <div style={{ marginBottom: 6 }}>
              ② <VK>주식청약서</VK>의 기재 : <W>모집설립</W>시 주식청약서에도 이를 기재하여 공시
            </div>
            <div>
              ③ 검사인의 조사 : <W>법원</W>이 선임한 <VK>검사인의 조사</VK>를 받는 것이 원칙
            </div>
          </div>
        </ContentBox>

        {/* 2. 종류 (1) 현물출자 (2) 재산인수 */}
        <ContentBox accent={ACCENT} label="제2. 변태설립사항 — 2. 종류 (1) 현물출자 · (2) 재산인수">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }} rowSpan={2}>현물출자</td>
                  <td style={{ ...frameTdLabel, width: 96 }}>의 의</td>
                  <td style={td}>
                    금전 이외의 재산적 가치가 있는 것을 출자의 대상(<VK>무형의 재산 포함</VK>)으로
                    하는 것
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }}>정관기재사항</td>
                  <td style={td}>
                    현물출자를 하는 자의 <K>성명</K>과 그 목적인 재산의 종류, 수량, 가격과 이에 대하여
                    부여할 주식의 종류와 수를 <W>정관</W>에 기재(§290제2호)
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }} rowSpan={2}>재산인수</td>
                  <td style={{ ...frameTdLabel, width: 96 }}>의 의</td>
                  <td style={td}>
                    회사의 <VK>성립 전</VK>에 발기인이 일정한 재산을 양수하기로 <VK>계약을 체결</VK>하고{" "}
                    <W>회사 성립후</W>에 그 재산을 <VK>이전</VK>하는 것
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 96 }}>정관기재사항</td>
                  <td style={td}>
                    회사 성립 후에 양수할 것을 약정한 재산의 종류, 수량, 가격과 그 양도인의{" "}
                    <W>성명</W>을 <W>정관</W>에 기재(§290제3호)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 2. 종류 (3) 설립비용 및 발기인의 보수 */}
        <ContentBox accent={ACCENT} label="제2. 변태설립사항 — 2. 종류 (3) 설립비용 및 발기인의 보수">
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              ① 의 의 : <W>설립비용</W>이란 회사의 설립절차에 소요되는 비용(예 발기인의 사무실 임차료,
              주식청약서 인쇄비용 등), <W>발기인의 보수</W>란 발기인이 설립사무를 위해 제공한 노무의
              대가(§290제4호). 정관에 기재하지 않았거나 기재한 가액을 초과하여 지출한 설립비용은
              종국적으로 발기인이 부담해야 한다.
            </div>
            <div>
              ② 개업준비비용 : 개업준비행위에 소요되는{" "}
              <W>개업준비비용은 설립비용에 포함하지 않는다</W>. <W>개업준비를 위한 금전차입</W> 또한
              비용이 아니니 설립비용에 포함되지 않는다(대판64다1940).
            </div>
          </div>
        </ContentBox>

        {/* 2. 종류 (4) 발기인의 특별이익 */}
        <ContentBox accent={ACCENT} label="제2. 변태설립사항 — 2. 종류 (4) 발기인의 특별이익">
          <div style={{ ...body, marginBottom: 6 }}>
            ① 의 의 : <W>회사</W> <K>성립 후</K>에 발기인에게 주어지는 보상. 설립이후에 이를 취득한
            발기인이 타인에게 <K>양도하는 것이 가능</K>
          </div>
          <div style={{ ...body, marginBottom: 12 }}>
            ② 정관기재사항 : 발기인이 받을 특별이익과 이를 받을 자의 <W>성명</W>을 <W>정관</W>에
            기재(§290제1호)
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 80 }}>허 용</td>
                  <td style={td}>
                    <W>신주인수에 대한 우선권</W>, 이익배당이나 잔여재산 분배의 우선권, 납품권, 총판권,
                    회사 내 시설이용에 대한 특혜 등 형태에 제한이 없다.
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 80 }}>불 가</td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>
                      ㉠ <W>자본충실</W>의 원칙 위반 : <W>납입면제</W>, <VK>무상주</VK>의 교부 등
                    </div>
                    <div style={{ marginBottom: 4 }}>
                      ㉡ <W>주주평등</W>의 원칙 위반 : <VK>의결권 특혜</VK> 등
                    </div>
                    <div>
                      ㉢ <W>임원지위의 보장</W> : <VK>이사·감사</VK>의 선임은 주주총회의 권한이다.
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 3. 사후설립 */}
        <ContentBox accent={ACCENT} label="제2. 변태설립사항 — 3. 사후설립(≠ 변태설립사항)">
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              ① 의 의 : 회사가 ㉠ 그 성립 후 <VK>2년 내</VK>에 그 성립 전부터 존재하는 재산으로서
              영업을 위하여 계속하여 사용하여야 할 것을 ㉡ 자본금의 <VK>100분의 5 이상</VK>에 해당하는
              대가로 취득하는 계약을 하는 것(§375전단).
            </div>
            <div>
              ② 규 제 : <VK>주주총회의 특별결의</VK>에 의한 승인을 받도록 하고 있다(§375후단 → §374).
            </div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-articles" accent={ACCENT} />
      </div>
    </div>
  );
}


function LawIncorpStepsContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const th = { ...frameTh, fontSize: 11.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };
  const chip = {
    display: "inline-block",
    background: MNEMONIC_BG,
    color: "#FFFFFF",
    borderRadius: 3,
    padding: "1px 7px",
    fontSize: 10.5,
    fontWeight: 700,
    marginLeft: 2,
  };

  const LINE = "#8A8F98";
  const TXT = "#C7C2B4";
  const svgText = { fontSize: 11, fill: TXT, fontFamily: "sans-serif" };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 주식회사의 설립" title="설립절차 개관" />

        {/* 1. 발기설립 흐름도 */}
        <FrameBox accent={ACCENT} label="※ 설립절차 개관 — 〈발기설립〉">
          <div style={{ overflowX: "auto" }}>
            <svg viewBox="0 0 700 400" width="100%" style={{ minWidth: 660 }}>
              <defs>
                <marker id="ar1" markerWidth="8" markerHeight="8" refX="7" refY="3"
                        orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L7,3 L0,6 z" fill={LINE} />
                </marker>
              </defs>

              {/* 회사 내부 영역 */}
              <rect x="35" y="185" width="645" height="195" fill="none" stroke="#3A4048" strokeWidth="8" />

              {/* 법원 */}
              <path d="M357,30 L448,30 L440,52 L349,52 z" fill="none" stroke={LINE} />
              <text x="398" y="45" textAnchor="middle" {...svgText}>법 원</text>

              {/* 검사인 */}
              <path d="M357,100 L440,100 L432,122 L349,122 z" fill="none" stroke={LINE} />
              <text x="394" y="115" textAnchor="middle" {...svgText}>검사인</text>

              {/* 변태설립사항조사 */}
              <rect x="163" y="100" width="150" height="22" fill="none" stroke={LINE} strokeDasharray="3 3" />
              <text x="238" y="115" textAnchor="middle" {...svgText}>⑩ 변태설립사항조사</text>

              {/* ⑨ 검사인 선임 */}
              <line x1="398" y1="52" x2="398" y2="98" stroke={LINE} markerEnd="url(#ar1)" />
              <text x="408" y="80" {...svgText}>⑨ 검사인 선임</text>

              {/* ⑩ 검사인 → 조사 */}
              <line x1="349" y1="111" x2="317" y2="111" stroke={LINE} strokeDasharray="3 3" markerEnd="url(#ar1)" />

              {/* ⑪ 보고 : 조사 → 법원 */}
              <polyline points="238,100 238,76 356,76 356,54" fill="none" stroke={LINE}
                        strokeDasharray="3 3" markerEnd="url(#ar1)" />
              <text x="248" y="70" {...svgText}>⑪ 보고</text>

              {/* ⑫ 변경처분 : 법원 → 발기인 */}
              <polyline points="349,37 95,37 95,203" fill="none" stroke={LINE}
                        strokeDasharray="3 3" markerEnd="url(#ar1)" />
              <text x="150" y="31" {...svgText}>⑫ 변경처분</text>

              {/* ⑧ 검사인 선임청구 : 이사·감사 → 법원 */}
              <polyline points="612,203 612,41 450,41" fill="none" stroke={LINE} markerEnd="url(#ar1)" />
              <text x="530" y="105" {...svgText}>⑧ 검사인</text>
              <text x="530" y="120" {...svgText}>선임청구</text>
              <text x="530" y="135" style={{ ...svgText, fill: CONNECTOR_COLOR }}>(이사)</text>

              {/* 발기인 */}
              <rect x="60" y="205" width="118" height="26" fill="none" stroke={LINE} />
              <text x="119" y="222" textAnchor="middle" {...svgText}>발기인</text>

              {/* 이사·감사 */}
              <rect x="560" y="205" width="105" height="26" fill="none" stroke={LINE} />
              <text x="612" y="222" textAnchor="middle" {...svgText}>이사·감사</text>

              {/* ⑤ 선임 */}
              <line x1="180" y1="218" x2="556" y2="218" stroke={LINE} markerEnd="url(#ar1)" />
              <text x="368" y="211" textAnchor="middle" {...svgText}>⑤ 선임(발기인총회 결의)</text>

              {/* ⑥ 설립경과조사 */}
              <rect x="398" y="330" width="145" height="22" fill="none" stroke={LINE} strokeDasharray="3 3" />
              <text x="470" y="345" textAnchor="middle" {...svgText}>⑥ 설립경과조사</text>

              {/* 이사·감사 → 설립경과조사 */}
              <polyline points="612,233 612,341 547,341" fill="none" stroke={LINE} markerEnd="url(#ar1)" />

              {/* ⑦ 보고 : 설립경과조사 → 발기인 */}
              <polyline points="470,330 470,258 119,258 119,235" fill="none" stroke={LINE} markerEnd="url(#ar1)" />
              <text x="480" y="300" {...svgText}>⑦ 보고</text>

              {/* ①~④ */}
              <polyline points="80,262 72,262 72,352 80,352" fill="none" stroke={LINE} />
              <text x="86" y="278" {...svgText}>① 정관작성</text>
              <text x="86" y="300" {...svgText}>② 주식발행사항의 결정</text>
              <text x="86" y="322" {...svgText}>③ 주식인수 : 발기인 전액 인수</text>
              <text x="86" y="344" {...svgText}>④ 출자이행</text>
            </svg>
          </div>
        </FrameBox>

        {/* 2. 모집설립 흐름도 */}
        <FrameBox accent={ACCENT} label="※ 설립절차 개관 — 〈모집설립〉">
          <div style={{ overflowX: "auto" }}>
            <svg viewBox="0 0 700 420" width="100%" style={{ minWidth: 660 }}>
              <defs>
                <marker id="ar2" markerWidth="8" markerHeight="8" refX="7" refY="3"
                        orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L7,3 L0,6 z" fill={LINE} />
                </marker>
              </defs>

              <rect x="35" y="195" width="645" height="210" fill="none" stroke="#3A4048" strokeWidth="8" />

              {/* 법원 */}
              <path d="M258,25 L352,25 L344,47 L250,47 z" fill="none" stroke={LINE} />
              <text x="301" y="40" textAnchor="middle" {...svgText}>법 원</text>

              {/* 검사인 */}
              <path d="M258,95 L344,95 L336,117 L250,117 z" fill="none" stroke={LINE} />
              <text x="297" y="110" textAnchor="middle" {...svgText}>검사인</text>

              {/* ⑪ 변태설립사항조사 */}
              <rect x="398" y="95" width="165" height="22" fill="none" stroke={LINE} strokeDasharray="3 3" />
              <text x="480" y="110" textAnchor="middle" {...svgText}>⑪ 변태설립사항조사</text>

              {/* ⑨ 검사인 선임청구 : 발기인 → 법원 */}
              <polyline points="110,213 110,36 248,36" fill="none" stroke={LINE}
                        strokeDasharray="3 3" markerEnd="url(#ar2)" />
              <text x="62" y="118" {...svgText}>⑨ 검사인</text>
              <text x="62" y="133" {...svgText}>선임청구</text>

              {/* ⑩ 검사인 선임 */}
              <line x1="301" y1="47" x2="301" y2="93" stroke={LINE} strokeDasharray="3 3" markerEnd="url(#ar2)" />
              <text x="311" y="75" {...svgText}>⑩ 검사인 선임</text>

              {/* ⑪ 검사인 → 조사 */}
              <line x1="338" y1="106" x2="394" y2="106" stroke={LINE} strokeDasharray="3 3" markerEnd="url(#ar2)" />

              {/* ⑫ 보고 : 조사 → 창립총회 */}
              <line x1="452" y1="117" x2="452" y2="213" stroke={LINE} strokeDasharray="3 3" markerEnd="url(#ar2)" />
              <text x="462" y="165" {...svgText}>⑫ 보고</text>

              {/* ⑬ 변경처분 : 창립총회 → 발기인 */}
              <polyline points="380,215 380,180 155,180 155,213" fill="none" stroke={LINE}
                        strokeDasharray="3 3" markerEnd="url(#ar2)" />
              <text x="228" y="174" {...svgText}>⑬ 변경처분</text>

              {/* 발기인 */}
              <rect x="60" y="215" width="118" height="26" fill="none" stroke={LINE} />
              <text x="119" y="232" textAnchor="middle" {...svgText}>발기인</text>

              {/* 창립총회 */}
              <rect x="330" y="215" width="130" height="26" fill="none" stroke={LINE} />
              <text x="395" y="232" textAnchor="middle" {...svgText}>창립총회</text>

              {/* 이사·감사 */}
              <rect x="565" y="215" width="105" height="26" fill="none" stroke={LINE} />
              <text x="617" y="232" textAnchor="middle" {...svgText}>이사·감사</text>

              {/* ⑤ 소집·서면보고 */}
              <line x1="180" y1="228" x2="326" y2="228" stroke={LINE} markerEnd="url(#ar2)" />
              <text x="253" y="221" textAnchor="middle" {...svgText}>⑤ 소집 · 서면보고</text>

              {/* ⑥ 선임 */}
              <line x1="462" y1="228" x2="561" y2="228" stroke={LINE} markerEnd="url(#ar2)" />
              <text x="511" y="221" textAnchor="middle" {...svgText}>⑥ 선임</text>

              {/* ⑦ 설립경과조사 */}
              <rect x="500" y="350" width="145" height="22" fill="none" stroke={LINE} strokeDasharray="3 3" />
              <text x="572" y="365" textAnchor="middle" {...svgText}>⑦ 설립경과조사</text>

              {/* 이사·감사 → 설립경과조사 */}
              <polyline points="655,243 655,361 649,361" fill="none" stroke={LINE} markerEnd="url(#ar2)" />

              {/* ⑧ 보고 : 설립경과조사 → 창립총회 */}
              <polyline points="572,350 572,278 425,278 425,245" fill="none" stroke={LINE} markerEnd="url(#ar2)" />
              <text x="582" y="315" {...svgText}>⑧ 보고</text>

              {/* ①~④ */}
              <polyline points="80,268 72,268 72,382 80,382" fill="none" stroke={LINE} />
              <text x="86" y="284" {...svgText}>① 정관작성</text>
              <text x="86" y="306" {...svgText}>② 주식발행사항의 결정</text>
              <text x="86" y="328" {...svgText}>③ 주식인수 ─ 발기인(일부인수)</text>
              <text x="169" y="350" {...svgText}>└ (나머지)모집</text>
              <text x="86" y="374" {...svgText}>④ 출자이행</text>
            </svg>
          </div>
        </FrameBox>

        {/* 3. 설립경과조사·보고 */}
        <ContentBox accent={ACCENT} label="제1. 설립절차 개관 — ※ 설립경과조사 · 보고">
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              1. 원 칙 : 이사와 감사는 취임후 지체없이 회사의 <W>설립에 관한 모든 사항</W>이 법령 또는
              정관의 규정에 위반되지 아니하는지의 여부를 <W>조사</W>하여 <W>발기설립은</W>{" "}
              <VK>발기인에게</VK>(<W>모집설립은</W> <VK>창립총회에</VK>) 보고하여야 한다(§298①).
            </div>
            <div style={{ marginBottom: 4 }}>
              2. 배 제 : 이사와 감사 중 <VK>결격사유자</VK>(발기인이었던 자 · 현물출자자 또는{" "}
              회사성립후 양수할 재산의 계약당사자인 자
              <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>)는 조사 · 보고에{" "}
              <VK>참가하지 못한다</VK>(§298②, 313②). 만약 이사와 감사 <VK>전원</VK>이 여기에 해당하는
              때에는 이사는 <VK>공증인</VK>으로 하여금 조사 · 보고를 하게 하여야 한다(§298③, §313②).
            </div>
            <div style={memo}>＊1 회사성립후 양수할 재산의 계약당사자인 자 : 재산인수의 양도인</div>
          </div>
        </ContentBox>

        {/* 4. 변태설립사항의 변경처분 */}
        <ContentBox accent={ACCENT} label="제1. 설립절차 개관 — ※ 변태설립사항의 변경처분">
          <div style={body}>
            <div style={{ marginBottom: 6 }}>
              1. 검사인의 조사 · 보고 : 검사인의 조사보고서는 <VK>법원</VK>(모집설립은{" "}
              <VK>창립총회</VK>)에 제출되고, 검사인은 그 등본을 <W>각 발기인에게 교부</W>한다.
              발기인은 위 조사보고서에 사실과 다른 사항이 있는 경우 이에 대한{" "}
              <W>설명서를 법원에 제출</W>할 수 있다(§299③, ④).
            </div>
            <div style={{ marginBottom: 6 }}>
              2. 통 고 : <W>발기설립시</W> <VK>법원</VK>(모집설립은 <VK>창립총회</VK>)에서 검사인 또는
              공증인의 조사보고서 또는 감정인의 감정결과와 발기인의 설명서를 심사하여{" "}
              <W>변태설립사항을</W> <VK>부당</VK>하다고 인정한 때에는 이를{" "}
              <VK>변경하여 각 발기인에게 통고</VK>할 수 있다(§300①, 314①).
            </div>
            <div style={{ marginBottom: 6 }}>
              3. 회사(발기인 조합)의 조치 : 변경에 <VK>불복하는</VK> 발기인은 그{" "}
              <VK>주식의 인수를 취소</VK>할 수 있다. 이 경우에는 <W>정관을 변경</W>하여 설립에 관한
              절차를 속행할 수 있다(§300②, 313②).
            </div>
            <div style={{ marginBottom: 4 }}>
              4. 회사의 미조치시 : 만약 법원(또는 창립총회)의 통고에 대하여 회사가 아무런 조치를 취하지
              않아 통고가 있은 후 <VK>2주내</VK>에{" "}
              <VK>주식의 인수를 취소한 발기인이 없는</VK> 때에는 <VK>정관</VK>은 통고에 따라서{" "}
              <VK>변경된 것으로 본다</VK>
              <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>(§300③, 313②).
            </div>
            <div style={memo}>＊1 변경된 것으로 본다 : 간주, 의제</div>
          </div>
        </ContentBox>

        {/* 5. 발기설립 vs 모집설립 */}
        <FrameBox
          accent={ACCENT}
          label={
            <>
              〔참고자료〕 발기설립 vs 모집설립 <span style={chip}>빨리 모발!</span>
            </>
          }
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 600, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={th}>구 분</th>
                  <th style={th}><Mn>발</Mn>기설립</th>
                  <th style={th}><Mn>모</Mn>집설립</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 180 }}>원시정관의 변경</td>
                  <td style={{ ...td, textAlign: "center" }}>발기인 전원 동의</td>
                  <td style={{ ...td, textAlign: "center" }}>창립총회 결의</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 180 }}>기관의 선임</td>
                  <td style={{ ...td, textAlign: "center" }}>발기인 의결권의 과반수</td>
                  <td style={{ ...td, textAlign: "center" }}>창립총회 결의</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 180 }}>이사 · 감사의 설립경과보고</td>
                  <td style={{ ...td, textAlign: "center" }}>발기인에 보고</td>
                  <td style={{ ...td, textAlign: "center" }}>창립총회에 보고</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 180 }}>
                    <Star>검사인 선임청구</Star>
                  </td>
                  <td style={{ ...td, textAlign: "center" }}><Mn>이</Mn>사</td>
                  <td style={{ ...td, textAlign: "center" }}><Mn>발</Mn>기인</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 180 }}>검사인의 보고대상</td>
                  <td style={{ ...td, textAlign: "center" }}>법 원</td>
                  <td style={{ ...td, textAlign: "center" }}>창립총회</td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 180 }}>부당한 변태설립 사항의 변경</td>
                  <td style={{ ...td, textAlign: "center" }}>법 원</td>
                  <td style={{ ...td, textAlign: "center" }}>창립총회</td>
                </tr>
              </tbody>
            </table>
          </div>
        </FrameBox>

        <NotesSection storageKey="notes-law-incorp-steps" accent={ACCENT} />
      </div>
    </div>
  );
}


function LawShareSubscriptionContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const body = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
  const td = { ...frameTd, fontSize: 12.5 };
  const memo = { color: CONNECTOR_COLOR, fontSize: 11 };

  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 설립절차" title="주식의 인수" />

        <FrameBox accent={ACCENT} label="※ 주식인수의 구조">
          <div style={{ ...body, textAlign: "center", fontSize: 14 }}>
            인수 ＝ <W>청약</W> ＋ <W>배정</W>
          </div>
        </FrameBox>

        {/* 1. 주식인수의 방법 */}
        <ContentBox accent={ACCENT} label="제2. 주식의 인수 — 1. 주식인수의 방법">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 600, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>발기인</td>
                  <td style={td}>
                    각 발기인은 <W>서면</W>에 의하여 주식을 인수하여야 한다(§293, 모집설립도 동일).
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>
                    모집주주<br />(모집설립)
                  </td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>① 모 집 : 공모(公募)와 사모(私募)를 모두 인정</div>
                    <div style={{ marginBottom: 4 }}>
                      ② 인수방식 : <VK>주식청약서</VK> 2통에 인수할 주식의 종류와 수를 기재하고
                      기명날인 · 서명
                    </div>
                    <div>③ 주식의 배정 : <W>배정자유주의</W>를 적용</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 참고자료 : 주식청약서 기재사항 */}
        <FrameBox accent={ACCENT} label="〔참고자료〕 (설립시)주식청약서의 기재사항(§302②)">
          <div style={body}>
            <div>1. 정관의 인증년월일과 공증인의 성명</div>
            <div>2. 정관의 절대적 기재사항 및 <W>변태설립사항</W></div>
            <div>3. 회사의 존립기간 또는 해산사유를 정한 때에는 그 규정</div>
            <div><W>4. 각 발기인이 인수한 주식의 종류와 수</W></div>
            <div>5. 설립시 주식발행 사항에 관한 결정사항(§291)</div>
            <div>
              6. <VK>주식의 양도</VK>에 관하여 <VK>이사회의 승인</VK>을 얻도록 정한 때에는 그 규정
              <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>
            </div>
            <div>7. 주주에게 배당할 <W>이익으로 주식을 소각</W>할 것을 정한 때에는 그 규정</div>
            <div>8. 일정한 시기까지 창립총회를 종결하지 아니한 때에는 주식의 인수를 취소할 수 있다는 뜻</div>
            <div><W>9. 납입을 맡을 은행</W> 기타 금융기관과 <W>납입장소</W></div>
            <div><W>10. 명의개서대리인</W>을 둔 때에는 그 성명 · 주소 및 영업소</div>
            <div style={{ ...memo, marginTop: 6 }}>＊1 주식의 양도에 이사회 승인을 요하는 규정 : 등기사항</div>
          </div>
        </FrameBox>

        {/* 2. 주식인수의 특수한 형태 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              제2. 주식의 인수 — 2. 주식인수의 특수한 형태{" "}
              <span style={{ color: CRITICAL_COLOR }}>★</span>
            </>
          }
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>공동인수</td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>
                      ① 수인이 공동으로 주식을 인수한 자는 <VK>연대하여 납입</VK>할 책임이
                      있다(§333①).
                    </div>
                    <div style={{ marginBottom: 4 }}>
                      ② 주식이 수인의 공유에 속하는 때에는 공유자는 주주의{" "}
                      <VK>권리를 행사할 자 1인</VK>을 정하여야 한다(§333②).
                    </div>
                    <div style={{ marginBottom: 4 }}>
                      ③ 주주의 권리를 행사할 자가 <VK>없는 때</VK>에는 공유자에 대한{" "}
                      <VK>통지나 최고</VK>는 <VK>그 1인</VK>
                      <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>에 대하여 하면
                      된다(§333③).
                    </div>
                    <div style={memo}>＊1 그 1인 : 아무나 1인</div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>
                    타인명의<br />주식인수
                  </td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>
                      ① 명의도용 : <W>가설인</W>
                      <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊1</sup>의 명의로 주식을
                      인수하거나 <W>타인의</W> <VK>승낙없이</VK> 그 명의로 주식을 인수한 자
                      <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊2</sup>는{" "}
                      <VK>주식인수인으로서의 책임</VK>
                      <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊3</sup>이 있다(§332①).
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      ② 명의차용 : <W>타인의</W> <VK>승낙을 얻어</VK> 그 명의로 주식을 인수한 자
                      <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊4</sup>는 그{" "}
                      <VK>타인과 연대</VK>하여 <VK>납입할 책임</VK>
                      <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊5</sup>이 있다(§332②,
                      일정한 형사책임도 있다. §634).
                    </div>
                    <div style={memo}>＊1 가설인 : 가상의 인물</div>
                    <div style={memo}>＊2 그 명의로 주식을 인수한 자 : 실제 주식인수인</div>
                    <div style={memo}>＊3 주식인수인으로서의 책임 : 회사에 대한 납입의무(납입채무)</div>
                    <div style={memo}>＊4 그 명의로 주식을 인수한 자 : 명의차용자</div>
                    <div style={memo}>＊5 타인과 연대하여 납입할 책임 : 명의대여자와 연대</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        {/* 3. 주식인수의 무효·취소 주장의 제한 */}
        <ContentBox
          accent={ACCENT}
          label={
            <>
              제2. 주식의 인수 — 3. 주식인수의 무효 · 취소 주장의 제한{" "}
              <span style={{ color: CRITICAL_COLOR }}>★</span>
            </>
          }
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 130 }}>
                    진의 아닌<br />의사표시
                  </td>
                  <td style={td}>
                    진의 아닌 의사표시로 한 주식의 청약은 발기인이 (이를 몰랐던 경우는 물론){" "}
                    <VK>알았거나 알 수 있었다</VK> 하더라도 <VK>유효</VK>한 청약이 된다(§302③).
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 130 }}>
                    사기 · 강박 · 착오<br />주식청약서의 하자
                  </td>
                  <td style={td}>
                    <div style={{ marginBottom: 4 }}>① 원 칙 : 무효나 취소 주장 가능</div>
                    <div style={{ marginBottom: 4 }}>
                      ② 예 외 : 다음의 경우에는 그 <W>무효나 취소를 주장하지 못한다</W>(§320①, ②).
                    </div>
                    <div style={{ marginBottom: 4, paddingLeft: 14 }}>
                      1. <VK>회사 성립후</VK>(설립등기후)
                    </div>
                    <div style={{ paddingLeft: 14 }}>
                      2. 회사 성립전 <W>창립총회에 출석</W>하여 그 <VK>권리를 행사</VK>한 경우
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-share-subscription" accent={ACCENT} />
      </div>
    </div>
  );
}


/* ===================================================
   회사편 CH.02 (2026-12-07 추가) — 교재 p.20 제3 ~ p.37 4번 전
   원본 표시 : 분홍 형광펜 = Pk / 하늘 형광펜 = Bl / 빨간 밑줄 = Ru / 파란 펜 밑줄 = Bu
=================================================== */
const Pk = ({ children }) => <Hl c={HL_PINK}>{children}</Hl>;
const Bl = ({ children }) => <Hl c={HL_BLUE}>{children}</Hl>;
const Ru = ({ children }) => <U c={UL_RED}>{children}</U>;
const Bu = ({ children }) => <U c={UL_BLUE}>{children}</U>;
const LMEMO = { color: CONNECTOR_COLOR, fontSize: 11 };
const fnS = (n) => <sup style={{ color: CONNECTOR_COLOR, fontSize: 9 }}>＊{n}</sup>;
const LBODY = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.9 };
const LTD = { ...frameTd, fontSize: 12.5 };
const LTH = { ...frameTh, fontSize: 11.5 };
const RS = <span style={{ color: CRITICAL_COLOR }}>★</span>;
const strike = { textDecoration: "line-through", textDecorationColor: CRITICAL_COLOR };
/* 2열 표 : rows = [[라벨, 내용], ...] */
function LT({ rows, lw = 110, minW = 600 }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", minWidth: minW, borderCollapse: "collapse" }}>
        <tbody>
          {rows.map(([l, c], i) => (
            <tr key={i}>
              <td style={{ ...frameTdLabel, width: lw }}>{l}</td>
              <td style={LTD}>{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
const L1 = ({ children, mb = 4, pl = 0 }) => <div style={{ marginBottom: mb, paddingLeft: pl }}>{children}</div>;

/* ---------- 설립절차 — 출자의 이행(납입) ---------- */
function LawPaymentContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 설립절차" title="출자의 이행(납입)" />

        <ContentBox accent={ACCENT} label="제3. 출자의 이행 — 1. 출자의 내용 (1) 금전출자 ① 원칙">
          <div style={{ ...LBODY, marginBottom: 8 }}>① 원 칙 : 납입기일에 전액 · 일시 · 현실납입</div>
          <LT
            rows={[
              ["발기인", <>발기인은 각 주식에 대하여 인수가액의 전액을 납입하여야 한다(§295①).</>],
              [
                "모집주주",
                <>
                  발기인은 주식인수인에 대하여 각 주식에 대한 인수가액의 <Bl>전액을 납입시켜야</Bl> 한다(§305①).
                  <div style={LMEMO}>· 신주발행 : 이사</div>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 출자의 내용 (1) 금전출자 ② 납입금 보관자">
          <LT
            rows={[
              [
                <Star>지 정</Star>,
                <>
                  <L1>
                    ㉠ 지 정 : 발기인은 납입을 맡을 은행 기타 금융기관(<Pk>납입금 보관자</Pk>)과 <Pk>납입장소</Pk>를 지정하여야
                    한다(§295①후단).
                  </L1>
                  <L1 mb={0}>㉡ 공 시 : 모집설립의 경우 발기인이 정한 납입금보관자와 납입장소는 주식청약서에 기재된다(§302②제9호).</L1>
                </>,
              ],
              [
                "변 경",
                <>
                  납입금 보관자 또는 납입장소를 <Pk>변경</Pk>할 때에는 <Pk>법원의 허가</Pk>를 얻어야 한다(§306).
                </>,
              ],
              [
                "의 무",
                <>
                  <L1>
                    ㉠ 원 칙 : 납입금을 보관한 금융기관은 발기인 또는 이사의 청구를 받으면 그 보관금액에 관하여 증명서(
                    <Pk>납입증명서</Pk>)를 발급하여야 한다(§318①).
                  </L1>
                  <Star>
                    ㉡ 예 외 : 자본금 10억원 미만의 회사([<Pk>소</Pk>])를 <Pk>발</Pk>기설립하는 경우 납입증명서를 은행이나 그 밖의
                    금융기관의 <Pk>잔고증명서</Pk>로 대체할 수 있다(§318③).
                  </Star>
                  <div style={LMEMO}>· [소] + 발 : 납 → 잔</div>
                </>,
              ],
              [
                <Star>책 임</Star>,
                <>
                  은행이나 그 밖의 금융기관은 <Pk>증명한 보관금액</Pk>에 대하여는 납입이 부실하거나 그 금액의 반환에 제한이 있다는 것을
                  이유로 <Pk>회사에 대항하지 못한다</Pk>
                  {fnS(1)}(§318②).
                  <div style={LMEMO}>＊1 회사에 대항하지 못한다 : 회사의 지급청구를 거절불가</div>
                </>,
              ],
            ]}
          />
          <div style={{ ...LBODY, marginTop: 10 }}>
            ※ 규정의 준용 : 납입금보관자의 지정과 변경(§306)과 납입금보관자의 의무와 책임에 관한 규정(§318)은 설립 이후의 신주발행(§425)과
            신주인수권부사채의 신주인수권 행사에 따른 신주발행(§516의9④)에도 준용된다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 출자의 내용 (2) 현물출자">
          <div style={LBODY}>
            현물출자의 상대방은 납입기일에 지체 없이 출자의 목적인 <Pk>재산을 인도</Pk>하고 등기 · 등록 기타 권리의 설정 또는 이전을 요할
            경우에는 이에 관한 <Pk>서류를 완비하여 교부</Pk>하여야 한다(§295②, 305③).
          </div>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              2. 납입의 지체 — ① 모집주주의 금전출자(실권절차) {RS}
            </>
          }
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 620, borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>
                    실권절차의
                    <br />
                    최 고<div style={LMEMO}>통지 ⊃ 최고</div>
                  </td>
                  <td style={LTD}>
                    <L1>
                      ㉠ 통지(최고) : 주식인수인이 납입기일까지 납입을 하지 아니한 때에는 발기인은 <Pk>일정한 기일</Pk>
                      {fnS(1)}을 정하여 그 기일의 2주간전에 그 주식인수인에게 일정한 사항을 통지하여야 한다(§307①).
                    </L1>
                    <L1>
                      ㉡ 통지내용 : 그 기일내에 납입을 하지 아니하면 그 <Pk>권리를 잃는다</Pk>
                      {fnS(2)}는 뜻 <span style={LMEMO}>( = 실권)</span>
                    </L1>
                    <L1 mb={6}>
                      ㉢ 통지 주소와 효력발생시기 : 주식인수인 또는 주식청약인에 대한 통지나 최고는 주식인수증 또는{" "}
                      <Bl>주식청약서에 기재한 주소</Bl> 또는 그자로부터 <Bl>회사에 통지한 주소로 하면 된다</Bl>
                      {fnS(3)}. 이 경우 통지 또는 최고는 보통 그 <Bl>도달할 시기에 도달한 것으로 본다</Bl>
                      {fnS(4)}(§304).
                    </L1>
                    <div style={LMEMO}>＊1 일정한 기일 : One more chance</div>
                    <div style={LMEMO}>＊2 권리를 잃는다 : 주식인수인 지위를 상실</div>
                    <div style={LMEMO}>＊3 하면 된다 : 해당 주소로 통지했다면 미도달에 따른 불이익은 주식인수인이 부담</div>
                    <div style={LMEMO}>＊4 도달할 시기 : 통상 도달기간을 고려하여 결정 / 본다 : 간주</div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...frameTdLabel, width: 110 }}>
                    실권절차
                    <br />
                    후속조치
                  </td>
                  <td style={LTD}>
                    <L1>
                      ㉠ 이행시 : 통지를 받은 주식인수인이 그 기일내에 이행을 하면 주식인수인의 지위를 잃지 않는다. 그러나 해당 주식인수인은
                      회사에 대한 <Pk>손해배상책임</Pk>을 부담한다(§307③).
                    </L1>
                    <L1>㉡ 미이행시 : 통지를 받은 주식인수인이 기일 내에 이행을 하지 아니한 때</L1>
                    <L1 pl={14}>
                      i. 실 권 : 주식인수인은 그 <Pk>권리를 잃는다</Pk>
                      {fnS(5)}.
                    </L1>
                    <L1 pl={14}>
                      ii. 재모집가능 : 발기인은 다시 그 주식에 대한 주주를 모집할 수 있다{fnS(6)}(§307②).
                    </L1>
                    <L1 pl={14} mb={6}>
                      iii. 손해배상책임 : 실권의 경우에도 해당 실권 주식인수인은 회사에 대한 <Pk>손해배상책임을</Pk> 부담한다(§307③).
                    </L1>
                    <div style={LMEMO}>＊5 권리를 잃는다 : 주식인수계약 해제</div>
                    <div style={LMEMO}>＊6 모집할 수 있다 : 발기인이 인수하는 것도 가능</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 납입의 지체 — ② 모집주주의 현물출자 · ③ 발기인의 출자">
          <div style={LBODY}>
            <L1>
              ② 모집주주의 현물출자 : 대체성이 없으며 설립에 필수적인 현물출자의 경우 실권시킬 수 없고 강제집행 또는 설립을 포기하여야
              한다.(예 광산회사의 광산 현물출자 미이행)
            </L1>
            <L1 mb={0}>
              ③ 발기인의 출자 : 발기인에 대해서는 <Pk>상법상 실권절차(§307)를 적용하지 않는다.</Pk>
            </L1>
          </div>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              3. 가장납입(假裝納入, 견금) {RS}
            </>
          }
        >
          <LT
            lw={120}
            rows={[
              [
                "의 의",
                <>
                  제3자로 부터의 일시차입금을 가지고서 납입은행에 납입을 하여 주금납입의 외형을 갖추고 설립절차를 마친 다음 납입금을
                  인출하여 제3자에게 변제하는 형태의 가장납입.
                </>,
              ],
              [
                "납입의 효력",
                <>
                  견금에 의한 가장납입은 <Pk>납입이 유효</Pk>하다(대판97다20649, 현실납입).
                </>,
              ],
              [
                "임원의 책임",
                <>
                  발기인, 이사, 감사 등 임원에 대하여 상법상 <Pk>납입가장죄</Pk>를 적용(§628). <Pk>업무상 횡령죄는 묻지 않는다</Pk>
                  (대판2003도7645全合). 회사 및 제3자에 대한 <Pk>손해배상책임도</Pk> 부담한다.
                </>,
              ],
              [
                <>
                  가장납입
                  <br />
                  주주의 책임
                </>,
                <>
                  견금에 의한 가장납입은 회사가 일시 차입금을 가지고 주주들의 납입채무를 <Pk>체당</Pk>한 것과 같이 본다. 따라서 납입의
                  절차가 완료된 후에 회사는 주주에 대하여 체당 납입한 인수가액 상당액의 <Pk>상환을 청구</Pk>할 수 있다(대판84다카1823).
                  주주가 상당한 기간 동안 이를 이행하지 않은 경우에도 주주의 지위를 상실하지는 않는다(대판97다20649).
                </>,
              ],
            ]}
          />
          <div style={{ ...LBODY, marginTop: 10 }}>
            <L1>
              ※ <span style={strike}>통모가장납입</span> : 납입은행과 통모하여 허위의 납입증명서를 발급받는 방식. 상법상 납입은행의
              책임(<span style={strike}>§318②</span>)이 있기 때문에 현실에서는 이를 볼 수 없다.
            </L1>
            <L1 mb={0}>
              ※ 회사가 설립등기 직후 납입금을 인출하였다 하더라도 그 인출금을 주식납입금 상당의 회사 자산을 양수하는 대금으로 사용한
              경우에는 이를 가장납입으로 볼 수 없다(대판2005도5418, 납입자본의 정상적인 사용이기 때문이다).
            </L1>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="〔참고자료〕 주식 인수 · 납입의 하자 정리">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 600, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={LTH}>구 분</th>
                  <th style={LTH}>효 력</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["무능력자의 청약", "민법의 원칙 적용(무효 또는 취소가능)"],
                  ["비진의 표시", "발기인이 이를 알았거나 알 수 있었다 하더라도 유효"],
                  [
                    "사기 · 강박 · 착오에 의한 청약",
                    <>
                      <div>− 원 칙 : 취소가능</div>
                      <div>− 예 외 : 회사성립후 또는 창립총회에 출석하여 권리를 행사한 경우 취소불가</div>
                    </>,
                  ],
                  [
                    "주식청약서의 하자",
                    <>
                      <div>− 원 칙 : 무 효</div>
                      <div>− 예 외 : 회사성립후 또는 창립총회에 출석하여 권리를 행사한 경우 무효불가</div>
                    </>,
                  ],
                  [
                    "금전출자자의 납입해태",
                    <>
                      <div>− 모집주주 : 실권절차 또는 강제집행</div>
                      <div>− 발기인 : 실권절차를 적용하지 않음</div>
                    </>,
                  ],
                  [
                    "가장납입(견금)",
                    <>
                      <div>− 납입유효(판례, 납입의 하자가 아님)</div>
                      <div>− 임원의 납입가장죄 및 손해배상책임 발생</div>
                      <div>− 주주의 체당금반환의무 발생</div>
                    </>,
                  ],
                ].map(([l, c], i) => (
                  <tr key={i}>
                    <td style={{ ...frameTdLabel, width: 190 }}>{l}</td>
                    <td style={LTD}>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-payment" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 설립절차 — 기타절차 ---------- */
function LawIncorpOtherContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const c = { ...LTD, textAlign: "center" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 설립절차" title="기타절차" />

        <ContentBox accent={ACCENT} label="제4. 기타 절차 — 1. 창립총회">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={LTH}>구 분</th>
                  <th style={LTH}>창립총회</th>
                  <th style={LTH}>주주총회</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 120 }}>의결대상</td>
                  <td style={c}>설립중의 회사</td>
                  <td style={c}>성립후 회사</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>구 성</td>
                  <td style={c}>주식인수인</td>
                  <td style={c}>주주</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>소집권자</td>
                  <td style={c}>
                    <Pk>발기인</Pk>
                  </td>
                  <td style={c}>이사회, 소수주주, 감사, 법원</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>소집시기</td>
                  <td style={c}>설립시 납입 · 현물출자 이행 후</td>
                  <td style={c}>정기총회 / 임시총회</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    <Star>결의방법</Star>
                  </td>
                  <td style={c}>
                    인수된 주식 총수의 2/4↑(과반수)
                    <br />+<br />
                    출석한 주식인수인 의결권의 2/3↑
                  </td>
                  <td style={LTD}>
                    <div>− 보통결의 : 1/4↑ + 2/4↑(과반수)</div>
                    <div>− 특별결의 : 1/3↑ + 2/3↑</div>
                    <div>− 특수결의 : 만장일치</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>의결권 행사방식</td>
                  <td style={c}>
                    대/<span style={{ textDecoration: "line-through" }}>서/전</span>/불/공
                  </td>
                  <td style={c}>대/서/전/불/공</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    <Star>권 한</Star>
                  </td>
                  <td style={LTD}>
                    <div>− 제한이 없음(설립폐지 결의도 가능)</div>
                    <div>
                      − 소집통지서 상에 <Pk>기재하지 아니한 목적사항</Pk>에 대해서도 <Pk>결의 가능</Pk>
                    </div>
                  </td>
                  <td style={LTD}>
                    <div>− 법령 · 정관에 정한 사항(한정적)</div>
                    <div>− 소집통지서 상에 기재하지 아니한 목적사항 결의시 결의 취소사유</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    <Star>무의결권주식</Star>
                    <div style={LMEMO}>무의결권주식 : 종 · 자 · 상</div>
                  </td>
                  <td style={c}>
                    <Pk>의결권 행사 가능</Pk>
                  </td>
                  <td style={c}>의결권이 없음(원칙)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 설립등기 — (1) 등기시기">
          <div style={LBODY}>
            <L1>
              ① 설립등기 : 실체형성절차(또는 변태설립사항에 대한 법원이나 창립총회의 변경절차)가 종결한 날로부터 <Bl>2주간 내</Bl>에
              대표이사가 <Bl>본점소재지 등기소</Bl>에 등기한다(§317①).
            </L1>
            <L1 mb={6}>
              ② 등기기간의 기산점 : 회사편의 규정에 의하여 등기할 사항{fnS(1)}으로서 관청의 허가 또는 인가를 요하는 것에 관하여는 그 서류가
              도달한 날로부터 등기기간을 기산한다(§177).
            </L1>
            <div style={{ ...LMEMO, marginBottom: 10 }}>＊1 등기할 사항 : 설립등기 포함 모든 등기사항</div>
            <div>※ 그 밖의 등기</div>
            <L1 pl={14}>
              1. 변경등기 : 설립 이후 등기한 사항에 변경이 있는 때에는 본점의 소재지에서는 2주일 내 변경등기를 하여야 한다(§183).
            </L1>
            <L1 pl={14}>
              2. 지점설치등기 : 회사가 지점을 설치한 경우에는 본점의 소재지에서 2주일 내에 그 지점의 소재지와 설치 연월일을 등기하여야
              한다(§181).
            </L1>
            <L1 pl={14} mb={0}>
              3. 본점 또는 지점 이전등기 : 본점 이전 시에는 2주일 내 종전 소재지 또는 새 소재지에서 새 소재지와 이전 연월일 등기를 하여야
              한다(§182①). 지점을 이전하는 경우에는 본점의 소재지에서 2주일 내 새 소재지와 이전 연월일 등기를 하여야 한다(§182②).
            </L1>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 설립등기 — (2) 등기사항">
          <div style={LBODY}>
            <L1 mb={10}>
              주식회사의 등기사항은 다음과 같다. 대부분 설립등기 규정(§317②)에 열거되어있고 일부 사항을 별도로 규정하고 있다.
            </L1>
            <div style={{ fontWeight: 700, color: "#EDE7D9" }}>1. 정관의 절대적 기재사항</div>
            <L1 pl={14}>① 상호 / ② 목적 / ③ 본점의 소재지 / ④ 공고의 방법</L1>
            <L1 pl={14}>⑤ 액면 1주의 금액 / ⑥ 회사가 발행할 주식의 총수(수권자본)</L1>
            <L1 pl={14} mb={10}>
              <span style={{ textDecoration: "line-through" }}>⑦ 설립시 발행하는 주식의 총수 / ⑧ 발기인의 성명 · 주소 · 주민등록번호</span>
            </L1>
            <div style={{ fontWeight: 700, color: "#EDE7D9" }}>
              2. 주주의 이해관계가 있는 사항 <span style={LMEMO}>전/종/소/양/발/명/특/선</span>
            </div>
            <L1 pl={14} mb={4}>
              <Mn>발</Mn>행주식총수{fnS(1)} / 각 <Mn>종</Mn>류의 주식의 내용과 수 / <Mn>명</Mn>의개서대리인의 상호 및 본점소재지 / 주식
              <Mn>양</Mn>도에 관하여 이사회의 승인을 얻도록 한 때에는 그 규정 / 이익<Mn>소</Mn>각에 관한 사항 / <Mn>전</Mn>환주식에 관한
              사항 / 주식매수<Mn>선</Mn>택권에 관한 사항 / <Mn>특</Mn>수 사채{fnS(2)}(§514의2, 516의8)
            </L1>
            <div style={{ ...LMEMO, paddingLeft: 14 }}>＊1 발행주식총수 : 현재 발행된 주식수</div>
            <div style={{ ...LMEMO, paddingLeft: 14, marginBottom: 10 }}>＊2 특수 사채 : 일반사채는 미등기</div>
            <div style={{ fontWeight: 700, color: "#EDE7D9" }}>3. 채권자의 이해관계가 있는 사항</div>
            <L1 pl={14} mb={4}>
              자본금의 액 / 액면미달발행 미상각액{fnS(3)}(§426)
            </L1>
            <div style={{ ...LMEMO, paddingLeft: 14, marginBottom: 10 }}>＊3 미상각액 : 주식할인발행차금</div>
            <div style={{ fontWeight: 700, color: "#EDE7D9" }}>4. 임원에 관한 사항</div>
            <L1 pl={14} mb={10}>
              이사, 감사, 집행임원, 감사위원회 위원 / 대표이사, 공동대표이사, 공동대표집행임원 / 직무대행자(§407③) / 일시이사(§386②) /
              청산인(§542① → §253)
            </L1>
            <div style={{ fontWeight: 700, color: "#EDE7D9" }}>5. 구조조정에 관한 사항</div>
            <L1 pl={14} mb={10}>
              <Bl>회사의 존립기간 또는 해산사유</Bl>를 정한 경우 그 내용 / 합병, 분할 · 분할합병, 주식교환 · 주식이전(§528, 530의11,
              360의20) / 해산(§521의2 → §228) / 청산종결(§542① → §264)
            </L1>
            <div style={{ fontWeight: 700, color: "#EDE7D9" }}>6. 기 타</div>
            <L1 pl={14} mb={0}>
              <Bl>지점</Bl>소재지 / 전자적 공고의 경우 회사의 인터넷 홈페이지 주소(령§6②)
            </L1>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-incorp-other" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 설립에 관한 책임 ---------- */
function LawIncorpLiabilityContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 주식회사의 설립" title={<>Ⅳ. 설립에 관한 책임 {RS}</>} />

        <ContentBox accent={ACCENT} label="제1. 회사 성립시의 책임 — 1. 자본충실책임(§321)">
          <LT
            rows={[
              [
                "인수담보책임",
                <>
                  <L1>
                    ① 요 건 : 회사설립시에 발행한 주식으로서 <Pk>회사성립후</Pk>에 아직 <Pk>인수되지 아니한 주식</Pk>이 있거나{" "}
                    <Pk>주식인수의 청약이 취소</Pk>된 때(<Bl>인수× / 납입×</Bl>)
                  </L1>
                  <L1>
                    ② 책 임 : <Pk>발기인이</Pk> 이를 <Pk>공동으로 인수</Pk>한 것으로 <Pk>본다</Pk>.
                  </L1>
                  <L1 mb={4}>
                    ③ 효 과 : 발기인은 공동인수인{fnS(1)}으로서 <Pk>연대하여 납입</Pk>책임을 부담하고, 이후 인수인으로서 납입을 한{" "}
                    <Pk>발기인이 주주</Pk>가 된다.
                  </L1>
                  <div style={LMEMO}>＊1 공동인수인 : §333①</div>
                </>,
              ],
              [
                "납입담보책임",
                <>
                  <L1>
                    ① 요 건 : <Pk>회사성립후 납입을 완료하지 아니한 주식</Pk>이 있는 때(<Bl>인수○ / 납입×</Bl>)
                  </L1>
                  <L1>
                    ② 책 임 : <Pk>발기인</Pk>은 <Pk>연대하여 그 납입</Pk>을 하여야 한다.
                  </L1>
                  <L1 mb={0}>
                    ③ 효 과 : 발기인이 아닌 <Pk>주식인수인이 주주</Pk>가 된다. 이후 발기인은 주식인수인에 대하여 상환을 청구할 수 있다.
                  </L1>
                </>,
              ],
              [
                "기 타",
                <>
                  <L1>
                    − 책임의 성격 : <Pk>무과실</Pk> · 법정책임{fnS(2)}
                  </L1>
                  <L1>
                    − 손해배상책임 : 자본충실책임과 별도로 발기인은 <Pk>손해배상책임 부담 가능</Pk>
                  </L1>
                  <L1>
                    − 책임의 면책 : 총주주의 동의로도 <Pk>면책할 수 없다</Pk>(통설, §400미적용).
                  </L1>
                  <L1 mb={4}>
                    − 책임의 추궁 : 자본충실책임은 <Pk>대표소송</Pk>의 대상이 된다. <span style={LMEMO}>(또는 다중대표소송)</span>
                  </L1>
                  <div style={LMEMO}>＊2 법정책임 : 상법상 고유책임</div>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="제1. 회사 성립시의 책임 — 2. 손해배상책임(§322 ~ 325)">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 660, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={LTH}>가해자</th>
                  <th style={LTH}>피해자</th>
                  <th style={LTH}>내 용</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 80 }} rowSpan={2}>
                    발기인
                  </td>
                  <td style={{ ...frameTdLabel, width: 80 }}>회 사</td>
                  <td style={LTD}>
                    <L1>
                      ① 요 건 : 발기인이 회사의 설립에 관하여 그 <Pk>임무를 해태</Pk>
                      {fnS(1)}한 때
                    </L1>
                    <L1 mb={4}>② 책 임 : 회사에 대하여 연대하여 손해를 배상할 책임이 있다(§322①).</L1>
                    <div style={LMEMO}>＊1 임무를 해태 : 경과실 포함 과실有</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>제3자</td>
                  <td style={LTD}>
                    <L1>
                      ① 요 건 : 발기인이 <Pk>악의 또는 중대한 과실</Pk>
                      {fnS(2)}로 인하여 그 임무를 해태한 때
                    </L1>
                    <L1 mb={4}>② 책 임 : 제3자에 대하여 연대하여 손해를 배상할 책임이 있다(§322②).</L1>
                    <div style={LMEMO}>＊2 악의 또는 중대한 과실 : 경과실 배제</div>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>이사 · 감사</td>
                  <td style={frameTdLabel}>
                    회사 및
                    <br />
                    제3자
                  </td>
                  <td style={LTD}>
                    <L1>
                      ① 요 건 : 이사 또는 감사가 설립경과조사 · 보고 <Pk>임무를 해태</Pk>한 때
                    </L1>
                    <L1>
                      ② 책 임 : <Pk>회사 또는 제3자</Pk>에 대하여 연대하여 손해를 배상할 책임을 진다.
                    </L1>
                    <L1 pl={14}>
                      ※ 제3자에 대한 책임 : 발기인의 책임과의 균형을 위하여 악의 또는 중대한 과실이 있는 경우에 한한다(통설). 설립 이후의 이사와
                      감사의 제3자에 대한 책임은 중과실 책임으로 되어있다.
                    </L1>
                    <L1 mb={0}>
                      ③ 발기인과의 연대책임 : 발기인도 책임을 질 때에는 그 이사, 감사와 발기인은 연대하여 손해를 배상할 책임이 있다(§323).
                    </L1>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>검사인</td>
                  <td style={frameTdLabel}>
                    회사 및
                    <br />
                    제3자
                  </td>
                  <td style={LTD}>
                    <L1>
                      ① 요 건 : 법원이 선임한 검사인이 <Pk>악의 또는 중대한 과실</Pk>로 인하여 그 임무를 해태한 때
                    </L1>
                    <L1 mb={0}>② 책 임 : 회사 또는 제3자에 대하여 손해를 배상할 책임이 있다(§325).</L1>
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    기 타
                    <br />
                    (§324)
                  </td>
                  <td style={LTD} colSpan={2}>
                    <L1>
                      − 책임의 면책 : <Pk>회사에 대한 손해배상책임</Pk>에 한하여 내부적 <Pk>면책이 가능</Pk>(§400준용)
                    </L1>
                    <L1 mb={0}>
                      − 책임의 추궁 : 회사에 대한 손해배상책임만이 <Pk>대표소송</Pk>의 대상(§403~406의2 준용){" "}
                      <span style={LMEMO}>(또는 다중대표소송)</span>
                    </L1>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2. 그 밖의 책임 — 1. 회사 불성립시의 책임">
          <LT
            rows={[
              ["회사의 불성립", "그 사유를 불문하고 회사가 설립등기에 이르지 못한 모든 경우"],
              [
                "책임 범위",
                <>
                  <L1>
                    ① 발기인은 그 <Pk>설립에 관한 행위에</Pk> 대하여 연대하여 책임을 진다(§326①).
                  </L1>
                  <L1>
                    ② 회사의 <Pk>설립에 관하여 지급한 비용</Pk>은 발기인이 부담한다(§326②).
                  </L1>
                  <L1>
                    ③ 모집주주에 대한 <Pk>납입금의 반환</Pk>도 책임진다.
                  </L1>
                  <L1 mb={0}>
                    ④ 별도의 <Pk>손해배상책임</Pk>도 부담할 수 있다.
                  </L1>
                </>,
              ],
              [
                "책임의 성격",
                <>
                  <Pk>무과실</Pk> · 법정책임
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2. 그 밖의 책임 — 2. 유사발기인의 책임">
          <LT
            rows={[
              [
                "의 의",
                <>
                  발기인이 아님에도 주식청약서 기타 주식모집에 관한 서면에 성명과 회사의 설립에 찬조하는 뜻을 <Pk>기재할 것을 승낙</Pk>한
                  자(§327전단)
                </>,
              ],
              [
                "책 임",
                <>
                  유사발기인은 <Pk>발기인과 동일한 책임</Pk>이 있다(§327후단).
                </>,
              ],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-law-incorp-liability" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 회사설립의 하자 ---------- */
function LawIncorpDefectContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const c = { ...LTD, textAlign: "center" };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 주식회사의 설립" title="Ⅴ. 회사설립의 하자" />

        <ContentBox accent={ACCENT} label="〔참고자료〕 민사소송 기본용어 — 1. 소송의 개시">
          <LT
            rows={[
              [
                "소송의 당사자",
                <>
                  <L1 mb={4}>
                    어떠한 판결을 구할 법률상 자격{fnS(1)}이 있는 자에게 소를 제기할 권리{fnS(2)}를 부여하고 그 자가 소송을 제기한 경우 그를{" "}
                    <Bl>원고</Bl>, 그 상대방을 <Bl>피고</Bl>라 한다. 민사소송법상 원고적격은 <Bl>소의 이익이 있는 자</Bl>
                    {fnS(3)}가 원칙이다.
                  </L1>
                  <div style={LMEMO}>＊1 법률상 자격 : 원고적격 / ＊2 소를 제기할 권리 : 제소권</div>
                  <div style={LMEMO}>＊3 소의 이익이 있는 자 : 판결을 받을 정당한 이해관계가 있는 자</div>
                </>,
              ],
              [
                "소의 제기",
                <>
                  <L1 mb={4}>
                    원고가 관할법원{fnS(4)}에 판결을 구하는 것을 <Bl>소의 제기</Bl>라 한다. 소제기시 원고는 법원으로부터 구하고자 하는 판결의
                    결론{fnS(5)}을 제시하고 그러한 판결을 구하는 이유나 배경이 되는 사실관계(소의 원인){fnS(6)}를 제출한다. 이후 법원의{" "}
                    <Bl>심리</Bl>와 변론을 거쳐 판결을 선고한다.
                  </L1>
                  <div style={LMEMO}>＊4 관할법원 : 소송 담당법원 / ＊5 판결의 결론 : 청구의 취지 / ＊6 사실관계 : 청구의 원인</div>
                </>,
              ],
              [
                "판결의 확정",
                <>
                  변론이 종결되면 법원은 판결을 선고하고 일정기간 내에 당사자의 불복(항소{fnS(7)}나 상고{fnS(8)})이 없으면 판결이 확정(
                  <Bl>확정판결</Bl>)된다.
                  <div style={LMEMO}>＊7 항소 : 2심 / ＊8 상고 : 최종심</div>
                </>,
              ],
              [
                "판결의 종류",
                <>
                  <L1>
                    ① <Bl>인 용</Bl> : 원고 승소(피고 패소)
                  </L1>
                  <L1>
                    ② <Bl>기 각</Bl> : 원고 패소(피고 승소)
                  </L1>
                  <L1 mb={0}>③ 각 하 : 소 제기 자체가 적법하지 않아 원고 패소(예 원고적격이 없는자가 소송을 제기)</L1>
                </>,
              ],
              [
                <>
                  가처분
                  <br />
                  (假處分)
                </>,
                <>
                  확정판결이 있기 전 법원이 재산의 처분을 금지하거나 임시의 지위를 정하는 판결. 당사자간의 법률관계의 변동을 방지하여 권리자의
                  손해를 예방하기 위해 인정되는 제도이다. 가처분 소송의 당사자를 <Bl>신청인</Bl>과 <Bl>피신청인</Bl>이라 하고, 위 확정판결의
                  대상을 본안소송이라고 한다.
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="〔참고자료〕 민사소송 기본용어 — 2. 소송의 종결">
          <LT
            rows={[
              [
                "확정판결의 효력",
                <>
                  <L1>① 기판력 : 법원의 판단에 구속력이 생겨 그 적용 대상자와 법원은 기존의 판결에 반하는 주장이나 판결을 할 수 없게 되는 효력.</L1>
                  <L1>② 집행력 : 이행판결의 확정에 따라 강제집행절차를 할 수 있게 되는 효력.</L1>
                  <L1 mb={0}>③ 형성력 : 형성판결의 내용대로 법률관계가 변경되는 효력.</L1>
                </>,
              ],
              [
                <>
                  판결의 효력
                  <br />
                  적용범위
                </>,
                <>
                  <L1>
                    ① 인적범위 : 기판력의 인적 범위는 소송 당사자{fnS(9)}에게만 효력이 미치는 것이 원칙이며(<Pk>당사자효</Pk>), 예외적으로
                    제3자{fnS(10)}에게도 효력이 미치는 경우(<Pk>대세효</Pk>, <Pk>제3자효</Pk>)가 있다. 집행력은 당사자효, 형성력은 대세효를
                    원칙으로 한다.
                  </L1>
                  <L1 mb={4}>
                    ② 시간적 범위(형성력) : 어떠한 법률행위를 무효 · 취소로 하는 형성판결의 경우 그 형성력은 그 법률행위가 처음 행해지던
                    시점부터 효력을 상실시키는 경우(<Pk>소급효</Pk>)와 그 판결이 확정된 시점부터 효력을 상실시키고 판결확정전 법률관계에는
                    영향을 미치지 않는 경우(<Pk>불소급효</Pk>)로 나누어 진다.
                  </L1>
                  <div style={LMEMO}>＊9 소송 당사자 : 원고와 피고 / ＊10 제3자 : 원고와 피고 이외의 제3자</div>
                </>,
              ],
              [
                <>
                  당사자에 의한
                  <br />
                  소송 종결
                  <br />
                  (기판력 인정)
                </>,
                <>
                  <L1>① 소의 취하 : 원고가 스스로 소 제기를 취소하는 것(승패 無, 기판력 없음)</L1>
                  <L1>② 청구의 포기 : 원고가 스스로 패소를 인정하는 것(원고 패소)</L1>
                  <L1>③ 청구의 인낙 : 피고가 스스로 패소를 인정하는 것(원고 승소)</L1>
                  <L1>④ 화 해 : 당사자들 간의 자발적인 합의로 원고의 청구를 일부 인정하는 것(원고 일부 승소)</L1>
                  <L1 mb={6}>⑤ 조 정 : 당사자들이 법원의 조정위원회의 권유에 따라 합의하는 것(원고 일부 승소)</L1>
                  <div style={LMEMO}>· ① ~ ② : 대표소송 → 법원허가</div>
                  <div style={LMEMO}>· ② ~ ⑤ : 회사소송( = 대세효) → 금지</div>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>제1. 회사소송의 특징 {RS} — 1. 의의</>}>
          <LT
            rows={[
              ["회사소송", "상법에 규정된 소송 중 §190본문의 대세효를 준용하는 소송"],
              ["회사법상 소송", "상법에 규정된 소송 중 당사자효를 가지는 소송"],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="〔참고자료〕 상법 회사편의 소송">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse" }}>
              <tbody>
                {[
                  ["회사소송", 3, "모든 회사", "설립무효, 설립취소(주식회사 제외), 사해설립취소(주식회사 제외), 합병무효의 소"],
                  [null, 0, "(주), (유)", "결의취소, 결의무효 · 부존재(확인의 소), 부당결의 취소 · 변경, 신주발행 무효, 감자무효의 소"],
                  [null, 0, "(주)", "분할무효(합병무효 준용), 주식의 포괄적 교환 · 이전무효의 소"],
                  ["회사법상 소송", 5, "모든 회사", "해산판결청구, 직무집행정지 및 직무대행자 선임 가처분 소송"],
                  [null, 0, "합명, 합자, LLC", "업무집행권 · 대표권 상실 청구, 제명청구소송"],
                  [null, 0, "(주), (유), LLC", "대표소송(이행의 소), 위법배당반환청구(이행의 소) 소송"],
                  [null, 0, "(주), (유)", "이사해임청구소송"],
                  [null, 0, "(주)", "감사해임청구, 기채회사 불공정 행위 취소의 소"],
                ].map(([g, rs, k, v], i) => (
                  <tr key={i}>
                    {g && (
                      <td style={{ ...frameTdLabel, width: 110 }} rowSpan={rs}>
                        {g}
                      </td>
                    )}
                    <td style={{ ...frameTdLabel, width: 120 }}>{k}</td>
                    <td style={LTD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제1. 회사소송의 특징 — 2. 소의 제기">
          <LT
            rows={[
              [
                "소송의 당사자",
                <>
                  <L1>
                    ① 원 고 : 회사소송은 제소권자를 소의 이익이 있는 자에 더하여 회사와의 관계에서 일정한 지위를 가지고 있는 자로 제한한다.
                  </L1>
                  <L1>
                    ② 피 고 : 회사소송의 상대방은 <Pk>회사</Pk>이다(통설, 판례).
                  </L1>
                  <L1 pl={12}>
                    ※ 주식회사 제소권자 원칙 : <Pk>주주, 이사, 감사</Pk>
                  </L1>
                  <L1 pl={24}>· 감자무효의 소, 합병(분할)무효의 소 : + 청산인, 파산관재인, 승인하지 아니한 채권자</L1>
                  <L1 pl={24}>· 주식교환 · 이전 무효의 소 : + 감사위원회 위원, 청산인</L1>
                  <L1 pl={12}>※ 주식회사 그 밖의 제소권자</L1>
                  <L1 pl={24}>· 주총결의 무효 · 부존재 확인의 소 : 제소권자의 지위를 제한하지 않음</L1>
                  <L1 pl={24}>· 부당결의 취소 · 변경의 소 : (특별이해관계로)의결권이 제한된 주주</L1>
                  <L1 pl={24}>· 위법행위유지청구의 소 : 1%↑ 소수주주(피고 : 이사, 집행임원, 청산인)</L1>
                  <L1 pl={24}>· 대표소송 및 다중대표소송 : 1%↑ 소수주주(피고 : 이사, 감사 등)</L1>
                  <L1 pl={24}>· 임원해임의 소 : 3%↑ 소수주주(피고 : 이사, 감사, 집행임원 등)</L1>
                  <L1 pl={24}>· 직무집행정지가처분소송 : 본안소송의 원고적격을 가지는 자(피신청인 : 이사 등)</L1>
                  <L1 pl={24}>· 위법배당반환청구소송 : 회사 채권자(피고 : 위법배당을 받은 주주)</L1>
                  <L1 pl={24}>· 해산명령청구 : 이해관계인, 검사</L1>
                  <L1 pl={24} mb={0}>
                    · 해산판결청구 : 10%↑ 소수주주
                  </L1>
                </>,
              ],
              [
                "소의 원인",
                <>
                  대부분의 회사소송은 회사의 법률행위에 존재하는 <Pk>절차상 하자(객관적 하자)</Pk>만을 소의 원인으로 인정하고{" "}
                  <Bl>주관적 하자</Bl>는 소의 원인으로 인정하지 않는다.
                  <div style={LMEMO}>· 예외적으로 인정하는 것 : 설립취소의 소, 결의 내용 무효 확인의 소 ((주)外의 설립무효의 소)</div>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 소의 제기 — ⑤ 주주에 대한 담보제공명령">
          <LT
            lw={90}
            rows={[
              [
                "규 정",
                <>
                  <Pk>주주</Pk>가 소를 제기한 경우 <Pk>회사는 주주의 악의를 소명</Pk>(疎明)하여 <Pk>주주에게 상당한 담보제공을</Pk> 명령할
                  것을 법원에 청구할 수 있다(§377①본문, ②).
                </>,
              ],
              [
                "예 외",
                <>
                  <L1>
                    1. 이사 또는 감사 : 그 <Pk>주주가 이사 또는 감사</Pk>인 때에는 <Pk>담보제공명령을 청구할 수 없다</Pk>(§377①단서).
                  </L1>
                  <L1>2. 설립무효의 소(§328) : 주주에 대한 담보제공명령 불가</L1>
                  <L1 mb={0}>
                    3. 합병(분할)무효의 소(§529) : <span style={strike}>주주</span> 채권자에 대한 담보제공명령 청구 가능
                  </L1>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2. 설립무효 · 취소의 소 — 1. 소의 원인">
          <div style={LBODY}>
            <L1>
              ① 객관적 하자 : 회사의 설립에 있어서 그 <Pk>절차상 하자</Pk>가 있는 것. 반드시 중대한 하자가 되어 <Pk>설립 무효의 원인</Pk>이
              된다(∵ 설립의 엄격 준칙성).
            </L1>
            <L1 mb={0}>
              ② 주관적 하자 : 회사의 설립에 있어서 사원의 ㉠ 무능력, ㉡ 의사표시의 하자 및 사원의 ㉢ 사해설립행위. 민법의 원칙에 따라
              설립무효 또는 취소의 원인으로 판단한다. <Pk>주식회사는 이를 설립의 하자로 인정하지 않는다</Pk>.
            </L1>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2. 설립무효 · 취소의 소 — 2. 소의 제기 ① 설립 무효의 소(모든 회사)">
          <LT
            lw={100}
            rows={[
              [
                "규 정",
                <>
                  회사 설립의 무효는 각 회사별 제소권자에 한하여 회사 성립의 날{fnS(1)}로 부터 <Pk>2년내</Pk>
                  {RS}에 소만으로{fnS(2)} 이를 주장할 수 있다.
                  <div style={LMEMO}>＊1 회사 성립의 날 : 설립등기일 / ＊2 소만으로 : 형성소송</div>
                </>,
              ],
              [
                <Star>
                  각 회사별
                  <br />
                  제소권자
                </Star>,
                <>
                  <L1>1. 합명회사 · 합자회사 : 각 사원(§184①전단)</L1>
                  <L1>2. 유한책임회사 : 각 사원 및 업무집행자(§287의6후단)</L1>
                  <L1>3. 주식회사 : 주주, 이사 또는 감사(§328①)</L1>
                  <L1 mb={0}>3. 유한회사 : 사원, 이사 또는 감사(§552①전단)</L1>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label={<>2. 소의 제기 ② 설립 취소의 소(<Pk>주식회사 제외</Pk>)</>}>
          <LT
            lw={100}
            rows={[
              [
                <Star>설립취소의 소</Star>,
                <>
                  각 회사의 설립취소의 소는 그 <Pk>취소권 있는 자</Pk>
                  <span style={LMEMO}>(→ 사원여부 무관)</span>에 한하여 회사 성립의 날로 부터 <Pk>2년 내</Pk>에 소만으로 이를 주장할 수
                  있다(§184①후단).
                </>,
              ],
              [
                <>
                  사해설립
                  <br />
                  취소의 소
                </>,
                <>
                  <L1>
                    ㉠ 규 정 : 사원이 그 <Ru>채권자를 해할 것을 알고 회사를 설립한 때</Ru>
                    <span style={LMEMO}>(→ 사해설립행위)</span>에는 <Pk>채권자</Pk>는 그 <Pk>사원과 회사</Pk>에 대한 소로 회사의 설립취소를
                    청구할 수 있다(§185, 설립취소의 소의 일종).
                  </L1>
                  <L1>㉡ 당사자 : (원고)사해설립행위를 한 사원의 채권자 / (피고)그 사원과 회사</L1>
                  <L1 mb={0}>㉢ 그 밖의 절차 : 제소기간 등 그 밖의 절차는 설립취소의 소와 동일</L1>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2. 설립무효 · 취소의 소 — 3. 그 밖의 절차">
          <div style={{ ...LBODY, marginBottom: 8 }}>
            <L1>(1) 소의 절차 : ① 전속관할(§186), ② 공 고(§187), ③ 병합심리(§188), ④ 재량기각(§189)</L1>
            <L1>(2) 판결의 효력</L1>
            <L1 pl={14}>
              ① 원고승소 : <Pk>대세효, 불소급효</Pk>
            </L1>
          </div>
          <LT
            lw={110}
            rows={[
              [
                "후속조치",
                <>
                  <L1>1. 공 시 : 본점의 소재지에서 등기(§192)</L1>
                  <L1 mb={4}>
                    2. 청 산 : 회사는 해산의 경우에 준하여{fnS(1)} 청산하여야 한다(§193①, 이 경우에 법원은 사원 기타의 이해관계인의 청구에
                    의하여 청산인을 선임할 수 있다, §193②).
                  </L1>
                  <div style={LMEMO}>＊1 해산의 경우에 준하여 : 해산한 경우처럼 보아서</div>
                </>,
              ],
              [
                "회사의 계속",
                <>
                  <L1>1. 원 칙 : 불 가</L1>
                  <L1 mb={4}>
                    2. 예 외 : 합명회사, 합자회사 및 유한책임회사의 경우 설립무효의 판결 또는 설립취소의 판결이 확정된 경우에 그{" "}
                    <Bl>무효나 취소의 원인이 특정한 사원</Bl>
                    {fnS(2)}에 한한 것인 때에는 <Bl>다른 사원 전원의 동의</Bl>
                    {fnS(3)}로써 <Bl>회사를 계속</Bl>할 수 있다(§194①). 이 때 그 무효 또는 취소의 원인이 있는 사원은{" "}
                    <Bl>퇴사한 것으로 본다</Bl>(§194②).
                  </L1>
                  <div style={LMEMO}>＊2 특정한 사원 : 예 의사무능력자인 사원에 의한 설립</div>
                  <div style={LMEMO}>＊3 다른 사원 전원 : 특정사원을 제외한 다른 사원 전원</div>
                </>,
              ],
            ]}
          />
          <div style={{ ...LBODY, marginTop: 8, paddingLeft: 14 }}>
            ② 원고패소 : 설립무효의 소 또는 설립취소의 소를 제기한 자가 패소한 경우에 <Pk>악의 또는 중대한 과실</Pk>이 있는 때에는 회사에
            대하여 연대하여 손해를 배상할 책임이 있다.
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-incorp-defect" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 주주와 주식 — 주주 · 주주권 ---------- */
function LawShareholderContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  const c = { ...LTD, textAlign: "center" };
  const six = "6개월 보유기간 필요";
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 제3절 주주와 주식" title="주주 · 주주권" />

        <ContentBox accent={ACCENT} label="Ⅰ. 주 주(株主)">
          <LT
            lw={120}
            rows={[
              [
                "주주평등의 원칙",
                <>
                  모든 주주는 회사와의 관계에서 그가 갖는 주식수{fnS(1)}에 따라 평등한 대우를 받아야 한다는 원칙. 상법상 명문의 규정은 없고
                  개별적으로 구현된 규정들이 존재한다.
                  <div style={LMEMO}>＊1 주식수에 따라 : 사람 간의 평등 ×</div>
                </>,
              ],
              [
                <Star>주주유한책임</Star>,
                <>
                  주주의 책임은 그가 가진 주식의 <Pk>인수가액을</Pk> 한도로 한다(§331). 회사는 주주의 의사에 반하여 주식의 인수가액을 초과하는
                  새로운 부담을 시킬 수 없다(대판89다카890).
                </>,
              ],
            ]}
          />
          <div style={{ ...LBODY, marginTop: 10 }}>
            <div>※ 주주평등의 원칙</div>
            <L1 pl={14}>
              1. 회사가 직원들을 유상증자에 참여시키면서 퇴직시 출자 손실금을 전액 보전해 주기로 약정한 것은 주주평등의 원칙에 위반되어
              무효이다(대판2006다38161).
            </L1>
            <L1 pl={14}>
              2. <Bl>대주주</Bl>가 스스로 배당받을 권리를 포기하거나 소액주주의 배당률보다 낮게 하기 위하여 주주총회에서{" "}
              <Bl>차등배당을 하기로 한 결의는 유효</Bl>하다(대판80다1263, 주주평등의 취지에 부합한다).
            </L1>
            <L1 pl={14} mb={0}>
              3. 주주평등의 원칙은 주주와 회사의 <Bl>전체적인 이익을 고려</Bl>하여 탄력적으로 <Bl>적용</Bl>될 수 있다(대판2021다293213, 특정
              주주에게 우월한 권리를 주는 것이 전체 주주에게 이익된다면 예외를 인정).
            </L1>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="※ 주주평등의 예외 · 주주유한책임의 예외 (교재 여백)">
          <div style={LBODY}>
            <div style={{ fontWeight: 700, color: "#EDE7D9" }}>
              ※ 주주평등의 예외 <span style={LMEMO}>종 · 소 · 감 · 단</span>
            </div>
            <L1 pl={14}>
              ① <Mn>종</Mn>류주식(§344)
            </L1>
            <L1 pl={14}>
              ② <Mn>소</Mn>수주주권
            </L1>
            <L1 pl={14}>
              ③ <Mn>감</Mn>사선임 의결권제한(§409)
            </L1>
            <L1 pl={14} mb={10}>
              ④ <Mn>단</Mn>주의 처리(§443)
            </L1>
            <div style={{ fontWeight: 700, color: "#EDE7D9" }}>
              ※ 주주유한책임의 예외 <span style={LMEMO}>통 · 부 · 자</span>
            </div>
            <L1 pl={14}>
              ① 이사와 <Mn>통</Mn>모한 주식 인수인의 책임규정(§424의2)
            </L1>
            <L1 pl={14}>
              ② 분할과 분할합병 및 주식의 포괄적 교환과 이전에 있어서 각 회사 주주의 <Mn>부</Mn>담이 가중되는 경우에 관한 규정(§530의3⑥
              등)
            </L1>
            <L1 pl={14} mb={0}>
              ③ 주주들의 동의 아래 회사 채무를 주주들이 <Mn>자</Mn>발적으로 분담하는 것까지 금지할 필요는 없다(판례).
            </L1>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="Ⅱ. 주 식(株式) — 제1. 주주권 — 1. 주주권의 분류">
          <LT
            lw={120}
            rows={[
              [
                "의 의",
                <>
                  <L1>① 주주권 : 주식회사의 주주가 가지는 권리(주식 = 주주권, 통설, 사원권說)</L1>
                  <L1>
                    ② 지분복수주의 : 주주는 출자가액에 비례하여 복수의 지분을 소유할 수 있다(유한회사도 동일). 반면, 인적회사와 유한책임회사의
                    사원은 각 사원이 1개의 지분만을 가지는 지분단수주의{fnS(1)}를 택하고 있다.
                  </L1>
                  <L1 mb={4}>
                    ③ 주식불가분의 원칙 : ㉠ 단위 미만의 주식은 존재할 수 없다. 따라서 주식의 분할소유는 허용되지 않는다(공유는 허용, §333).
                    또한 ㉡ 주식이 표창하는 권리를 나누어 소유할 수 없다. 따라서 주식은 그 권리의 일부만을 양도할 수 없다.(단, 구체적
                    신주인수권, 구체적 배당금지급청구권은 주식과 분리하여 양도가능.)
                  </L1>
                  <div style={LMEMO}>＊1 지분단수주의 : 지분의 경제적 크기는 다름</div>
                </>,
              ],
              [
                "내용에 따른 분류",
                <>
                  <L1>① 자익권(自益權) : 주주권은 회사의 현금흐름에 대한 권리</L1>
                  <L1 mb={0}>② 공익권(共益權) : 회사의 경영에 참여할 수 있는 권리</L1>
                </>,
              ],
              [
                <>
                  행사 자격에
                  <br />
                  따른 분류
                </>,
                <>
                  주주권은 그 행사요건에 따라 주주 1인이 1주의 주식으로도 행사 가능한 ① <Bu>단독주주권</Bu>(單獨株主權)과 1인 또는 수인의
                  주식수를 합하여 상법상 일정한 소유비율을 갖추어야 행사할 수 있는 ② <Bu>소수주주권</Bu>(少數株主權)으로 구분된다.
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 소수주주권 — (1) 종 류">
          <LT
            lw={120}
            rows={[
              [
                "일반소수주주권",
                <>
                  모든 회사{fnS(1)}에 적용, 다음의 일정한 주식보유요건을 갖춘 주주가 행사가능
                  <div style={LMEMO}>＊1 모든 회사 : 상장회사 포함</div>
                </>,
              ],
              [
                <>
                  [상]특례
                  <br />
                  소수주주권
                </>,
                <>
                  <L1>
                    ① 적용범위 : <Ru>6개월 전부터 계속</Ru>하여 일정한 주식보유요건을 갖춘 <Ru>[상]의 주주</Ru>에 한하여 행사가능(일반소수주주권보다
                    주식보유요건을 완화)
                  </L1>
                  <L1>
                    ② 대리행사와 공동행사 : 상장회사의 특례에 따른 소수주주권은 주주권 행사에 관한 위임을 받은 자(대리인) 또는 2명 이상 주주의
                    주주권을 공동으로 행사하는 자가 이를 행사할 수 있다(§542의6⑨, 대리행사 및 공동행사 가능).
                  </L1>
                  <Star>
                    ③ 일반소수주주권과의 관계 : 상장회사 소수주주권 특례규정(§542의6① ~ ⑦)은{" "}
                    <Ru>일반 소수주주권 행사에 영향을 미치지 않는다</Ru>
                    {fnS(2)}(§542의6⑩).
                  </Star>
                  <L1 mb={4}>
                    ④ 요건의 완화 : 상장회사는 <Ru>정관</Ru>으로 더 <Ru>단기</Ru>의 주식보유기간을 정하거나 <Ru>낮은</Ru> 주식보유비율을 정할 수
                    있다(§542의6⑧, 단, 대규모 상장회사의 집중투표 특례는 정관으로 다른 정함 불가).
                  </L1>
                  <div style={LMEMO}>＊2 영향을 미치지 않는다 : 별도로 행사가능하다</div>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              2. 소수주주권 — (2) 행사요건 <span style={LMEMO}>위 · 대(한) 주 · 검 · 사</span>
            </>
          }
        >
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: 660, borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={LTH}>구 분</th>
                  <th style={LTH}>일반 소수주주권</th>
                  <th style={LTH} colSpan={2}>
                    상장회사 특례 소수주주권
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...frameTdLabel, width: 170 }}>
                    <Mn>위</Mn>법행위 유지청구
                  </td>
                  <td style={c} rowSpan={3}>
                    <Ru>1/100</Ru>
                  </td>
                  <td style={c}>50/100,000</td>
                  <td style={c} rowSpan={3}>
                    {six}
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    <Mn>대</Mn>표소송
                  </td>
                  <td style={c}>1/10,000</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>다중대표소송</td>
                  <td style={c}>50/10,000</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    <Mn>주</Mn>주총회 <Mn>검사</Mn>인 선임청구
                  </td>
                  <td style={c} colSpan={3}>
                    좌동, 특례 없음
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>
                    업무조사 검사인 선임청구 <span style={LMEMO}>(아무때나)</span>
                  </td>
                  <td style={c} rowSpan={6}>
                    3/100
                  </td>
                  <td style={c}>15/1,000</td>
                  <td style={c} rowSpan={5}>
                    {six}
                  </td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>임시주주총회 소집청구</td>
                  <td style={c}>15/1,000</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>임원해임청구</td>
                  <td style={c}>50/10,000</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>회계장부 열람청구</td>
                  <td style={c}>10/10,000</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>주주제안</td>
                  <td style={c}>10/1,000</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>집중투표청구</td>
                  <td style={c}>
                    대규모 상장회사
                    <br />
                    {RS} <Ru>1/100</Ru> <span style={LMEMO}>배제불가(유일)</span>
                  </td>
                  <td style={c}>보유기간 불필요</td>
                </tr>
                <tr>
                  <td style={frameTdLabel}>해산판결청구</td>
                  <td style={c}>10/100</td>
                  <td style={c} colSpan={2}>
                    좌동, 특례 없음
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              ※ [상] 특례 소수주주권 (교재 여백) <span style={LMEMO}>(6개월 보유기간 필요)</span>
            </>
          }
        >
          <div style={LBODY}>
            <L1>
              ① <Mn>위</Mn>법행위유지청구
            </L1>
            <L1>
              ② <Mn>대</Mn>표소송 및 다중대표소송
            </L1>
            <L1>
              ③ <span style={LMEMO}>(아무때나)</span> <Mn>검사</Mn>인선임청구
            </L1>
            <L1>
              ④ <Bu>임시주주총회 소집</Bu>청구
            </L1>
            <L1>
              ⑤ 임원<Mn>해</Mn>임청구
            </L1>
            <L1>
              ⑥ 회계<Mn>장</Mn>부열람청구
            </L1>
            <L1>
              ⑦ 주주<Mn>제안</Mn>
            </L1>
            <L1 mb={0}>
              (+) 대규모[상] 집중투표청구 <span style={LMEMO}>(보유기간 필요X)</span>
            </L1>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="〔참고자료〕 단독주주권">
          <LT
            lw={90}
            rows={[
              [
                "자익권",
                <>
                  이익배당청구권(§462, 462의3), 잔여재산분배청구권(§538), 신주인수권(§418), 전환사채인수권(§513③), 신주인수권부사채인수권(§516의2④),
                  신주발행유지청구권{fnS(1)}(§424), 주권교부청구권(§355), 주권불소지신고권(§358의2②), 주권불소지신고후 주권 발행 및
                  반환청구권(§358의2④), 주식양도권(§335), 명의개서청구권(§337), 주식매수청구권(§374의2), 소수주주의 지배주주에 대한
                  매수청구권(§360의25)
                  <div style={LMEMO}>＊1 신주발행유지청구권 : 위법행위유지청구권과 비교</div>
                </>,
              ],
              [
                "공익권",
                <>
                  의결권(§369), 재무제표 열람청구권(§448②), 주주명부 및 사채원부 열람청구권(§396②), 정관 및 주주총회의사록 열람청구권(§396②),
                  이사회 의사록 열람청구권{fnS(2)}(§391의3③), 합병 등 사전공시서류(§522의2 등), 주식매수선택권 계약서 열람청구권(§340의3④),
                  집중투표 청구서면 열람청구권(§382의2⑥), 각종 회사소송 소제기권(§328 등), 재심의 소 소제기권{fnS(3)}(§406①)
                  <div style={LMEMO}>＊2 이사회 의사록 열람청구권 : 회계장부열람청구권과 비교</div>
                  <div style={LMEMO}>＊3 재심의 소 소제기권 : 대표소송과 비교</div>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <NotesSection storageKey="notes-law-shareholder" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 주주와 주식 — 종류주식 (교재 p.37 4. 상환 전까지) ---------- */
function LawClassShareContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="회사편 · CH.02 주식회사 · 제3절 주주와 주식" title="종류주식" />

        <ContentBox accent={ACCENT} label="제2. 종류주식 — 1. 의 의">
          <LT
            lw={120}
            rows={[
              [
                "발행 및 종류",
                <>
                  <L1>
                    ① 종 류 : ㉠ 이익배당, 잔여재산 분배에 관한 종류주식, ㉡ 의결권의 배제 · 제한에 관한 종류주식, ㉢ 주식의 상환에 관한
                    종류주식, ㉣ 주식의 전환에 관한 종류주식(§344①)
                  </L1>
                  <Star>
                    ② 요 건 : <Ru>정관</Ru>으로 각 종류주식의 <Ru>내용과 수</Ru>
                    {fnS(1)}를 정하여야 한다(§344②).
                  </Star>
                  <L1 mb={4}>
                    ③ 그 밖의 기재 : 종류주식의 내용과 수를 <Ru>주권</Ru>에 기재(§356 제6호), 각 주주가 가진 주식의 종류와 수를{" "}
                    <Ru>주주명부</Ru>에 기재(§352①제2호)하여야 한다.
                  </L1>
                  <div style={LMEMO}>＊1 내용과 수 : 조건 및 발행한도</div>
                </>,
              ],
              [
                <Star>
                  주주평등의
                  <br />
                  원칙의 예외
                </Star>,
                <>
                  회사가 종류주식을 발행하는 때에는 <Ru>정관에 다른 정함이 없는 경우에도</Ru>
                  {fnS(2)} 주식의 종류에 따라 <Ru>신주의 인수</Ru>, 주식의 병합 · 분할 · 소각 또는 회사의 합병 · 분할로 인한{" "}
                  <Ru>주식의 배정</Ru>에 관하여 <Ru>특수하게 정할 수 있다</Ru>
                  {fnS(3)}(§344③).
                  <div style={LMEMO}>＊2 정관에 다른 정함이 없는 경우에도 : 정관에 사전에 규정을 두지 않은 경우에도</div>
                  <div style={LMEMO}>＊3 특수하게 정할 수 있다 : 주식의 종류마다 배정비율을 달리 할 수 있다</div>
                </>,
              ],
              [
                <Star>
                  종류주주총회
                  <br />
                  승 인
                </Star>,
                <>
                  회사가 주식의 배정 등을 정함에 따라 어느 종류주식의 주주에게 '<Ru>손해</Ru>'를 미치게 될 때에는 주주총회의 결의(또는 이사회
                  결의) 외에 그 <Ru>종류주식의 주주의 총회의 결의</Ru>가 필요하다(§344④, 436 → §435, 종류주주총회의 승인이 없는 경우 해당
                  주주총회 또는 이사회 결의는 효력이 발생하지 않는다).
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 이익배당, 잔여재산 분배에 관한 종류주식">
          <LT
            lw={120}
            rows={[
              [
                "이익배당",
                "정관에 그 종류주식의 주주에게 교부하는 배당재산의 종류, 배당재산의 가액의 결정 방법, 이익을 배당하는 조건 등 이익배당에 관한 내용을 정하여야 한다(§344의2①).",
              ],
              ["잔여재산분배", "정관에 잔여재산의 종류, 잔여재산의 가액의 결정방법, 그 밖에 잔여재산분배에 관한 내용을 정하여야 한다(§344의2②)."],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 의결권의 배제 · 제한에 관한 종류주식 — (1) 발 행">
          <LT
            lw={130}
            rows={[
              [
                <>
                  정관 기재사항
                  <br />
                  (§344의3①)
                </>,
                <>
                  <L1>① 의결권 제한 주식 : 의결권을 행사할 수 없는 사항</L1>
                  <L1 mb={0}>
                    ② 의결권 배제 주식 : <Bu>의결권행사 또는 부활의 조건</Bu>을 정한 경우에는 그 조건 등
                  </L1>
                </>,
              ],
              [
                <Star>발행한도</Star>,
                <>
                  <L1>
                    ① 한 도 : 발행주식총수의 <Ru>4분의 1</Ru>을 초과할 수 없다(§344의3②전단)
                  </L1>
                  <L1 mb={0}>
                    ② 한도초과시 : 발행주식총수의 4분의 1을 초과하여 발행된 경우에는 회사는 지체 없이 그 제한을 초과하지 아니하도록 하기 위하여{" "}
                    <Ru>필요한 조치</Ru>를 하여야 한다(§344의3②후단, 초과 부분이 당연무효가 되는 것은 아니다).
                  </L1>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 의결권의 배제 · 제한에 관한 종류주식 — (2) 제한 사항">
          <LT
            lw={130}
            rows={[
              [
                "주주권 제한",
                <>
                  주주권 중 '의결권'만을 제한, 의결권을 제외한 다른 권리는 행사 가능 (주주총회의 정족수 산정시 발행주식총수에 산입하지 않는다.
                  §371①)
                </>,
              ],
              [
                <Star>
                  의결권 없는
                  <br />
                  주식을 제외
                  <div style={LMEMO}>제 · 집 · 선 · 선</div>
                </Star>,
                <>
                  <L1>아래의 규정에서 주주의 주식보유비율 산정시 의결권 없는 주식을 제외한다.</L1>
                  <L1>
                    ① 주주<Mn>제</Mn>안권(§363의2①, 3%)
                  </L1>
                  <L1>
                    ② <Mn>집</Mn>중투표청구권(§382의2①, 3%)
                  </L1>
                  <L1>
                    ③ 감사의 <Mn>선</Mn>임시 의결권 제한(§409②, 3%)
                  </L1>
                  <L1>
                    ④ 주식매수<Mn>선</Mn>택권 부여금지 '대주주'(§340의2②, 10%)
                  </L1>
                  <L1 pl={14} mb={0}>
                    ※ 기타 : [상]주주제안권(§542의6②), [상]집중투표청구권(§542의7), [상]감사 선 · 해임 및 [상]특례 감사위원 선 · 해임시 의결권
                    제한(§542의12④, ⑦), [상]독립이사 자격제한에 해당하는 주요주주(§542의8②)
                  </L1>
                </>,
              ],
              [
                <Star>
                  의결권 인정
                  <div style={LMEMO}>동 · 창 · 분 · 정 · 종</div>
                </Star>,
                <>
                  <L1>
                    ① 총주주의 <Mn>동</Mn>의(주주 전원의 동의)가 요구되는 경우(§400, 408의9, 527의2, 604, 287의43)
                  </L1>
                  <L1>
                    ② <Mn>창</Mn>립총회(§308②)
                  </L1>
                  <L1>
                    ③ 회사의 분할계획서와 <Mn>분</Mn>할합병계약서 승인결의(§530의3③)
                  </L1>
                  <L1>
                    ④ <Mn>정</Mn>관에 정한 의결권 부활 조건 발생시(§344의3①)
                  </L1>
                  <L1 mb={0}>
                    ⑤ <Mn>종</Mn>류주주총회(§435③)
                  </L1>
                </>,
              ],
            ]}
          />
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              {RS} ※ 주주 전원의 동의 <span style={LMEMO}>조 · 부 · 책 · 간 · 소 · 서 생략</span>
            </>
          }
        >
          <div style={LBODY}>
            <L1>
              ① <Mn>조</Mn>직변경(§604, 607<sup style={{ fontSize: 9 }}>주1)</sup>, 287의43)
            </L1>
            <L1>
              ② 주주의 <Mn>부</Mn>담이 가중되는 경우 그 주주 전원의 동의(§360의3, 360의16, 530의3, 판례)
            </L1>
            <L1>
              ③ 이사 등의 <Mn>책</Mn>임면제(§400 ← §324, 408의9, 415, 415의2, 462의3)
            </L1>
            <L1>
              ④ <Mn>간</Mn>이합병(§527의2), 간이분할합병(§530의11), 간이주식교환(§360의9), 간이영업양수도(§347의3) 요건 ①
            </L1>
            <L1 mb={8}>
              ⑤ <Mn>소</Mn>규모회사 <Mn>서</Mn>면총회(§363④후단, ⑤, [소] + 서) 및 소집절차 <Mn>생략</Mn>(§363④ 전단, +α)
              <sup style={{ fontSize: 9 }}>주2)</sup>
            </L1>
            <L1 pl={14}>주1) 유한회사의 주식회사로의 조직변경의 경우 정관 규정에 따라 사원총회 특별결의로 할 수 있다(§607①단서).</L1>
            <L1 pl={14} mb={4}>
              주2) 의결권 있는 주주 전원의 동의 필요(원칙), 다만 주식매수청구가{fnS(1)} 인정되는 총회의 경우 그러하지 않다.
            </L1>
            <div style={LMEMO}>＊1 주식매수청구가 인정되는 총회 : 양/합/교/리</div>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-law-class-share" accent={ACCENT} />
      </div>
    </div>
  );
}


/* ===================================================
   상법 Chapter 0 — 두문자 모음 (2026-12-07~)
   앱에 들어간 두문자(초록 칩 · 보라색 메모)를 한 곳에 모음.
   ※ 새 상법 내용에 두문자가 나오면 여기 LAW_MNEMONICS 에도 같이 추가할 것
=================================================== */
const LAW_MNEMONICS = [
  {
    group: "회사편 CH.02 주식회사 — 주식회사의 설립",
    items: [
      {
        mn: "정 · 주 · 리",
        what: "발기인조합 의사결정의 예외 (과반수 ✕ → 발기인 전원 동의 등)",
        parts: [
          ["정", "정관의 작성 — 발기인 전원의 동의"],
          ["주", "설립시 주식발행사항의 결정 — 정관에 없으면 발기인 전원의 동의"],
          ["리(이)", "발기설립시 이사와 감사의 선임 — 발기인 의결권의 과반수"],
        ],
        loc: "설립절차의 수행 › 2. (2) 발기인조합",
      },
      {
        mn: "설총공 · 일본수상 · 발목",
        what: "정관의 절대적 기재사항 8가지",
        parts: [
          ["설 · 총", "설립시 발행하는 주식 총수"],
          ["공", "공고의 방법"],
          ["일", "액면 1주의 금액"],
          ["본", "본점의 소재지"],
          ["수", "수권자본(발행할 주식의 총수)"],
          ["상", "상호"],
          ["발", "발기인의 성명 등"],
          ["목", "목적"],
        ],
        loc: "원시정관 › ※ 정관 절대적 기재사항 정리",
      },
      {
        mn: "현 · 재 · 설 · 특",
        what: "변태설립사항 4가지",
        parts: [
          ["현", "현물출자"],
          ["재", "재산인수"],
          ["설", "설립비용 및 발기인의 보수"],
          ["특", "발기인의 특별이익"],
        ],
        loc: "원시정관 › 제2. 변태설립사항 — 1. (1) 종류",
      },
      {
        mn: "빨리 모발! (발 → 이 / 모 → 발)",
        what: "검사인 선임청구권자",
        parts: [
          ["발 → 이", "발기설립은 이사가 청구"],
          ["모 → 발", "모집설립은 발기인이 청구"],
        ],
        loc: "설립절차 개관 › 〔참고자료〕 발기설립 vs 모집설립",
      },
      {
        mn: "[소] + 발 : 공 → ✕",
        what: "정관 효력발생의 예외 (줄임 메모)",
        parts: [["뜻", "소규모회사 + 발기설립이면 공증인의 인증 생략"]],
        loc: "원시정관 › 제1. 1. 작성일반 — 효력발생",
      },
      {
        mn: "[소] + 발 : 납 → 잔",
        what: "납입금 보관자 의무의 예외 (줄임 메모)",
        parts: [["뜻", "소규모회사 + 발기설립이면 납입증명서를 잔고증명서로 대체"]],
        loc: "설립절차 › 출자의 이행(납입) › ② 납입금 보관자 — 의무",
      },
      {
        mn: "종 · 자 · 상",
        what: "의결권 없는 주식 (무의결권주식)",
        parts: [
          ["종", "의결권 없는 종류주식"],
          ["자", "자기주식"],
          ["상", "상호보유주식"],
        ],
        loc: "설립절차 › 기타절차 › 1. 창립총회 — 무의결권주식",
      },
      {
        mn: "전 / 종 / 소 / 양 / 발 / 명 / 특 / 선",
        what: "등기사항 중 주주의 이해관계가 있는 사항",
        parts: [
          ["전", "전환주식에 관한 사항"],
          ["종", "각 종류의 주식의 내용과 수"],
          ["소", "이익소각에 관한 사항"],
          ["양", "주식양도에 이사회 승인을 얻도록 한 규정"],
          ["발", "발행주식총수"],
          ["명", "명의개서대리인의 상호 및 본점소재지"],
          ["특", "특수 사채"],
          ["선", "주식매수선택권에 관한 사항"],
        ],
        loc: "설립절차 › 기타절차 › 2. (2) 등기사항 — 2.",
      },
    ],
  },
  {
    group: "회사편 CH.02 주식회사 — 주주와 주식",
    items: [
      {
        mn: "종 · 소 · 감 · 단",
        what: "주주평등의 원칙의 예외 (교재 여백 — 두문자 직접 적은 것 아님)",
        parts: [
          ["종", "종류주식(§344)"],
          ["소", "소수주주권"],
          ["감", "감사선임 의결권제한(§409)"],
          ["단", "단주의 처리(§443)"],
        ],
        loc: "주주 · 주주권 › ※ 주주평등의 예외 · 주주유한책임의 예외",
      },
      {
        mn: "통 · 부 · 자",
        what: "주주유한책임의 예외 (교재 여백 — 두문자 직접 적은 것 아님)",
        parts: [
          ["통", "이사와 통모한 주식 인수인의 책임(§424의2)"],
          ["부", "분할 · 분할합병 · 주식교환 · 이전에서 주주의 부담이 가중되는 경우(§530의3⑥ 등)"],
          ["자", "주주들이 자발적으로 회사 채무를 분담하는 것(판례)"],
        ],
        loc: "주주 · 주주권 › ※ 주주평등의 예외 · 주주유한책임의 예외",
      },
      {
        mn: "위 · 대(한) 주 · 검 · 사",
        what: "소수주주권 1/100 그룹 (위법행위유지 · 대표소송 · 주총 검사인)",
        parts: [
          ["위", "위법행위 유지청구"],
          ["대", "대표소송 (+ 다중대표소송)"],
          ["주 · 검사", "주주총회 검사인 선임청구"],
        ],
        loc: "주주 · 주주권 › 2. 소수주주권 — (2) 행사요건",
      },
      {
        mn: "위 · 대 · 검사 · (임시주총) · 해 · 장 · 제안",
        what: "[상] 특례 소수주주권 — 6개월 보유기간 필요 (교재 여백 — 두문자 직접 적은 것 아님)",
        parts: [
          ["위", "위법행위유지청구"],
          ["대", "대표소송 및 다중대표소송"],
          ["검사", "(아무때나) 검사인선임청구"],
          ["임시주총", "임시주주총회 소집청구 (밑줄)"],
          ["해", "임원해임청구"],
          ["장", "회계장부열람청구"],
          ["제안", "주주제안"],
        ],
        loc: "주주 · 주주권 › ※ [상] 특례 소수주주권",
      },
      {
        mn: "제 · 집 · 선 · 선",
        what: "주식보유비율 산정시 의결권 없는 주식을 제외하는 규정",
        parts: [
          ["제", "주주제안권(3%)"],
          ["집", "집중투표청구권(3%)"],
          ["선", "감사의 선임시 의결권 제한(3%)"],
          ["선", "주식매수선택권 부여금지 '대주주'(10%)"],
        ],
        loc: "종류주식 › 3. (2) 제한 사항 — 의결권 없는 주식을 제외",
      },
      {
        mn: "동 · 창 · 분 · 정 · 종",
        what: "의결권 없는 주식도 의결권이 인정되는 경우",
        parts: [
          ["동", "총주주의 동의가 요구되는 경우"],
          ["창", "창립총회"],
          ["분", "분할계획서 · 분할합병계약서 승인결의"],
          ["정", "정관에 정한 의결권 부활 조건 발생시"],
          ["종", "종류주주총회"],
        ],
        loc: "종류주식 › 3. (2) 제한 사항 — 의결권 인정",
      },
      {
        mn: "조 · 부 · 책 · 간 · 소 · 서 · 생략",
        what: "주주 전원의 동의가 필요한 경우",
        parts: [
          ["조", "조직변경"],
          ["부", "주주의 부담이 가중되는 경우"],
          ["책", "이사 등의 책임면제"],
          ["간", "간이합병 · 간이분할합병 · 간이주식교환 · 간이영업양수도 요건"],
          ["소 · 서", "소규모회사 서면총회"],
          ["생략", "소규모회사 소집절차 생략"],
        ],
        loc: "종류주식 › ※ 주주 전원의 동의",
      },
      {
        mn: "양 / 합 / 교 / 리",
        what: "주식매수청구가 인정되는 총회 (원본 메모 그대로)",
        parts: [],
        loc: "종류주식 › ※ 주주 전원의 동의 — 주2)",
      },
    ],
  },
];

function LawMnemonicContent({ crumbItems }) {
  const ACCENT = SUBJECT_COLOR["상법"];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="상법 · Chapter 0" title="두문자 모음" />
        {LAW_MNEMONICS.map((g) => (
          <ContentBox key={g.group} accent={ACCENT} label={g.group}>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={LTH}>두문자</th>
                    <th style={LTH}>무엇을 외우나 · 각 글자</th>
                    <th style={LTH}>위치</th>
                  </tr>
                </thead>
                <tbody>
                  {g.items.map((it, i) => (
                    <tr key={i}>
                      <td style={{ ...frameTdLabel, width: 150 }}>
                        <span style={{ color: CONNECTOR_COLOR }}>{it.mn}</span>
                      </td>
                      <td style={LTD}>
                        <div style={{ color: "#EDE7D9", fontWeight: 700, marginBottom: it.parts.length ? 4 : 0 }}>{it.what}</div>
                        {it.parts.map(([k, v], j) => (
                          <div key={j}>
                            {k.length === 1 ? <Mn>{k}</Mn> : <b style={{ color: CONNECTOR_COLOR }}>{k}</b>} {v}
                          </div>
                        ))}
                      </td>
                      <td style={{ ...LTD, width: 190, fontSize: 11.5, color: "#8A8F98" }}>{it.loc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ContentBox>
        ))}
        <NotesSection storageKey="notes-law-mnemonic" accent={ACCENT} />
      </div>
    </div>
  );
}


export const LAW_SUBSECTIONS = {
  "회사편-1": [
    { key: "의의", label: "회사의 의의", frame: "law-company-meaning", frameBox: false },
    { key: "구성원", label: "회사의 구성원", frame: "law-company-member", frameBox: false },
    { key: "법률관계", label: "회사의 법률관계", frame: "law-company-relation", frameBox: false },
  ],
  "회사편-2": [
    { key: "서론", label: "서론", frame: "law-stock-intro", frameBox: false },
    {
      key: "설립",
      label: "주식회사의 설립",
      subs: [
        { key: "설립절차수행", label: "설립절차의 수행", frame: "law-incorp-procedure", frameBox: false },
        { key: "원시정관", label: "원시정관", frame: "law-articles", frameBox: false },
        {
          key: "설립절차",
          label: "설립절차",
          subs: [
            { key: "개관", label: "설립절차 개관", frame: "law-incorp-steps", frameBox: false },
            { key: "주식인수", label: "주식의 인수", frame: "law-share-subscription", frameBox: false },
            { key: "출자이행", label: "출자의 이행(납입)", frame: "law-payment", frameBox: false },
            { key: "기타절차", label: "기타절차", frame: "law-incorp-other", frameBox: false },
          ],
        },
        { key: "설립책임", label: "설립에 관한 책임", frame: "law-incorp-liability", frameBox: false },
        { key: "설립하자", label: "회사설립의 하자", frame: "law-incorp-defect", frameBox: false },
      ],
    },
    {
      key: "주주와주식",
      label: "주주와 주식",
      subs: [
        { key: "주주권", label: "주주 · 주주권", frame: "law-shareholder", frameBox: false },
        { key: "종류주식", label: "종류주식", frame: "law-class-share", frameBox: false },
      ],
    },
    { key: "기관", label: "회사의 기관" },
  ],
};

export const LAW_SUBS_INTRO = {};

/* frame 키 → 컴포넌트 */
export const LAW_FRAMES = {
  "law-company-meaning": LawCompanyMeaningContent,
  "law-company-member": LawCompanyMemberContent,
  "law-company-relation": LawCompanyRelationContent,
  "law-stock-intro": LawStockIntroContent,
  "law-incorp-procedure": LawIncorpProcedureContent,
  "law-articles": LawArticlesContent,
  "law-incorp-steps": LawIncorpStepsContent,
  "law-share-subscription": LawShareSubscriptionContent,
  "law-payment": LawPaymentContent,
  "law-mnemonic": LawMnemonicContent,
  "law-incorp-other": LawIncorpOtherContent,
  "law-incorp-liability": LawIncorpLiabilityContent,
  "law-incorp-defect": LawIncorpDefectContent,
  "law-shareholder": LawShareholderContent,
  "law-class-share": LawClassShareContent,
};

/* 미리보기 시작 위치 */
export const LAW_START_AT = null;

export { LAW_CATEGORIES, LawChapterScreen };
