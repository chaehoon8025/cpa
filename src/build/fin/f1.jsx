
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
