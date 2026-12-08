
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
