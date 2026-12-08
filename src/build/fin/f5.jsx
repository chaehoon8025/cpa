
/* ===================================================
   CH.05 자본예산기법 (강의노트 5-1 ~ 5-16) — 손글씨 빨간 ★
=================================================== */
const F5_EYE = "재무관리 · CH.05 자본예산기법";
const F5_TITLE = (t) => (
  <>
    {t} <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★</span>
  </>
);
const F5_RED = { color: CRITICAL_COLOR, fontSize: 12 };

/* 음수 영역이 있는 그래프 (데이터 좌표: x[x0,x1], y[y0,y1]) — x축은 y=0
   items: {t:"fn", f, from, to, c, w} / {t:"pt", x, y, c} / {t:"txt", x, y, s, c, a, size, it}
          {t:"vl", x, y0, y1, c, dash} / {t:"hl", y, x0, x1, c, dash} / {t:"yt", y, s} / {t:"xt", x, s, dy} */
function FPlot({ w = 300, h = 200, x = [0, 10], y = [-5, 10], xl = "k", yl = "NPV", items = [] }) {
  const L = 36, R = 16, T = 14, B = 10;
  const sx = (v) => L + ((v - x[0]) / (x[1] - x[0])) * (w - L - R);
  const sy = (v) => T + ((y[1] - v) / (y[1] - y[0])) * (h - T - B);
  const out = items.map((it, i) => {
    const c = it.c || "#6FA8C7";
    if (it.t === "fn") {
      const pts = [];
      for (let k = 0; k <= 80; k++) {
        const xv = it.from + ((it.to - it.from) * k) / 80;
        pts.push(`${sx(xv)},${sy(it.f(xv))}`);
      }
      return <polyline key={i} points={pts.join(" ")} fill="none" stroke={c} strokeWidth={it.w || 2} />;
    }
    if (it.t === "pt") return <circle key={i} cx={sx(it.x)} cy={sy(it.y)} r="3.4" fill="#12181F" stroke={it.c || "#EDE7D9"} strokeWidth="1.4" />;
    if (it.t === "vl")
      return <line key={i} x1={sx(it.x)} y1={sy(it.y0 ?? y[0])} x2={sx(it.x)} y2={sy(it.y1 ?? y[1])} stroke={it.c || "#5B6470"} strokeDasharray={it.dash === false ? undefined : it.dash || "2 3"} strokeWidth={it.sw || 1} />;
    if (it.t === "hl") return <line key={i} x1={sx(it.x0 ?? x[0])} y1={sy(it.y)} x2={sx(it.x1)} y2={sy(it.y)} stroke={it.c || "#5B6470"} strokeDasharray="2 3" />;
    if (it.t === "yt")
      return (
        <text key={i} x={L - 4} y={sy(it.y) + 3.5} fill="#8A8F98" fontSize="10" textAnchor="end" fontFamily="serif">
          {it.s}
        </text>
      );
    if (it.t === "xt")
      return (
        <text key={i} x={sx(it.x)} y={sy(0) + (it.dy ?? 13)} fill="#8A8F98" fontSize="10" textAnchor="middle" fontFamily="serif">
          {it.s}
        </text>
      );
    if (it.t === "ar")
      return <line key={i} x1={sx(it.from[0])} y1={sy(it.from[1])} x2={sx(it.to[0])} y2={sy(it.to[1])} stroke={it.c || CONNECTOR_COLOR} strokeWidth="1.1" markerEnd="url(#fpAr)" />;
    if (it.t === "txt" && it.bg) {
      const tw = String(it.s).length * (it.size || 10.5) * 0.62 + 6;
      const x0 = it.a === "end" ? sx(it.x) - tw + 3 : it.a === "middle" ? sx(it.x) - tw / 2 : sx(it.x) - 3;
      return (
        <g key={i}>
          <rect x={x0} y={sy(it.y) - (it.size || 10.5)} width={tw} height={(it.size || 10.5) + 4} fill={it.bg} />
          <text x={sx(it.x)} y={sy(it.y)} fill={it.c || "#C7C2B4"} fontSize={it.size || 10.5} textAnchor={it.a || "start"} fontStyle={it.it ? "italic" : undefined} fontFamily={it.it ? "serif" : undefined}>
            {it.s}
          </text>
        </g>
      );
    }
    if (it.t === "txt")
      return (
        <text key={i} x={sx(it.x)} y={sy(it.y)} fill={it.c || "#C7C2B4"} fontSize={it.size || 10.5} textAnchor={it.a || "start"} fontStyle={it.it ? "italic" : undefined} fontFamily={it.it ? "serif" : undefined}>
          {it.s}
        </text>
      );
    return null;
  });
  return (
    <svg width={w} height={h} style={{ display: "inline-block", verticalAlign: "top", margin: "4px 6px" }}>
      <defs>
        <marker id="fpAr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill={CONNECTOR_COLOR} />
        </marker>
      </defs>
      <line x1={L} y1={T - 6} x2={L} y2={h - B} stroke="#8A8F98" strokeWidth="1.1" />
      <line x1={L} y1={sy(0)} x2={w - 6} y2={sy(0)} stroke="#8A8F98" strokeWidth="1.1" />
      <text x={L - 4} y={T - 2} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif" textAnchor="end">
        {yl}
      </text>
      <text x={w - 4} y={sy(0) + 14} fill="#8A8F98" fontSize="11" fontStyle="italic" fontFamily="serif" textAnchor="end">
        {xl}
      </text>
      {out}
    </svg>
  );
}
/* 근 찾기 (이분법) */
const fRoot = (f, a, b) => {
  for (let i = 0; i < 60; i++) {
    const m = (a + b) / 2;
    if (f(a) * f(m) <= 0) b = m;
    else a = m;
  }
  return (a + b) / 2;
};
const fdis = (cf0, cfs) => (k) => cf0 + cfs.reduce((s, c, i) => s + c / Math.pow(1 + k / 100, i + 1), 0);
const F_YTH = { ...F_TH, background: "rgba(232,208,90,0.16)" };

/* ---------- 제1절 자본비용 · 제2절 순현재가치법 (5-1 ~ 5-3) ---------- */
function Fin5NpvContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const npv = fdis(-200, [100, 100, 100]);
  const irr = fRoot(npv, 10, 40);
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제1절 자본비용 · 제2절 순현재가치법")} />
        <div style={{ ...F5_RED, margin: "-6px 0 10px" }}>영업용 고정자산 투자의사결정 방법</div>

        <ContentBox accent={ACCENT} label="제1절 자본비용">
          <div style={F_P}>
            ① {fy("자본비용(k ; cost of capital) : 기업이 채권자나 주주로부터 조달된 자금을 사용하는 대가로 지급하는 비용")}
            <br />② 투자자의 요구수익률 = 투자자의 기회비용 = 시장이자율
            <br />③ 타인자본비용(<Fi>k<sub>d</sub></Fi> ; cost of debt) : 채권자로부터 자금을 차입할 때 지불하는 대가
            <br />④ 자기자본비용(<Fi>k<sub>e</sub></Fi> ; cost of equity) : 주주로부터 자금을 투자받을 때 지불하는 대가
            <br />⑤ 가중평균자본비용(<Fi>k</Fi>
            <sub>0</sub>, <Fi>WACC</Fi> ; weighted average cost of capital) : 조달한 전체 자금인 타인자본비용과 자기자본비용의 가중평균
          </div>
          <div style={F_EQ}>
            <Fi>k</Fi>
            <sub>0</sub> = <Fi>k<sub>e</sub></Fi> × <FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + <Fi>k<sub>d</sub></Fi> × <FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} />
            <span style={{ marginLeft: 30 }}>
              단, <Fi>V<sub>L</sub></Fi> = <Fi>S<sub>L</sub></Fi> + <Fi>B</Fi>
            </span>
            <br />
            <Fi>V<sub>L</sub></Fi> = <Fi>S<sub>L</sub></Fi> + <Fi>B</Fi> = <FFrac n="주식현금유입액" d={<Fi>k<sub>e</sub></Fi>} /> + <FFrac n="채권현금유입액" d={<Fi>k<sub>d</sub></Fi>} /> = <FFrac n="주식 + 채권현금유입액" d={<><Fi>k<sub>e</sub></Fi> × <FFrac n={<Fi>S<sub>L</sub></Fi>} d={<Fi>V<sub>L</sub></Fi>} /> + <Fi>k<sub>d</sub></Fi> × <FFrac n={<Fi>B</Fi>} d={<Fi>V<sub>L</sub></Fi>} /></>} /> = <FFrac n="기업현금유입액" d={<><Fi>k</Fi><sub>0</sub></>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2절 순현재가치법">
          <div style={F_P}>
            ① 순현재가치(<Fi>NPV</Fi>)란 투자로 인해 증가되는 미래현금유입액(<Fi>ΔCIF</Fi> ; cash in flow)의 현재가치에서 현금유출액의 현재가치(<Fi>ΔCOF</Fi> ; cash out flow) 또는 투자금액(<Fi>ΔIC</Fi> ; invested capital)을 차감한 값이다.
            <br />② {fy("투자로 인한 기업의 순수한 부의 창출금액 또는 현재부의 증가로 인한 기업가치의 순증가분을 말한다")}.
          </div>
          <div style={F_EQ}>
            <Fi>NPV</Fi> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCIF</Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /> − <FSum bot="t=0" /> <FFrac n={<Fi>ΔCOF</Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} />
            <span style={{ marginLeft: 26 }}>
              단, <Fi>ΔCF</Fi> = <Fi>ΔCIF</Fi> − <Fi>ΔCOF</Fi>
            </span>
          </div>
          <div style={{ ...F_EQ, border: `2px solid ${HL_YELLOW}` }}>
            <Fi>NPV</Fi> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /> − <Fi>ΔIC</Fi>
            <span style={{ marginLeft: 26 }}>
              단, <Fi>ΔCF</Fi>
              <sub>0</sub> = − <Fi>ΔIC</Fi>
            </span>
          </div>
          <div style={F5_RED}>채권자와 주주로부터 조달받은 투자금액 전체</div>

          <div style={{ ...F_P, marginTop: 12 }}>
            <b>1. 투자안의 평가기준</b>
            <br />
            <b>(1) 용어의 정의</b>
            <br />① 독립적 투자안 : 다른 투자안의 채택여부와 관계없이 투자의사결정이 가능한 투자안 (투자안<Fi>A</Fi>를 선택하더라도 투자안<Fi>B</Fi> 선택가능)
            <br />② 상호배타적 투자안 : 어느 한 투자안이 채택되면 나머지 투자안은 자동 기각되는 투자안 (투자안<Fi>A</Fi>를 선택하는 경우 투자안<Fi>B</Fi> 선택불가)
            <br />③ 투자규모 : 투자안 선택시 최초투자시점에 지출되는 금액
            <br />④ 중복투자 : 투자시점에 단일 투자안에 대해서 추가로 투자할 수 있는 경우
            <br />⑤ 부분투자 : 투자시점에 단일 투자안에 대해서 일부만 투자할 수 있는 경우
            <br />⑥ 반복투자 : 투자종료시점에 단일 투자안에 대해서 재투자할 수 있는 경우
            <br />
            <b>(2) 투자안의 채택</b>
            <br />① {fy(<>독립적 투자안 : <Fi>NPV</Fi> &gt; 0인 투자안 채택</>)}
            <br />② {fy(<>상호 배타적 투자안 : <Fi>NPV</Fi>가 가장 큰 투자안 채택</>)}
            <br />
            <b>(3) 순현가곡선</b>
            <br />
            {fy(<>자본비용의 변화에 따른 <Fi>NPV</Fi>의 변화를 나타낸 곡선</>)} ➡ 기울기가 큰 투자안은 약간의 자본비용의 변화에도 <Fi>NPV</Fi>가 크게 변함
          </div>
          <FFig title="• 그림 01  순현가곡선과 의사결정기준" minWidth={680}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <FPlot
                w={330}
                h={230}
                x={[0, 50]}
                y={[-60, 110]}
                items={[
                  { t: "fn", f: npv, from: 0, to: irr, c: F_BL },
                  { t: "fn", f: npv, from: irr, to: 46, c: F_RD },
                  ...[10, 20, 30, 40].map((k) => ({ t: "pt", x: k, y: npv(k) })),
                  { t: "pt", x: irr, y: 0 },
                  { t: "vl", x: 10, y0: 0, y1: npv(10) },
                  { t: "vl", x: 20, y0: 0, y1: npv(20) },
                  { t: "vl", x: 30, y0: 0, y1: npv(30) },
                  { t: "vl", x: 40, y0: 0, y1: npv(40) },
                  { t: "hl", y: npv(10), x1: 10 },
                  { t: "hl", y: npv(20), x1: 20 },
                  { t: "hl", y: npv(30), x1: 30 },
                  { t: "hl", y: npv(40), x1: 40 },
                  { t: "yt", y: npv(10), s: "+48.7" },
                  { t: "yt", y: npv(20), s: "+10.6" },
                  { t: "yt", y: npv(30), s: "−18.4" },
                  { t: "yt", y: npv(40), s: "−41.1" },
                  { t: "xt", x: 10, s: "10%" },
                  { t: "xt", x: 20, s: "20%" },
                  { t: "xt", x: 30, s: "30%", dy: -5 },
                  { t: "xt", x: 40, s: "40%", dy: -5 },
                  { t: "txt", x: 14, y: 75, s: "NPV > 0 (채택)", c: F_BL, it: true },
                  { t: "txt", x: 30, y: -42, s: "NPV < 0 (기각)", c: F_RD, it: true },
                ]}
              />
              <div style={{ ...F_MATH, fontStyle: "normal", fontSize: 12, color: "#C7C2B4", lineHeight: 2.6 }}>
                {[10, 20, 30, 40].map((k) => (
                  <div key={k}>
                    <Fi>NPV</Fi> = −200 + {[1, 2, 3].map((n) => (
                      <React.Fragment key={n}>
                        {n > 1 && " + "}
                        <FFrac n="100" d={<>(1 + {k}%)<sup>{n}</sup></>} />
                      </React.Fragment>
                    ))}{" "}
                    = {npv(k) >= 0 ? "+" : "−"}
                    {Math.abs(npv(k)).toFixed(1)}
                  </div>
                ))}
              </div>
            </div>
          </FFig>

          <div style={{ ...F_P, marginTop: 12 }}>
            <b>2. 인플레이션하의 순현재가치법</b>
            <br />① 인플레이션(inflation) : 화폐의 가치 또는 구매력 하락으로 인해 물가가 상승하는 현상
            <br />② 실질이자율 : 실질적인 구매력의 증가율(구매력 기준)
            <br />③ 명목이자율 : 화폐량의 증가율(화폐기준)
            <br />④ 현금흐름 : 명목<Fi>CF<sub>t</sub></Fi> = 실질<Fi>CF<sub>t</sub></Fi> × (1 + <Fi>inf</Fi>)<sup><Fi>t</Fi></sup>
            <br />⑤ 이자율 : (1 + 명목<Fi>R</Fi>) = (1 + 실질<Fi>R</Fi>)(1 + <Fi>inf</Fi>) 또는 명목<Fi>R</Fi> ≈ 실질<Fi>R</Fi> + <Fi>inf</Fi> ⬅ 피셔 효과
          </div>
          <div style={F_EQ}>
            ⑥ {fy(<>명목기준<Fi>NPV</Fi></>)} = <FSum /> <FFrac n={<>명목<Fi>CF<sub>t</sub></Fi></>} d={<>(1 + 명목<Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} /> − 투자액 {fy("=")} {fy(<>실질기준<Fi>NPV</Fi></>)} = <FSum /> <FFrac n={<>실질<Fi>CF<sub>t</sub></Fi></>} d={<>(1 + 실질<Fi>R</Fi>)<sup><Fi>t</Fi></sup></>} /> − 투자액
          </div>
          <div style={F_P}>
            ⑦ 감가상각비 절세효과나 운용리스료는 인플레이션율과 무관하게 명목현금흐름의 변화가 없는 것으로 처리해야 함에 주의해야 한다. <span style={F5_RED}>→ 0시점에 결정되어서 변화 없음</span>
            <br />⑧ 실질기준의 잔존가치가 주어진 경우 투자안의 종료시점에서 처분손익이 발생할 수 있으므로 처분손익에 따른 법인세효과를 고려해야 한다.
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-npv" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제3절 내부수익률법 (5-4 ~ 5-7) ---------- */
function FCFLine({ cells, marks = {}, below = {} }) {
  return (
    <div style={{ minWidth: 300 }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cells.length}, 1fr)`, borderTop: "1px solid #8A8F98", marginTop: 8 }}>
        {cells.map((c, i) => (
          <div key={i} style={{ position: "relative", textAlign: "left", paddingTop: 4, ...F_MATH, fontStyle: "normal", fontSize: 12.5 }}>
            <span style={{ position: "absolute", left: 0, top: -6, height: 10, borderLeft: "1px solid #8A8F98" }} />
            <span style={{ marginLeft: -8 }}>{c}</span>
            {marks[i] && <span style={{ color: F_OR, marginLeft: 18 }}>{marks[i]}</span>}
            {below[i] && <div style={{ color: F_OR, fontSize: 12 }}>{below[i]}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Fin5IrrContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const box = (t) => <span style={{ border: `1px solid ${F_BL}`, borderRadius: 8, padding: "2px 10px", display: "inline-block", minWidth: 220 }}>{t}</span>;
  const inv = (k) => 40 * Math.exp(-0.07 * k) - 12;
  const bor = (k) => -(40 * Math.exp(-0.07 * k) - 12);
  const mix = (k) => -0.13 * (k - 6) * (k - 26);
  const indA = (k) => 70 * Math.exp(-0.05 * k) - 30;
  const xA = fRoot(indA, 0, 40);
  const mA = (k) => 90 * Math.exp(-0.085 * k) - 30;
  const mB = (k) => 60 * Math.exp(-0.05 * k) - 20;
  const fis = fRoot((k) => mA(k) - mB(k), 0, 20);
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제3절 내부수익률법")} />

        <ContentBox accent={ACCENT} label="제3절 내부수익률법">
          <div style={F_P}>
            ① 내부수익률(<Fi>IRR</Fi> ; internal rate of return)이란 투자안의 현금흐름을 제외한 나머지 변수(시장이자율 등)와 관계없이 내생적으로 결정되는 수익률을 말하며, {fy("일반적으로 투자안 자체의 연평균 투자수익률을 의미한다.")}
            <br />② {fy(<>현금유입(<Fi>ΔCIF</Fi>)의 현가와 현금유출(<Fi>ΔCOF</Fi>)의 현가를 일치시키는 할인율</>)}
          </div>
          <div style={F_EQ}>
            <FSum bot="t=0" /> <FFrac n={<Fi>ΔCIF</Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup><Fi>t</Fi></sup></>} /> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCOF</Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup><Fi>t</Fi></sup></>} />
          </div>
          <div style={F_P}>③ {fy(<>순현가(<Fi>NPV</Fi>)를 0으로 만드는 할인율</>)}</div>
          <div style={{ ...F_EQ, color: F_RD }}>
            <Fi>NPV</Fi> = <FSum bot="t=0" /> <FFrac n={<Fi>ΔCIF</Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup><Fi>t</Fi></sup></>} /> − <FSum bot="t=0" /> <FFrac n={<Fi>ΔCOF</Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup><Fi>t</Fi></sup></>} /> = 0
          </div>
          <FFig title="• 그림 02  내부수익률(IRR)의 계산 사례" minWidth={720}>
            <div style={{ display: "flex", gap: 20, alignItems: "flex-start", fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <div style={{ lineHeight: 2.3 }}>
                {box(<>−100 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +120</>)}
                <div>
                  <span style={{ color: F_BL }}>↳</span> <FFrac n="120" d="100" /> − 1 = 20% ➡ <FFrac n="120" d={<>(1 + <span style={{ color: F_OR }}>20%</span>)</>} /> = 100 ➡ <span style={{ color: F_OR }}><Fi>IRR</Fi> = 20%</span>
                </div>
                {box(<>−100 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +20 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +20 &nbsp;&nbsp;&nbsp;&nbsp; ⋯</>)}
                <div>
                  <span style={{ color: F_BL }}>↳</span> <FFrac n="20" d="100" /> = 20% ➡ <FFrac n="20" d={<span style={{ color: F_OR }}>20%</span>} /> = 100 ➡ <span style={{ color: F_OR }}><Fi>IRR</Fi> = 20%</span>
                </div>
                {box(<>−458 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +300 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; +300</>)}
                <div>
                  <span style={{ color: F_BL }}>↳</span> <FFrac n="300" d={<>(1 + <Fi>R</Fi>)<sup>1</sup></>} /> + <FFrac n="300" d={<>(1 + <Fi>R</Fi>)<sup>2</sup></>} /> = 458 ➡ <FFrac n="300" d={<>(1 + <span style={{ color: F_OR }}><Fi>R</Fi></span>)<sup>1</sup></>} /> + <FFrac n="300" d={<>(1 + <span style={{ color: F_OR }}><Fi>R</Fi></span>)<sup>2</sup></>} /> − 458 = 0 <span style={{ color: F_OR }}>(<Fi>NPV</Fi> = 0)</span>
                </div>
              </div>
              <div>
                <div style={{ border: `1px solid ${F_GR}`, borderRadius: 8, padding: "6px 12px", lineHeight: 2.6, whiteSpace: "nowrap" }}>
                  {[
                    ["10%", "1.1", "521 > 458"],
                    ["20%", "1.2", "458 = 458"],
                    ["30%", "1.3", "408 < 458"],
                  ].map(([r, d, v], i) => (
                    <div key={i}>
                      <Fi>R</Fi> = {r} ➡ <FFrac n="300" d={d} /> + <FFrac n="300" d={<>{d}<sup>2</sup></>} /> = {v} {i === 1 && <span style={{ color: F_OR }}><Fi>IRR</Fi></span>}
                    </div>
                  ))}
                </div>
                <div style={{ color: F_GR, textAlign: "center", marginTop: 4 }}>↑ 시행착오법으로 <Fi>IRR</Fi> 계산</div>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 투자안의 평가기준">
          <div style={F_P}>
            <b>(1) 순현가법과의 차이</b>
            <br />① 순현가(<Fi>NPV</Fi>)법은 투자안을 절대적 수준의 화폐금액기준으로 평가하는 반면 내부수익률(<Fi>IRR</Fi>)법은 투자안을 상대적 수준의 수익률 기준으로 평가한다.
            <br />② {fy("순현가(NPV)법은 절대적 투자액을 고려하여 투자규모의 차이를 반영하는 반면 내부수익률(IRR)법은 투자규모의 차이를 무시하고 투자금액 1원당의 수익성을 측정하는 방법이다.")}
            <br />③ {fy("투자수익률의 의미를 갖는 내부수익률이 투자안에 적용될 할인율인 자본비용보다 크다는 것은 NPV가 0보다 큼을 의미한다")}.
            <br />
            <b>(2) 투자안의 채택</b>
            <br />① 독립적 투자안 : <Fi>IRR</Fi> &gt; <Fi>k</Fi>인 투자안 채택
            <br />② 상호 배타적 투자안 : <Fi>IRR</Fi>이 가장 큰 투자안 채택
            <br />
            <b>(3) 순현가곡선</b>
            <br />① 순현가곡선에서 <Fi>NPV</Fi>가 0이 되는 할인율은 곡선의 <Fi>x</Fi>절편이므로, {fy("순현가곡선의 x절편값이 내부수익률이다")}.
          </div>
          <FFig title="• 그림 03  내부수익률법의 투자안 평가" minWidth={640}>
            <FGRow>
              <div style={{ display: "inline-block", textAlign: "center" }}>
                <FPlot
                  w={290}
                  h={210}
                  x={[0, 40]}
                  y={[-30, 45]}
                  items={[
                    { t: "fn", f: indA, from: 3, to: 36, c: F_BL },
                    { t: "pt", x: xA, y: 0 },
                    { t: "vl", x: xA, y0: -30, y1: 45 },
                    { t: "txt", x: xA + 1, y: 4, s: "IRR", it: true },
                    { t: "txt", x: xA - 9, y: -14, s: "IRR > k", it: true, a: "middle" },
                    { t: "txt", x: xA - 9, y: -21, s: "NPV > 0", it: true, a: "middle" },
                    { t: "txt", x: xA - 9, y: -28, s: "(채택)", a: "middle" },
                    { t: "txt", x: xA + 9, y: -14, s: "IRR < k", it: true, a: "middle" },
                    { t: "txt", x: xA + 9, y: -21, s: "NPV < 0", it: true, a: "middle" },
                    { t: "txt", x: xA + 9, y: -28, s: "(기각)", a: "middle" },
                  ]}
                />
                <div style={{ fontSize: 12, color: "#C7C2B4" }}>(a) 독립적 투자안</div>
              </div>
              <div style={{ display: "inline-block", textAlign: "center" }}>
                <FPlot
                  w={320}
                  h={210}
                  x={[0, 40]}
                  y={[-30, 65]}
                  items={[
                    { t: "fn", f: mA, from: 0, to: 30, c: F_BL },
                    { t: "fn", f: mB, from: 0, to: 40, c: F_GR },
                    { t: "pt", x: fis, y: mA(fis) },
                    { t: "pt", x: fRoot(mA, 0, 40), y: 0 },
                    { t: "pt", x: fRoot(mB, 0, 40), y: 0 },
                    { t: "vl", x: fis, y0: -30, y1: 65 },
                    { t: "vl", x: fis - 3, y0: 0, y1: 62, c: CRITICAL_COLOR, dash: "4 3" },
                    { t: "vl", x: fis + 3.5, y0: 0, y1: 62, c: CRITICAL_COLOR, dash: "4 3" },
                    { t: "txt", x: 21, y: 22, s: "IRRA < IRRB", it: true, a: "middle" },
                    { t: "txt", x: 21, y: 14, s: "(B채택)", a: "middle" },
                    { t: "txt", x: 30.5, y: -14, s: "A", c: F_BL, it: true },
                    { t: "txt", x: 38, y: -9, s: "B", c: F_GR, it: true },
                    { t: "txt", x: fis - 1, y: -16, s: "NPVA > NPVB", it: true, a: "end", size: 10 },
                    { t: "txt", x: fis - 1, y: -24, s: "(A채택)", a: "end", size: 10 },
                    { t: "txt", x: fis + 1, y: -16, s: "NPVA < NPVB", it: true, size: 10 },
                    { t: "txt", x: fis + 1, y: -24, s: "(B채택)", size: 10 },
                  ]}
                />
                <div style={{ fontSize: 12, color: "#C7C2B4" }}>(b) 상호배타적 투자안</div>
              </div>
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 현금흐름의 유형과 내부수익률의 의미">
          <table style={F_TBL}>
            <thead>
              <tr>
                <th style={F_YTH} />
                <th style={F_YTH}>투자안 채택(<Fi>NPV</Fi> &gt; 0)</th>
                <th style={F_YTH}>투자안 기각(<Fi>NPV</Fi> &lt; 0)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["투자형 현금흐름", "IRR > k", "IRR < k"],
                ["차입형 현금흐름", "IRR < k", "IRR > k"],
                ["혼합형 현금흐름", "진정한 IRR > k", "진정한 IRR < k"],
              ].map((r, i) => (
                <tr key={i}>
                  <td style={F_TDC}>{r[0]}</td>
                  <td style={{ ...F_TDC, ...F_MATH }}>{r[1]}</td>
                  <td style={{ ...F_TDC, ...F_MATH }}>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <FFig title="• 그림 04  현금흐름의 유형과 순현가곡선" minWidth={640}>
            {[
              ["(a) 투자형 현금흐름", ["−CF", "+CF", "+CF", "+CF"], { 0: "①" }, { 1: <><Fi>IRR</Fi> 1개</> }, inv, [{ t: "txt", x: 8, y: 22, s: "(투자수익률)", c: F_OR }, { t: "txt", x: 1, y: -8, s: "IRR > k", it: true, size: 10 }, { t: "txt", x: 1, y: -14, s: "NPV > 0 (채택)", size: 10 }]],
              ["(b) 차입형 현금흐름", ["+CF", "−CF", "−CF", "−CF"], { 0: "①" }, { 1: <><Fi>IRR</Fi> 1개</> }, bor, [{ t: "txt", x: 2, y: 22, s: "(차입이자율)", c: F_OR }, { t: "txt", x: 19, y: -8, s: "IRR < k", it: true, size: 10 }, { t: "txt", x: 19, y: -14, s: "NPV > 0 (채택)", size: 10 }]],
              ["(c) 혼합형 현금흐름", ["−CF", "+CF", "+CF", "−CF"], { 0: "①", 2: "②" }, { 3: <><Fi>IRR</Fi> 2개</> }, mix, [{ t: "txt", x: 16, y: -6, s: "(경제적의미없음)", c: F_OR, a: "middle" }, { t: "txt", x: 7, y: 3, s: "IRR₁", it: true, size: 10 }, { t: "txt", x: 27, y: 3, s: "IRR₂", it: true, size: 10 }]],
            ].map(([t, cells, marks, below, f, extra], i) => {
              const r = i < 2 ? [{ t: "pt", x: fRoot(f, 0, 30), y: 0 }, { t: "vl", x: fRoot(f, 0, 30), y0: -25, y1: 0 }] : [{ t: "pt", x: 6, y: 0 }, { t: "pt", x: 26, y: 0 }];
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 6 }}>
                  <div style={{ flex: 1, fontSize: 12.5, color: "#C7C2B4" }}>
                    {t}
                    {i === 2 && <div style={F5_RED}>↳ 진정한 IRR을 통해서 해결 가능</div>}
                    <div style={{ paddingLeft: 14, paddingTop: 10 }}>
                      <FCFLine cells={cells} marks={marks} below={below} />
                    </div>
                  </div>
                  <FPlot w={250} h={150} x={[0, 32]} y={[-25, 28]} items={[{ t: "fn", f, from: i === 2 ? 4 : 1, to: i === 2 ? 28 : 30, c: F_BL }, ...r, ...extra]} />
                </div>
              );
            })}
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 내부수익률의 암묵적 가정과 가정의 수정">
          <div style={F_P}>① {fy("순현재가치(NPV)법은 내용연수 종료전에 발생하는 현금유입에 대해 자본비용(시장이자율)로 재투자함을 가정한다")}.</div>
          <div style={F_EQ}>
            <Fi>NPV</Fi> = − <Fi>IC</Fi> + <FFrac n={<Fi>CF₁</Fi>} d="(1 + k)¹" /> + <FFrac n={<Fi>CF₂</Fi>} d="(1 + k)²" /> + ⋯ + <FFrac n={<Fi>CFₙ</Fi>} d="(1 + k)ⁿ" />
            <br />➡ <Fi>IC</Fi> + <Fi>NPV</Fi> = <FFrac n={<Fi>CF₁</Fi>} d="(1 + k)¹" /> + <FFrac n={<Fi>CF₂</Fi>} d="(1 + k)²" /> + ⋯ + <FFrac n={<Fi>CFₙ</Fi>} d="(1 + k)ⁿ" /> ➡ 양변에 × (1 + <Fi>k</Fi>)<sup><Fi>n</Fi></sup>
            <br />➡ (<Fi>IC</Fi> + <Fi>NPV</Fi>) × (1 + <Fi>k</Fi>)<sup><Fi>n</Fi></sup> = <Fi>CF₁</Fi>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi>−1</sup> + <Fi>CF₂</Fi>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi>−2</sup> + ⋯ + <Fi>CFₙ</Fi>
          </div>
          <div style={F_P}>② {fy("내부수익률(IRR)법은 내용연수 종료전에 발생하는 현금유입에 대해 내부수익률로 재투자함을 가정한다")}.</div>
          <div style={F_EQ}>
            <Fi>IC</Fi> = <FFrac n={<Fi>CF₁</Fi>} d={<>(1 + <Fi>IRR</Fi>)¹</>} /> + <FFrac n={<Fi>CF₂</Fi>} d={<>(1 + <Fi>IRR</Fi>)²</>} /> + ⋯ + <FFrac n={<Fi>CFₙ</Fi>} d={<>(1 + <Fi>IRR</Fi>)ⁿ</>} /> ➡ 양변에 × (1 + <Fi>IRR</Fi>)<sup><Fi>n</Fi></sup>
            <br />➡ <Fi>IC</Fi>(1 + <Fi>IRR</Fi>)<sup><Fi>n</Fi></sup> = <Fi>CF₁</Fi>(1 + <Fi>IRR</Fi>)<sup><Fi>n</Fi>−1</sup> + <Fi>CF₂</Fi>(1 + <Fi>IRR</Fi>)<sup><Fi>n</Fi>−2</sup> + ⋯ + <Fi>CFₙ</Fi>
          </div>
          <div style={F_P}>
            ③ 내부수익률법은 투자로 인해 유입되는 현금흐름을 내부수익률로 재투자한다는 가정을 하는데 이는 자본비용으로 재투자한다고 가정하는 순현재가치법에 비해 낙관적인 가정이라는 비판을 받는다.
            <br />④ {fy("수정내부수익률법(MIRR ; modified IRR) : 재투자수익률을 자본비용으로 가정하고 구한 내부수익률")}
          </div>
          <div style={F_EQ}>
            <Fi>IC</Fi>(1 + <Fi>MIRR</Fi>)<sup><Fi>n</Fi></sup> = <Fi>CF₁</Fi>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi>−1</sup> + <Fi>CF₂</Fi>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi>−2</sup> + ⋯ + <Fi>CFₙ</Fi>
            <br />➡ 이때 <Fi>k</Fi> &lt; <Fi>IRR</Fi> 이면 <Fi>MIRR</Fi> &lt; <Fi>IRR</Fi>
          </div>
          <div style={F_P}>⑤ 투자규모가 동일하다면 수정내부수익률(<Fi>MIRR</Fi>)법과 순현재가치(<Fi>NPV</Fi>)법의 의사결정이 동일하다. 반면 내부수익률(<Fi>IRR</Fi>)법과 순현재가치(<Fi>NPV</Fi>)법은 투자규모가 동일하더라도 재투자 가정의 차이로 인해 의사결정이 다를 수 있다.</div>
          <table style={{ ...F_TBL, marginTop: 8, color: CONNECTOR_COLOR }}>
            <thead>
              <tr>
                {["", "규모차이", "재투자 가정", "결과", "판단"].map((h, i) => (
                  <th key={i} style={{ ...F_TH, color: CONNECTOR_COLOR }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["NPV", "고려", "k", "절대적", "NPV > 0"],
                ["IRR", "무시", "IRR", "상대적", "IRR > k"],
                ["MIRR", "무시", "k", "상대적", "MIRR > k"],
              ].map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} style={{ ...F_TDC, color: CONNECTOR_COLOR, ...(j === 0 || j === 2 || j === 4 ? F_MATH : {}) }}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-irr" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 순현재가치법과 내부수익률법의 비교 (5-8 ~ 5-9) ---------- */
function Fin5CompareContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const A = (k) => 95 * Math.exp(-0.075 * k) - 32;
  const B = (k) => 70 * Math.exp(-0.045 * k) - 28;
  const irrB = fRoot(B, 0, 40);
  const C = (k) => 200 * (Math.exp(-0.1 * k) - Math.exp(-0.1 * irrB));
  const fis = fRoot((k) => A(k) - B(k), 0, 20);
  const sb = (t) => <sub style={{ fontStyle: "normal" }}>{t}</sub>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader
          eyebrow={F5_EYE}
          title={
            <>
              <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★</span> 제4절 순현재가치법과 내부수익률법의 비교 <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★</span>
            </>
          }
        />

        <ContentBox accent={ACCENT} label="제4절 순현재가치법과 내부수익률법의 비교">
          <div style={F_P}>
            ① 순현재가치법과 내부수익률법은 독립적인 투자안의 경우 의사결정이 일치한다.
            <br />② 순현재가치법과 내부수익률법은 투자규모의 차이를 무시하는 점과 재투자수익률에 대한 가정차이로 인해 상호배타적 투자안의 선택에 있어 서로 다른 의사결정을 할 수 있다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 상호배타적 투자안의 의사결정">
          <div style={F_P}>
            ① 순현재가치법은 자본비용을 재투자수익률로 가정하며, 결과를 절대적인 수준(금액기준)으로 측정한다.
            <br />② 내부수익률법은 내부수익률을 재투자수익률로 가정하며, 결과를 상대적인 수준(비율기준)으로 측정한다.
            <br />③ {fy(<>피셔수익률(Fisher's rate) : 두 투자안의 <Fi>NPV</Fi>가 같게 나오는 자본비용의 수준</>)}
            <br />④ 상호 배타적 투자안 {"{"} 자본비용 &gt; 피셔수익률 ➡ 의사결정 일치 / 자본비용 &lt; 피셔수익률 ➡ 의사결정 불일치 {"}"}
            <br />⑤ 증분내부수익률(<Fi>IIRR</Fi> ; incremental IRR) : {fy("상호 배타적인 두 투자안의 경우 어느 하나를 선택하면 다른 투자안을 자동적으로 포기하는 차액현금흐름을 이용한 내부수익률로 피셔수익률과 일치한다")}.
          </div>
          <div style={F_EQ}>
            <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("At")} − <Fi>CF</Fi>{sb("Bt")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> = <Fi>ΔIC</Fi>{sb("A")} − <Fi>ΔIC</Fi>{sb("B")}
            <br />➡ <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("At")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> − <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("Bt")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> = <Fi>ΔIC</Fi>{sb("A")} − <Fi>ΔIC</Fi>{sb("B")}
            <br />➡ <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("At")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> − <Fi>ΔIC</Fi>{sb("A")} = <FSum /> <FFrac n={<><Fi>CF</Fi>{sb("Bt")}</>} d={<>(1 + <Fi>IIRR</Fi>)<sup><Fi>t</Fi></sup></>} /> − <Fi>ΔIC</Fi>{sb("B")}
            <br />➡ <Fi>NPV</Fi>{sb("A")} = <Fi>NPV</Fi>{sb("B")}
          </div>
          <div style={F_P}>⑥ 증분내부수익률법에 의한 의사결정은 순현재가치법의 의사결정과 일치한다.</div>
          <div style={{ ...F_EQ, lineHeight: 2 }}>
            <Fi>IIRR</Fi>{sb("A−B")} &gt; <Fi>k</Fi> ➡ <Fi>NPV</Fi>{sb("A−B")} &gt; 0 ➡ <Fi>NPV</Fi>{sb("A")} − <Fi>NPV</Fi>{sb("B")} &gt; 0 ➡ <Fi>A</Fi>선택
            <br />
            <Fi>IIRR</Fi>{sb("A−B")} = <Fi>k</Fi> ➡ <Fi>NPV</Fi>{sb("A−B")} = 0 ➡ <Fi>NPV</Fi>{sb("A")} − <Fi>NPV</Fi>{sb("B")} = 0 ➡ 무차별
            <br />
            <Fi>IIRR</Fi>{sb("A−B")} &lt; <Fi>k</Fi> ➡ <Fi>NPV</Fi>{sb("A−B")} &lt; 0 ➡ <Fi>NPV</Fi>{sb("A")} − <Fi>NPV</Fi>{sb("B")} &lt; 0 ➡ <Fi>B</Fi>선택
          </div>
          <FFig title="• 그림 05  상호배타적 투자안과 순현가곡선의 기울기" minWidth={700}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div>
                <FPlot
                  w={380}
                  h={240}
                  x={[0, 40]}
                  y={[-30, 70]}
                  items={[
                    { t: "fn", f: A, from: 0, to: 34, c: F_BL },
                    { t: "fn", f: B, from: 0, to: 40, c: F_GR },
                    { t: "fn", f: C, from: 9, to: 36, c: F_RD },
                    { t: "vl", x: fis, y0: -30, y1: 70 },
                    { t: "pt", x: fis, y: A(fis) },
                    { t: "pt", x: fis, y: 0 },
                    { t: "pt", x: fRoot(A, 0, 40), y: 0 },
                    { t: "pt", x: irrB, y: 0 },
                    { t: "txt", x: fis + 0.9, y: A(fis) + 5, s: "NPVA = NPVB", it: true, c: "#EDE7D9", bg: HL_BLUE },
                    { t: "txt", x: fis - 0.6, y: -7, s: "피셔R", a: "end", c: "#EDE7D9", bg: HL_BLUE },
                    { t: "ar", from: [fis + 6, A(fis) + 1], to: [fis + 0.6, 3], c: CONNECTOR_COLOR },
                    { t: "txt", x: fRoot(A, 0, 40), y: -7, s: "IRRA", it: true, a: "middle" },
                    { t: "txt", x: irrB, y: 5, s: "IRRB = IRRC", it: true },
                    { t: "txt", x: 34.5, y: -24, s: "A", c: F_BL, it: true },
                    { t: "txt", x: 38, y: -10, s: "B", c: F_GR, it: true },
                    { t: "txt", x: 36.5, y: -17, s: "C", c: F_RD, it: true },
                  ]}
                />
                <table style={{ ...F_TBL, width: 330, marginLeft: 36, fontSize: 12 }}>
                  <tbody>
                    <tr>
                      <td style={F_TDC}>의사결정 불일치</td>
                      <td style={F_TDC}>의사결정 일치</td>
                    </tr>
                    <tr>
                      <td style={F_TDC}>
                        <Fi>NPV</Fi>법 : <span style={{ color: F_BL }}>A</span>채택
                        <br />
                        <Fi>IRR</Fi>법 : <span style={{ color: F_GR }}>B</span>채택
                      </td>
                      <td style={F_TDC}>
                        <Fi>NPV</Fi>법 : <span style={{ color: F_GR }}>B</span>채택
                        <br />
                        <Fi>IRR</Fi>법 : <span style={{ color: F_GR }}>B</span>채택
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={{ flex: 1 }}>
                <table style={{ ...F_TBL, fontSize: 12 }}>
                  <thead>
                    <tr>
                      <th style={F_TH} />
                      <th style={F_TH}>기울기大 (<Fi>A</Fi>)</th>
                      <th style={F_TH}>기울기小 (<Fi>B</Fi>)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["현금흐름", "후기 집중CF", "초기 집중CF"],
                      ["투자규모", "큰 투자규모", "작은 투자규모"],
                      ["내용연수", "긴 내용연수", "짧은 내용연수"],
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
                <div style={{ marginTop: 14 }}>
                  <FMe>
* 배타적인 투자안이라고 해서 항상 피셔수익률이 존재하는 것은 아니다.
                  </FMe>
                </div>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 순현재가치법의 비교우위">
          <div style={F_P}>
            상호 배타적인 투자안의 의사결정에 있어 두 방법의 의사결정이 다르다면 순현재가치법에 따라 의사결정하는 것이 타당하다.
            <br />① 자본비용 또는 시장이자율로 재투자하는 재투자수익률 가정의 합리성
            <br />② 현금흐름 양상에 따라 내부수익률이 존재하지 않을 가능성 ➡ 내부수익률법 적용 불가능
            <br />③ 순현재가치가 0보다 클 때 투자안을 채택하는 평가기준의 일관성
            <br />④ 각 투자안의 순현재가치를 합산하여 계산할 수 있는 가치가산성
            <br />⑤ 순현재가치 계산시 상이한 기간별 이자율을 적용가능
            <br />⑥ 기업가치 극대화 목표와 일치
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-compare" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제5절 회수기간법 · 제6절 회계적이익률법 · 제7절 수익성지수법 (5-10 ~ 5-12) ---------- */
function Fin5OtherContent({ crumbItems }) {
  const ACCENT = F_ACC;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제5절 ~ 제7절 회수기간법 · 회계적이익률법 · 수익성지수법")} />

        <ContentBox accent={ACCENT} label="제5절 회수기간법">
          <div style={F_P}>
            ① 회수기간법(Payback period method) : 최초의 투자액을 회수하는 데에 소요되는 기간을 계산하고 회수기간을 중심으로 투자안을 평가하는 방법
            <br />② 회수기간 : 투자안의 연간 순현금유입액으로 순투자액을 회수하는 데 소요되는 기간
            <br />③ 독립적 투자안 : 투자안의 회수기간 &lt; 목표 회수기간 ➡ 채택
            <br />④ 상호 배타적 투자안 : 회수기간이 가장 짧은 투자안 선택
            <br />
            <b>1. 회수기간법의 장점</b>
            <br />① 계산이 간편하고 이해하기 쉽다.
            <br />② 기업의 유동성을 고려하여 투자안의 위험을 확인할 수 있다.
            <br />③ 현금흐름의 불확실성 고려시 회수기간이 긴 투자안이 더 위험할 수 있다.
            <br />
            <b>2. 회수기간법의 단점</b>
            <br />① 회수기간 내의 현금흐름만 고려할 뿐 회수기간 이후의 현금흐름 무시한다.
            <br />② 수익성 있는 장기적 투자안이 기각될 가능성이 높다.
            <br />③ 화폐의 시간가치 무시 ➡ 할인회수기간법으로 보완
            <br />④ 목표회수기간 선정이 자의적이다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제6절 회계적이익률법">
          <div style={F_P}>
            ① 회계적이익률법(Accounting rate of return method) : 회계적 이익률을 기준으로 투자안을 평가하는 기법
            <br />② 독립적 투자안 : 투자안의 회계적이익률 &gt; 목표 회계적이익률 ➡ 채택
            <br />③ 상호 배타적 투자안 : 회계적이익률이 가장 큰 투자안 채택
          </div>
          <div style={F_EQ}>
            ④ 회계적이익률 = <FFrac n="연평균순이익" d="평균투자액" />
            <br />• 연평균순이익 = <FFrac n={<><FSum top="내용연수" bot="t=1" />순이익<sub>t</sub></>} d="내용연수" /> = <FFrac n="내용연수 동안의 순이익의 합계" d="내용연수" />
            <br />• 평균투자액 = <FFrac n={<><FSum top="내용연수" bot="t=0" />장부가액<sub>t</sub></>} d="내용연수 + 1" /> = <FFrac n="각 시점 장부가액의 합계" d="내용연수 + 1" /> = <FFrac n="최초투자액 + 추정잔존가치" d="2" /> (정액법 감가상각시)
          </div>
          <div style={F_P}>
            <b>1. 회계적이익률법의 장점</b>
            <br />① 계산이 간단하여 쉽다.
            <br />② 회계적이익에 따른 수익성 고려한다.
            <br />③ 회계자료를 사용하므로 정보의 이용가능성이 높다.
            <br />
            <b>2. 회계적이익률법의 단점</b>
            <br />① 화폐의 시간가치를 무시한다.
            <br />② 목표회계적이익률 선정이 자의적이다.
            <br />③ 현금흐름을 이용하지 않아 진정한 수익률과 차이가 발생할 수 있다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제7절 수익성지수법">
          <div style={F_P}>
            ① {fy("수익성지수(PI ; profitability index)는 현금유입액의 현재가치를 현금유출액의 현재가치로 나눈 값이다. 투자금액 1원당 수익성을 나타내는 상대적 지표로 자금조달에 제한이 있는 경우 자금의 효율적인 사용을 가능하게 하는 방법이다")}.
          </div>
          <div style={F_EQ}>
            ② <Fi>PI</Fi> = <FFrac n={<><FSum bot="t=0" /><FFrac n={<Fi>ΔCIF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /></>} d={<><FSum bot="t=0" /><FFrac n={<Fi>ΔCOF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /></>} /> = <FFrac n={<Fi>NPV</Fi>} d={<><FSum bot="t=0" /><FFrac n={<Fi>ΔCOF<sub>t</sub></Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>t</Fi></sup></>} /></>} /> + 1
            <br />
            <span style={{ paddingLeft: 26 }}>
              = <FFrac n={<><Fi>PV</Fi>(현금유입)</>} d={<><Fi>PV</Fi>(현금유출)</>} /> = <FFrac n={<Fi>NPV</Fi>} d={<><Fi>PV</Fi>(현금유출)</>} /> + 1
            </span>
          </div>
          <div style={F_P}>
            ③ 독립적 투자안 : <Fi>PI</Fi> &gt; 1인 투자안 채택
            <br />
            &nbsp;&nbsp;• 다수의 독립적인 투자안이 존재하는 경우 자금 제약하에 우선순위 결정에 사용
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;➡ 부분투자 가능 : 수익성지수가 큰 것부터 선택
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;➡ 부분투자 불가능 : 투자가능 조합 중 가중평균수익성지수(<Fi>WAPI</Fi>)가 큰 조합을 선택
            <br />④ 상호 배타적 투자안 : <Fi>PI</Fi>가 가장 큰 투자안 채택
            <br />
            &nbsp;&nbsp;• 동일한 투자규모 : <Fi>NPV</Fi>법과 같은 결과
            <br />
            &nbsp;&nbsp;• 상이한 투자규모 : <Fi>NPV</Fi>법과 다른 결과 가능(절대적 지표와 상대적 지표의 차이)
            <br />
            &nbsp;&nbsp;• 중복투자 가능(규모차이 무시가능) : <Fi>NPV</Fi>법과 같은 결과
            <br />
            &nbsp;&nbsp;• 자금 전부를 사용하지 못하는 경우 남은 여유자금은 자본비용으로 재투자함을 가정. 자본비용으로 재투자를 하는 경우 <Fi>NPV</Fi> = 0
          </div>
          <table style={{ ...F_TBL, marginTop: 6 }}>
            <thead>
              <tr>
                <th style={F_YTH}>의사결정</th>
                <th style={F_YTH}>
                  <Fi>NPV</Fi> = <Fi>PV</Fi>(현금유입) − <Fi>PV</Fi>(현금유출)
                </th>
                <th style={F_YTH}>
                  <Fi>PI</Fi> = <FFrac n={<><Fi>PV</Fi>(현금유입)</>} d={<><Fi>PV</Fi>(현금유출)</>} />
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["채택", "NPV > 0", "PI > 1"],
                ["무차별", "NPV = 0", "PI = 1"],
                ["기각", "NPV < 0", "PI < 1"],
              ].map((r, i) => (
                <tr key={i}>
                  <td style={F_TDC}>{r[0]}</td>
                  <td style={{ ...F_TDC, ...F_MATH }}>{r[1]}</td>
                  <td style={{ ...F_TDC, ...F_MATH }}>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ ...F_P, marginTop: 8 }}>
            <b>1. 수익성지수법의 장점</b>
            <br />① 투자안의 수익성 및 효율성에 관한 자료를 제공한다.
            <br />
            <b>2. 수익성지수법의 단점</b>
            <br />① 투자규모를 무시한다.
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-other" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제8절 반복투자안의 평가 (5-12 ~ 5-14) ---------- */
function Fin5RepeatContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sb = (t) => <sub style={{ fontStyle: "normal" }}>{t}</sub>;
  const orArrow = (n, t) => (
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
      <span style={{ width: 196 }} />
      <span style={{ color: F_OR }}>{n}</span>
      <span style={{ color: F_OR, letterSpacing: -1 }}>┈┈┈┈┈┈┈┈┈┈▶</span>
      <span>{t}</span>
    </div>
  );
  const tblStyle = { ...F_TBL, width: "auto", minWidth: 420, fontSize: 12.5 };
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제8절 반복투자안의 평가")} />

        <ContentBox accent={ACCENT} label="제8절 반복투자안의 평가">
          <FFig title="• 그림 06  반복투자안의 평가" minWidth={620}>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <div style={{ width: 400, marginLeft: 20 }}>
                <FCFLine cells={["0", "2", "4"]} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
                <Fi>A</Fi> <span style={{ letterSpacing: -1 }}>──────────────────────────────▶</span>
              </div>
              <div style={{ paddingLeft: 170 }}>
                <Fi>NPV</Fi>
                {sb("A")} = 50
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                <Fi>B</Fi> <span style={{ letterSpacing: -1 }}>──────────────▶</span>
                <span style={{ color: F_OR }}>①</span>
                <span style={{ color: F_OR, letterSpacing: -1 }}>┈┈┈┈┈┈┈┈┈┈▶</span>
                <span>
                  <Fi>k</Fi>로 재투자 또는 반복투자 불가능
                </span>
              </div>
              <div style={{ paddingLeft: 60 }}>
                <Fi>NPV</Fi>
                {sb("B")} = 26
              </div>
              {orArrow("②", <><Fi>C</Fi> 후속투자 &nbsp;&nbsp;&nbsp; <Fi>NPV</Fi>{sb("C")} = 25</>)}
              {orArrow("③", <><Fi>B</Fi> 반복투자 &nbsp;&nbsp;&nbsp; <Fi>NPV</Fi>{sb("B")} = 26</>)}
              <div style={{ marginLeft: 420, marginTop: 6, color: F_GR, borderLeft: `1px solid ${F_GR}`, paddingLeft: 8, lineHeight: 1.7 }}>
                최소공배수법
                <br />
                무한반복<Fi>NPV</Fi>법
                <br />
                연간균등가치법(<Fi>AEV</Fi>)
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 반복투자가 불가능한 경우">
          <div style={F_P}>
            상호 배타적인 투자안의 내용연수 종료 후 동일한 투자안을 반복하는 것이 불가능한 경우이거나, 자본비용으로 재투자가 가능한 경우에는 두 투자안의 <Fi>NPV</Fi>가 큰 투자안을 채택한다.
          </div>
        </ContentBox>
        <ContentBox accent={ACCENT} label="2. 후속투자기회의 존재">
          <div style={F_P}>상호 배타적인 투자안의 내용연수 종료 후 후속투자안이 존재하는 경우 후속투자안의 순현재가치도 고려하여 <Fi>NPV</Fi>가 큰 투자안을 채택한다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 반복투자가능한 경우">
          <div style={F_P}>
            <b>(1) 최소공배수법</b>
            <br />
            투자안의 최소공배수 기간까지 반복투자한 경우의 <Fi>NPV</Fi>를 비교하는 방법
            <br />
            <b>(2) 무한반복(NPV)법</b>
            <br />
            투자안을 무한히 반복투자한 경우의 <Fi>NPV</Fi>를 비교하는 방법
          </div>
          <div style={F_EQ}>
            <Fi>NPV</Fi>
            {sb("(∞)")} = <FUnder cap={<FMe>↑ 0시점</FMe>}><Fi>NPV</Fi></FUnder> + <FFrac n={<Fi>NPV</Fi>} d={<>(1 + <Fi>k</Fi>)<sup><Fi>n</Fi></sup> − 1</>} />
          </div>
          <div style={F_P}>
            <b>(3) 연간균등가치(AEV)법</b>
            <br />
            투자안에서 발생하는 현금흐름을 일정한 현금흐름이 유입되는 형태로 바꿔 투자안을 비교하는 방법
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
            <div style={{ ...F_EQ, flex: "1 1 300px" }}>
              <Fi>AEV</Fi> = <FFrac n={<Fi>NPV</Fi>} d={<><Fi>PVIFA</Fi>(<Fi>k</Fi>, <Fi>n</Fi>)</>} /> ➡ <Fi>AEV</Fi> × <Fi>PVIFA</Fi>(<Fi>k</Fi>, <Fi>n</Fi>) = <Fi>NPV</Fi>
              <br />
              <FFrac n={<Fi>AEV</Fi>} d={<Fi>k</Fi>} /> = <Fi>NPV</Fi>
              {sb("(∞)")}
            </div>
            <div style={{ color: CONNECTOR_COLOR, fontSize: 12, ...F_MATH, fontStyle: "normal", width: 300 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", textAlign: "center" }}>
                <span>0</span>
                <span>1</span>
                <span>2</span>
                <span>− IC</span>
                <span>+ CF</span>
                <span>+ CF</span>
              </div>
              <div style={{ borderTop: `1px solid ${CONNECTOR_COLOR}`, margin: "4px 0" }} />
              <div style={{ paddingLeft: 30 }}>↓</div>
              <div style={{ paddingLeft: 22 }}>NPV</div>
              <div style={{ paddingLeft: 30 }}>
                └──────▶ <span style={{ marginLeft: 6 }}>+ AEV</span> <span style={{ marginLeft: 40 }}>+ AEV ⋯</span>
              </div>
              <div style={{ color: CRITICAL_COLOR, paddingLeft: 14 }}>NPV∞ &nbsp;◀────────────────</div>
            </div>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 원리금균등분할상환과 원금균등분할상환">
          <FFig title="• 그림 07  원리금균등분할상환" minWidth={600}>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <i>ex)</i> 3년 만기, 이자율 10%, 3억원 차입, 원리금균등분할상환 조건
              <FTime ticks={["0", "1", "2", "3"]} lead={20} col={110} rows={[{ name: "", cells: ["+300", "−x", "−x", "−x"] }]} />
              <div style={{ lineHeight: 2.6 }}>
                +300 = <FFrac n="x" d="(1 + 10%)¹" /> + <FFrac n="x" d="(1 + 10%)²" /> + <FFrac n="x" d="(1 + 10%)³" />
                <br />➡ +300 = <Fi>x</Fi> × <Fi>PVIFA</Fi>(10%, 3) = <Fi>x</Fi> × 2.4869
                <br />➡ <Fi>x</Fi> = 120.63
              </div>
              <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                <table style={tblStyle}>
                  <thead>
                    <tr>
                      {["시점", "원리금균등상환액", "액면상환액", "이자상환액", "잔액"].map((h) => (
                        <th key={h} style={F_YTH}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["0", "", "", "", "300"],
                      ["1", "120.63", "90.63", "30", "209.37"],
                      ["2", "120.63", "99.7", "20.93", "109.67"],
                      ["3", "120.63", "109.67", "10.96", "0"],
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
                <svg width="120" height="80">
                  {[0, 1, 2].map((i) => (
                    <rect key={i} x="2" y={2 + i * 25} width="116" height="25" fill="none" stroke={F_OR} />
                  ))}
                  <line x1="45" y1="2" x2="100" y2="77" stroke={F_OR} />
                </svg>
              </div>
            </div>
          </FFig>
          <FFig title="• 그림 08  원금균등분할상환" minWidth={600}>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <i>ex)</i> 3년 만기, 이자율 10%, 3억원 차입, 원금균등분할상환 조건
              <FTime
                ticks={["0", "1", "2", "3"]}
                lead={20}
                col={110}
                rows={[
                  { name: "", cells: ["+300", "−100", "−100", "−100"] },
                  { name: "", cells: ["", "−30", "−20", "−10"] },
                ]}
                below={<span style={{ color: F_OR, marginLeft: 380 }}>➡ 연속상환사채</span>}
              />
              <div style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 6 }}>
                <table style={tblStyle}>
                  <thead>
                    <tr>
                      {["시점", "원금균등상환액", "이자상환액", "잔액"].map((h) => (
                        <th key={h} style={F_YTH}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["0", "", "", "300"],
                      ["1", "100", "30", "200"],
                      ["2", "100", "20", "100"],
                      ["3", "100", "10", "0"],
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
                <svg width="180" height="80">
                  {[0, 1, 2].map((i) => (
                    <g key={i}>
                      <rect x="2" y={2 + i * 25} width="100" height="25" fill="none" stroke={F_OR} />
                      <rect x="102" y={2 + i * 25} width={66 - i * 15} height="25" fill="none" stroke={F_OR} />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-repeat" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제9절 손익분기점 (5-15 ~ 5-16) ---------- */
function Fin5BepContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const rd = (t) => <span style={{ color: F_RD }}>{t}</span>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F5_EYE} title={F5_TITLE("제9절 손익분기점")} />

        <ContentBox accent={ACCENT} label="제9절 손익분기점">
          <div style={{ ...F_BOX, border: `1px solid ${F_RD}`, display: "grid", gridTemplateColumns: "1fr 1fr", maxWidth: 520 }}>
            <span>• 매출량 : <Fi>Q</Fi></span>
            <span>• 단위당 판매가격 : <Fi>p</Fi></span>
            <span>• 현금지출 고정비 : <Fi>CFC</Fi></span>
            <span>• 단위당 변동비 : <Fi>v</Fi></span>
            <span>• 감가상각비 : <Fi>Dep</Fi></span>
            <span>• 투자금액 : <Fi>IC</Fi></span>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="1. 회계손익분기점">
          <div style={F_P}>① {fy(<>영업이익(<Fi>EBIT</Fi>)이 0이 되는 매출액 또는 매출량</>)}</div>
          <div style={F_EQ}>
            ② <Fi>EBIT</Fi> = (<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi> − <Fi>CFC</Fi> − <Fi>Dep</Fi> = 0
            <br />➡ <Fi>Q</Fi> = <FFrac n={<><Fi>CFC</Fi> + <Fi>Dep</Fi></>} d={<><Fi>p</Fi> − <Fi>v</Fi></>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 현금손익분기점">
          <div style={F_P}>① {fy(<>영업현금흐름(<Fi>OCF</Fi>)이 0이 되는 매출액 또는 매출량</>)}</div>
          <div style={{ ...F_EQ, lineHeight: 2.9 }}>
            ② <Fi>OCF</Fi> = {"{"}<FUnder cap={<FMe>EBIT</FMe>}>(<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi> − <Fi>CFC</Fi> − <Fi>Dep</Fi></FUnder>{"}"}(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> = 0
            <br />➡ <FUnder cap={<FMe>EBITDA</FMe>}>(<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi>(1 − <Fi>t</Fi>) − <Fi>CFC</Fi>(1 − <Fi>t</Fi>)</FUnder> + <Fi>Dep</Fi> × <Fi>t</Fi> = 0
            <br />➡ <Fi>Q</Fi> = <FFrac n={<><Fi>CFC</Fi>(1 − <Fi>t</Fi>) − <Fi>Dep</Fi> × <Fi>t</Fi></>} d={<>(<Fi>p</Fi> − <Fi>v</Fi>)(1 − <Fi>t</Fi>)</>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 재무손익분기점">
          <div style={F_P}>① {fy(<>투자안의 순현가(<Fi>NPV</Fi>)가 0이 되는 매출액 또는 매출량</>)}</div>
          <div style={F_EQ}>
            ② <Fi>NPV</Fi> = [{"{"}(<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi> − <Fi>CFC</Fi> − <Fi>Dep</Fi>{"}"}(1 − <Fi>t</Fi>) + <Fi>Dep</Fi>] × <Fi>PVIFA</Fi> − <Fi>IC</Fi> = 0
            <br />➡ (<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi>(1 − <Fi>t</Fi>) − <Fi>CFC</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> × <Fi>t</Fi> = <FFrac n={<Fi>IC</Fi>} d={<Fi>PVIFA</Fi>} />
            <br />➡ <Fi>Q</Fi> = <FFrac n={<><Fi>CFC</Fi>(1 − <Fi>t</Fi>) − <Fi>Dep</Fi> × <Fi>t</Fi> + <FFrac n={<Fi>IC</Fi>} d={<Fi>PVIFA</Fi>} /></>} d={<>(<Fi>p</Fi> − <Fi>v</Fi>)(1 − <Fi>t</Fi>)</>} />
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 손익분기점의 비교">
          <div style={F_P}>
            ① 손익분기점의 크기 : 현금손익분기점 &lt; 회계손익분기점 &lt; 재무손익분기점
            <br />② 손익분기점의 특성
          </div>
          <div style={F_SCROLL}>
            <table style={{ ...F_TBL, minWidth: 560 }}>
              <thead>
                <tr>
                  <th style={F_YTH} />
                  <th style={F_YTH}>현금손익분기점</th>
                  <th style={F_YTH}>회계손익분기점</th>
                  <th style={F_YTH}>재무손익분기점</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["영업이익", <Fi>EBIT &lt; 0</Fi>, rd(<Fi>EBIT = 0</Fi>), <Fi>EBIT &gt; 0</Fi>],
                  [<Fi>NPV</Fi>, <Fi>NPV &lt; 0</Fi>, <Fi>NPV &lt; 0</Fi>, rd(<Fi>NPV = 0</Fi>)],
                  ["영업현금흐름", rd(<Fi>OCF = 0</Fi>), <Fi>OCF = Dep</Fi>, <Fi>OCF &gt; Dep</Fi>],
                  ["회수기간", "전혀 회수 안됨", "회수기간 = 투자안수명", "회수기간 < 투자안수명"],
                  ["내부수익률", <Fi>IRR = −100%</Fi>, <Fi>IRR = 0</Fi>, <><Fi>IRR = k</Fi>(자본비용)</>],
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
          <FFig title="• 그림 09  손익분기점별 현금흐름" minWidth={640}>
            <div style={{ display: "grid", gridTemplateColumns: "80px 80px 90px 1fr 1fr 40px 110px", rowGap: 4, alignItems: "center", fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal" }}>
              <span />
              <span />
              <span>0</span>
              <span>1</span>
              <span>2</span>
              <span />
              <span />
              <span />
              <span />
              <div style={{ gridColumn: "3 / span 4", borderTop: "1px solid #8A8F98" }} />
              <span />
              {[
                ["현금", "OCF = 0", ["0", "0"], "IRR = −100%"],
                ["회계", "EBIT = 0", [<Fi>Dep</Fi>, <Fi>Dep</Fi>], "IRR = 0"],
                ["재무", "NPV = 0", [<><Fi>Dep</Fi><div style={{ fontSize: 10.5 }}>+정상수익</div></>, <><Fi>Dep</Fi><div style={{ fontSize: 10.5 }}>+정상수익</div></>], <><Fi>IRR</Fi> = <Fi>k</Fi></>],
              ].map(([n, c, v, irr], i) => (
                <React.Fragment key={i}>
                  {i > 0 && (
                    <>
                      <div style={{ color: F_RD, paddingLeft: 24 }}>∧</div>
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </>
                  )}
                  <div>
                    {n}
                    <Fi>BEP</Fi>
                  </div>
                  <div style={{ color: F_BL }}>
                    <Fi>{c}</Fi>
                  </div>
                  <div>−투자</div>
                  <div>{v[0]}</div>
                  <div>{v[1]}</div>
                  <div>⋯</div>
                  <div style={{ color: F_OR }}>{typeof irr === "string" ? <Fi>{irr}</Fi> : irr}</div>
                </React.Fragment>
              ))}
            </div>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin5-bep" accent={ACCENT} />
      </div>
    </div>
  );
}
