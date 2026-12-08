# -*- coding: utf-8 -*-
# 짜집기방 상세 해설 쪽 생성: python3 hae.py notes_xx.py → ex/NN.pdf (문제 순서와 같은 번호)
import html, os, sys, base64
import runpy
N = runpy.run_path(sys.argv[1])
ITEMS, FLOC, CH = N['ITEMS'], N.get('FLOC', {}), N.get('CHAPTER', '')
OUT = sys.argv[2] if len(sys.argv) > 2 else 'ex'
from playwright.sync_api import sync_playwright

CSS = """
@page { size: A4; margin: 13mm 14mm 12mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Noto Sans CJK KR', 'Noto Sans KR', sans-serif; color: #222; font-size: 10.6pt; line-height: 1.62; }
.page { width: auto; page-break-after: always; }
.hd { display:flex; justify-content:space-between; align-items:flex-end; border-bottom: 2.2px solid #1F5C4F; padding-bottom: 5px; margin-bottom: 12px; }
.hd .t { font-size: 15pt; font-weight: 700; color: #1F5C4F; }
.hd .s { font-size: 9pt; color: #888; }
.ans { display:inline-block; background:#1F5C4F; color:#fff; font-weight:700; padding:4px 12px; border-radius:4px; font-size:11pt; margin-bottom: 12px; }
h3 { font-size: 11pt; margin: 14px 0 6px; color:#1F5C4F; }
.loc { border:1px solid #cfdcd8; border-left: 4px solid #1F5C4F; border-radius: 4px; padding: 7px 10px; margin-bottom: 8px; background:#f6faf9; }
.loc .p { font-size: 9.3pt; font-weight:700; color:#1F5C4F; margin-bottom:4px; }
.loc .p .bl { color:#b5462f; }
.loc .q { font-size: 9.3pt; color:#333; }
.na { border:1px dashed #c9a24a; background:#fffaf0; padding:7px 10px; border-radius:4px; font-size:9.3pt; margin-bottom:8px; }
b.r, .r { color:#C94F4F; }
.m { color:#8B6BB5; font-size: 0.92em; }
.g { color:#2F6B52; }
.badge { background:#C94F4F; color:#fff; font-size:8pt; font-weight:700; padding:1px 5px; border-radius:3px; margin-right:4px; }
table.qt { border-collapse: collapse; margin: 5px 0; width:100%; font-size: 9pt; }
table.qt th, table.qt td { border:1px solid #c9d3d0; padding: 3px 6px; text-align:left; }
table.qt th { background:#e7efed; }
ol.st { margin: 4px 0 0; padding-left: 22px; }
ol.st li { margin-bottom: 5px; }
table.op { border-collapse: collapse; width:100%; }
table.op td { vertical-align: top; padding: 5px 4px; border-bottom: 1px solid #eee; }
table.op td.n { width: 22px; font-weight:700; }
table.op td.ok, table.op td.ng { width: 24px; }
.cond { border-collapse:collapse; width:100%; font-size:9.3pt; margin-bottom:4px; }
.cond td { border-bottom:1px solid #eee; padding:3px 5px; vertical-align:top; }
.cond td.c { width:42%; color:#555; }
.cond td.c::before { content:"「"; } .cond td.c::after { content:"」"; }
.frm { border:1.5px solid #8A5A2B; border-radius:4px; padding:8px 10px; margin-bottom:8px; background:#fdfaf6; font-size:9.4pt; }
.frm .p { font-size:9.3pt; font-weight:700; color:#8A5A2B; margin-bottom:5px; }
.frm table { border-collapse:collapse; width:100%; }
.frm td { border:1px solid #e3d6c6; padding:4px 6px; vertical-align:top; line-height:1.55; }
.frm th { background:#f3e9dc; border:1px solid #e3d6c6; padding:3px 5px; font-weight:600; font-size:9pt; }
.blk { margin: 4px 0 8px; break-inside: avoid; }
.blk img { width: 82%; border-radius: 4px; display:block; }
.blk .cap { font-size: 8.6pt; color:#1F5C4F; font-weight:700; margin-bottom:3px; }
.sj { border:1px solid #d6dcda; border-radius:5px; padding:8px 10px 6px; margin: 10px 0 12px; }
.sj .hd2 { display:flex; gap:8px; align-items:baseline; font-size:10.4pt; margin-bottom:6px; }
.sj .hd2 .no { font-weight:700; color:#1F5C4F; }
.sj .hd2 .ox { font-weight:700; }
.sj .lab { font-size:8.8pt; font-weight:700; color:#555; margin:6px 0 2px; }
.tip { margin-top: 12px; background:#f3effa; border-left: 4px solid #8B6BB5; padding: 7px 10px; font-size: 9.6pt; border-radius: 4px; }
"""

def blocks(bl):
    out = ""
    for c, p in bl:
        b64 = base64.b64encode(open(p, "rb").read()).decode()
        out += f"<div class=blk><div class=cap>📍 {html.escape(c)}</div><img src='data:image/png;base64,{b64}'></div>"
    return out

def sunji(o):
    h = f"<div class=sj><div class=hd2><span class=no>{o['n']}</span><span class=ox>{'⭕' if o.get('ok') else '❌'}</span><span>{o['text']}</span></div>"
    if o.get('blocks'): h += "<div class=lab>관련 블록 (앱 그대로)</div>" + blocks(o['blocks'])
    if o.get('cond'): h += "<div class=lab>🔎 이 선지에 필요한 조건</div><table class=cond>" + "".join(f"<tr><td class=c>{c}</td><td>→ {m}</td></tr>" for c, m in o['cond']) + "</table>"
    if o.get('why'): h += f"<div class=lab>✏️ 판단</div><div>{o['why']}</div>"
    return h + "</div>"

def page(it):
    if it.get('sunji'):
        tip = f"<div class=tip>💡 {it['tip']}</div>" if it.get('tip') else ""
        pre = it.get('pre', '')
        return f"""<div class=page>
<div class=hd><div class=t>상세 해설 · {it['key']}</div><div class=s>{CH} · 앱 연결</div></div>
<div class=ans>정답 {it['ans']}</div>{pre}
{''.join(sunji(o) for o in it['sunji'])}{tip}
</div>"""
    locs = "".join(
        f"<div class=loc><div class=p>{html.escape(l['path'])} › <span class=bl>{html.escape(l['block'])}</span></div><div class=q>{l['quote']}</div></div>"
        for l in it.get('locs', []))
    if it.get('blocks'): locs += blocks(it['blocks'])
    na = f"<div class=na>{it['na']}</div>" if it.get('na') else ""
    tip = f"<div class=tip>💡 {it['tip']}</div>" if it.get('tip') else ""
    sec2 = "선지별 분석" if it.get('theory') else "풀이"
    cond = ""
    if it.get('cond'):
        cond = "<h3>🔎 조건의 의미</h3><table class=cond>" + "".join(f"<tr><td class=c>{c}</td><td>→ {m}</td></tr>" for c, m in it['cond']) + "</table>"
    frm = f"<h3>🔲 암기할 틀로 풀기</h3>{it['frame']}" if it.get('frame') else ""
    return f"""<div class=page>
<div class=hd><div class=t>상세 해설 · {it['key']}</div><div class=s>{CH} · 앱 연결</div></div>
<div class=ans>정답 {it['ans']}</div>
<h3>📍 관련 개념 위치 (앱)</h3>{locs}{na}
{cond}{frm}
<h3>✏️ {sec2}</h3>{it['body']}{tip}
</div>"""

os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    for i, it in enumerate(ITEMS):
        doc = f"<!doctype html><html><head><meta charset=utf-8><style>{CSS}</style></head><body>{page(it)}</body></html>"
        pg.set_content(doc)
        pg.pdf(path=f'{OUT}/{i:02d}.pdf', format='A4', print_background=True)
    b.close()
import pypdf
for i in range(len(ITEMS)):
    n = len(pypdf.PdfReader(f'{OUT}/{i:02d}.pdf').pages)
    if n != 1: print('여러쪽', i, ITEMS[i]['key'], n)
print(len(ITEMS))
