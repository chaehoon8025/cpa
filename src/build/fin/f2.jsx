
/* ===================================================
   CH.02 화폐의 시간가치 (강의노트 2-1 ~ )
=================================================== */
const F2_EYE = "재무관리 · CH.02 화폐의 시간가치";
/* 시간선(타임라인) — ticks : 시점 라벨, rows : [{ name, c, cells: {시점index: 내용}, note }] */
function FTime({ ticks, rows = [], below, lead = 120, col = 92 }) {
  const n = ticks.length;
  const grid = { display: "grid", gridTemplateColumns: `${lead}px repeat(${n}, ${col}px)`, alignItems: "center" };
  return (
    <div style={{ overflowX: "auto" }}>
      <div style={{ minWidth: lead + n * col, fontSize: 12.5, color: "#C7C2B4" }}>
        <div style={grid}>
          <span />
          {ticks.map((t, i) => (
            <div key={i} style={{ textAlign: "center", ...F_MATH }}>
              {t}
            </div>
          ))}
        </div>
        <div style={grid}>
          <span />
          {ticks.map((t, i) => (
            <div key={i} style={{ borderTop: "1px solid #8A8F98", position: "relative", height: 10 }}>
              <span style={{ position: "absolute", left: "50%", top: -5, height: 10, borderLeft: "1px solid #8A8F98" }} />
            </div>
          ))}
        </div>
        {rows.map((r, k) => (
          <div key={k} style={{ ...grid, marginTop: 6 }}>
            <div style={{ color: r.c || "#C7C2B4", fontSize: 12 }}>{r.name}</div>
            {ticks.map((t, i) => (
              <div key={i} style={{ textAlign: "center", color: r.c || "#C7C2B4", ...F_MATH, fontSize: 12 }}>
                {r.cells[i] ?? ""}
              </div>
            ))}
          </div>
        ))}
        {below && <div style={{ marginTop: 8 }}>{below}</div>}
      </div>
    </div>
  );
}
const FSum = ({ top = "n", bot = "t=1" }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", margin: "0 2px", lineHeight: 1 }}>
    <span style={{ fontSize: 9 }}>{top}</span>
    <span style={{ fontSize: 18 }}>Σ</span>
    <span style={{ fontSize: 9 }}>{bot}</span>
  </span>
);
const F_EQ = { ...F_BOX, ...F_MATH, fontStyle: "normal", fontSize: 13, lineHeight: 2.4, overflowX: "auto", whiteSpace: "nowrap", margin: "6px 0" };

function Fin2BasicContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const R = (p) => (
    <>
      (1 + <Fi>R</Fi>)<sup>{p}</sup>
    </>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F2_EYE} title="제1절 · 제2절 시간가치의 기초 · 한 시점의 현금흐름" />

        <ContentBox accent={ACCENT} label="1. 시간가치의 기초개념 (제1절)">
          <div style={F_P}>
            ① 화폐의 시간가치(time value of money) : 동일한 금액이라 하더라도 발생시점에 따라 서로 다른 가치를 갖는 것을 말한다.
            <br />② 유동성 선호현상(liquidity preference) : 미래의 1원보다는 현재의 1원을 더 선호하는 것을 말한다.
            <br />
            &nbsp;&nbsp;• 시차선호 : 미래의 소비보다는 현재의 소비를 선호
            <br />
            &nbsp;&nbsp;• 투자기회 : 자본의 생산성. 현재의 1원을 생산활동에 투자하여 추가적인 수익창출 가능
            <br />
            &nbsp;&nbsp;• 인플레이션 : 화폐 가치하락으로 인한 화폐의 실질적인 구매력 감소
            <br />
            &nbsp;&nbsp;• 미래의 불확실성 : 미래 현금의 변동성 및 못 받을 가능성의 존재
          </div>
          <FFig title="• 그림 01  유동성 선호의 이유" minWidth={640}>
            <div style={{ display: "grid", gridTemplateColumns: "80px 20px 170px 26px 110px 26px 140px 26px 100px", alignItems: "center", rowGap: 6 }}>
              <div style={{ ...F_NODE, gridRow: "1 / span 4" }}>
                유동성
                <br />
                선호의
                <br />
                이유
              </div>
              <div style={{ color: F_OR, gridRow: "1 / span 4", textAlign: "center" }}>┤</div>
              <div style={F_PILL}>현재소비선호</div>
              <div style={{ color: F_OR, gridRow: "1 / span 2", textAlign: "center" }}>⟩→</div>
              <div style={{ ...F_PILL, gridRow: "1 / span 2" }}>실질이자율</div>
              <div style={{ color: F_OR, gridRow: "1 / span 3", textAlign: "center" }}>⟩→</div>
              <div style={{ ...F_PILL, gridRow: "1 / span 3" }}>
                명목이자율
                <br />
                (무위험이자율)
              </div>
              <div style={{ color: F_OR, gridRow: "1 / span 4", textAlign: "center" }}>⟩→</div>
              <div style={{ ...F_PILL, gridRow: "1 / span 4" }}>기대수익률</div>
              <div style={F_PILL}>자본의 생산성(투자기회)</div>
              <div style={F_PILL}>인플레이션</div>
              <div style={{ color: F_OR, textAlign: "center" }}>→</div>
              <div style={F_PILL}>인플레이션</div>
              <div style={F_PILL}>불확실성</div>
              <div style={{ color: F_OR, textAlign: "center", gridColumn: "4 / span 3" }}>──────────→ 위험프리미엄</div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 미래가치(future value : FV) (제2절)">
          <div style={F_P}>
            ① 현재의 일정금액을 미래 특정시점의 가치로 환산하는 것
            <br />② 원금 및 그동안 발생한 이자에 대해서도 이자가 계산되는 복리계산방법을 사용한다.
            <br />③ 현재의 일정금액(<Fi>CF₀</Fi>)과 동일한 가치를 가지는 <Fi>n</Fi>기간 후의 가치(<Fi>V<sub>n</sub></Fi>)인 미래가치는 1기간 동안의 이자율 <Fi>R</Fi>을 이용하여 계산한다.
          </div>
          <div style={F_EQ}>
            • <Fi>V<sub>n</sub></Fi> = <Fi>CF₀</Fi> × {R(<Fi>n</Fi>)} = <Fi>CF₀ × FVIF(R, n)</Fi>
            <br />• <Fi>FVIF(R, n)</Fi> = {R(<Fi>n</Fi>)} : 미래가치이자요소(future-value interest factor)
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 현재가치(present value : PV)">
          <div style={F_P}>
            ① 미래의 일정금액과 동일한 가치를 가지는 현재의 금액
            <br />② 할인(Discounting) : 할인율(Discount rate)을 이용하여 현재가치를 구하는 과정
            <br />③ <Fi>n</Fi>기간 후에 발생하는 금액(<Fi>CF<sub>n</sub></Fi>)과 동일한 가치를 갖는 현재가치(<Fi>V₀</Fi>)는 1기간 동안의 할인율(이자율) <Fi>R</Fi>을 이용하여 계산한다.
          </div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} /> = <Fi>CF<sub>n</sub></Fi> × {R(<Fi>−n</Fi>)} = <Fi>CF<sub>n</sub> × PVIF(R, n)</Fi>
            <br />• <Fi>PVIF(R, n)</Fi> = <FFrac n="1" d={R(<Fi>n</Fi>)} /> : 현재가치이자요소(present-value interest factor)
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin2-basic" accent={ACCENT} />
      </div>
    </div>
  );
}

function Fin2MultiContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const R = (p) => (
    <>
      (1 + <Fi>R</Fi>)<sup>{p}</sup>
    </>
  );
  const G = (p) => (
    <>
      (1 + <Fi>g</Fi>)<sup>{p}</sup>
    </>
  );
  const box = (c, items) => (
    <div style={{ border: `1px solid ${c}`, borderRadius: 4, background: "rgba(111,168,199,0.08)", padding: "4px 8px", display: "inline-block", lineHeight: 2.2, textAlign: "center" }}>{items}</div>
  );
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F2_EYE} title="제3절 여러시점의 현금흐름의 가치계산" />

        <ContentBox accent={ACCENT} label="1. 미래가치와 현재가치">
          <div style={F_P}>① 여러 시점에 현금흐름이 발생하는 경우 미래가치 계산은 각 시점에서 발생하는 현금흐름의 미래가치를 각각 구하여 합산하는 방식으로 계산한다.</div>
          <div style={F_EQ}>
            • <Fi>V<sub>n</sub></Fi> = <Fi>CF₁</Fi>{R(<Fi>n−1</Fi>)} + <Fi>CF₂</Fi>{R(<Fi>n−2</Fi>)} + ⋯ + <Fi>CF<sub>n−1</sub></Fi>(1 + <Fi>R</Fi>) + <Fi>CF<sub>n</sub></Fi>
            <br />
            &nbsp;&nbsp;&nbsp;= <FSum /> <Fi>CF<sub>t</sub></Fi>
            {R(<Fi>n−t</Fi>)} = <FSum /> <Fi>CF<sub>t</sub> × FVIF(R, n−t)</Fi>
          </div>
          <FFig title="• 그림 02  여러시점의 현금흐름의 미래가치 계산">
            <FTime
              lead={20}
              ticks={["0", "1", "2", "⋯", "n−1", "n"]}
              rows={[{ c: "#C7C2B4", cells: { 1: "CF₁", 2: "CF₂", 3: "⋯", 4: "CF_{n−1}".replace("_{n−1}", "ₙ₋₁"), 5: "CFₙ" } }]}
              below={
                <div style={{ textAlign: "right", paddingRight: 10 }}>
                  {box(
                    F_GR,
                    <>
                      <Fi>CF<sub>n</sub></Fi>
                      <br />
                      <Fi>CF<sub>n−1</sub></Fi>(1 + <Fi>R</Fi>)
                      <br />⋮<br />
                      <Fi>CF₂</Fi>
                      {R(<Fi>n−2</Fi>)}
                      <br />
                      <Fi>CF₁</Fi>
                      {R(<Fi>n−1</Fi>)}
                    </>
                  )}
                  <div style={{ color: F_GR }}>
                    ⬇ <Fi>V<sub>n</sub></Fi> &nbsp;(각 <Fi>CF</Fi>를 <Fi>n</Fi>시점으로 →)
                  </div>
                </div>
              }
            />
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>② 여러 시점에 현금흐름이 발생하는 경우 현재가치 계산은 각 시점에서 발생하는 현금흐름의 현재가치를 각각 구하여 합산하는 방식으로 계산한다.</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={R(1)} /> + <FFrac n={<Fi>CF₂</Fi>} d={R(2)} /> + ⋯ + <FFrac n={<Fi>CF<sub>n−1</sub></Fi>} d={R(<Fi>n−1</Fi>)} /> + <FFrac n={<Fi>CF<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} />
            <br />
            &nbsp;&nbsp;&nbsp;= <FSum /> <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={R(<Fi>t</Fi>)} /> = <FSum /> <Fi>CF<sub>t</sub></Fi>
            {R(<Fi>−t</Fi>)} = <FSum /> <Fi>CF<sub>t</sub> × PVIF(R, t)</Fi>
          </div>
          <FFig title="• 그림 03  여러시점의 현금흐름의 현재가치 계산">
            <FTime
              lead={20}
              ticks={["0", "1", "2", "⋯", "n−1", "n"]}
              rows={[{ cells: { 1: "CF₁", 2: "CF₂", 3: "⋯", 4: "CFₙ₋₁", 5: "CFₙ" } }]}
              below={
                <div>
                  {box(
                    F_BL,
                    <>
                      <FFrac n={<Fi>CF₁</Fi>} d={R("")} />
                      <br />
                      <FFrac n={<Fi>CF₂</Fi>} d={R(2)} />
                      <br />⋮<br />
                      <FFrac n={<Fi>CF<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} />
                    </>
                  )}
                  <span style={{ color: F_BL, marginLeft: 8 }}>← 각 <Fi>CF</Fi>를 0시점으로 할인</span>
                  <div style={{ marginTop: 8, lineHeight: 1.9 }}>
                    <span style={{ color: F_BL }}>
                      ⬇ <Fi>V₀</Fi>
                    </span>
                    &nbsp;&nbsp;
                    <span style={{ color: F_GR }}>
                      ── × {R(<Fi>n</Fi>)} <i>or</i> × <Fi>FVIF(R, n)</Fi> ──→ <Fi>V<sub>n</sub></Fi>
                    </span>
                    <br />
                    <span style={{ color: F_BL, paddingLeft: 46 }}>
                      ←── ÷ {R(<Fi>n</Fi>)} <i>or</i> × <Fi>PVIF(R, n)</Fi> ──
                    </span>
                  </div>
                </div>
              }
            />
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>③ 동일한 현금흐름의 전체 미래가치와 현재가치는 다음과 같은 관계가 존재한다.</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>V<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 영구연금과 고정성장형 영구연금의 현재가치">
          <div style={F_P}>① 영구연금(perpetuity) : 매 기간말 동일한 금액이 영구히 지급되는 현금흐름</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={R(1)} /> + <FFrac n={<Fi>CF</Fi>} d={R(2)} /> + <FFrac n={<Fi>CF</Fi>} d={R(3)} /> + ⋯ = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} />
          </div>
          <FFig title="• 그림 04  영구연금 현금흐름의 현재가치 계산">
            <FTime
              lead={20}
              ticks={["0", "1", "2", "3", "⋯"]}
              rows={[{ cells: { 1: "CF", 2: "CF", 3: "CF", 4: "⋯" } }]}
              below={
                <div>
                  {box(
                    F_BL,
                    <>
                      <FFrac n={<Fi>CF</Fi>} d={R(1)} /> + <FFrac n={<Fi>CF</Fi>} d={R(2)} /> + <FFrac n={<Fi>CF</Fi>} d={R(3)} /> + ⋯
                    </>
                  )}
                  <span style={{ color: F_BL, marginLeft: 8 }}>
                    ⟹ <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} />
                  </span>
                </div>
              }
            />
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>② 고정성장형 영구연금(growing perpetuity) : 매 기간말 고정된 성장률(<Fi>g</Fi>)로 증가하는 금액이 영구히 지급되는 현금흐름</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={R(1)} /> + <FFrac n={<><Fi>CF₁</Fi>{G(1)}</>} d={R(2)} /> + <FFrac n={<><Fi>CF₁</Fi>{G(2)}</>} d={R(3)} /> + ⋯ = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} />
          </div>
          <div style={F_P}>
            • 위 공식을 사용할 때 성장률이 할인율보다 큰 경우(<Fi>R</Fi> &lt; <Fi>g</Fi>)에는 분모가 0보다 작아 현재가치는 음수(−)가 되므로 적용이 불가능하며, 성장률이 할인율과 같은 경우(<Fi>R</Fi> = <Fi>g</Fi>)에는 분모가 0이 되어 수학적으로 정의되지 않아 적용이 불가능하다.
          </div>
          <FFig title="• 그림 05  고정성장 영구연금 현금흐름의 현재가치 계산">
            <FTime
              lead={20}
              col={110}
              ticks={["0", "1", "2", "3", "⋯"]}
              rows={[
                { c: F_OR, cells: { 1: "", 2: "← +g% ", 3: "← +g%", 4: "← +g%" } },
                { cells: { 1: "CF₁", 2: "CF₁(1+g)¹", 3: "CF₁(1+g)²", 4: "⋯" } },
              ]}
              below={
                <div>
                  {box(
                    F_BL,
                    <>
                      <FFrac n={<Fi>CF₁</Fi>} d={R(1)} /> + <FFrac n={<><Fi>CF₁</Fi>{G(1)}</>} d={R(2)} /> + <FFrac n={<><Fi>CF₁</Fi>{G(2)}</>} d={R(3)} /> + ⋯
                    </>
                  )}
                  <span style={{ color: F_BL, marginLeft: 8 }}>
                    ⟹ <Fi>V₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} />
                  </span>
                </div>
              }
            />
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 연금의 현재가치와 미래가치">
          <div style={F_P}>① 연금(annuity) : 매 기간말 동일한 금액이 일정기간 동안만 지급되는 현금흐름</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={R(1)} /> + <FFrac n={<Fi>CF</Fi>} d={R(2)} /> + ⋯ + <FFrac n={<Fi>CF</Fi>} d={R(<Fi>n−1</Fi>)} /> + <FFrac n={<Fi>CF</Fi>} d={R(<Fi>n</Fi>)} />
          </div>
          <div style={F_P}>② 연금의 현재가치</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} /> − <FFrac n={<Fi>CF</Fi>} d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} /> = <Fi>CF</Fi> × {"{"}
            <FFrac n="1" d={<Fi>R</Fi>} /> − <FFrac n="1" d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
            {"}"} = <Fi>CF × PVIFA(R, n)</Fi>
            <br />• <Fi>PVIFA(R, n)</Fi> : 연금의 현재가치이자요소(present value interest factor of annuity)
          </div>
          <div style={F_P}>③ 연금의 미래가치</div>
          <div style={F_EQ}>
            • <Fi>V<sub>n</sub></Fi> = <Fi>V₀</Fi>
            {R(<Fi>n</Fi>)} = <Fi>CF</Fi> × {"{"}
            <FFrac n="1" d={<Fi>R</Fi>} /> − <FFrac n="1" d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
            {"}"}
            {R(<Fi>n</Fi>)}
            <br />
            &nbsp;&nbsp;&nbsp;= <Fi>CF</Fi> × {"{"}
            <FFrac n={R(<Fi>n</Fi>)} d={<Fi>R</Fi>} /> − <FFrac n="1" d={<Fi>R</Fi>} />
            {"}"} = <Fi>CF</Fi> × {"{"}
            <FFrac n={<>{R(<Fi>n</Fi>)} − 1</>} d={<Fi>R</Fi>} />
            {"}"} = <Fi>CF × FVIFA(R, n)</Fi>
            <br />• <Fi>FVIFA(R, n)</Fi> : 연금의 미래가치이자요소(future value interest factor of annuity)
          </div>
          <div style={F_P}>④ 성장연금의 현재가치</div>
          <div style={F_EQ}>
            • <Fi>V₀</Fi> = <Fi>CF₁</Fi> × <FFrac n={<>1 − (<FFrac n={<>1 + <Fi>g</Fi></>} d={<>1 + <Fi>R</Fi></>} />)<sup><Fi>n</Fi></sup></>} d={<Fi>R − g</Fi>} />
          </div>
          <FFig title="• 그림 06  무성장연금의 현재가치" minWidth={640}>
            <FTime
              lead={110}
              col={80}
              ticks={["0", "1", "2", "⋯", "n", "n+1", "⋯"]}
              rows={[
                { name: "영구연금A", c: F_OR, cells: { 0: "A₀ ←", 1: "CF", 2: "CF", 3: "⋯", 4: "CF", 5: "CF", 6: "⋯" } },
                { name: "영구연금B", c: F_BL, cells: { 0: "B₀ ←", 4: "Bₙ ←", 5: "CF", 6: "⋯" } },
                { name: "무성장연금", c: F_GR, cells: { 0: "V₀ ←", 1: "CF", 2: "CF", 3: "⋯", 4: "CF" } },
              ]}
              below={
                <div style={{ ...F_P, lineHeight: 2.6 }}>
                  영구연금 <Fi>A₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} />
                  <br />
                  영구연금 <Fi>B<sub>n</sub></Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} /> ➡ <Fi>B₀</Fi> = <FFrac n={<Fi>B<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} /> = <FFrac n={<Fi>CF</Fi>} d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
                  <br />
                  무성장연금 <Fi>V₀</Fi> = <Fi>A₀</Fi> − <Fi>B₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} /> − <FFrac n={<Fi>CF</Fi>} d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} /> = <Fi>CF</Fi> × {"{"}
                  <FFrac n="1" d={<Fi>R</Fi>} /> − <FFrac n="1" d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
                  {"}"}
                </div>
              }
            />
          </FFig>
          <FFig title="• 그림 07  고정성장연금의 현재가치" minWidth={700}>
            <FTime
              lead={110}
              col={88}
              ticks={["0", "1", "2", "⋯", "n", "n+1", "⋯"]}
              rows={[
                { name: "영구연금A", c: F_OR, cells: { 0: "A₀ ←", 1: "CF₁", 2: "CF₁(1+g)¹", 3: "⋯", 4: "CF₁(1+g)ⁿ⁻¹", 5: "⋯" } },
                { name: "영구연금B", c: F_BL, cells: { 0: "B₀ ←", 4: "Bₙ ←", 5: "CF₁(1+g)ⁿ" } },
                { name: "고정성장연금", c: F_GR, cells: { 0: "V₀ ←", 1: "CF₁", 2: "CF₁(1+g)¹", 3: "⋯", 4: "CF₁(1+g)ⁿ⁻¹" } },
              ]}
              below={
                <div style={{ ...F_P, lineHeight: 2.8 }}>
                  영구연금 <Fi>A₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} />
                  <br />
                  영구연금 <Fi>B<sub>n</sub></Fi> = <FFrac n={<><Fi>CF₁</Fi>{G(<Fi>n</Fi>)}</>} d={<Fi>R − g</Fi>} /> ➡ <Fi>B₀</Fi> = <FFrac n={<Fi>B<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} /> = <FFrac n={<><Fi>CF₁</Fi>{G(<Fi>n</Fi>)}</>} d={<>(<Fi>R − g</Fi>){R(<Fi>n</Fi>)}</>} />
                  <br />
                  고정성장연금 <Fi>V₀</Fi> = <Fi>A₀</Fi> − <Fi>B₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} /> × {"{"}1 − <FFrac n={G(<Fi>n</Fi>)} d={R(<Fi>n</Fi>)} />
                  {"}"} = <Fi>CF₁</Fi> × <FFrac n={<>1 − (<FFrac n={<>1 + <Fi>g</Fi></>} d={<>1 + <Fi>R</Fi></>} />)<sup><Fi>n</Fi></sup></>} d={<Fi>R − g</Fi>} />
                </div>
              }
            />
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 현재가치 · 미래가치 공식 정리">
          <div style={F_SCROLL}>
            <table style={{ ...F_TBL, minWidth: 640 }}>
              <thead>
                <tr>
                  <th style={{ ...F_TH, width: 80 }} />
                  <th style={F_TH}>현재가치</th>
                  <th style={F_TH}>미래가치</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={F_LAB}>일시불</td>
                  <td style={{ ...F_TD, lineHeight: 2.6 }}>
                    <Fi>V₀</Fi> = <FFrac n={<Fi>CF<sub>n</sub></Fi>} d={R(<Fi>n</Fi>)} /> = <Fi>CF<sub>n</sub> × PVIF(R, n)</Fi>
                  </td>
                  <td style={F_TD}>
                    <Fi>V<sub>n</sub></Fi> = <Fi>CF₀</Fi> × {R(<Fi>n</Fi>)} = <Fi>CF₀ × FVIF(R, n)</Fi>
                  </td>
                </tr>
                <tr>
                  <td style={F_LAB}>유한연금</td>
                  <td style={{ ...F_TD, lineHeight: 2.6 }}>
                    ① 무성장 : <Fi>V₀</Fi> = <Fi>CF</Fi> × {"{"}
                    <FFrac n="1" d={<Fi>R</Fi>} /> − <FFrac n="1" d={<><Fi>R</Fi>{R(<Fi>n</Fi>)}</>} />
                    {"}"} = <Fi>CF × PVIFA(R, n)</Fi>
                    <br />② 고정성장 : <Fi>V₀</Fi> = <Fi>CF₁</Fi> × <FFrac n={<>1 − (<FFrac n={<>1 + <Fi>g</Fi></>} d={<>1 + <Fi>R</Fi></>} />)<sup><Fi>n</Fi></sup></>} d={<Fi>R − g</Fi>} />
                  </td>
                  <td style={{ ...F_TD, lineHeight: 2.6 }}>
                    <Fi>V<sub>n</sub></Fi> = <Fi>CF</Fi> × {"{"}
                    <FFrac n={<>{R(<Fi>n</Fi>)} − 1</>} d={<Fi>R</Fi>} />
                    {"}"} = <Fi>CF × FVIFA(R, n)</Fi>
                  </td>
                </tr>
                <tr>
                  <td style={F_LAB}>영구연금</td>
                  <td style={{ ...F_TD, lineHeight: 2.6 }}>
                    ① 무성장 : <Fi>V₀</Fi> = <FFrac n={<Fi>CF</Fi>} d={<Fi>R</Fi>} />
                    <br />② 고정성장 : <Fi>V₀</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<Fi>R − g</Fi>} />
                  </td>
                  <td style={F_TD} />
                </tr>
              </tbody>
            </table>
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin2-multi" accent={ACCENT} />
      </div>
    </div>
  );
}

/* 이자지급 구간 한 줄 (그림 08 · 09) */
function FPay({ head, c, ticks, vals, seg, ear }) {
  const n = ticks.length;
  const grid = { display: "grid", gridTemplateColumns: `repeat(${n}, 1fr)` };
  return (
    <div style={{ margin: "6px 0 14px" }}>
      <div style={{ fontSize: 12.5, color: "#C7C2B4", marginBottom: 4 }}>{head}</div>
      <div style={{ ...grid, fontSize: 12, ...F_MATH }}>
        {ticks.map((t, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            {t}
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `0.5fr repeat(${n - 1}, 1fr) 0.5fr`, color: c, fontSize: 11, textAlign: "center" }}>
        <span />
        {ticks.slice(1).map((_, i) => (
          <div key={i} style={{ borderBottom: `1.5px solid ${c}` }}>
            ↔ {seg}
          </div>
        ))}
        <span />
      </div>
      <div style={{ ...grid, fontSize: 12, marginTop: 3 }}>
        {vals.map((v, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            {v}
          </div>
        ))}
      </div>
      <div style={{ textAlign: "right", color: F_RD, fontSize: 11.5, ...F_MATH }}>{ear}</div>
    </div>
  );
}

function Fin2RateContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const t4 = ["1/1", "3/31", "6/30", "9/30", "12/31"];
  const curve = (pts, c) => ({ t: "fn", f: (x) => pts(x), from: 0, to: 4, c });
  const y = (v) => ((v - 10000) / 1300) * 9;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F2_EYE} title="제4절 · 제5절 연표시이자율 · 연실효이자율 · 평균수익률" />

        <ContentBox accent={ACCENT} label="1. 이자지급기간 (제4절)">
          <div style={F_P}>
            ① 이자지급기간을 1기간으로 하며 1기간이 1년 미만인 경우에는 일반적으로 1년을 기준으로 연환산하여 이자율을 표시한다.
            <br />② 연표시이자율(<Fi>APR</Fi> ; annual percentage rate) : 재투자를 고려하지 않은 단순 연환산 방식 ➡ 시장이자율
            <br />③ 연실효이자율(<Fi>EAR</Fi> ; effective annual rate) : 재투자를 고려한 연환산 방식 ➡ 비교이자율
            <br />④ 일반적으로 시장에서 통용되는 이자율은 연표시이자율(<Fi>APR</Fi>)
          </div>
          <table style={{ ...F_TBL, marginTop: 8 }}>
            <thead>
              <tr>
                <th style={F_TH}>이자지급기간</th>
                <th style={F_TH}>
                  연표시이자율(<Fi>APR</Fi>)
                </th>
                <th style={F_TH}>
                  연실효이자율(<Fi>EAR</Fi>)
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["12개월", "12개월 = 1기간", "12개월 = 1기간"],
                ["6개월", "6개월 = 1기간", "6개월 = 0.5기간"],
                ["3개월", "3개월 = 1기간", "3개월 = 0.25기간"],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i} style={F_TDC}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <FFig title="• 그림 08  연표시이자율(APR 12%)" minWidth={600}>
            <FPay head={<>12개월마다 이자지급 ➡ <span style={{ color: F_OR }}>1년 = 1기간 ➡ 12% × 12/12 = 12%</span></>} c={F_OR} ticks={["1/1", "12/31"]} vals={["10,000", "11,200"]} seg="1기간 12%" ear="EAR = 12%" />
            <FPay head={<>6개월마다 이자지급 ➡ <span style={{ color: F_GR }}>1년 = 2기간 ➡ 12% × 6/12 = 6% ➡ <Fi>APR</Fi> = 6% × 12/6 = 12%</span></>} c={F_GR} ticks={["1/1", "6/30", "12/31"]} vals={["10,000", "10,600", "11,236"]} seg="1기간 6%" ear="EAR = 12.36%" />
            <FPay head={<>3개월마다 이자지급 ➡ <span style={{ color: F_BL }}>1년 = 4기간 ➡ 12% × 3/12 = 3% ➡ <Fi>APR</Fi> = 3% × 12/3 = 12%</span></>} c={F_BL} ticks={t4} vals={["10,000", "10,300", "10,609", "10,927", "11,255"]} seg="1기간 3%" ear="EAR = 12.55%" />
            <FGRow>
              <FG
                w={420}
                h={220}
                xM={4.6}
                yM={10}
                xl=""
                yl=""
                ox={false}
                items={[
                  curve((x) => y(10000 * Math.pow(1.03, x)), F_BL),
                  curve((x) => y(10000 * Math.pow(1.06, x / 2)), F_GR),
                  curve((x) => y(10000 * Math.pow(1.12, x / 4)), F_OR),
                  { t: "pt", x: 0, y: 0, label: "10,000", dx: 4, dy: 14 },
                  { t: "pt", x: 1, y: y(10300), label: "10,300", c: F_BL, dx: -40, dy: -6 },
                  { t: "pt", x: 2, y: y(10609), label: "10,609", c: F_BL, dx: -42, dy: -6 },
                  { t: "pt", x: 2, y: y(10600), label: "10,600", c: F_GR, dx: 5, dy: 13 },
                  { t: "pt", x: 3, y: y(10927), label: "10,927", c: F_BL, dx: -42, dy: -6 },
                  { t: "pt", x: 4, y: y(11255), label: "11,255", c: F_BL },
                  { t: "pt", x: 4, y: y(11236), label: "11,236", c: F_GR, dy: 4 },
                  { t: "pt", x: 4, y: y(11200), label: "11,200", c: F_OR, dy: 12 },
                  { t: "xt", x: 1, y: y(10300), s: "3/31" },
                  { t: "xt", x: 2, y: y(10609), s: "6/30" },
                  { t: "xt", x: 3, y: y(10927), s: "9/30" },
                  { t: "xt", x: 4, y: y(11255), s: "12/31" },
                ]}
              />
            </FGRow>
          </FFig>
          <FFig title="• 그림 09  연실효이자율(EAR 12%)" minWidth={600}>
            <FPay head={<>12개월마다 이자지급 ➡ <span style={{ color: F_OR }}>12개월 = 1기간 ➡ (1 + 12%)¹ − 1 = 12%</span></>} c={F_OR} ticks={["1/1", "12/31"]} vals={["10,000", "11,200"]} seg="1기간 12%" ear="EAR = 12%" />
            <FPay head={<>6개월마다 이자지급 ➡ <span style={{ color: F_GR }}>6개월 = 0.5기간 ➡ (1 + 12%)^0.5 − 1 = 5.83% ➡ <Fi>APR</Fi> = 5.83% × 12/6 = 11.66%</span></>} c={F_GR} ticks={["1/1", "6/30", "12/31"]} vals={["10,000", "10,583", "11,200"]} seg="0.5기간 5.83%" ear="EAR = 12%" />
            <FPay head={<>3개월마다 이자지급 ➡ <span style={{ color: F_BL }}>3개월 = 0.25기간 ➡ (1 + 12%)^0.25 − 1 = 2.87% ➡ <Fi>APR</Fi> = 2.87% × 12/3 = 11.48%</span></>} c={F_BL} ticks={t4} vals={["10,000", "10,287", "10,583", "10,886", "11,200"]} seg="0.25기간 2.87%" ear="EAR = 12%" />
            <FGRow>
              <FG
                w={420}
                h={220}
                xM={4.6}
                yM={10}
                xl=""
                yl=""
                ox={false}
                items={[
                  curve((x) => y(10000 * Math.pow(1.12, x / 4)), "#C7C2B4"),
                  { t: "pt", x: 0, y: 0, label: "10,000", dx: 4, dy: 14 },
                  { t: "pt", x: 1, y: y(10287), label: "10,287", c: F_BL, dx: -42, dy: -6 },
                  { t: "pt", x: 2, y: y(10583), label: "10,583", c: F_GR, dx: -42, dy: -6 },
                  { t: "pt", x: 3, y: y(10886), label: "10,886", c: F_BL, dx: -42, dy: -6 },
                  { t: "pt", x: 4, y: y(11200), label: "11,200", c: F_OR },
                  { t: "xt", x: 1, y: y(10287), s: "3/31" },
                  { t: "xt", x: 2, y: y(10583), s: "6/30" },
                  { t: "xt", x: 3, y: y(10886), s: "9/30" },
                  { t: "xt", x: 4, y: y(11200), s: "12/31" },
                ]}
              />
            </FGRow>
          </FFig>
          <FFig title="• 그림 10  연표시이자율(APR)과 연실효이자율(EAR)의 비교" minWidth={560}>
            <FGRow>
              <FG
                title="(a) 연평균이자율(APR)이 일정할때"
                w={270}
                h={200}
                xM={6}
                yM={10}
                xl="m"
                yl="R"
                items={[
                  { t: "fn", f: (x) => 3 + 6.5 * (1 - Math.exp(-(x - 1) / 1.6)), from: 1, to: 5.7, c: F_GR, label: "EAR" },
                  { t: "line", pts: [[1, 3], [5.7, 3]], c: F_BL, label: "APR" },
                  { t: "pt", x: 1, y: 3 },
                  { t: "pt", x: 2, y: 3 + 6.5 * (1 - Math.exp(-1 / 1.6)), label: "12.36%" },
                  { t: "pt", x: 4, y: 3 + 6.5 * (1 - Math.exp(-3 / 1.6)), label: "12.55%", dy: 14 },
                  { t: "yt", y: 3, s: "12%" },
                  { t: "xt", x: 1, s: "1" },
                  { t: "xt", x: 2, y: 3 + 6.5 * (1 - Math.exp(-1 / 1.6)), s: "2" },
                  { t: "xt", x: 4, y: 3 + 6.5 * (1 - Math.exp(-3 / 1.6)), s: "4" },
                ]}
              />
              <FG
                title="(b) 연실효이자율(EAR)이 일정할때"
                w={270}
                h={200}
                xM={6}
                yM={10}
                xl="m"
                yl="R"
                items={[
                  { t: "line", pts: [[1, 8], [5.7, 8]], c: F_GR, label: "EAR" },
                  { t: "fn", f: (x) => 1.5 + 6.5 * Math.exp(-(x - 1) / 1.6), from: 1, to: 5.7, c: F_BL, label: "APR" },
                  { t: "pt", x: 1, y: 8 },
                  { t: "pt", x: 2, y: 1.5 + 6.5 * Math.exp(-1 / 1.6), label: "11.66%" },
                  { t: "pt", x: 4, y: 1.5 + 6.5 * Math.exp(-3 / 1.6), label: "11.48%" },
                  { t: "yt", y: 8, s: "12%" },
                  { t: "xt", x: 1, s: "1" },
                  { t: "xt", x: 2, y: 8, s: "2" },
                  { t: "xt", x: 4, y: 8, s: "4" },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 이산복리">
          <div style={F_P}>① 1년간 복리계산횟수 <Fi>m</Fi>이 유한한 경우의 이자계산</div>
          <div style={F_EQ}>
            • <Fi>APR</Fi> = <Fi>R × m</Fi>
            <br />• (1 + <Fi>EAR</Fi>) = (1 + <Fi>R</Fi>)<sup><Fi>m</Fi></sup> = (1 + <FFrac n={<Fi>APR</Fi>} d={<Fi>m</Fi>} />)<sup><Fi>m</Fi></sup>
          </div>
          <div style={F_P}>
            ② 다기간 이자계산에 있어 기하평균을 적용한다.
            <br />
            &nbsp;&nbsp;• 2기간 이자율 : (1 + <Fi>R</Fi>)² − 1
            <br />
            &nbsp;&nbsp;• <Fi>n</Fi>기간 이자율 : (1 + <Fi>R</Fi>)<sup><Fi>n</Fi></sup> − 1
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 연속복리">
          <div style={F_P}>① 1년간 복리계산횟수 <Fi>m</Fi>이 무한대(∞)인 경우의 이자계산</div>
          <div style={F_EQ}>
            • (1 + <Fi>EAR</Fi>) = <Fi>e</Fi>
            <sup>
              <Fi>APR<sub>c</sub></Fi>
            </sup>{" "}
            = (1 + <FFrac n={<Fi>APR<sub>d</sub></Fi>} d="∞" />)<sup>∞</sup> &nbsp;&nbsp;(<Fi>APR<sub>c</sub></Fi> : 연속복리이자율, <Fi>APR<sub>d</sub></Fi> : 이산복리이자율)
          </div>
          <div style={F_P}>
            ② 다기간 이자계산에 있어 산술평균을 적용한다.
            <br />
            &nbsp;&nbsp;• 2기간 이자율 : <Fi>e</Fi>
            <sup>
              <Fi>R</Fi>×2
            </sup>
            <br />
            &nbsp;&nbsp;• <Fi>n</Fi>기간 이자율 : <Fi>e</Fi>
            <sup>
              <Fi>R×n</Fi>
            </sup>
          </div>
          <FFig title="• 그림 11  다기간에서의 연속복리와 이산복리" minWidth={560}>
            <FGRow>
              <FG
                title="(a) 다기간 연속복리이자율"
                w={260}
                h={200}
                xM={3.5}
                yM={1.5}
                xl=""
                yl=""
                items={[
                  { t: "fn", f: (x) => Math.exp(0.1 * x) * 1 - 0, from: 0, to: 3.2, c: F_GR },
                  { t: "line", pts: [[0, 1], [0.8, 1.08]], c: F_OR },
                  { t: "pt", x: 0, y: 1, label: "1", dx: -12, dy: 4 },
                  { t: "pt", x: 1, y: Math.exp(0.1), label: "e^10%", dx: -20, dy: -8 },
                  { t: "pt", x: 2, y: Math.exp(0.2), label: "e^20%", dx: -20, dy: -8 },
                  { t: "pt", x: 3, y: Math.exp(0.3), label: "e^30%", dx: -20, dy: -8 },
                  { t: "txt", x: 0.1, y: 0.88, s: "기울기 = 0.1", c: F_OR, size: 10 },
                  { t: "xt", x: 1, y: Math.exp(0.1), s: "1" },
                  { t: "xt", x: 2, y: Math.exp(0.2), s: "2" },
                  { t: "xt", x: 3, y: Math.exp(0.3), s: "3" },
                ]}
              />
              <FG
                title="(b) 다기간 이산복리이자율"
                w={260}
                h={200}
                xM={3.5}
                yM={1.5}
                xl=""
                yl=""
                items={[
                  { t: "fn", f: (x) => Math.pow(1.1, x), from: 0, to: 3.1, c: F_BL },
                  { t: "line", pts: [[0, 1], [1, 1.1]], c: F_OR },
                  { t: "pt", x: 0, y: 1, label: "1", dx: -12, dy: 4 },
                  { t: "pt", x: 1, y: 1.1, label: "1.1", dx: -14, dy: -8 },
                  { t: "pt", x: 2, y: 1.21, label: "1.21", dx: -18, dy: -8 },
                  { t: "pt", x: 3, y: 1.331, label: "1.331", dx: -22, dy: -8 },
                  { t: "txt", x: 0.1, y: 0.88, s: "기울기 = 0.1", c: F_OR, size: 10 },
                  { t: "xt", x: 1, y: 1.1, s: "1" },
                  { t: "xt", x: 2, y: 1.21, s: "2" },
                  { t: "xt", x: 3, y: 1.331, s: "3" },
                ]}
              />
            </FGRow>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", fontSize: 12, color: "#C7C2B4", lineHeight: 1.9, padding: "0 30px" }}>
              <div>
                1년 연속복리 <Fi>R</Fi> = 10% →
                <br />
                2년 연속복리 <Fi>R</Fi> = 20% ──→
                <br />
                3년 연속복리 <Fi>R</Fi> = 30% ────→
              </div>
              <div>
                1년 이산복리 <Fi>R</Fi> = 10% →
                <br />
                2년 이산복리 <Fi>R</Fi> = 21% ──→
                <br />
                3년 이산복리 <Fi>R</Fi> = 33.1% ────→
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox
          accent={ACCENT}
          label={
            <>
              4. 기간별 이자율의 변화와 평균수익률 (제5절) <span style={{ border: `1px solid ${F_BL}`, color: F_BL, borderRadius: 4, padding: "0 4px", fontSize: 10.5 }}>심화</span>
            </>
          }
        >
          <div style={F_P}>① 이산복리 산술평균 : 주어진 수의 합을 수의 개수로 나눈 값</div>
          <div style={F_EQ}>
            • <Fi>R<sub>ave</sub></Fi> = <FFrac n={<>(<sub>0</sub><Fi>R</Fi>₁ + <sub>1</sub><Fi>R</Fi>₂ + <sub>2</sub><Fi>R</Fi>₃)</>} d="3" />
          </div>
          <div style={F_P}>② 이산복리 기하평균 : <Fi>n</Fi>개의 양수 값을 모두 곱한 것의 <Fi>n</Fi>제곱근</div>
          <div style={F_EQ}>
            • (1 + <Fi>R<sub>ave</sub></Fi>)³ = (1 + <sub>0</sub><Fi>R</Fi>₁) × (1 + <sub>1</sub><Fi>R</Fi>₂) × (1 + <sub>2</sub><Fi>R</Fi>₃)
          </div>
          <div style={F_P}>③ 연속복리 기하평균</div>
          <div style={F_EQ}>
            • <Fi>e</Fi>
            <sup>
              <sub>0</sub>R₁
            </sup>{" "}
            × <Fi>e</Fi>
            <sup>
              <sub>1</sub>R₂
            </sup>{" "}
            × <Fi>e</Fi>
            <sup>
              <sub>2</sub>R₃
            </sup>{" "}
            = <Fi>e</Fi>
            <sup>((₀R₁ + ₁R₂ + ₂R₃)/3)×3</sup> = <Fi>e</Fi>
            <sup>
              R<sub>ave</sub>×3
            </sup>
          </div>
          <div style={F_P}>
            ④ 산술평균수익률은 매 기간별 수익률이 상호 독립적임을 가정하고 계산된 평균수익률이므로 미래의 단기 수익률을 예측하는데 유용하다. 그러나 산술평균수익률은 기하평균수익률보다 미래에 대한 좀 더 낙관적인 가정을 하고 있으므로 산술평균수익률은 기하평균수익률보다 크게 나타난다.
            <br />⑤ 기하평균수익률은 투자기간 동안 실제 투자성과에 부응하는 수익률을 가져오는 일정한 연간 수익률이고, 투자수익의 재투자를 가정하므로 과거 성과를 측정하는데 있어서 매우 우월하다.
            <br />⑥ 내부수익률은 내부수익률로 재투자된다는 가정하에 구한 수익률이다.
          </div>
          <FFig title="• 그림 12  기간별 이자율">
            <FTime
              lead={20}
              col={150}
              ticks={["0", "1", "2", "3"]}
              rows={[{ cells: { 0: "", 1: <span style={{ color: F_OR }}>← ₀R₁</span>, 2: <span style={{ color: F_GR }}>← ₁R₂</span>, 3: <span style={{ color: F_BL }}>← ₂R₃</span> } }]}
              below={
                <div style={{ ...F_P, lineHeight: 2.1, paddingLeft: 40 }}>
                  <span style={{ color: F_OR }}>──→</span> (1 + ₀<Fi>R</Fi>₁)
                  <br />
                  <span style={{ color: F_OR }}>──→</span>
                  <span style={{ color: F_GR }}>──→</span> (1 + ₀<Fi>R</Fi>₁) × (1 + ₁<Fi>R</Fi>₂) = (1 + <Fi>R<sub>ave</sub></Fi>)²
                  <br />
                  <span style={{ color: F_OR }}>──→</span>
                  <span style={{ color: F_GR }}>──→</span>
                  <span style={{ color: F_BL }}>──→</span> (1 + ₀<Fi>R</Fi>₁) × (1 + ₁<Fi>R</Fi>₂) × (1 + ₂<Fi>R</Fi>₃) = (1 + <Fi>R<sub>ave</sub></Fi>)³
                </div>
              }
            />
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin2-rate" accent={ACCENT} />
      </div>
    </div>
  );
}
