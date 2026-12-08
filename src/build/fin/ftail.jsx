
/* ===================================================
   재무관리 소분류 구조
=================================================== */
export const FIN_SUBSECTIONS = {
  "재무관리-0": [
    { key: "book2", label: "Chapter 2 확실성하 자산의 가치평가와 자본예산기법", frame: "fin0-book2", frameBox: false },
    { key: "book3", label: "Chapter 3 포트폴리오 선택이론", frame: "fin0-book3", frameBox: false },
    { key: "book4", label: "Chapter 4 자본자산가격결정모형 (CAPM)", frame: "fin0-book4", frameBox: false },
  ],
  "재무관리-1": [{ key: "의의", label: "재무관리의 의의", frame: "fin1-meaning", frameBox: false }],
  "재무관리-2": [
    { key: "기초", label: "제1절 · 제2절 시간가치의 기초 · 한 시점의 현금흐름", frame: "fin2-basic", frameBox: false },
    { key: "여러시점", label: "제3절 여러시점의 현금흐름의 가치계산", frame: "fin2-multi", frameBox: false },
    { key: "이자율", label: "제4절 · 제5절 연표시이자율 · 연실효이자율 · 평균수익률", frame: "fin2-rate", frameBox: false },
  ],
  "재무관리-3": [{ key: "피셔", label: "피셔의 분리정리", frame: "fin3-fisher", frameBox: false }],
  "재무관리-4": [
    { key: "시장균형", label: "제1절 가치의 개념과 시장균형", frame: "fin4-market", frameBox: false },
    { key: "소득시장", label: "제2절 · 제3절 소득접근법 · 시장접근법", frame: "fin4-income", frameBox: false },
    { key: "기업CF", label: "제4절 기업의 현금흐름 측정", frame: "fin4-firmcf", frameBox: false },
    { key: "투자안CF", label: "제5절 투자안의 현금흐름 측정", frame: "fin4-project", frameBox: false },
  ],
  "재무관리-5": [
    { key: "NPV", label: "제1절 · 제2절 자본비용 · 순현재가치법", frame: "fin5-npv", frameBox: false },
    { key: "IRR", label: "제3절 내부수익률법", frame: "fin5-irr", frameBox: false },
    { key: "비교", label: "제4절 순현재가치법과 내부수익률법의 비교", frame: "fin5-compare", frameBox: false },
    { key: "기타", label: "제5절 ~ 제7절 회수기간법 · 회계적이익률법 · 수익성지수법", frame: "fin5-other", frameBox: false },
    { key: "반복", label: "제8절 반복투자안의 평가", frame: "fin5-repeat", frameBox: false },
    { key: "BEP", label: "제9절 손익분기점", frame: "fin5-bep", frameBox: false },
  ],
  "재무관리-6": [
    { key: "위험", label: "제1절 · 제2절 기대현금흐름과 위험 · 기대효용극대화와 위험프리미엄", frame: "fin6-risk", frameBox: false },
    { key: "가치평가", label: "제3절 수익률과 현금흐름, 그리고 위험", frame: "fin6-value", frameBox: false },
    { key: "평균분산", label: "제4절 최적자산의 선택과정", frame: "fin6-mv", frameBox: false },
  ],
  "재무관리-7": [
    { key: "공분산", label: "서론 · 제1절 주식수익률간의 관계", frame: "fin7-cov", frameBox: false },
    { key: "연산법칙", label: "제2절 기대값, 분산, 공분산의 연산법칙", frame: "fin7-rule", frameBox: false },
    { key: "기대수익률분산", label: "제3절 포트폴리오의 기대수익률과 분산", frame: "fin7-port", frameBox: false },
    { key: "위험분산", label: "제4절 1~2 위험분산효과", frame: "fin7-div", frameBox: false },
    { key: "MVP", label: "제4절 3 최소분산포트폴리오의 특징", frame: "fin7-mvp", frameBox: false },
    { key: "프런티어", label: "제4절 4~5 n개 자산 · 최적포트폴리오의 선택과정", frame: "fin7-frontier", frameBox: false },
  ],
  "재무관리-8": [
    { key: "CML도출", label: "제1절 CAPM의 가정과 자본시장선의 도출", frame: "fin8-cml", frameBox: false },
    { key: "CML이해", label: "제2절 자본시장선의 이해", frame: "fin8-cml2", frameBox: false },
    { key: "베타", label: "제3절 시장포트폴리오와 체계적위험", frame: "fin8-beta", frameBox: false },
    { key: "시장모형", label: "제4절 시장모형", frame: "fin8-market", frameBox: false },
    { key: "SML", label: "제5절 증권시장선 — 1. 도출 · 2. 차익거래 · 3. CML과 비교", frame: "fin8-sml", frameBox: false },
    { key: "SML이용", label: "제5절 증권시장선 — 4. 이용 · 5. 기타주제", frame: "fin8-smluse", frameBox: false },
    { key: "실증", label: "제6절 CAPM의 실증검증", frame: "fin8-test", frameBox: false },
    { key: "현실화", label: "제7절 CAPM의 현실화", frame: "fin8-real", frameBox: false },
  ],
};

export const FIN_SUBS_INTRO = {};

export const FIN_FRAMES = {
  "fin0-formulas": Fin0FormulasContent,
  "fin0-book2": Fin0Book2Content,
  "fin0-book3": Fin0Book3Content,
  "fin0-book4": Fin0Book4Content,
  "fin1-meaning": Fin1MeaningContent,
  "fin2-basic": Fin2BasicContent,
  "fin2-multi": Fin2MultiContent,
  "fin2-rate": Fin2RateContent,
  "fin3-fisher": Fin3FisherContent,
  "fin4-market": Fin4MarketContent,
  "fin4-income": Fin4IncomeContent,
  "fin4-firmcf": Fin4FirmCFContent,
  "fin4-project": Fin4ProjectContent,
  "fin5-npv": Fin5NpvContent,
  "fin5-irr": Fin5IrrContent,
  "fin5-compare": Fin5CompareContent,
  "fin5-other": Fin5OtherContent,
  "fin5-repeat": Fin5RepeatContent,
  "fin5-bep": Fin5BepContent,
  "fin6-risk": Fin6RiskContent,
  "fin6-value": Fin6ValueContent,
  "fin6-mv": Fin6MvContent,
  "fin7-cov": Fin7CovContent,
  "fin7-rule": Fin7RuleContent,
  "fin7-port": Fin7PortContent,
  "fin7-div": Fin7DivContent,
  "fin7-mvp": Fin7MvpContent,
  "fin7-frontier": Fin7FrontierContent,
  "fin8-cml": Fin8CmlContent,
  "fin8-cml2": Fin8CmlUnderstandContent,
  "fin8-beta": Fin8BetaContent,
  "fin8-market": Fin8MarketModelContent,
  "fin8-sml": Fin8SmlContent,
  "fin8-smluse": Fin8SmlUseContent,
  "fin8-test": Fin8TestContent,
  "fin8-real": Fin8RealContent,
};

export const FIN_START_AT = null;
