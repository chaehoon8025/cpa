
/* ===================================================
   CH.06 위험과 평균-분산 기준 (강의노트 6-1 ~ 6-8) — 손글씨 빨간 ★
=================================================== */
const F6_EYE = "재무관리 · CH.06 위험과 평균-분산 기준";
const F6_TITLE = (t) => (
  <>
    <span style={{ color: CRITICAL_COLOR, fontSize: 18 }}>★</span> {t}
  </>
);
function FBadge({ children }) {
  return <span style={{ border: `1px solid ${F_OR}`, color: F_OR, borderRadius: 4, fontSize: 11, padding: "0 4px", marginLeft: 6 }}>{children}</span>;
}
/* 박스-화살표 도식 (SVG) */
function F6Flow() {
  const box = (x, y, l1, l2) => (
    <g>
      <rect x={x} y={y} width={100} height={52} rx={8} fill="none" stroke="#C7C2B4" />
      <text x={x + 50} y={y + 22} fill="#EDE7D9" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic">
        {l1}
      </text>
      {l2 && (
        <text x={x + 50} y={y + 40} fill="#EDE7D9" fontSize="12" textAnchor="middle" fontFamily="serif" fontStyle="italic">
          {l2}
        </text>
      )}
    </g>
  );
  const ar = (x1, y1, x2, y2, c = "#C7C2B4", both) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth="1.3" markerEnd="url(#f6a)" markerStart={both ? "url(#f6s)" : undefined} />;
  const lab = (x, y, s, rot) => (
    <text x={x} y={y} fill="#C7C2B4" fontSize="12" textAnchor="middle" transform={`rotate(${rot} ${x} ${y})`}>
      {s}
    </text>
  );
  return (
    <svg width="620" height="250" style={{ display: "block" }}>
      <defs>
        <marker id="f6a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill="context-stroke" />
        </marker>
        <marker id="f6s" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
          <path d="M8 0 L0 4 L8 8 z" fill="context-stroke" />
        </marker>
      </defs>
      {box(20, 100, "W₀")}
      {box(260, 10, "E(W̄)", "(E(U))")}
      {box(260, 188, "CEQ", "(E(U))")}
      {box(500, 100, "E(W̄)", "U(E(W̄))")}
      {ar(120, 120, 258, 40)}
      {ar(120, 132, 258, 210)}
      {ar(360, 40, 498, 120)}
      {ar(360, 210, 498, 132)}
      {ar(310, 70, 310, 184, F_RD, true)}
      <text x={318} y={132} fill={F_RD} fontSize="12" fontStyle="italic" fontFamily="serif">
        RP
      </text>
      {lab(180, 66, "게임참가", -30)}
      {lab(180, 186, "겜블의 비용", 30)}
      {lab(440, 66, "보험 가입", 30)}
      {lab(440, 186, "최대보험료", -30)}
    </svg>
  );
}

/* ---------- 제1절 · 제2절 (6-1 ~ 6-4) ---------- */
function Fin6RiskContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const sq = (x) => 9 * Math.sqrt(x / 10);
  const cv = (x) => (9 * x * x) / 100;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F6_EYE} title={F6_TITLE("제1절 기대현금흐름과 위험 · 제2절 기대효용극대화와 위험프리미엄")} />
        <div style={{ margin: "-6px 0 10px" }}>
          <FMe>위험과 평균(E(R)) - 분산(σ) 기준</FMe>
        </div>

        <ContentBox accent={ACCENT} label="제1절 기대현금흐름과 위험">
          <div style={F_P}>
            <b>1. 위험의 의미</b>
            <br />① 위험(Risk) : 미래에 어떤 일들이 얼마의 확률로 발생하는지 알고 있는 경우
            <br />② 불확실성(uncertainty) : 어떤 일이 일어날지조차 알 수 없는 경우
            <br />③ {fy("위험 + 불확실성 : 미래수익이나 현금흐름이 예상과 달리 변동할 가능성")}
            <br />④ 위험자산 : 현금흐름 또는 수익이 예상과 달리 실제결과에 차이가 발생할 수 있는 자산
            <br />⑤ 위험의 크기는 자산의 변동가능성으로 판단한다.
          </div>
          <FFig title="• 그림 01  무위험자산과 위험자산" minWidth={520}>
            <svg width="500" height="190">
              <defs>
                <marker id="f61" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M0 0 L8 4 L0 8 z" fill="context-stroke" />
                </marker>
              </defs>
              {[
                [150, F_BL],
                [130, F_GR],
                [110, "#C7C2B4"],
                [90, F_GR],
                [70, F_BL],
              ].map(([v, c], i) => {
                const y = 20 + i * 33;
                return (
                  <g key={i}>
                    <line x1="70" y1="86" x2="300" y2={y} stroke={c} strokeWidth="1.3" markerEnd="url(#f61)" />
                    <circle cx="306" cy={y} r="3.5" fill="#12181F" stroke="#C7C2B4" />
                    <text x="314" y={y + 4} fill={c} fontSize="12" fontFamily="serif">
                      {v}
                    </text>
                  </g>
                );
              })}
              <circle cx="66" cy="86" r="3.5" fill="#12181F" stroke="#C7C2B4" />
              <text x="56" y="90" fill="#C7C2B4" fontSize="12" textAnchor="end" fontFamily="serif">
                100
              </text>
              <line x1="306" y1="10" x2="306" y2="168" stroke="#C7C2B4" />
              <path d="M66 90 L66 160 L306 160" fill="none" stroke="#8A8F98" />
              <text x="66" y="180" fill="#C7C2B4" fontSize="12" textAnchor="middle">
                현재
              </text>
              <text x="306" y="180" fill="#C7C2B4" fontSize="12" textAnchor="middle">
                1년 후
              </text>
              <line x1="370" y1="20" x2="370" y2="152" stroke={F_BL} markerEnd="url(#f61)" />
              <line x1="352" y1="53" x2="352" y2="119" stroke={F_GR} markerEnd="url(#f61)" />
              <text x="384" y="90" fill="#C7C2B4" fontSize="12">(무위험)</text>
              <text x="384" y="120" fill={F_GR} fontSize="12">(위험小) ±20</text>
              <text x="384" y="150" fill={F_BL} fontSize="12">(위험大) ±40</text>
            </svg>
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>2. 투자자의 위험에 대한 태도</b>
            <br />① 위험회피자 : 위험을 기피하는 투자자로 위험부담에 대한 보상을 요구한다.
            <br />② 위험중립자 : 위험에 대해 중립적인 투자자로 위험부담에 대해 보상을 요구하지 않는다.
            <br />③ 위험선호자 : 위험을 선호하는 투자자로 위험부담에 대해 대가를 지불한다.
            <br />④ 재{fy("무관리의 합리적 투자자는 위험회피자를 의미")}하며, 위{fy("험자산에 투자함에 따라 위험을 부담하는 것에 대해서 적절한 보상을 요구한다")}.
            <br />⑤ 합리적인 투자자는 기대수익 뿐만 아니라 위험까지 고려하여 투자의사결정을 하게 되며, 이에 따라 자산의 가격도 기대수익과 위험이 반영되어 결정된다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="제2절 기대효용극대화와 위험프리미엄">
          <div style={F_P}>
            <b>1. 기대효용극대화 기준</b>
            <br />① 기대효용 : 위험과 수익을 동시에 고려하는 척도
            <br />
            &nbsp;&nbsp;• 기대효용 = Σ(상황별 효용의 수준 × 확률)
            <br />② 합리적인 투자자는 위험회피자이므로 기대수익이 클수록, 위험이 작을수록 효용이 증가한다.
            <br />
            <b>2. 확실성등가(CEQ)와 위험프리미엄</b>
            <br />① 확실성등가(<Fi>CEQ</Fi> ; certainty equivalent) : 불확실한 기대부와 동일한 효용을 주는 확실한 금액
            <br />② 위{fy("험프리미엄(RP ; risk premium)")} : 기{fy("대부(expected wealth)와 확실성등가의 차이값으로 위험회피자가 요구하는 위험에 대한 보상액을 의미")}
            <br />
            &nbsp;&nbsp;• 기대부 = Σ(상황별 부의 수준 × 확률)
            <br />
            &nbsp;&nbsp;• 위험프리미엄(<Fi>RP</Fi>) = 기대부(<Fi>E</Fi>(<Fi>W</Fi>)) − 확실성등가(<Fi>CEQ</Fi>)
            <br />③ 겜블의 비용(gamble cost) : 게임참가에 따른 부의 감소분
            <br />
            &nbsp;&nbsp;• 겜블의 비용 = 현재부(<Fi>W</Fi>
            <sub>0</sub>) − 확실성등가(<Fi>CEQ</Fi>)
            <br />④ {fy("공정한게임(fair game)")} : {fy(<>불확실한 게임에 참가한 자가 손실이나 이득을 보지 못할 것으로 예상되는 게임 ➡ 현재부(<Fi>W</Fi><sub>0</sub>) = 기대부(<Fi>E</Fi>(<Fi>W</Fi>))</>)}
            <br />⑤ {fy("위험제거 보험")} : 위험을 제거하는 보험으로 불확실한 기대부가 확실한 기대부로 바뀐다.
            <br />
            &nbsp;&nbsp;• (위험제거)최대보험료 = 보험보장액 − 확실성등가<Fi>CEQ</Fi>
            <br />⑥ {fy("손실제거 보험")} : 손실을 보장해주는 보험으로 상황과 관계없이 일정금액을 보장받게 된다.
            <br />
            &nbsp;&nbsp;• (손실제거)최대보험료 = 보험보장액 − 확실성등가<Fi>CEQ</Fi>
          </div>
          <FFig title="• 그림 02  위험에 대한 태도와 위험프리미엄" minWidth={660}>
            <FGRow>
              <FG
                title="(a) 위험회피자"
                w={210}
                h={180}
                xl="부"
                yl="효용"
                ox={false}
                items={[
                  { t: "line", pts: [[1, 1], [9, 9]], c: "#C7C2B4" },
                  { t: "fn", f: (x) => 1 + 8 * Math.sqrt((x - 1) / 8), from: 1, to: 9, c: F_GR },
                  { t: "yt", y: 1 + 8 * Math.sqrt(4 / 8), s: "U(E(W))", x: 5 },
                  { t: "yt", y: 5, s: "E(U)", x: 5 },
                  { t: "xt", x: 3, s: "CEQ", y: 5 },
                  { t: "xt", x: 5, s: "E(W)", y: 1 + 8 * Math.sqrt(4 / 8) },
                  { t: "txt", x: 3.2, y: 6, s: "RP > 0", c: F_RD },
                ]}
              />
              <FG
                title="(b) 위험중립자"
                w={210}
                h={180}
                xl="부"
                yl="효용"
                ox={false}
                items={[{ t: "line", pts: [[1, 1], [9, 9]], c: "#C7C2B4" }, { t: "yt", y: 5, s: "E(U)=U(E(W))", x: 5 }, { t: "xt", x: 5, s: "E(W)=CEQ", y: 5 }, { t: "txt", x: 3.5, y: 6.3, s: "RP = 0", c: F_RD }]}
              />
              <FG
                title="(c) 위험선호자"
                w={210}
                h={180}
                xl="부"
                yl="효용"
                ox={false}
                items={[
                  { t: "line", pts: [[1, 1], [9, 9]], c: "#C7C2B4" },
                  { t: "fn", f: (x) => 1 + ((x - 1) * (x - 1)) / 8, from: 1, to: 9, c: F_BL },
                  { t: "yt", y: 5, s: "E(U)", x: 7 },
                  { t: "yt", y: 3, s: "U(E(W))", x: 5 },
                  { t: "xt", x: 5, s: "E(W)", y: 5 },
                  { t: "xt", x: 7, s: "CEQ", y: 5 },
                  { t: "txt", x: 5.2, y: 6, s: "RP < 0", c: F_RD },
                ]}
              />
            </FGRow>
          </FFig>
          <FFig title="• 그림 03  기대부와 확실성등가" minWidth={640}>
            <F6Flow />
          </FFig>
          <div style={{ ...F_P, marginTop: 10 }}>
            <b>3. 위험회피도 측정</b>
            <FBadge>유예</FBadge>
            <br />
            위험회피도가 큰 투자자일수록 동일한 위험에 대해 더 큰 위험프리미엄을 요구
            <br />
            <b>(1) 절대적 위험회피도</b>
            <br />
            투자자의 부가 증가할수록 위험자산의 투자금액의 변화분으로 위험회피도를 측정
          </div>
          <div style={F_EQ}>
            <Fi>ARA</Fi> = − <FFrac n={<><Fi>U″</Fi>(<Fi>W</Fi>)</>} d={<><Fi>U′</Fi>(<Fi>W</Fi>)</>} />
          </div>
          <F6AraTable k="ARA" rows={[["증가 절대적위험회피도", "(Increasing ARA)", "부가 증가할수록 위험자산 투자액 감소", "> 0", "U = aW − bW²"], ["일정 절대적위험회피도", "(Constant ARA)", "부의 증가와 관계없이 위험자산 투자액 일정", "= 0", <>U = −e<sup>−aW</sup></>], ["감소 절대적위험회피도", "(Decreasing ARA)", "부가 증가할수록 위험자산 투자액 증가", "< 0", "U = lnW 또는 U = √W"]]} />
          <div style={{ ...F_P, marginTop: 8 }}>
            <b>(2) 상대적 위험회피도</b>
            <br />
            투자자의 부가 증가할수록 위험자산의 투자비율의 변화분으로 위험회피도를 측정
          </div>
          <div style={F_EQ}>
            <Fi>RRA</Fi> = − <Fi>W</Fi>
            <FFrac n={<><Fi>U″</Fi>(<Fi>W</Fi>)</>} d={<><Fi>U′</Fi>(<Fi>W</Fi>)</>} /> = <Fi>W</Fi> × <Fi>ARA</Fi>
          </div>
          <F6AraTable k="RRA" rows={[["증가 상대적위험회피도", "(Increasing RRA)", "부가 증가할수록 위험자산 투자비율 감소", "> 0", "U = aW − bW²"], ["일정 상대적위험회피도", "(Constant RRA)", "부의 증가와 관계없이 위험자산 투자비율 일정", "= 0", "U = lnW 또는 U = √W"], ["감소 상대적위험회피도", "(Decreasing RRA)", "부가 증가할수록 위험자산 투자비율 증가", "< 0", <>U = −e<sup>−aW−1/2</sup></>]]} />
        </ContentBox>

        <NotesSection storageKey="notes-fin6-risk" accent={ACCENT} />
      </div>
    </div>
  );
}
function F6AraTable({ k, rows }) {
  const YTH = { ...F_TH, background: "rgba(232,208,90,0.16)" };
  return (
    <div style={F_SCROLL}>
      <table style={{ ...F_TBL, minWidth: 560 }}>
        <thead>
          <tr>
            {["구분", "정의", "성질", "효용함수의 사례"].map((h) => (
              <th key={h} style={YTH}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td style={F_TDC}>
                {r[0]}
                <br />
                <span style={{ fontSize: 11.5 }}>{r[1]}</span>
              </td>
              <td style={F_TDC}>{r[2]}</td>
              <td style={{ ...F_TDC, ...F_MATH }}>
                {k}′ {r[3]}
              </td>
              <td style={{ ...F_TDC, ...F_MATH }}>{r[4]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- 제3절 수익률과 현금흐름, 그리고 위험 (6-4 ~ 6-6) ---------- */
function Fin6ValueContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const ov = (t) => <span style={{ textDecoration: "overline" }}>{t}</span>;
  const or = (t) => <span style={{ color: F_OR }}>{t}</span>;
  const sb = (t) => <sub style={{ fontStyle: "normal", fontSize: 10 }}>{t}</sub>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F6_EYE} title={F6_TITLE("제3절 수익률과 현금흐름, 그리고 위험")} />

        <ContentBox accent={ACCENT} label="1. 효용함수를 이용한 위험자산 가치평가">
          <div style={{ textAlign: "right" }}>
            <FMe>
              <Fi>V</Fi>
              <sub>0</sub> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<>(1 + <Fi>E</Fi>(<Fi>R</Fi>))</>} /> = <FFrac n={<Fi>CEQ</Fi>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} />
            </FMe>
          </div>
          <div style={F_P}>
            ① 무위험자산과 위험자산이 동일한 효용을 제공하는 경우에 가치가 같다.
            <br />② 확실성등가 : 위험자산에서 발생하는 기대현금흐름과 동일한 효용을 주는 무위험자산의 현금흐름을 말하며, 미래의 확실한 현금흐름이다.
            <br />③ 위험프리미엄(<Fi>RP</Fi>
            {sb("₩")}) : 기대현금흐름과 확실성등가의 차이
            <br />
            &nbsp;&nbsp;• <Fi>CEQ</Fi> = <Fi>E</Fi>(<Fi>CF</Fi>) − <Fi>RP</Fi>
            {sb("₩")}
            <br />④ 무위험수익률(<Fi>R<sub>f</sub></Fi> ; Risk-free rate) : 무위험자산에서 얻을 수 있는 수익률
            <br />⑤ {fy("확실성등가(CEQ)법 : 확실성등가를 무위험이자율로 할인하여 무위험자산의 가치를 계산하는 방법")}
          </div>
          <div style={F_EQ}>
            <Fi>V</Fi> = <FFrac n={<Fi>CEQ</Fi>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>) − <Fi>RP</Fi>{sb("₩")}</>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} />
          </div>
          <div style={F_P}>⑥ 투자자의 효용함수를 모르는 경우 적용이 어렵다.</div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 기대수익률을 이용한 위험자산 가치평가">
          <div style={F_P}>
            ① 위험자산의 기대수익률(expected return) : 미래 상황별 수익률의 기대값
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = Σ(상황별 수익률 × 확률)
            <br />② 위험프리미엄(<Fi>RP</Fi>
            {sb("%")}) : 위험자산의 기대수익률과 무위험수익률의 차이
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = <Fi>R<sub>f</sub></Fi> + <Fi>RP</Fi>
            {sb("%")}
            <br />③ {fy("위험조정할인율법(RAR ; Risk-Adjusted Rate method)")} : {fy("기대현금흐름을 기대수익률로 할인하여 위험자산의 가치를 계산하는 방법")}
          </div>
          <FFig title="• 그림 04  확실성등가법과 위험조정할인율법" minWidth={720}>
            <div style={{ fontSize: 12.5, color: "#C7C2B4", ...F_MATH, fontStyle: "normal", lineHeight: 2.7 }}>
              <div style={{ display: "grid", gridTemplateColumns: "270px 1fr", alignItems: "center" }}>
                <div>
                  <Fi>A</Fi> &nbsp;100 ──<span style={{ fontSize: 11 }}>(<Fi>R<sub>f</sub></Fi> = 10%)</span>──▶ {ov("100")}
                </div>
                <div>
                  <Fi>V<sub>A</sub></Fi> = <FFrac n={ov("110")} d="(1 + 10%)" /> = 100 &nbsp;&nbsp;{or("➡ 무위험자산")}
                </div>
                <div>
                  <Fi>B</Fi> &nbsp;<span style={{ color: F_RD }}>80</span> ──<span style={{ fontSize: 11 }}>(<Fi>E</Fi>(<Fi>R</Fi>) = 37.5%)</span>──▶ {ov("110")}
                </div>
                <div>
                  <Fi>V<sub>B</sub></Fi> = <FFrac n={<><span style={{ border: `1px solid ${F_GR}`, padding: "0 2px" }}>{ov("110")}</span><span style={{ color: F_GR, fontSize: 10 }}>①</span><span style={{ color: F_RD }}>↓</span></>} d={<>(1 + <span style={{ border: `1px solid ${F_BL}`, padding: "0 2px" }}>10%)</span><span style={{ color: F_RD }}>↑</span><span style={{ color: F_BL, fontSize: 10 }}>②</span></>} /> = 100<span style={{ color: F_RD }}>↓</span> &nbsp;&nbsp;{or("➡ 위험자산")}
                </div>
                <div>
                  <span style={{ color: F_GR }}>①</span> <Fi>V<sub>B</sub></Fi> = <FFrac n={<>110 <span style={{ color: F_GR }}>− 22</span></>} d="(1 + 10%)" /> = <span style={{ color: F_RD }}>80</span>
                </div>
                <div>
                  ➡ <Fi>V<sub>B</sub></Fi> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>) <span style={{ color: F_GR }}>− <Fi>RP</Fi>{sb("₩")}</span></>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} /> = <FFrac n={<Fi>CEQ</Fi>} d={<>(1 + <Fi>R<sub>f</sub></Fi>)</>} />
                  <br />
                  {or("➡ 확실성등가법(CEQ) ➡ 현금흐름에서 위험을 차감")} <span style={{ color: CRITICAL_COLOR, fontSize: 11 }}>(투자자 개개인의 효용함수를 알 수 없어서 사용불가)</span>
                </div>
                <div>
                  <span style={{ color: F_BL }}>②</span> <Fi>V<sub>B</sub></Fi> = <FFrac n={ov("110")} d={<>(1 + <span style={{ color: F_BL }}>(10% + 27.5%)</span>)</>} /> = <span style={{ color: F_RD }}>80</span>
                </div>
                <div>
                  ➡ <Fi>V<sub>B</sub></Fi> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<>(1 + <span style={{ color: F_BL }}>(<Fi>R<sub>f</sub></Fi> + <Fi>RP</Fi>{sb("%")})</span>)</>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>CF</Fi>)</>} d={<>(1 + <Fi>E</Fi>(<Fi>R</Fi>))</>} />
                  <br />
                  {or("➡ 위험조정할인율법(RAR) ➡ 할인율에서 위험을 가산")}
                </div>
              </div>
            </div>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 주식의 수익률과 위험의 측정">
          <div style={F_P}>
            <FMe>개별주식</FMe>
            <br />① 위험자산인 주식에 투자하는 경우 배당에 따른 배당소득과 처분에 따른 자본이득이 발생한다.
            <br />② 주식 투자수익률 = 자본이득률 + 배당수익률
          </div>
          <div style={F_EQ}>
            <Fi>R̃</Fi> = <FFrac n={<><Fi>P̃</Fi>₁ − <Fi>P</Fi>₀</>} d={<><Fi>P</Fi>₀</>} /> + <FFrac n={<><Fi>D̃</Fi>₁</>} d={<><Fi>P</Fi>₀</>} />
          </div>
          <div style={F_P}>
            ③ 주식 기대수익률 : 미래에 예상되는 평균적인 투자수익률
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = Σ<Fi>R<sub>i</sub>p<sub>i</sub></Fi>
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = 기대자본이득률 + 기대배당수익률
            <br />
            &nbsp;&nbsp;• <Fi>E</Fi>(<Fi>R</Fi>) = <Fi>R<sub>f</sub></Fi> + <Fi>RP</Fi>
            {sb("%")}
            <br />④ 주식투자시 사전적으로는 무위험수익률보다는 높은 수익률을 얻을 것으로 예상하기 때문에 기대수익률이 무위험수익률보다 높지만 사후적으로 실제수익률은 예상했던 수익률보다 높을 수도 낮을 수도 있다.
            <br />⑤ {fy("주식의 위험은 분산(σ² ; variance) 또는 표준편차(σ ; standard deviation)로 측정")}하며 실현수익률이 기대수익률과 차이가 나는 정도를 측정한 값이다. 이는 수익률의 변동성을 나타내며 위험의 측정치로 사용한다.
          </div>
          <div style={F_EQ}>
            • 분산 : <Fi>Var</Fi>(<Fi>R</Fi>) 또는 <Fi>σ</Fi>² = Σ[{"{"}<Fi>R<sub>i</sub></Fi> − <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>){"}"}² × <Fi>p<sub>i</sub></Fi>] ➡ Σ[(수익률편차)² × 확률]
            <br />• 표준편차 : <Fi>σ</Fi> = √<Fi>Var</Fi>(<Fi>R</Fi>)
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 정규분포와 주식수익률">
          <div style={F_P}>
            ① 정규분포는 기대값과 표준편차만으로 전체 확률분포를 규정하며, 좌우대칭형으로 나타난다.
            <br />② 기대값은 정규분포의 좌우대칭이 되는 중심점이 되며, 표준편차는 정규분포의 좌우 폭을 결정한다.
            <br />③ 주식수익률이 정규분포를 따른다고 할 때 표준편차가 클수록 실제수익률이 기대수익률과 차이가 날 가능성이 크다는 의미이며, 이는 위험이 큰 주식임을 의미한다.
            <br />④ 표준정규분포 : 기대값이 0이고 표준편차가 1인 표준화된 정규분포
          </div>
        </ContentBox>

        <NotesSection storageKey="notes-fin6-value" accent={ACCENT} />
      </div>
    </div>
  );
}

/* ---------- 제4절 최적자산의 선택과정 (6-5 ~ 6-8) ---------- */
function Fin6MvContent({ crumbItems }) {
  const ACCENT = F_ACC;
  const ic = (a, u) => (x) => u + a * x * x;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow={F6_EYE} title={F6_TITLE("제4절 최적자산의 선택과정")} />

        <ContentBox accent={ACCENT} label="1. 평균-분산기준">
          <div style={F_P}>
            ① 합리적 투자자는 자산을 선택할 때 오직 기대수익(평균)과 위험(분산)만을 이용하여 자산을 선택한다.
            <br />② 투자자가 위험회피자이며 수익률의 확률분포가 정규분포이거나 투자자의 효용함수가 2차함수라면 투자자는 평균−분산기준에 의해 의사결정한다고 할 수 있다.
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="2. 지배원리(dominance principle)와 효율적자산">
          <div style={F_P}>
            ① {fy("지배원리")} : ❶ {fy("기대수익률이 동일한 자산 중 위험이 작은 자산을 선택하고")}, ❷ {fy("위험이 동일한")} 자{fy("산 중에서는 기대수익률이 높은 자산을 선택한")}다. <FMe>cf) 7-16 : 프런티어</FMe>
            <br />② 효율적자산 : 지배원리를 충족하는 자산 <FMe>cf) 8-2 : CML</FMe>
          </div>
        </ContentBox>

        <ContentBox accent={ACCENT} label="3. 평균-분산 평면의 효용함수">
          <div style={F_P}>① 평균−분산평면에서의 효용함수는 무차별곡선으로 표현한다.</div>
          <div style={F_EQ}>
            <Fi>U</Fi> = <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) − <Fi>A</Fi><Fi>σ<sub>i</sub></Fi>² ➡ <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>A</Fi><Fi>σ<sub>i</sub></Fi>² + <Fi>U</Fi>
          </div>
          <div style={F_P}>
            &nbsp;&nbsp;➡ {fy("기대수익률이 증가할수록, 위험(분산 또는 표준편차)가 감소할수록 효용이 증가한다.")}
            <br />
            &nbsp;&nbsp;• <Fi>A</Fi> : 위험회피계수, 위험회피도
            <br />② 효용함수의 접선의 기울기(<Fi>MRS</Fi>)는 위험 1단위 증가에 따른 기대수익률의 증가를 의미한다.
          </div>
          <div style={F_EQ}>
            <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>A</Fi><Fi>σ<sub>i</sub></Fi>² + <Fi>U</Fi> ➡ <Fi>MRS</Fi> = 2<Fi>A</Fi><Fi>σ<sub>i</sub></Fi>
          </div>
          <FFig title="• 그림 05  위험회피도와 효용" minWidth={540}>
            <FGRow>
              <FG
                title="(a) 위험회피도 증가"
                w={250}
                h={190}
                xl="σᵢ"
                yl="E(Rᵢ)"
                ox={false}
                items={[
                  { t: "fn", f: (x) => 2 + 0.25 * x * x, from: 0, to: 5.5, c: F_GR },
                  { t: "fn", f: (x) => 2 + 0.12 * x * x, from: 0, to: 7.9, c: F_BL },
                  { t: "pt", x: 0, y: 2 },
                  { t: "txt", x: 2.6, y: 7, s: "위험회피도(A)大", c: F_GR, size: 10 },
                  { t: "txt", x: 6.4, y: 5.2, s: "위험회피도(A)小", c: F_BL, size: 10 },
                ]}
              />
              <FG
                title="(b) 효용 증가"
                w={250}
                h={190}
                xl="σᵢ"
                yl="E(Rᵢ)"
                ox={false}
                items={[
                  { t: "fn", f: (x) => 4.5 + 0.15 * x * x, from: 0, to: 6.5, c: F_OR },
                  { t: "fn", f: (x) => 2 + 0.15 * x * x, from: 0, to: 7.7, c: F_BL },
                  { t: "pt", x: 0, y: 4.5 },
                  { t: "pt", x: 0, y: 2 },
                  { t: "arrow", from: [0, 2.2], to: [0, 4.3], c: F_RD },
                  { t: "txt", x: 0.4, y: 3.2, s: "효용(U)증가", c: F_RD, size: 10 },
                ]}
              />
            </FGRow>
          </FFig>
          <FFig title="• 그림 06  평균-분산 평면의 효용함수(무차별곡선)" minWidth={540}>
            <FGRow>
              <FG title="(a) 위험회피자(위험회피도 小)" w={250} h={190} xl="σᵢ" yl="E(Rᵢ)" ox={false} items={[...[1, 3, 5].map((u) => ({ t: "fn", f: ic(0.07, u), from: 1, to: 8.5, c: "#C7C2B4" })), { t: "arrow", from: [7, 1], to: [5, 9], c: F_RD }, { t: "txt", x: 2, y: 0.4, s: "MRS(小) > 0", c: F_BL, size: 10 }]} />
              <FG title="(b) 위험회피자(위험회피도 大)" w={250} h={190} xl="σᵢ" yl="E(Rᵢ)" ox={false} items={[...[-4, -1, 2].map((u) => ({ t: "fn", f: ic(0.2, u), from: Math.sqrt(Math.max(0, -u) / 0.2) + 0.3, to: Math.sqrt((9.5 - u) / 0.2), c: "#C7C2B4" })), { t: "arrow", from: [8, 2.5], to: [4, 7], c: F_RD }, { t: "txt", x: 6, y: 1, s: "MRS(大) > 0", c: F_BL, size: 10 }]} />
            </FGRow>
            <FGRow>
              <FG title="(c) 위험중립자" w={250} h={190} xl="σᵢ" yl="E(Rᵢ)" ox={false} items={[...[3, 5, 7].map((u) => ({ t: "line", pts: [[1, u], [9, u]], c: "#C7C2B4" })), { t: "arrow", from: [5, 1.5], to: [5, 8.5], c: F_RD }, { t: "txt", x: 1.5, y: 4.2, s: "MRS = 0", c: F_OR, size: 10 }]} />
              <FG title="(d) 위험선호자" w={250} h={190} xl="σᵢ" yl="E(Rᵢ)" ox={false} items={[...[5, 7, 9].map((r) => ({ t: "fn", f: (x) => Math.sqrt(Math.max(0, r * r - x * x)) - 0.0, from: 1, to: r - 0.01, c: "#C7C2B4" })), { t: "arrow", from: [3.5, 2.5], to: [7, 7.5], c: F_RD }, { t: "txt", x: 2.5, y: 9.5, s: "MRS < 0", c: F_GR, size: 10 }]} />
            </FGRow>
          </FFig>
        </ContentBox>

        <ContentBox accent={ACCENT} label="4. 최적자산의 선택">
          <div style={F_P}>
            ① 1단계 : 지배원리를 적용하여 효율적자산을 도출
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;2단계 : 투자자의 효용함수를 고려하여 무차별곡선과 효율적자산이 접하는 곳에서 최적 자산 선택
            <br />② 위험회피도가 큰 투자자는 효율적자산 중에서 기대수익률은 작지만 위험이 작은 자산을 선택할 가능성이 높다.
            <br />③ 위험회피도가 작은 투자자는 효율적자산 중에서 위험은 크지만 기대수익률이 높은 자산을 선택할 가능성이 높다.
          </div>
          <FFig title="• 그림 07  최적자산의 선택과정" minWidth={560}>
            <FGRow>
              <FG
                title="(a) 지배원리에 의하여 효율적자산 선택"
                w={260}
                h={200}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  { t: "line", pts: [[2, 2], [9.5, 2]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[4, 4], [9.5, 4]], c: "#5B6470", w: 1, dash: true },
                  { t: "line", pts: [[6, 6], [9.5, 6]], c: "#5B6470", w: 1, dash: true },
                  { t: "xt", x: 2, s: "", y: 2 },
                  { t: "xt", x: 4, s: "", y: 4 },
                  { t: "xt", x: 6, s: "", y: 6 },
                  { t: "pt", x: 2, y: 2, label: "A", c: F_BL, dx: -10 },
                  { t: "pt", x: 4, y: 4, label: "B", c: F_BL, dx: -10 },
                  { t: "pt", x: 6, y: 6, label: "C", c: F_BL, dx: -10 },
                  { t: "pt", x: 4, y: 2, label: "D", c: F_OR, dy: 12 },
                  { t: "pt", x: 6, y: 4, label: "E", c: F_OR, dy: 12 },
                ]}
              />
              <FG
                title="(b) 효용함수에 의하여 최적 자산 선택"
                w={260}
                h={200}
                xl="σ"
                yl="E(R)"
                ox={false}
                items={[
                  ...[0, 1.6, 3.2].map((s) => ({ t: "fn", f: (x) => 0.35 * (x - s) * (x - s) + 0.5, from: s + 0.5, to: s + 5.3, c: F_BL })),
                  ...[2.6, 4, 5.5].map((u) => ({ t: "fn", f: (x) => u + 0.04 * x * x, from: 1, to: 9.5, c: F_GR })),
                  { t: "pt", x: 2.2, y: 2.8, label: "A", dx: -10 },
                  { t: "pt", x: 4.7, y: 4.9, label: "B", dx: -10 },
                  { t: "pt", x: 7, y: 7.5, label: "C", dx: -10 },
                  { t: "txt", x: 4.5, y: 1.4, s: "위험회피도大 A선택", c: F_BL, size: 10 },
                  { t: "txt", x: 4.5, y: 0.5, s: "위험회피도小 C선택", c: F_GR, size: 10 },
                ]}
              />
            </FGRow>
          </FFig>
        </ContentBox>

        <NotesSection storageKey="notes-fin6-mv" accent={ACCENT} />
      </div>
    </div>
  );
}
