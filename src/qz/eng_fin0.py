# 재무관리-0 공식 퀴즈 : 해설 끝에 영어 뜻 박스 (다시 돌려도 중복 안 됨)
import json, re
G = [
 ("NPVGO","Net Present Value of Growth Opportunities","성장기회의 순현재가치"),
 ("EBITDA","Earnings Before Interest, Taxes, Depreciation and Amortization","이자·법인세·감가상각비 차감전 이익"),
 ("EBIT","Earnings Before Interest and Taxes","이자·법인세 차감전 이익 (영업이익)"),
 ("FCFF","Free Cash Flow to the Firm","기업잉여현금흐름"),
 ("OCF","Operating Cash Flow","영업현금흐름"),
 ("CFC","Cash Fixed Cost","현금고정비"),
 ("Dep","Depreciation","감가상각비"),
 ("CEQ","Certainty Equivalent","확실성등가"),
 ("NPV","Net Present Value","순현재가치"),
 ("MIRR","Modified Internal Rate of Return","수정내부수익률"),
 ("IIRR","Incremental Internal Rate of Return","증분내부수익률"),
 ("IRR","Internal Rate of Return","내부수익률"),
 ("PVIFA","Present Value Interest Factor of Annuity","연금현가계수"),
 ("IC","Initial Cost (Investment)","최초 투자액"),
 ("CF","Cash Flow","현금흐름"),
 ("BEP","Break-Even Point","손익분기점"),
 ("YTM","Yield To Maturity","만기수익률"),
 ("WACC","Weighted Average Cost of Capital","가중평균자본비용"),
 ("CAPM","Capital Asset Pricing Model","자본자산가격결정모형"),
 ("APT","Arbitrage Pricing Theory","차익거래가격결정모형"),
 ("SML","Security Market Line","증권시장선"),
 ("CML","Capital Market Line","자본시장선"),
 ("CAL","Capital Allocation Line","자본배분선"),
 ("MVP","Minimum Variance Portfolio","최소분산포트폴리오"),
 ("RVAR","Reward-to-VARiability ratio","보상 대 변동성 비율 (샤프비율)"),
 ("RP","Risk Premium","위험프리미엄"),
 ("Var","Variance","분산"),
 ("Cov","Covariance","공분산"),
 ("EPS","Earnings Per Share","주당순이익"),
 ("BPS","Book-value Per Share","주당순자산"),
 ("PER","Price-Earnings Ratio","주가수익비율"),
 ("PBR","Price-to-Book Ratio","주가순자산비율"),
 ("ROE","Return On Equity","자기자본이익률"),
 ("FF","Fama-French","파마-프렌치"),
 ("SMB","Small Minus Big","소형주 − 대형주 (규모요인)"),
 ("HML","High Minus Low","고B/M − 저B/M (가치요인)"),
 ("UMD","Up Minus Down","승자 − 패자 (모멘텀요인)"),
 ("MKT","Market","시장요인"),
]
G += [
 ("DOL","Degree of Operating Leverage","영업레버리지도"),
 ("DFL","Degree of Financial Leverage","재무레버리지도"),
 ("DCL","Degree of Combined Leverage","결합레버리지도"),
 ("FCFE","Free Cash Flow to Equity","주주잉여현금흐름"),
 ("CCF","Capital Cash Flow","조달자본현금흐름"),
 ("EBT","Earnings Before Taxes","법인세차감전순이익"),
 ("CM","Contribution Margin","공헌이익"),
 ("NI","Net Income","순이익"),
 ("dp","preferred dividend","우선주배당"),
 ("MM","Modigliani and Miller","모딜리아니·밀러"),
 ("HR","Harris and Pringle","해리스·프링글 모형"),
 ("PV","Present Value","현재가치"),
]
SYM = [  # 기호 (HTML 패턴, 표시, 영어, 한글)
 (r"k<sub>e</sub>","k<sub>e</sub>","cost of equity","자기자본비용"),
 (r"k<sub>d</sub>","k<sub>d</sub>","cost of debt","타인자본비용"),
 (r"k<sub>0</sub>","k<sub>0</sub>","overall cost of capital","가중평균자본비용"),
 (r"R<sub>f</sub>","R<sub>f</sub>","risk-free rate","무위험이자율"),
 (r"R<sub>m</sub>","R<sub>m</sub>","market return","시장포트폴리오 수익률"),
 (r"β","β","beta","체계적위험"),
 (r"ρ","ρ","rho (correlation coefficient)","상관계수"),
 (r"λ","λ","lambda (factor risk premium)","요인위험프리미엄"),
]
p='재무관리-0.json'; d=json.load(open(p))
for q in d['Q']:
    ex=re.sub(r'<div class="eng".*?</div>$','',q[4],flags=re.S)
    raw=q[1]+' '+' '.join(q[2])+' '+ex
    txt=re.sub(r'<[^>]+>',' ',raw)
    hit=[]; used=txt
    for a,e,k in G:
        if re.search(r'(?<![A-Za-z])'+a+r'(?![A-Za-z])',used):
            hit.append(f"<b>{a}</b> : {e} ({k})")
            used=re.sub(r'(?<![A-Za-z])'+a+r'(?![A-Za-z])',' ',used)
    for pat,show,e,k in SYM:
        if re.search(pat,raw): hit.append(f"<b>{show}</b> : {e} ({k})")
    if hit:
        ex+='<div class="eng" style="margin-top:8px;padding:6px 9px;border-left:3px solid #6FA8C7;background:rgba(111,168,199,0.10);font-size:12.5px;line-height:1.6">📖 영어 뜻<br>'+'<br>'.join(hit)+'</div>'
    q[4]=ex
json.dump(d,open(p,'w'),ensure_ascii=False)
print(sum('class="eng"' in q[4] for q in d['Q']),'/',len(d['Q']))
