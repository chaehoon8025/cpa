/* ===================================================
   소득세 CH.02(유사이자 · 배당 · 금융소득) · CH.03 사업소득 — 2026-12-07 입력
   원본 표시 : Pk 분홍 / Gr 초록 / Yl 노랑 / Bl 하늘 형광펜, Ur 빨강 / Ub 파랑 / Ug 초록 밑줄, Pm 보라 손글씨, Rm 빨강 손글씨
=================================================== */
const I_EYE2 = "소득세 · CH.02 종합소득금액(1) : 이자 · 배당소득";
const I_EYE3 = "소득세 · CH.03 종합소득금액(2) : 사업소득";
const Pk = ({ children }) => <Hl c={HL_PINK}>{children}</Hl>;
const Gr = ({ children }) => <Hl c={HL_GREEN}>{children}</Hl>;
const GrN = ({ children }) => (
  <Hl c={HL_GREEN} keep>
    {children}
  </Hl>
);
const YlN = ({ children }) => (
  <Hl c={HL_YELLOW} keep>
    {children}
  </Hl>
);
const BhN = ({ children }) => (
  <Hl c={HL_BLUE} keep>
    {children}
  </Hl>
);
const PkN = ({ children }) => (
  <Hl c={HL_PINK} keep>
    {children}
  </Hl>
);
const Yl = ({ children }) => <Hl c={HL_YELLOW}>{children}</Hl>;
const Bh = ({ children }) => <Hl c={HL_BLUE}>{children}</Hl>;
const Ur = ({ children }) => <U c={UL_RED}>{children}</U>;
const Ub = ({ children }) => <U c={UL_BLUE}>{children}</U>;
const Uy = ({ children }) => <U c="#D9B84A">{children}</U>;
const Ug = ({ children }) => <U c={UL_GREEN}>{children}</U>;
const Pm = ({ children }) => <span style={{ color: CONNECTOR_COLOR, fontSize: 11.5 }}>{children}</span>;
const Rm = ({ children }) => <span style={{ color: CRITICAL_COLOR, fontSize: 11.5 }}>{children}</span>;
const Sm = ({ children }) => <span style={{ color: "#8A8F98", fontSize: 11.5 }}>{children}</span>;
const I_P = { fontSize: 12.5, color: "#C7C2B4", lineHeight: 1.85 };
const I_TD = { ...frameTd, fontSize: 12.5, verticalAlign: "top" };
const I_TH = { ...frameTh, fontSize: 11.5 };
const I_NOTE = { fontSize: 11.5, color: "#8A8F98", lineHeight: 1.7, marginTop: 8 };
const Ln = ({ children, pl = 0, mb = 3 }) => <div style={{ paddingLeft: pl, marginBottom: mb }}>{children}</div>;
const Note = ({ children }) => <div style={I_NOTE}>{children}</div>;
const Gbox = ({ children }) => (
  <div style={{ background: "#1A2027", border: "1px solid #2A3038", borderRadius: 4, padding: "8px 12px", margin: "8px 0", ...I_P }}>{children}</div>
);
/* 표 : head = [..] (문자열 또는 {c, w, cs}), rows = [[셀..]] — 셀은 내용 또는 {c, rs, cs, l(라벨칸), center} */
function IT({ head, rows, minW = 600 }) {
  const cell = (x, j, isHead) => {
    const o = x && typeof x === "object" && !React.isValidElement(x) && ("c" in x || "rs" in x || "cs" in x) ? x : { c: x };
    const st = isHead ? { ...I_TH, width: o.w } : o.l ? { ...frameTdLabel, fontSize: 12.5, width: o.w } : { ...I_TD, width: o.w, textAlign: o.center ? "center" : "left" };
    const Tag = isHead ? "th" : "td";
    return (
      <Tag key={j} style={st} rowSpan={o.rs} colSpan={o.cs}>
        {o.c}
      </Tag>
    );
  };
  return (
    <div style={{ overflowX: "auto", margin: "6px 0" }}>
      <table style={{ width: "100%", minWidth: minW, borderCollapse: "collapse" }}>
        {head && (
          <thead>
            <tr>{head.map((h, j) => cell(h, j, true))}</tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((x, j) => cell(x, j, false))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function IPage({ eye, title, children, nk }) {
  const ACCENT = SUBJECT_COLOR["세무회계"];
  return (
    <div style={pageWrap}>
      <div style={inner}>
        {children[0]}
        <FrameHeader eyebrow={eye} title={title} />
        {children.slice(1)}
        <NotesSection storageKey={nk} accent={ACCENT} />
      </div>
    </div>
  );
}
const IB = ({ label, children }) => (
  <ContentBox accent={SUBJECT_COLOR["세무회계"]} label={label}>
    <div style={I_P}>{children}</div>
  </ContentBox>
);

/* ---------- CH.02 — 6. 유사이자소득 ---------- */
function IncSimilarInterestContent({ crumbItems }) {
  return (
    <IPage eye={I_EYE2} title="6. 유사이자소득에 해당하는 주요 사례" nk="notes-inc-similar-interest">
      <Breadcrumb items={crumbItems} />
      <IB label="❻ 유사이자소득에 해당하는 주요 사례">
        <IT
          head={[{ c: "구분", w: 150 }, "내용"]}
          rows={[
            [
              { c: "채권대차거래 보상액", l: 1 },
              <>
                거주자가 일정기간 후에 같은 종류로서 같은 양의 채권을 반환받는 조건으로 채권을 대여하고 해당 채권의 차입자로부터 지급받는 해당 채권에서 발생하는 이자에 상당하는 금액
                <Gbox>
                  개인 A —(주식 · 채권 대여 / 상환)— 개인 B —(주식 · 채권 매각 / 매수)— 증권시장
                  <Ln>• 주식 · 채권 대여료 : 기타소득(p.소득-142)</Ln>
                  <Ln>• 주식 배당 보상액 : 배당소득(p.소득-48)</Ln>
                  <Ln mb={0}>• 채권 이자 보상액 : 이자소득(p.소득-26)</Ln>
                </Gbox>
              </>,
            ],
            [
              { c: "환매조건부 채권 매매거래에 따른 이자 보상액", l: 1 },
              <>
                거주자가 환매기간에 따른 사전약정이율을 적용하여 환매수하는 조건으로 채권 또는 채권에 준하는 증권을 매도하고 환매수하는 날까지 해당 채권 또는 증권의 매수인으로부터 지급받는 해당 채권 또는 증권에서 발생하는 이자에 상당하는 금액(채권RP거래 보상액)
                <Gbox>
                  개인 A —(×1.7.1. 채권 · 증권 매도, ×2.6.30. 환매수조건)→ 개인 B
                  <Ln>• 채권 · 증권 이자 보상액 : 이자소득(p.소득-26)</Ln>
                  <Ln mb={0}>• 증권 배당 보상액 : 배당소득(p.소득-48)</Ln>
                </Gbox>
              </>,
            ],
          ]}
        />
      </IB>
    </IPage>
  );
}
