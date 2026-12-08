
/* ===================================================
   CH.04 확실성하 자산의 가치평가 (강의노트 4-1 ~ ) — 손글씨 빨간 ★★
=================================================== */
const F4_EYE = "재무관리 · CH.04 확실성하 자산의 가치평가";
const F4_TITLE = (t) => (
  <>
    {t} <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★★</span>
  </>
);
const fy = (t) => <Hl c={HL_YELLOW}>{t}</Hl>;
const fg = (t) => <Hl c={HL_GREEN}>{t}</Hl>;
const fp = (t) => <Hl c={HL_PINK}>{t}</Hl>;
const fb = (t) => <Hl c={HL_BLUE}>{t}</Hl>;
const fu = (t, c = UL_RED) => <U c={c}>{t}</U>;
function FCase({ title, children }) {
  return (
    <div style={{ border: "1px solid #2E4A36", borderRadius: 6, marginTop: 10, overflow: "hidden" }}>
      <div style={{ background: "#1B2A20", padding: "5px 12px", fontSize: 12, color: "#9BD08A" }}>{title}</div>
      <div style={{ overflowX: "auto", padding: "10px 10px" }}>{children}</div>
    </div>
  );
}

function Fin4MarketContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F4_EYE} title={F4_TITLE("제1절 가치의 개념과 시장균형")} />

        <ContentBox accent={ACCENT} label="1. 시장가격과 내재가치">
          <div style={F_P}>
            ① 시장가격(market price) : 시장의 수요와 공급에 따라 어떤 자산이 시장에서 거래되는 가격
            <br />② {fy("내재가격(intrinsic value) : 어떤 자산의 진정한 값어치")}{" "}
            <FMe>
              <Fi>V<sub>L</sub></Fi> = <FFrac n={<Fi>FCFF</Fi>} d={<Fi>ρ<sup>L</sup></Fi>} />
            </FMe>
            <br />③ 시장가격 &gt; 내재가치 : 수요의 감소로 시장가격의 하락
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;시장가격 = 내재가치 : 시장균형상태
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;시장가격 &lt; 내재가치 : 수요의 증가로 시장가격의 상승
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 시장균형의 과정">
          <div style={F_P}>
            ① 효율적인 시장에서는 항상 시장가격과 내재가치가 동일하다.
            <br />② {fy("새로운 정보가 형성되는 경우 내재가치가 변하고, 시장가격이 내재가치를 따라 변하게 된다")}.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 일물일가의 법칙과 차익거래">
          <div style={F_P}>
            ① {fy("일물일가의 법칙")} : 동일자산은 그 내재가치도 같으므로 동일한 시장가격에 거래되어야 하는 것을 말하며, 시장이 균형상태를 유지할 때 일물일가의 법칙이 성립한다.
            <br />② {fy("불균형으로 인해 내재가치와 시장가치가 다르게 형성되는 경우 차익거래(arbitrage)를 통해 이득을 얻을 수 있다.")}
            <br />③ 지속적인 차익거래로 인해서 내재가치와 시장가격이 수렴하면 시장균형상태에 도달한다.
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(1) 내재가치 기준</b>
            <br />
            자산의 내재가치를 구할 수 있는 경우
          </div>
          <table style={{ ...F_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={{ ...F_TH, width: 150 }}>시장상황</th>
                <th style={F_TH}>차익거래 전략</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={F_TDC}>시장가격 &lt; 내재가치</td>
                <td style={F_TD}>과소평가된 자산을 매입 ➡ 시장가격이 향후 내재가치까지 상승 ➡ 가격 상승 후에 자산을 매도하여 이득을 얻음</td>
              </tr>
              <tr>
                <td style={F_TDC}>시장가격 &gt; 내재가치</td>
                <td style={F_TD}>과대평가된 자산을 공매 ➡ 시장가격이 향후 내재가치까지 하락 ➡ 가격 하락 후에 자산을 매입 및 상환하여 이득을 얻음</td>
              </tr>
            </tbody>
          </table>
          <FCase title="• 사례 01  공매">
            <table style={{ ...F_TBL, minWidth: 560 }}>
              <tbody>
                <tr>
                  <td style={F_TDC} />
                  <td style={F_TDC}>0</td>
                  <td style={F_TDC}>1</td>
                  <td style={F_TDC} />
                </tr>
                {[
                  ["주가", "10,000", "11,000", ""],
                  ["주가상승 예상시", "매입", "매도", ""],
                  [<Fi>CF</Fi>, "− 10,000", "+ 11,000", "이익 : + 1,000"],
                  ["주가", "10,000", "8,000", ""],
                  ["주가하락 예상시", <>1주 차입 + 매도 = <span style={{ color: F_RD }}>공매</span></>, "매입 + 1주 상환", ""],
                  [<Fi>CF</Fi>, "+ 10,000", "− 8,000", "이익 : + 2,000"],
                ].map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} style={j === 0 ? { ...F_TD, textAlign: "right" } : F_TDC}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </FCase>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(2) 동일자산의 시장가격 기준</b>
            <br />
            동일한 자산의 시장가격과 비교하여 자산의 상대적 과소 또는 과대평가를 확인할 수 있는 경우
          </div>
          <table style={{ ...F_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={{ ...F_TH, width: 220 }}>시장상황</th>
                <th style={F_TH}>차익거래 전략</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={F_TDC}>동일자산의 {fy("가격이")} 다른 경우</td>
                <td style={F_TDC}>
                  상대적 저평가 자산 ➡ 매입
                  <br />
                  상대적 고평가 자산 ➡ 매도
                </td>
              </tr>
              <tr>
                <td style={F_TDC}>동일자산의 {fy("수익률이")} 다른 경우</td>
                <td style={F_TDC}>
                  상대적 고수익률 자산 ➡ 매입
                  <br />
                  상대적 저수익률 자산 ➡ 매도
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ ...F_P, marginTop: 6 }}>
            • 가격에 대한 시장균형 조건 : 미래 현금유입액 동일 + 위험 동일 ➡ 현재 시장가격 동일
            <br />• 수익률에 대한 시장균형 조건 : 최초 투자액 동일 + 위험 동일 ➡ 투자수익률 동일
          </div>
          <div style={{ ...F_P, marginTop: 12 }}>
            <b>(3) 가치평가 방법</b>
            <br />① {fy("소득접근법 : 자산을 보유할 때 발생하는 미래 현금흐름의 현재가치의 합계액")}
          </div>
          <div style={F_EQ}>
            <Fi>V</Fi>
            <sub>0</sub> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<><Fi>E</Fi>(<Fi>R</Fi>)</>} /> = <span style={{ fontStyle: "normal" }}><FFrac n="투자로 인해 발생하는 미래 현금흐름" d="투자로 인해 포기하는 정상수익률(자본비용)" /></span>
            <span style={{ marginLeft: 28 }}>
              <FMe>
                <Fi>V</Fi>
                <sub>0</sub> = <FFrac n={<Fi>CEQ</Fi>} d={<Fi>R<sub>f</sub></Fi>} /> &nbsp;=&nbsp; <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<Fi>R</Fi>} />
              </FMe>
            </span>
          </div>
          <div style={{ ...F_EQ, border: `1.5px solid ${F_RD}` }}>
            무위험자산가치 = <FFrac n="확실한 CF" d={<Fi>R<sub>f</sub></Fi>} />
            <span style={{ marginLeft: 26 }} />
            위험자산가치 = <FFrac n="기대 CF" d={<><Fi>E</Fi>(<Fi>R</Fi>)</>} />
            <br />
            채권가치 = <FFrac n="이자 + 원금" d={<>만기수익률(<Fi>YTM</Fi>)</>} />
            <span style={{ marginLeft: 14 }}>
              <FMe>
                ← <Fi>k<sub>d</sub></Fi> = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>B</sub></Fi>
              </FMe>
            </span>
            <br />
            주식가치 = <FFrac n="배당 + 처분가" d={<>자기자본비용(<Fi>k<sub>e</sub></Fi>)</>} />
            <span style={{ marginLeft: 14 }}>
              <FMe>
                ← <Fi>k<sub>e</sub><sup>L</sup></Fi> = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>S</sub><sup>L</sup></Fi>
              </FMe>
            </span>
            <br />
            기업가치 = <FFrac n={<Fi>FCFF</Fi>} d={<>가중평균자본비용(<Fi>k<sub>0</sub></Fi>)</>} />
            <span style={{ marginLeft: 14 }}>
              <FMe>
                ← <Fi>k<sub>0</sub><sup>L</sup></Fi> = <Fi>k<sub>e</sub><sup>L</sup></Fi> × <FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + <Fi>k<sub>d</sub></Fi>(1 − <Fi>t</Fi>) × <FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} />
              </FMe>
            </span>
          </div>
          <div style={F_P}>
            ② {fy("시장접근법 : 시장에서 거래되는 동일 또는 유사한 자산의 시장가격을 이용(일물일가의 법칙)")}
            <br />
            <span style={{ paddingLeft: 18 }}>
              <FMe>
                + <Fi>C</Fi><sub>0</sub> = + <Fi>S</Fi><sub>0</sub> + <Fi>P</Fi><sub>0</sub> − <Fi>PV</Fi>(<Fi>X</Fi>) &nbsp;&nbsp;/&nbsp;&nbsp; + <Fi>C</Fi><sub>0</sub> = Δ<sub>c</sub> × <Fi>S</Fi><sub>0</sub> − Δ<sub>c</sub> × <Fi>H</Fi><sub>0</sub>
              </FMe>
            </span>
            <br />
            <span style={{ textDecoration: `line-through ${CRITICAL_COLOR} 2px` }}>③ 자산접근법 : 자산 취득원가 기준</span>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin4-market" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제2절 소득접근법 · 제3절 시장접근법 (4-3 ~ 4-4) ---------- */
function Fin4IncomeContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const pv = (cf, n) => (
    <>
      + <FFrac n={cf} d={<>(1 + 10%)<sup>{n}</sup></>} />
    </>
  );
  const fv = (cf, n) => (
    <span style={{ color: F_GR }}>
      +{cf}(1 + 10%)<sup>{n}</sup>
    </span>
  );
  const rows = [
    ["V₀ = 482", [pv(100, 1), pv(200, 2), pv(300, 3)], "W₀ = 482"],
    ["V₁ = 430", [<span style={{ color: F_GR }}>+100</span>, pv(200, 1), pv(300, 2)], "W₁ = 530"],
    ["V₂ = 273", [fv(100, 1), <span style={{ color: F_GR }}>+200</span>, pv(300, 1)], "W₂ = 583"],
    ["V₃ = 0", [fv(100, 2), fv(200, 1), <span style={{ color: F_GR }}>+300</span>], "W₃ = 641"],
  ];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F4_EYE} title={F4_TITLE("제2절 소득접근법 · 제3절 시장접근법")} />

        <ContentBox accent={ACCENT} label="제2절 소득접근법에 의한 가치평가">
          <div style={F_P}>
            <FMe>Part Ⅰ ~ Ⅲ</FMe>
            <br />
            <b>1. 내재가치와 순현재가치</b>
            <br />① 자산의 투자수익률이 시장이자율과 같아지는 수준에서 균형가격이 형성되며, 이 가격이 자산의 내재가치가 된다.
            <br />② {fy("자산의 내재가치는 미래 현금유입액을 시장이자율로 할인하여 구한다.")}
          </div>
          <div style={F_EQ}>
            자산의 내재가치(균형가치) = <FSum /> <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} />
            <span style={{ marginLeft: 16, fontSize: 12 }}>(<Fi>R</Fi> : 시장이자율)</span>
          </div>
          <div style={F_P}>
            ③ {fy("시장이자율은 투자에 대한 기회비용의 성격을 갖는다")}
            <br />④ 순현재가치(<Fi>NPV</Fi> ; net present value) : 투자로 인한 현재부의 증가분
          </div>
          <div style={F_EQ}>
            <Fi>NPV</Fi> = 내재가치 − 투자액 = <FSum /> <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} /> − 투자액 = 현금유입액의 현가 − 현금유출액의 현가
          </div>
          <div style={{ border: `2px solid ${HL_YELLOW}`, borderRadius: 4, overflowX: "auto", marginTop: 6 }}>
            <table style={{ ...F_TBL, minWidth: 480 }}>
              <tbody>
                {[
                  ["투자수익률 > 시장이자율", "NPV > 0", "투자금액 < 내재가치"],
                  ["투자수익률 = 시장이자율", "NPV = 0", "투자금액 = 내재가치"],
                  ["투자수익률 < 시장이자율", "NPV < 0", "투자금액 > 내재가치"],
                ].map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} style={F_TDC}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ ...F_P, marginTop: 6, color: CRITICAL_COLOR }}>투자수익률 : 미래 현금유입액의 현재가치를 투자액과 일치시키는 수익률 → 내부수익률</div>

          <div style={{ ...F_P, marginTop: 12 }}>
            <b>2. 현금흐름과 내재가치 그리고 부(wealth)</b>
            <br />① 각 시점별 가치는 평가시점 이후부터 발생하는 현금흐름의 현재가치이다.
            <br />② 투자자의 부(wealth) : 가치평가시점 이전에 발생한 현금흐름의 재투자까지 고려한 것
          </div>
          <FFig title="• 그림 01  내재가치와 부(wealth)" minWidth={640}>
            <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 1fr 1fr 90px", alignItems: "center", rowGap: 8, fontSize: 12.5, color: F_BL, ...F_MATH, fontStyle: "normal" }}>
              <span />
              {["1", "2", "3"].map((t) => (
                <div key={t} style={{ textAlign: "center", color: "#C7C2B4" }}>
                  {t}
                </div>
              ))}
              <span />
              <div style={{ color: "#C7C2B4" }}>0</div>
              <div style={{ gridColumn: "2 / span 3", borderTop: "1px solid #8A8F98", display: "flex", justifyContent: "space-around", color: "#C7C2B4", paddingTop: 2 }}>
                <span>100</span>
                <span>200</span>
                <span>300</span>
              </div>
              <span />
              <div>
                <FMe>내재가치</FMe>
              </div>
              <span />
              <span />
              <span />
              <div>
                <span style={{ color: CRITICAL_COLOR, fontSize: 12 }}>부</span>
              </div>
              {rows.map(([v, cells, w], i) => (
                <React.Fragment key={i}>
                  <div>{v}</div>
                  <div style={{ gridColumn: "2 / span 3", border: `1px solid ${F_OR}`, borderRadius: 8, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", alignItems: "center", padding: "4px 0", textAlign: "center" }}>
                    {cells.map((c, j) => (
                      <span key={j}>{c}</span>
                    ))}
                  </div>
                  <div style={{ color: F_OR }}>→ {w}</div>
                </React.Fragment>
              ))}
            </div>
          </FFig>

          <div style={{ ...F_P, marginTop: 12 }}>
            <b>3. 주식과 채권의 가치평가</b>
            <br />① 주식 : 미래에 유입되는 배당금과 처분가액의 현재가치 <FMe>cf) 10-7</FMe>
            <br />② 채권 : 미래에 유입되는 이자와 원금의 현재가치 <FMe>cf) 20-2</FMe>
          </div>
          <div style={{ ...F_P, marginTop: 12 }}>
            <b>4. 기업과 투자안의 가치평가</b>
            <br />① 기업 가치 : 기업이 영업활동을 통해 발생시키는 미래 현금흐름의 현재가치
            <br />② 투자안 가치 : 투자안으로 인해 추가적으로 유입되는 미래 현금흐름의 현재가치
            <br />
            &nbsp;&nbsp;• 투자안 가치 = 투자 후 기업가치 − 투자 전 기업가치
            <br />③ 투자안의 가치평가시 투자로 인한 증분 현금흐름만을 이용하여 가치평가를 수행해야 함에 주의해야 한다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제3절 시장접근법에 의한 가치평가">
          <div style={F_P}>
            <FMe>Part Ⅳ ~ Ⅴ</FMe>
            <br />
            어떤 자산과 동일한 자산이 시장에서 거래된다면 그 자산의 균형가격은 동일자산의 시장가격이 된다. 완벽히 동일한 자산이 없는 경우 유사한 자산 이용하여 구할 수 있다.
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin4-income" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 기업의 현금흐름 측정 (4-5 ~ 4-8) ---------- */
function FTaxTree({ withStock }) {
  const W = 620,
    H = 190;
  const T = (x, y, s, c = "#C7C2B4", a = "middle", sz = 12) => (
    <text x={x} y={y} fill={c} fontSize={sz} textAnchor={a} fontFamily="'Times New Roman', serif">
      {s}
    </text>
  );
  const box = (x, y, w, h, lines) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="none" stroke="#C7C2B4" />
      {lines.map((l, i) => T(x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * 16 + 4, l, "#EDE7D9"))}
    </g>
  );
  const down = (x, y1, y2) => <path d={`M${x} ${y1} L${x} ${y2}`} stroke="#C7C2B4" markerEnd="url(#fArr)" />;
  return (
    <svg width={W} height={H} style={{ display: "block" }}>
      <defs>
        <marker id="fArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill="#C7C2B4" />
        </marker>
      </defs>
      {box(10, 62, 110, 50, ["EBIT", "(세전이익)"])}
      <path d="M120 87 L150 87 L190 30 L520 30" fill="none" stroke="#C7C2B4" markerEnd="url(#fArr)" />
      <path d="M150 87 L190 135 L520 135" fill="none" stroke="#C7C2B4" markerEnd="url(#fArr)" />
      {box(525, 12, 80, 36, ["채권자"])}
      {box(525, 117, 80, 36, ["주주"])}
      {T(160, 55, "I")}
      {T(130, 130, "EBIT − I")}
      {T(450, 22, "I(1 − t_b)".replace("t_b", "tᵦ"))}
      {!withStock && T(450, 50, "= I − I × tᵦ", F_OR)}
      {down(390, 30, 52)}
      {T(390, 68, "이자소득세(tᵦ)", F_OR)}
      {withStock ? T(255, 127, "(EBIT − I)(1 − t)") : null}
      {withStock ? T(410, 127, "(EBIT − I)(1 − t)(1 − tₛ)") : T(430, 127, "(EBIT − I)(1 − t)")}
      {!withStock && T(430, 154, "= EBIT(1 − t) − I + I × t", F_OR)}
      {down(250, 135, 160)}
      {T(250, 176, "법인세(t)", F_RD)}
      {withStock && down(380, 135, 160)}
      {withStock && T(380, 176, "주식소득세(tₛ)", F_GR)}
      {withStock && T(440, 168, "[ 배당소득세", F_GR, "start", 11)}
      {withStock && T(440, 184, "  자본이득세", F_GR, "start", 11)}
    </svg>
  );
}

function Fin4FirmCFContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const gr = (t) => <span style={{ color: F_GR }}>{t}</span>;
  const bl = (t) => <span style={{ color: F_BL }}>{t}</span>;
  const or = (t) => <span style={{ color: F_OR }}>{t}</span>;
  const rd = (t) => <span style={{ color: F_RD }}>{t}</span>;
  const rs = <span style={{ color: CRITICAL_COLOR }}>★</span>;
  const BS = (title, rows) => (
    <div style={{ flex: 1, minWidth: 300 }}>
      <div style={{ textAlign: "center", borderBottom: "1px solid #8A8F98", paddingBottom: 4 }}>{title}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        {rows.map((col, i) => (
          <div key={i} style={{ borderLeft: i ? "1px solid #8A8F98" : "none", padding: "4px 8px", lineHeight: 1.75 }}>
            {col.map(([d, t], k) => (
              <div key={k} style={{ paddingLeft: d * 12 }}>
                {t}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F4_EYE} title={F4_TITLE("제4절 기업의 현금흐름 측정")} />

        <ContentBox accent={ACCENT} label="1. 재무상태표의 재구성">
          <div style={F_P}>
            ① 차변 : 자산. 자금의 운용상태
            <br />② 대변 : 부채와 자본. 자금의 조달상태
            <br />③ 채권자로부터 조달된 자금은 부채(타인자본)로 분류하고 주주로부터 조달된 자금은 자기자본으로 분류한다.
            <br />④ 매입채무나 미지급금과 같이 영업활동 중에 발생한 부채는 채권자로부터 조달한 자금이 아니므로 순운전자본에서 차감하여 나타낸다.
            <br />⑤ 영업자산은 기업의 영업활동에 필요한 기본적 자산으로 순운전자본과 고정자산으로 분류한다.
            <br />⑥ {fy("순운전자본(NWC ; net working capital)이란 유동자산에서 유동부채를 차감한 것으로 기업의 운영에 필요한 영업자산 중 단기간 내에 현금화되는 것을 의미한다")}.
            <br />⑦ {fy("영업고정자산(FA ; fixed asset)은 기업이 영업활동을 위해 사용중인 토지나 건물, 기계장치 등을 말한다")}.
            <br />⑧ 비영업자산은 유동자산인지 비유동자산인지 구분하지 않고 기업의 영업과 무관한 자산을 말한다.
          </div>
          <FFig title="• 그림 02  재무상태표의 재구성 사례" minWidth={640}>
            <div style={{ display: "flex", gap: 24, fontSize: 12.5, color: "#C7C2B4" }}>
              {BS("재무상태표(회계)", [
                [[0, "자산"], [1, "유동자산"], [2, "현금및현금성자산"], [2, "매출채권"], [2, "재고자산"], [0, " "], [1, "비유동자산"], [2, "장기매출채권"], [2, "유형자산"], [2, "무형자산"], [2, "투자부동산"], [2, <Fi>FVPL & FVOCI</Fi>]],
                [[0, "부채"], [1, "유동부채"], [2, "매입채무"], [2, "미지급비용"], [2, "단기차입금"], [2, "유동성장기차입금"], [1, "비유동부채"], [2, "장기매입채무"], [2, "장기차입금"], [2, "사채"], [0, " "], [0, "자본"], [1, "자본금"], [1, "이익잉여금"]],
              ])}
              {BS("재무상태표(재무관리)", [
                [[0, "자산"], [1, bl("영업자산(OA)")], [2, bl("순운전자본(NWC)")], [3, "장단기매출채권"], [3, "재고자산"], [3, <>{or("(−)")}장단기매입채무</>], [3, <>{or("(−)")}미지급비용</>], [2, bl("고정자산(FA)")], [3, "유형자산"], [3, "무형자산"], [0, " "], [0, "비영업자산(NOA)"], [1, "나머지"]],
                [[0, "부채"], [1, rd("타인자본(이자부부채)")], [2, "단기차입금"], [2, "유동성장기차입금"], [2, "장기차입금"], [2, "사채"], [0, " "], [0, " "], [0, " "], [0, " "], [0, " "], [0, rd("자본")], [1, "자본금"], [1, "이익잉여금"]],
              ])}
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 손익계산서의 수정과 영업현금흐름의 추정">
          <div style={F_P}>
            ① 수익 : 영업활동에 따른 현금수입 가산(현금유입)
            <br />② 비용 : 영업활동에 따른 현금비용 차감(현금유출)
            <br />③ {fy("감가상각비 : 감가상각비는 현금유출이 없는 비용이지만 비용계상에 따른 법인세 절세효과를 현금유입으로 고려")}
            <br />④ {fy("금융비용 제외 : 이자비용과 배당은 영업활동과 무관한 비용이므로 제외(자본비용으로 반영)")}
            <br />⑤ {fy("세후 기준 : 영업현금흐름을 측정할 때 영업활동과 관련된 법인세만 현금유출로 고려")}
            <br />⑥ {fy("영업현금흐름(OCF ; operating cash flow) : 자금조달활동에 영향을 받지 않고, 기업의 정상적인 영업활동에서 발생하는 현금흐름")}
          </div>
          <div style={{ ...F_EQ, border: `1.5px solid ${F_RD}`, color: F_RD }}>
            {rs} <Fi>OCF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi>
            <span style={{ marginLeft: 18 }}>
              <FMe>→ 감가상각비를 포함해서 세금계산 → 비현금비용 순금액 가산</FMe>
            </span>
            <br />
            <span style={{ paddingLeft: 52 }}>
              = <Fi>EBITDA</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> × <Fi>t</Fi>
            </span>
            <span style={{ marginLeft: 18 }}>
              <FMe>→ 감가상각비를 제외하고 세금계산 → 비현금비용 순금액 가산</FMe>
            </span>
          </div>
          <div style={F_P}>
            ⑦ <Fi>EBITDA</Fi> ; earnings before interest, taxes, and depreciation and amortization
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<Fi>EBIT</Fi>(영업이익) ; earnings before interest and taxes
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<Fi>NOPAT</Fi>(세후영업이익) ; net operating profit after tax
          </div>
          <FFig title="• 그림 03  손익계산서의 재구성" minWidth={620}>
            <table style={{ ...F_TBL, fontSize: 12.5 }}>
              <thead>
                <tr>
                  <th style={F_TH}>포괄손익계산서</th>
                  <th style={F_TH}>영업현금흐름 손익계산서</th>
                  <th style={F_TH} colSpan={2}>
                    영업현금흐름(<Fi>OCF</Fi>)
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  [["매출액", "(−)매출원가"], ["영업활동 관련 현금수익", "(−)영업활동 관련 현금비용"], [], [or(<Fi>R</Fi>), or(<>(−)<Fi>C</Fi></>)]],
                  [["매출총이익", "(−)판매관리비"], ["감가상각비 차감전 영업이익", "(−)감가상각비(비현금비용)"], [], [rd(<Fi>EBITDA</Fi>), or(<>(−)<Fi>Dep</Fi></>)]],
                  [["영업이익", "(±)기타수익비용", "(±)금융수익비용"], ["영업이익", "(±)유형자산처분손익", "(−)이자비용"], [" ", " ", <>(−)<Fi>I</Fi></>], [rd(<Fi>EBIT</Fi>)]],
                  [["법인세비용차감전손익", "(−)법인세비용"], ["법인세비용차감전손익", "법인세비용"], [<Fi>EBT</Fi>, <>(−)<Fi>T</Fi></>], [" ", or(<>(−)<Fi>T</Fi></>)]],
                  [["당기순이익", "(±)기타포괄손익"], ["당기순이익"], [<Fi>NI</Fi>], [rd(<Fi>NOPAT</Fi>), or(<>(+)<Fi>Dep</Fi></>)]],
                  [["총포괄손익"], [], [], [rd(<Fi>OCF</Fi>)]],
                ].map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} style={F_TDC}>
                        {c.map((l, k) => (
                          <div key={k}>{l}</div>
                        ))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 과세체계">
          <FFig title="• 그림 04  영업이익에 대한 과세" minWidth={630}>
            <FTaxTree withStock />
            <div style={{ textAlign: "center", fontSize: 12, color: "#C7C2B4", margin: "4px 0 14px" }}>(a) 주식소득세가 있는 경우</div>
            <FTaxTree />
            <div style={{ textAlign: "center", fontSize: 12, color: "#C7C2B4", marginTop: 4 }}>(b) 주식소득세가 없는 경우</div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 잉여현금흐름">
          <div style={F_P}>
            ① 현금유입 : 영업활동으로 인한 영업현금흐름
            <br />② 현금유출 : 성장이나 유지를 위한 영업자산에 대한 지속적인 재투자
            <br />
            &nbsp;&nbsp;• 기말 장부가액과 기초 장부가액의 차이를 이용하여 재투자액을 측정
            <br />
            &nbsp;&nbsp;• 자본적 지출(<Fi>CAPEX</Fi> ; capital expenditure) : 영업고정자산에 대한 추가 투자액
            <br />
            &nbsp;&nbsp;• 고정자산 총투자 = 기말 장부가액 − 기초 장부가액 + 감가상각비
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;고정자산 순투자 = 기말 장부가액 − 기초 장부가액
            <br />③ {fy("잉여현금흐름(FCF ; free cash flow) 또는 기업잉여현금흐름(FCFF ; free cash flow of the firm) : 영업활동으로 인한 영업현금흐름에서 성장이나 유지를 위한 영업자산에 대한 투자를 차감하여 구한 현금흐름")}
          </div>
          <div style={{ ...F_EQ, border: `1.5px solid ${F_RD}`, color: F_RD, lineHeight: 2.9 }}>
            <span style={{ color: CRITICAL_COLOR }}>★★★</span> <Fi>FCFF</Fi> = <Fi>OCF</Fi> − <FUnder cap={<FMe>현금유출</FMe>}>영업자산 재투자</FUnder>
            <br />
            <span style={{ paddingLeft: 66 }}>
              = <Fi>OCF</Fi> − (<Fi>Dep</Fi> + <FUnder cap={<FMe>영업자산의 증감</FMe>}><Fi>ΔOA</Fi></FUnder>)
            </span>
            <br />
            <span style={{ paddingLeft: 66 }}>
              = <Fi>OCF</Fi> − (<Fi>Dep</Fi> + <FUnder cap={<FMe>고정자산</FMe>}><Fi>ΔFA</Fi></FUnder> + <FUnder cap={<FMe>순운전자본</FMe>}><Fi>ΔNWC</Fi></FUnder>)
            </span>
            <br />
            <span style={{ paddingLeft: 66 }}>= <Fi>OCF</Fi> − (자본적지출 + 추가순운전자본)</span>
          </div>
          <div style={F_P}>
            • <Fi>ΔOA</Fi> = 기말영업자산 − 기초영업자산
            <br />
            &nbsp;&nbsp;<Fi>ΔFA</Fi> = 기말고정자산 − 기초고정자산
            <br />
            &nbsp;&nbsp;<Fi>ΔNWC</Fi> = 기말순운전자본 − 기초순운전자본
            <br />
            {rs} 유한 <Fi>FCFF</Fi> : {gr("유지")}를 위한 재투자 없음. {bl("성장")}을 위한 재투자 없음
          </div>
          <div style={F_EQ}>
            <Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<Fi>ΔFA</Fi>)} + {bl(<Fi>ΔNWC</Fi>)})
            <br />
            <span style={{ paddingLeft: 48 }}>
              = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<>(−<Fi>Dep</Fi>)</>)} + {bl("0")}) = {rd(<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi></>)}
            </span>
          </div>
          <div style={F_P}>
            {rs} 무성장영구 <Fi>FCFF</Fi> : {gr("유지")}를 위한 재투자 {or("있음")}. {bl("성장")}을 위한 재투자 없음
          </div>
          <div style={F_EQ}>
            <Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<Fi>ΔFA</Fi>)} + {bl(<Fi>ΔNWC</Fi>)})
            <br />
            <span style={{ paddingLeft: 48 }}>
              = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl("0")} + {bl("0")}) = {rd(<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)</>)}
            </span>
          </div>
          <div style={F_P}>
            ⑥ 성장영구 <Fi>FCFF</Fi> : {gr("유지")}를 위한 재투자 {or("있음")}. {bl("성장")}을 위한 재투자 {or("있음")}
          </div>
          <div style={F_EQ}>
            <Fi>FCFF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<Fi>ΔFA</Fi>)} + {bl(<Fi>ΔNWC</Fi>)})
            <br />
            <span style={{ paddingLeft: 48 }}>
              = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − ({gr(<Fi>Dep</Fi>)} + {bl(<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>) × <Fi>R</Fi></>)}) = {rd(<><Fi>EBIT</Fi>(1 − <Fi>t</Fi>)(1 − <Fi>R</Fi>)</>)}
            </span>
          </div>
          <div style={{ ...F_P, textAlign: "right" }}>
            <FMe>cf) 11-4</FMe>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin4-firmcf" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제5절 투자안의 현금흐름 측정 (4-9 ~ 4-10) ---------- */
function Fin4ProjectContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sb = (t) => <sub style={{ fontStyle: "normal", fontSize: 10 }}>{t}</sub>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F4_EYE} title={F4_TITLE("제5절 투자안의 현금흐름 측정")} />

        <ContentBox accent={ACCENT} label="1. 증분현금흐름의 측정">
          <div style={F_P}>
            ① 투자로 인한 가치증가분을 파악하기 위해 투자후의 현금흐름과 투자전의 현금흐름의 차액인 증분 기준으로 투자안의 현금흐름을 측정한다.
            <br />
            &nbsp;&nbsp;• {fy("투자안의 증분현금흐름(ΔCF) = 투자 후 현금흐름 − 투자 전 현금흐름")}
            <br />
            &nbsp;&nbsp;• 투자안의 가치 = 투자 후 기업가치 − 투자 전 기업가치
          </div>
          <div style={F_EQ}>
            투자안의 가치 = <FSum /> <FFrac n={<>투자 후 현금흐름{sb("t")}</>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} /> − <FSum /> <FFrac n={<>투자 전 현금흐름{sb("t")}</>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} />
            <br />
            <span style={{ paddingLeft: 92 }}>
              = <FSum /> <FFrac n={<>증분현금흐름{sb("t")}</>} d={<>(1 + <Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} />
            </span>
          </div>
          <div style={F_P}>
            ② {fy("증분기준 적용시 주의사항")}
            <br />
            &nbsp;&nbsp;❶ 신규투자로 인해 포기하는 기회비용 또는 기회현금흐름은 차감하되 이중계산 오류 주의해야 한다. 기회비용 또는 기회현금흐름은 어떤 투자안을 선택할 때 포기해야 하는 대안 중 가장 좋은 대안을 말한다.
            <br />
            &nbsp;&nbsp;❷ 신규투자로 인한 부수적인 효과나 잠식비용을 고려해야 한다. 잠식비용은 현금흐름에서 차감하고, 부수적인 효과는 현금흐름에 가산한다.
            <br />
            &nbsp;&nbsp;❸ 매몰비용은 현재의 의사결정과 관계없으므로 투자안의 현금흐름에 포함하지 않는다. <FMe>cf) 예제3</FMe>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 대체투자안의 현금흐름">
          <div style={F_P}>
            <b>(1) 투자 시작시점의 현금흐름</b>
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            <Fi>CF</Fi>
            {sb("최초")} = − 구입액{sb("신")} + 세액공제{sb("신")} + 처분액{sb("구")} − (처분액{sb("구")} − 장부가{sb("구")}) × <Fi>t</Fi> − <Fi>ΔNWC</Fi>
          </div>
          <div style={F_P}>
            • − 구입액{sb("신")} + 세액공제{sb("신")} : 새로운 기계장치의 구입에 따른 현금유출 및 투자세액공제 현금유입
            <br />• {fy(<>+ 처분액{sb("구")} − (처분액{sb("구")} − 장부가{sb("구")}) × t : 구기계장치 처분에 따른 현금유입 및 처분손익에 따른 법인세효과</>)}
            <br />• − <Fi>ΔNWC</Fi> : 순운전자본 추가투자로 인한 현금유출 차감
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(2) 투자 중의 현금흐름</b>
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            <Fi>CF</Fi>
            {sb("내용연수 중")} = (<Fi>ΔR</Fi> − <Fi>ΔC</Fi>)(1 − <Fi>t</Fi>) + <Fi>ΔDep</Fi> × <Fi>t</Fi>
          </div>
          <div style={F_P}>
            • (<Fi>ΔR</Fi> − <Fi>ΔC</Fi>)(1 − <Fi>t</Fi>) : 현금수익의 증가 또는 비용의 절감 등 현금유출입의 변화
            <br />• + <Fi>ΔDep</Fi> × <Fi>t</Fi> : 감가상각비 변화의 절세효과를 고려
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(3) 투자 종료시점의 현금흐름</b>
          </div>
          <div style={{ ...F_EQ, color: F_BL }}>
            <Fi>CF</Fi>
            {sb("종료")} = (<Fi>ΔR</Fi> − <Fi>ΔC</Fi>)(1 − <Fi>t</Fi>) + <Fi>ΔDep</Fi> × <Fi>t</Fi> + 잔존가치{sb("신")} − 잔존가치{sb("구")} + <Fi>ΔNWC</Fi>
          </div>
          <div style={F_P}>
            • {fy(<>+ 잔존가치{sb("신")} − 잔존가치{sb("구")} : 신기계 잔존가치는 투자종료시점에 처분으로 처리. 처분손익이 있는 경우 처분손익에 따른 법인세효과 고려. 구기계 잔존가치는 처분 기회현금흐름으로 차감</>)}
            <br />• + <Fi>ΔNWC</Fi> : 순운전자본은 감가상각하지 않고 투자종료시 전액 회수되는 것으로 처리
          </div>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>(4) 순운전자본의 현금흐름</b>
            <br />
            순운전자본이 매기 증감이 있다면 증가는 현금유출로, 감소는 현금유입으로 처리
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin4-project" accent={ACCENT} />
      </div>
    </div>
  );
}
