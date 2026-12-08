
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
