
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
