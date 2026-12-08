
/* ===================================================
   재무관리 CH.00 공식 모음 (2026-12-01 사용자 지시)
   - 강의노트 챕터마다 블록 하나. 공식 · 쓰이는 곳 · 의미 · 기호
   - 넣는 기준 (사용자 지시 2026-12-01) : 강의노트에서 형광펜(공식 또는 그 정의 문장) · ★ 표시된 공식만
   - 새 강의노트 챕터를 넣을 때마다 여기에도 블록을 추가한다
   - ⚠ 검수 대기 (사용자 지시 2026-12-01) : 뒤 챕터 내용을 미리 끌어다 쓴 설명 — 해당 챕터가 들어오면 맞는지 검수하고 고칠 것
       · CH.04 FCFF 「쓰이는 곳 : FCFF를 WACC로 할인」 → 교재 Ch.8 기업가치평가
       · (2026-12-03 CH.08 제5~7절 입력 후 검수 완료 : CH.08 CML 「(→ SML)」 · 젠센지수 「성과평가 · 과소/과대평가 판단 (SML과 비교)」 — 강의노트 8-16 ~ 8-19와 일치)
       · (2026-12-01 CH.08 CAPM 제1~4절 입력 후 검수 완료 : CH.07 공분산 「베타」 · n개 자산 분산 「체계적위험」 — 강의노트 8장과 일치)
=================================================== */
const F0_TAG = { fontSize: 10.5, color: "#12181F", background: "rgba(230,200,70,0.85)", borderRadius: 3, padding: "1px 6px", marginLeft: 8, fontWeight: 700, verticalAlign: "middle" };
function F0({ name, eq, hl, star, where, mean, sym }) {
  return (
    <div style={{ borderTop: "1px solid #22282F", padding: "12px 0 10px" }}>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: "#EDE7D9" }}>
        {star && <span style={{ color: CRITICAL_COLOR, marginRight: 4 }}>{star}</span>}
        {name}
        {hl && <span style={F0_TAG}>형광펜</span>}
      </div>
      <div style={{ ...F_EQ, border: hl ? `2px solid ${HL_YELLOW}` : F_EQ.border, color: "#EDE7D9" }}>{eq}</div>
      <div style={{ ...F_P, display: "grid", gridTemplateColumns: "64px 1fr", columnGap: 8, rowGap: 2 }}>
        {where && (
          <>
            <span style={{ color: F_BL }}>쓰이는 곳</span>
            <span>{where}</span>
          </>
        )}
        {mean && (
          <>
            <span style={{ color: F_BL }}>의미</span>
            <span>{mean}</span>
          </>
        )}
        {sym && (
          <>
            <span style={{ color: F_BL }}>기호</span>
            <span>
              {sym.map(([k, v], i) => (
                <span key={i} style={{ display: "inline-block", marginRight: 14 }}>
                  <Fi>{k}</Fi> : {v}
                </span>
              ))}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
const s2 = (x) => (
  <>
    <Fi>σ</Fi>
    <sub>{x}</sub>
    <sup>2</sup>
  </>
);
const sg0 = (x) => (
  <>
    <Fi>σ</Fi>
    <sub>{x}</sub>
  </>
);
const w0 = (x) => (
  <>
    <Fi>w</Fi>
    <sub>{x}</sub>
  </>
);

function Fin0FormulasContent({ crumbItems, only, title = "공식 모음" }) {
  const ACCENT = SUBJECT_COLOR["재무관리"];
  const show = (ch) => !only || only.includes(ch);
  const P = (t) => <div style={{ ...F_NOTE, marginBottom: 4 }}>{t}</div>;
  return (
    <div style={pageWrap}>
      <div style={inner}>
        <Breadcrumb items={crumbItems} />
        <FrameHeader eyebrow="재무관리 · CH.00 공식 모음" title={title} sub="강의노트에서 형광펜 · ★ 표시된 공식만 — 새 챕터가 들어올 때마다 추가" />

        {show("CH.04") && (
        <ContentBox accent={ACCENT} label="CH.04 확실성하 자산의 가치평가 (교재 Chapter 2)">
          <F0
            name="내재가치 · 순현재가치(NPV)"
            hl
            eq={
              <>
                <Fi>V</Fi>
                <sub>0</sub> = Σ <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={<>(1 + <Fi>R</Fi>)<sup>t</sup></>} /> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>NPV</Fi> = 내재가치 − 투자액
              </>
            }
            where="소득접근법(현금흐름할인법, DCF) · 투자안 평가"
            mean="NPV > 0 ⇔ 투자수익률 > 시장이자율 ⇔ 투자금액 < 내재가치 (NPV = 0이면 시장균형)"
            sym={[["CFₜ", "t시점 현금흐름"]]}
          />
          <F0
            name="영업현금흐름 (OCF)"
            star="★"
            eq={
              <>
                <Fi>OCF</Fi> = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> = <Fi>EBITDA</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> × <Fi>t</Fi>
              </>
            }
            where="기업 현금흐름 · 투자안 현금흐름(감가상각비 절세효과) · 손익분기점"
            mean="영업에서 세후로 벌어들인 현금. 이자비용은 할인율(WACC)에 반영하므로 현금흐름에서 빼지 않음"
            sym={[
              ["EBIT", "영업이익(이자 · 세금 차감 전)"],
              ["Dep", "감가상각비"],
              ["t", "법인세율"],
              ["Dep × t", "감가상각비 감세효과"],
            ]}
          />
          <F0
            name="기업잉여현금흐름 (FCFF)"
            star="★★★"
            eq={
              <>
                <Fi>FCFF</Fi> = <Fi>OCF</Fi> − (자본적지출 + 추가순운전자본) = <Fi>EBIT</Fi>(1 − <Fi>t</Fi>) + <Fi>Dep</Fi> − (<Fi>Dep</Fi> + Δ<Fi>FA</Fi> + Δ<Fi>NWC</Fi>)
              </>
            }
            where="기업가치평가(FCFF를 WACC로 할인) · 성장 기업의 가치"
            mean="영업현금흐름에서 재투자에 쓴 돈을 빼고 채권자 · 주주에게 돌려줄 수 있는 현금"
            sym={[
              ["ΔFA", "고정자산 순투자(기말 − 기초 장부가)"],
              ["ΔNWC", "순운전자본 증가액"],
            ]}
          />
          <F0
            name="투자안의 증분현금흐름"
            hl
            eq={
              <>
                Δ<Fi>CF</Fi> = 투자 후 현금흐름 − 투자 전 현금흐름
              </>
            }
            where="자본예산(NPV · IRR) · 대체투자 분석"
            mean="투자안 때문에 「새로 생기는」 현금만 반영 (매몰원가 제외, 기회비용 · 부수효과 포함)"
          />
        </ContentBox>
        )}

        {show("CH.05") && (
        <ContentBox accent={ACCENT} label="CH.05 자본예산기법 (교재 Chapter 2)">
          <F0
            name="순현재가치 (NPV)"
            hl
            eq={
              <>
                <Fi>NPV</Fi> = Σ<sub>t=0</sub> <FFrac n={<>Δ<Fi>CF<sub>t</sub></Fi></>} d={<>(1 + <Fi>k</Fi>)<sup>t</sup></>} /> − Δ<Fi>IC</Fi>
              </>
            }
            where="투자안 채택 기준(NPV > 0 채택), 상호배타적이면 NPV 큰 것"
            mean="투자로 늘어나는 기업가치(주주부). 가치가산원칙이 성립하고 재투자수익률은 자본비용으로 가정"
            sym={[
              ["k", "자본비용(가중평균자본비용 WACC)"],
              ["ΔIC", "투자금액"],
            ]}
          />
          <F0
            name="피셔효과 · 명목과 실질"
            hl
            eq={
              <>
                (1 + 명목<Fi>R</Fi>) = (1 + 실질<Fi>R</Fi>)(1 + <Fi>inf</Fi>) &nbsp;&nbsp;/&nbsp;&nbsp; 명목<Fi>CF<sub>t</sub></Fi> = 실질<Fi>CF<sub>t</sub></Fi>(1 + <Fi>inf</Fi>)<sup>t</sup> &nbsp;⟹&nbsp; 명목<Fi>NPV</Fi> = 실질<Fi>NPV</Fi>
              </>
            }
            where="인플레이션이 있는 투자안 평가"
            mean="명목현금흐름은 명목이자율로, 실질현금흐름은 실질이자율로 할인하면 NPV가 같음 (섞어 쓰면 오류)"
            sym={[["inf", "물가상승률"]]}
          />
          <F0
            name="내부수익률 (IRR)"
            hl
            eq={
              <>
                Σ<sub>t=0</sub> <FFrac n={<Fi>CF<sub>t</sub></Fi>} d={<>(1 + <Fi>IRR</Fi>)<sup>t</sup></>} /> = 0 &nbsp;(<Fi>NPV</Fi> = 0)
              </>
            }
            where="투자안 채택 기준(IRR > 자본비용 채택)"
            mean="순현가를 0으로 만드는 할인율. 재투자수익률을 IRR로 가정하고 투자규모 차이는 무시"
          />
          <F0
            name="수정내부수익률 (MIRR)"
            hl
            eq={
              <>
                <Fi>IC</Fi>(1 + <Fi>MIRR</Fi>)<sup>n</sup> = <Fi>CF</Fi>
                <sub>1</sub>(1 + <Fi>k</Fi>)<sup>n−1</sup> + <Fi>CF</Fi>
                <sub>2</sub>(1 + <Fi>k</Fi>)<sup>n−2</sup> + ⋯ + <Fi>CF<sub>n</sub></Fi>
              </>
            }
            where="IRR의 재투자 가정 문제 보완"
            mean="중간 현금유입을 자본비용 k로 재투자한 종가와 투자액을 같게 하는 수익률"
          />
          <F0
            name="증분내부수익률 (IIRR) · 피셔수익률"
            hl
            eq={
              <>
                <Fi>NPV</Fi>
                <sub>A−B</sub> = 0 이 되는 할인율 ⟹ <Fi>NPV<sub>A</sub></Fi> = <Fi>NPV<sub>B</sub></Fi>
              </>
            }
            where="상호배타적 투자안에서 NPV법과 IRR법이 충돌할 때"
            mean="IIRR > k 면 투자규모 큰 안(A) 선택. NPV곡선이 교차하는 할인율"
          />
          <F0
            name="손익분기점 (회계적 · 현금 · 재무적)"
            hl
            eq={
              <>
                회계적 : <Fi>Q</Fi> = <FFrac n={<><Fi>CFC</Fi> + <Fi>Dep</Fi></>} d={<><Fi>p</Fi> − <Fi>v</Fi></>} /> &nbsp;&nbsp; 현금 : <Fi>Q</Fi> ={" "}
                <FFrac n={<><Fi>CFC</Fi> − <FFrac n={<><Fi>Dep</Fi> × <Fi>t</Fi></>} d={<>1 − <Fi>t</Fi></>} /></>} d={<><Fi>p</Fi> − <Fi>v</Fi></>} />
                <br />
                재무적 : [{"{"}(<Fi>p</Fi> − <Fi>v</Fi>)<Fi>Q</Fi> − <Fi>CFC</Fi> − <Fi>Dep</Fi>
                {"}"}(1 − <Fi>t</Fi>) + <Fi>Dep</Fi>] × <Fi>PVIFA</Fi> − <Fi>IC</Fi> = 0
              </>
            }
            where="매출량 민감도 분석"
            mean="회계적 BEP : EBIT = 0 / 현금 BEP : OCF = 0 / 재무적 BEP : NPV = 0 이 되는 판매량"
            sym={[
              ["p · v", "단위당 판매가격 · 변동비"],
              ["CFC", "현금고정비"],
              ["Q", "판매량"],
            ]}
          />
        </ContentBox>
        )}

        {show("CH.06") && (
        <ContentBox accent={ACCENT} label="CH.06 위험과 평균-분산 기준 (교재 Chapter 3)">
          <F0
            name="공정한게임 (fair game)"
            hl
            eq={
              <>
                <Fi>W</Fi>
                <sub>0</sub> = <Fi>E</Fi>(<Fi>W</Fi>) &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>RP</Fi> = <Fi>E</Fi>(<Fi>W</Fi>) − <Fi>CEQ</Fi>
              </>
            }
            where="위험에 대한 태도 구분(위험회피 · 중립 · 선호) · 위험프리미엄"
            mean="참가해도 손실이나 이득을 보지 못할 것으로 예상되는 게임 — 현재부 = 기대부. 위험회피자는 공정한게임에 참가하지 않음(RP > 0)"
            sym={[
              ["W₀", "현재부"],
              ["E(W)", "기대부"],
              ["CEQ", "확실성등가"],
              ["RP", "위험프리미엄"],
            ]}
          />
          <F0
            name="기대수익률 · 분산 · 표준편차"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R</Fi>) = Σ<Fi>R<sub>i</sub>p<sub>i</sub></Fi> = <Fi>R<sub>f</sub></Fi> + <Fi>RP</Fi>% &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>σ</Fi>
                <sup>2</sup> = Σ{"{"}
                <Fi>R<sub>i</sub></Fi> − <Fi>E</Fi>(<Fi>R</Fi>){"}"}
                <sup>2</sup>
                <Fi>p<sub>i</sub></Fi> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>σ</Fi> = √<Fi>σ</Fi>
                <sup>2</sup>
              </>
            }
            where="평균-분산 기준 · 포트폴리오 이론 전반"
            mean="기대수익률 = 수익성, 표준편차(분산) = 위험(실현수익률이 기대수익률에서 벗어나는 정도)"
            sym={[
              ["Rᵢ", "상황 i의 수익률"],
              ["pᵢ", "상황 i의 확률"],
            ]}
          />
        </ContentBox>
        )}

        {show("CH.07") && (
        <ContentBox accent={ACCENT} label="CH.07 포트폴리오 선택이론 (교재 Chapter 3)">
          <F0
            name="공분산 · 상관계수"
            hl
            eq={
              <>
                <Fi>σ<sub>AB</sub></Fi> = Σ{"{"}
                <Fi>R<sub>Ai</sub></Fi> − <Fi>E</Fi>(<Fi>R<sub>A</sub></Fi>){"}"}
                {"{"}
                <Fi>R<sub>Bi</sub></Fi> − <Fi>E</Fi>(<Fi>R<sub>B</sub></Fi>){"}"}
                <Fi>p<sub>i</sub></Fi> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>ρ<sub>AB</sub></Fi> = <FFrac n={<Fi>σ<sub>AB</sub></Fi>} d={<>{sg0("A")}{sg0("B")}</>} /> (−1 ≤ ρ ≤ 1)
              </>
            }
            where="포트폴리오 분산 · 분산투자효과 · 베타(CAPM)"
            mean="공분산 = 두 수익률이 같이 움직이는 방향, 상관계수 = 그것을 표준화한 정도"
          />
          <F0
            name="공분산 연산법칙"
            star="★"
            hl
            eq={
              <>
                <Fi>Cov</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>, <Fi>cX</Fi> + <Fi>dY</Fi>) = <Fi>ac Var</Fi>(<Fi>X</Fi>) + (<Fi>ad</Fi> + <Fi>bc</Fi>)<Fi>Cov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>) + <Fi>bd Var</Fi>(<Fi>Y</Fi>)
                <br />
                <Fi>Var</Fi>(<Fi>aX</Fi> + <Fi>bY</Fi>) = <Fi>a</Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>X</Fi>) + <Fi>b</Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>Y</Fi>) + 2<Fi>ab Cov</Fi>(<Fi>X</Fi>, <Fi>Y</Fi>)
              </>
            }
            where="포트폴리오 분산 · 개별자산과 포트폴리오의 공분산 · 베타 계산"
            mean="상수는 밖으로 빼고, 합은 나눠서 계산 (그림 그려서 풀기)"
          />
          <F0
            name="포트폴리오 기대수익률"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>p</sub></Fi>) = {w0("A")}<Fi>E</Fi>(<Fi>R<sub>A</sub></Fi>) + {w0("B")}<Fi>E</Fi>(<Fi>R<sub>B</sub></Fi>) &nbsp;&nbsp;({w0("A")} + {w0("B")} = 1)
              </>
            }
            where="포트폴리오 결합선 · 효율적 투자선"
            mean="개별 기대수익률의 가중평균 — 상관계수와 무관"
            sym={[["wᵢ", "투자비중"]]}
          />
          <F0
            name="포트폴리오 분산"
            hl
            eq={
              <>
                <Fi>σ<sub>p</sub></Fi>
                <sup>2</sup> = {w0("A")}
                <sup>2</sup>
                {s2("A")} + {w0("B")}
                <sup>2</sup>
                {s2("B")} + 2{w0("A")}
                {w0("B")}
                {sg0("A")}
                {sg0("B")}
                <Fi>ρ<sub>AB</sub></Fi> = {w0("A")}
                <Fi>σ<sub>Ap</sub></Fi> + {w0("B")}
                <Fi>σ<sub>Bp</sub></Fi>
              </>
            }
            where="분산투자효과 · 최소분산포트폴리오 · 공헌도(체계적위험의 출발)"
            mean="ρ가 작을수록 포트폴리오 위험이 줄어듦. 개별자산의 공헌도 = wᵢ × Cov(Rᵢ, Rp)"
            sym={[["σAp", "A와 포트폴리오의 공분산"]]}
          />
          <F0
            name="분산투자이득"
            hl
            eq={<>분산투자이득 = 상관계수가 1일 때의 표준편차 − 현재 상관계수에서의 표준편차</>}
            where="위험분산효과 측정"
            mean="ρ = 1이면 분산효과 0, ρ가 작을수록 이득이 커짐"
          />
          <F0
            name="최소분산포트폴리오 (MVP) 투자비중"
            star="★"
            hl
            eq={
              <>
                {w0("A")} = <FFrac n={<>{s2("B")} − <Fi>σ<sub>AB</sub></Fi></>} d={<>{s2("A")} + {s2("B")} − 2<Fi>σ<sub>AB</sub></Fi></>} /> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>Var</Fi>(<Fi>R<sub>MVP</sub></Fi>) = <Fi>Cov</Fi>(<Fi>R<sub>i</sub></Fi>, <Fi>R<sub>MVP</sub></Fi>)
              </>
            }
            where="최소분산포트폴리오 · 효율적 투자선의 시작점"
            mean="σp²를 wA로 미분해서 0으로 둔 해. 어떤 포트폴리오든 MVP와의 공분산 = MVP의 분산"
          />
          <F0
            name="MVP가 저위험자산 100%가 되는 상관계수"
            hl
            eq={
              <>
                <Fi>ρ<sub>AB</sub></Fi> = <FFrac n={sg0("B")} d={sg0("A")} /> &nbsp;&nbsp;(<Fi>σ<sub>A</sub></Fi> &gt; <Fi>σ<sub>B</sub></Fi>)
              </>
            }
            where="상관계수 범위 문제(분산투자효과가 나타나는 조건)"
            mean="ρ < σB/σA 이면 두 자산을 섞어야 위험이 줄어듦 (작은 표준편차 / 큰 표준편차)"
          />
          <F0
            name="n개 자산 동일비중 포트폴리오 분산"
            hl
            eq={
              <>
                <Fi>σ<sub>p</sub></Fi>
                <sup>2</sup> = <FFrac n="1" d={<Fi>n</Fi>} />(<Fi>σ̄<sub>i</sub></Fi>
                <sup>2</sup> − <Fi>σ̄<sub>ij</sub></Fi>) + <Fi>σ̄<sub>ij</sub></Fi> &nbsp;⟹&nbsp; <Fi>n</Fi> → ∞ : <Fi>σ<sub>p</sub></Fi>
                <sup>2</sup> = <Fi>σ̄<sub>ij</sub></Fi>
              </>
            }
            where="체계적위험 · 비체계적위험 구분 (CAPM의 출발)"
            mean="자산 수를 늘리면 개별위험(분산평균)은 사라지고 공분산평균(체계적위험)만 남음"
            sym={[
              ["σ̄ᵢ²", "분산 평균"],
              ["σ̄ᵢⱼ", "공분산 평균"],
            ]}
          />
        </ContentBox>
        )}
        {show("CH.08") && (
        <ContentBox accent={ACCENT} label="CH.08 자본자산가격결정모형(CAPM) (교재 Chapter 4)">
          <F0
            name="자본배분선 (CAL)"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + {"{"}
                <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>A</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={sg0("A")} />
                {"}"}
                <Fi>σ<sub>p</sub></Fi> &nbsp;&nbsp;(<Fi>σ<sub>p</sub></Fi> = {w0("A")}{sg0("A")})
              </>
            }
            where="무위험자산 + 임의의 위험포트폴리오 A 결합 · 샤프지수(기울기) 비교"
            mean="무위험자산과 위험자산 A에 자금을 나눠 투자할 때의 위험-수익 직선. 기울기 = 샤프지수(RVAR, 표준편차 1단위당 위험프리미엄)"
            sym={[
              ["Rf", "무위험이자율"],
              ["wA", "위험자산 A 투자비중"],
              ["σp", "포트폴리오 표준편차"],
            ]}
          />
          <F0
            name="자본시장선 (CML)"
            star="★★"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + {"{"}
                <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={sg0("m")} />
                {"}"}
                <Fi>σ<sub>p</sub></Fi> &nbsp;&nbsp;(<Fi>σ<sub>p</sub></Fi> = {w0("m")}{sg0("m")})
              </>
            }
            where="효율적 포트폴리오(무위험자산 + 시장포트폴리오)의 기대수익률 · 최적포트폴리오 선택"
            mean="기울기가 가장 큰 CAL = 효율적 투자선. 효율적 포트폴리오만 설명하고 개별자산 · 비효율적 포트폴리오는 설명 못 함(→ SML)"
            sym={[
              ["E(Rm)", "시장포트폴리오 기대수익률"],
              ["σm", "시장포트폴리오 표준편차"],
              ["wm", "시장포트폴리오 투자비중"],
            ]}
          />
          <F0
            name="접점포트폴리오 조건"
            star="★★★"
            hl
            eq={
              <>
                <FFrac n={<><Fi>E</Fi>(<Fi>R</Fi><sub>1</sub>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>σ<sub>1T</sub></Fi>} /> = ⋯ = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>n</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>σ<sub>nT</sub></Fi>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>T</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<><Fi>σ<sub>T</sub></Fi><sup>2</sup></>} />
              </>
            }
            where="접점(시장)포트폴리오 투자비중 구하기 (그림 02 : 연립방정식 후 비중 합 1로 재조정)"
            mean="위험 대비 수익률이 극대화되면 모든 자산의 위험(공분산) 1단위당 위험프리미엄이 같고, 접점포트폴리오의 분산 1단위당 위험프리미엄과 같음"
            sym={[["σiT", "자산 i와 접점포트폴리오의 공분산"]]}
          />
          <F0
            name="최적 시장포트폴리오 투자비중"
            eq={
              <>
                {w0("m")}
                <sup>*</sup> = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<>2<Fi>A</Fi>{sg0("m")}<sup>2</sup></>} />
              </>
            }
            where="CML 위 최적포트폴리오 선택 (무차별곡선 기울기 2Aσp = CML 기울기)"
            mean="E(Rm)↑ → 비중↑, 위험회피도 A↑ · σm↑ → 비중↓"
            sym={[["A", "위험회피계수"]]}
          />
          <F0
            name="베타 (β)"
            star="★"
            hl
            eq={
              <>
                <Fi>β<sub>i</sub></Fi> = <FFrac n={<><Fi>Cov</Fi>(<Fi>R<sub>i</sub></Fi>, <Fi>R<sub>m</sub></Fi>)</>} d={<><Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>)</>} /> = <FFrac n={<Fi>σ<sub>im</sub></Fi>} d={<>{sg0("m")}<sup>2</sup></>} /> = <FFrac n={sg0("i")} d={sg0("m")} />
                <Fi>ρ<sub>im</sub></Fi> &nbsp;&nbsp; (<Fi>β<sub>m</sub></Fi> = 1, <Fi>β<sub>p</sub></Fi> = Σ<Fi>w<sub>i</sub>β<sub>i</sub></Fi>)
              </>
            }
            where="CAPM · SML의 위험 척도 · 시장모형 기울기 · 포트폴리오 베타"
            mean="개별주식의 체계적위험을 시장포트폴리오 위험 기준으로 나타낸 상대적 크기 (β > 1 공격적, β < 1 방어적)"
            sym={[
              ["σim", "개별주식의 체계적위험(시장포트폴리오와의 공분산)"],
              ["ρim", "개별주식과 시장의 상관계수"],
            ]}
          />
          <F0
            name="시장모형 · 증권특성선 (SCL)"
            hl
            eq={
              <>
                <Fi>R̃<sub>i</sub></Fi> = <Fi>α<sub>i</sub></Fi> + <Fi>β<sub>i</sub>R̃<sub>m</sub></Fi> + <Fi>ẽ<sub>i</sub></Fi> &nbsp;⟹&nbsp; <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>α<sub>i</sub></Fi> + <Fi>β<sub>i</sub></Fi>
                <Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>)
              </>
            }
            where="개별자산 위험 분해 · 베타 추정(회귀분석) · 젠센지수"
            mean="시장수익률(독립변수)과 개별자산 수익률(종속변수)의 단순선형회귀. 기울기 = β(체계적위험), 잔차 = 비체계적위험. 가정 : E(e) = 0, Cov(Rm, e) = 0, Cov(ei, ej) = 0"
            sym={[
              ["αi", "절편(E(Rm) = 0일 때의 E(Ri))"],
              ["ẽi", "잔차"],
            ]}
          />
          <F0
            name="젠센지수 (Jensen's α)"
            hl
            eq={
              <>
                <Fi>α<sub>i</sub></Fi>
                <sup>*</sup> = <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) − [<Fi>R<sub>f</sub></Fi> + <Fi>β<sub>i</sub></Fi>
                {"{"}
                <Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>
                {"}"}]
              </>
            }
            where="성과평가 · 주가의 과소/과대평가 판단 (SML과 비교)"
            mean="정상수익률을 넘는 비정상수익률. 시장균형이면 α* = 0 → SML 성립"
          />
          <F0
            name="개별자산 위험의 분해"
            hl
            eq={
              <>
                <Fi>Var</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>β<sub>i</sub></Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>) + <Fi>Var</Fi>(<Fi>e<sub>i</sub></Fi>)
              </>
            }
            where="총위험 = 체계적위험 + 비체계적위험 · 결정계수"
            mean="Cov(Rm, e) = 0 이므로 분산이 체계적 부분(β²σm²)과 비체계적 부분(잔차분산)으로 나뉨"
          />
          <F0
            name="결정계수 (ℝ²)"
            hl
            eq={
              <>
                ℝ<sup>2</sup> = <Fi>ρ<sub>im</sub></Fi>
                <sup>2</sup> = <FFrac n={<><Fi>β<sub>i</sub></Fi><sup>2</sup>{sg0("m")}<sup>2</sup></>} d={<>{sg0("i")}<sup>2</sup></>} /> = <FFrac n="체계적위험" d="총위험" />
              </>
            }
            where="시장모형의 설명력 · 체계적위험 비율 문제"
            mean="총위험 중 체계적위험이 차지하는 비율 (클수록 시장 변동으로 개별주식 변동을 잘 설명)"
          />
          <F0
            name="시장모형의 상관계수"
            eq={
              <>
                <Fi>ρ<sub>AB</sub></Fi> = <Fi>ρ<sub>Am</sub></Fi> × <Fi>ρ<sub>Bm</sub></Fi>
                <br />
                ∵ <Fi>ρ<sub>AB</sub></Fi> = <FFrac n={<Fi>σ<sub>AB</sub></Fi>} d={<>{sg0("A")}{sg0("B")}</>} /> = <FFrac n={<><Fi>β<sub>A</sub>β<sub>B</sub></Fi>{sg0("m")}<sup>2</sup></>} d={<>{sg0("A")}{sg0("B")}</>} /> = <FFrac n={<Fi>σ<sub>Am</sub></Fi>} d={<>{sg0("A")}{sg0("m")}</>} /> × <FFrac n={<Fi>σ<sub>Bm</sub></Fi>} d={<>{sg0("B")}{sg0("m")}</>} /> &nbsp;(<Fi>β<sub>i</sub></Fi> = <Fi>σ<sub>im</sub></Fi> / {sg0("m")}<sup>2</sup>)
              </>
            }
            where="두 자산의 상관계수를 시장과의 상관계수로 구할 때 (시장모형 공분산 βAβBσm²를 상관계수로 바꾼 것)"
            mean="자산끼리는 시장이라는 공통요인을 통해서만 같이 움직이므로, 두 자산의 상관계수 = 각자 시장과의 상관계수의 곱. 시장모형이 성립하면 추정값 = 정확한 값 (손글씨 메모)"
            sym={[
              ["ρAm · ρBm", "A · B와 시장포트폴리오의 상관계수"],
              ["σAB", "A와 B의 공분산"],
            ]}
          />
          <F0
            name="시장모형의 공분산 · 포트폴리오 분산"
            hl
            eq={
              <>
                <Fi>Cov</Fi>(<Fi>R<sub>A</sub></Fi>, <Fi>R<sub>B</sub></Fi>) = <Fi>β<sub>A</sub>β<sub>B</sub></Fi>
                <Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>) &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>Var</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>β<sub>p</sub></Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>) + <Fi>Var</Fi>(<Fi>e<sub>p</sub></Fi>)
                <br />
                균등투자 <Fi>n</Fi> → ∞ : <Fi>Var</Fi>(<Fi>R<sub>p</sub></Fi>) = <Fi>β<sub>p</sub></Fi>
                <sup>2</sup>
                <Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>)
              </>
            }
            where="시장모형으로 공분산 · 포트폴리오 분산 추정"
            mean="잔차 간 공분산이 0이므로 자산 간 공분산은 공통요인(시장)에서만 생김. 충분히 분산투자하면 비체계적위험(잔차분산)은 0 → 체계적위험만 남음"
          />
          <F0
            name="증권시장선 (SML)"
            star="★★★★"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) = <Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>i</sub></Fi>
              </>
            }
            where="모든 위험자산(개별자산 · 비효율적 포트폴리오 포함)의 균형기대수익률 · 투자안의 자본비용(투자의사결정) · 과대/과소평가 판단 · 젠센지수의 정상수익률"
            mean="기대수익률 = 시차보상(Rf) + 위험보상({E(Rm) − Rf}β). 투자자는 체계적위험(β)에 대해서만 위험프리미엄을 요구하므로 β가 같으면 기대수익률도 같음. SML 위쪽 = 과소평가(기대수익률 과대), 아래쪽 = 과대평가. 효율적 포트폴리오(ρpm = 1)는 CML과 SML이 동일"
            sym={[
              ["βi", "체계적위험(σim / σm²)"],
              ["E(Rm) − Rf", "시장위험프리미엄 = SML 기울기"],
            ]}
          />
          <F0
            name="시장균형조건"
            hl
            eq={
              <>
                <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>σ<sub>im</sub></Fi>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<>{sg0("m")}<sup>2</sup></>} /> &nbsp;⟹&nbsp; <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>A</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>β<sub>A</sub></Fi>} /> = ⋯ = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>i</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>β<sub>i</sub></Fi>} /> = <FFrac n={<><Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi></>} d={<Fi>β<sub>m</sub></Fi>} />
              </>
            }
            where="SML 도출 · 차익거래 문제 (베타 1단위당 위험프리미엄 비교)"
            mean="개별자산의 체계적위험 대비 위험프리미엄 = 시장포트폴리오의 위험 대비 위험프리미엄. 다르면 비율이 큰 자산 매수(가격↑ · 기대수익률↓) · 작은 자산 매도 → 차익거래로 같아질 때까지 조정"
          />
          <F0
            name="시장위험프리미엄"
            hl
            eq={
              <>
                <Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>
              </>
            }
            where="SML의 기울기 · CAPM 기대수익률 계산"
            mean="베타가 1단위 증가할 때마다 추가되는 위험보상. 인플레이션 예상(Rf↑) → SML 수평상승(기울기 불변), 위험회피도↑ → 기울기↑"
          />
          <F0
            name="샤프지수 · 트레이너지수 · 젠센지수 (투자성과 분석)"
            hl
            eq={
              <>
                Sharpe <FFrac n={<><Fi>R<sub>p</sub></Fi> − <Fi>R<sub>f</sub></Fi></>} d={sg0("p")} /> &nbsp;&nbsp;/&nbsp;&nbsp; Treynor <FFrac n={<><Fi>R<sub>p</sub></Fi> − <Fi>R<sub>f</sub></Fi></>} d={<Fi>β<sub>p</sub></Fi>} /> &nbsp;&nbsp;/&nbsp;&nbsp; Jensen <Fi>R<sub>p</sub></Fi> − [<Fi>R<sub>f</sub></Fi> + {"{"}<Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>{"}"}<Fi>β<sub>p</sub></Fi>]
              </>
            }
            where="포트폴리오 투자성과 평가 · 순위 비교"
            mean="샤프(RVAR) = 총위험 대비 위험프리미엄 · 트레이너(RVOL) = 체계적위험 대비 위험프리미엄 · 젠센(AR) = CAPM 정상수익률에 비해 더 얻은 수익률"
            sym={[
              ["Rp", "포트폴리오 실현수익률"],
              ["σp · βp", "포트폴리오 총위험 · 체계적위험"],
            ]}
          />
          <F0
            name="실증검증 1단계 — 회귀계수 추정"
            hl
            eq={
              <>
                <Fi>α<sub>i</sub></Fi> = <span style={{ textDecoration: "overline" }}><Fi>R<sub>i</sub></Fi></span> − <Fi>β<sub>i</sub></Fi><span style={{ textDecoration: "overline" }}><Fi>R<sub>m</sub></Fi></span>, &nbsp;<Fi>β<sub>i</sub></Fi> = <FFrac n={<><Fi>Cov</Fi>(<Fi>R<sub>i</sub></Fi>, <Fi>R<sub>m</sub></Fi>)</>} d={<><Fi>Var</Fi>(<Fi>R<sub>m</sub></Fi>)</>} /> &nbsp;&nbsp;/&nbsp;&nbsp; <Fi>α<sub>i</sub></Fi><sup>*</sup> = 실제<Fi>R</Fi> − 정상<Fi>R</Fi>
              </>
            }
            where="CAPM 실증검증 1단계(시계열분석으로 SCL 추정 → 베타 추정) · 블랙젠센모형(초과수익률 이용)"
            mean="회귀선은 평균점(R̄m, R̄i)을 지나므로 절편 = 평균수익률 − β × 시장평균수익률. 초과수익률 모형의 절편 α* = 비체계적위험을 부담한 대가(비정상수익률), α* / σei = 정보비율"
            sym={[
              ["R̄i · R̄m", "과거 수익률의 평균"],
              ["σei", "잔차의 표준편차"],
            ]}
          />
          <F0
            name="실증검증 2단계 — 횡단면 회귀식"
            hl
            eq={
              <>
                <Fi>R<sub>i</sub></Fi> = <Fi>γ</Fi><sub>0</sub> + <Fi>γ</Fi><sub>1</sub><Fi>β<sub>i</sub></Fi> + <Fi>μ<sub>i</sub></Fi> &nbsp;&nbsp;(검증 : <Fi>γ</Fi><sub>0</sub> = <Fi>R<sub>f</sub></Fi>, <Fi>γ</Fi><sub>1</sub> = <Fi>E</Fi>(<Fi>R<sub>m</sub></Fi>) − <Fi>R<sub>f</sub></Fi>, <Fi>μ<sub>i</sub></Fi> = 0)
              </>
            }
            where="CAPM 실증검증 2단계(1단계에서 구한 베타로 SML과 같은 형식의 회귀분석)"
            mean="실증 결과 절편(γ0) > 무위험수익률, 기울기(γ1) < 시장위험프리미엄 → CAPM은 현실과 맞지 않고 제로베타CAPM에 부합. 초과수익률 모형이면 γ0 = 0 검증"
            sym={[
              ["γ0 · γ1", "절편 · 기울기 추정치"],
              ["μi", "잔차"],
            ]}
          />
        </ContentBox>
        )}
      </div>
    </div>
  );
}

/* 교재 Chapter 별 소분류 (2026-12-01 사용자 지시) — 새 강의노트 챕터는 해당 교재 Chapter 에 CH 번호 추가 */
const FIN0_BOOK = {
  2: { title: "Chapter 2 확실성하 자산의 가치평가와 자본예산기법", only: ["CH.04", "CH.05"] },
  3: { title: "Chapter 3 포트폴리오 선택이론", only: ["CH.06", "CH.07"] },
  4: { title: "Chapter 4 자본자산가격결정모형 (CAPM)", only: ["CH.08"] },
};
const Fin0Book2Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[2]} />;
const Fin0Book3Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[3]} />;
const Fin0Book4Content = (p) => <Fin0FormulasContent {...p} {...FIN0_BOOK[4]} />;
