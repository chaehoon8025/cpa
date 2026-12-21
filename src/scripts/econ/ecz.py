# 경제학 주요문제 짜집기: 문제+교재해설 크롭 + 보충(공식·기호·이유) 박스
import json, sys, os, runpy, img2pdf
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
k, notes_py, title, outpdf = sys.argv[1:5]
S = json.load(open('/tmp/ec/segs.json'))[k]; d = k[:2]
N = runpy.run_path(notes_py)['NOTES']
OFF = 6
FONT = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
PW, PH, M = 1654, 2339, 90
f_lab = ImageFont.truetype(FONT, 34, index=1); f_sm = ImageFont.truetype(FONT, 26, index=1); f_cnt = ImageFont.truetype(FONT, 24, index=1)
CSS = """body{margin:0;font-family:'Noto Sans CJK KR',sans-serif;background:#fff}
.b{width:1440px;border:3px solid #6E8FC9;border-radius:14px;padding:18px 26px;box-sizing:border-box;font-size:27px;line-height:1.55;color:#222}
.t{font-weight:700;color:#3F63A8;margin-bottom:8px;font-size:28px}
table{border-collapse:collapse;width:100%;margin:4px 0}
td,th{border:1px solid #C9D3E6;padding:7px 12px;vertical-align:top}
th{background:#EEF3FB;color:#3F63A8;white-space:nowrap;font-weight:700}
.f{font-family:'Noto Serif CJK KR',serif;font-weight:700;white-space:nowrap}
.tip{margin-top:8px;padding:8px 14px;background:#FFF7E0;border-left:6px solid #E0A050;border-radius:6px}
.a{float:right;color:#D9785F;font-weight:700}
i{font-family:'Noto Serif CJK KR',serif}"""
def html(n):
    x = N.get(n)
    if not x: return None
    rows = ''.join(f"<tr><td class=f>{f}</td><td>{m}</td><td>{w}</td></tr>" for f, m, w in x.get('f', []))
    tb = f"<table><tr><th>공식</th><th>기호 · 뜻</th><th>왜 이 공식?</th></tr>{rows}</table>" if rows else ''
    tip = ''.join(f"<div class=tip>{t}</div>" for t in ([x['tip']] if isinstance(x.get('tip'), str) else x.get('tip', [])))
    body = x.get('body', '')
    return f"<div class=b><div class=t>보충 <span class=a>정답 {x.get('ans','')}</span></div>{tb}{body}{tip}</div>"
os.makedirs('/tmp/ec/nb', exist_ok=True)
NB = {}
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1500, 'height': 800})
    for n, _ in S['items']:
        h = html(n)
        if not h: continue
        pg.set_content(f"<style>{CSS}</style>{h}"); el = pg.query_selector('.b')
        f = f'/tmp/ec/nb/{k}_{n}.png'; el.screenshot(path=f); NB[n] = f
    b.close()
def crop(p, a, bb): return Image.open(f'/tmp/ec/{d}/p-{p:03d}.png').convert('RGB').crop((40, a, 1400, bb))
def stack(ims, gap=10):
    W = max(i.width for i in ims); H = sum(i.height for i in ims) + gap * (len(ims) - 1)
    o = Image.new('RGB', (W, H), 'white'); y = 0
    for i in ims: o.paste(i, (0, y)); y += i.height + gap
    return o
def head(pg, kk, n, label, sub):
    dr = ImageDraw.Draw(pg)
    dr.text((M, 14), f"전체 {n}문제 중 {kk}번째", fill=(150, 150, 150), font=f_cnt)
    bx0, bx1 = M + 300, PW - M
    dr.rounded_rectangle([bx0, 22, bx1, 32], radius=5, fill=(230, 233, 240))
    dr.rounded_rectangle([bx0, 22, bx0 + int((bx1 - bx0) * kk / n), 32], radius=5, fill=(120, 150, 200))
    dr.text((M, 50), label, fill=(30, 60, 120), font=f_lab)
    dr.text((PW - M, 58), sub, fill=(110, 110, 110), font=f_sm, anchor="ra")
    dr.line([(M, 108), (PW - M, 108)], fill=(30, 60, 120), width=3)
pages = []; tot = len(S['items'])
for kk, (n, segs) in enumerate(S['items'], 1):
    prob = stack([crop(*s) for s in segs])
    note = Image.open(NB[n]) if n in NB else None
    bps = sorted(set(p - OFF for p, _, _ in segs))
    label = f"{title} · 문제 {n}"; sub = f"교재 p.{'·'.join(map(str, bps))}"
    top, bot, gap = 130, PH - 50, 40
    avail = bot - top; Wm = PW - 2 * M
    parts = [prob] + ([note] if note else [])
    sc = min(1.0, Wm / max(i.width for i in parts))
    H = sum(i.height for i in parts) * sc + gap * (len(parts) - 1)
    if H > avail and note and (prob.height * min(1.0, Wm / prob.width) > avail * 0.75):
        groups = [[prob], [note]]          # 보충은 다음 쪽
    else:
        groups = [parts]
    for gi, g in enumerate(groups):
        pgim = Image.new('RGB', (PW, PH), 'white')
        head(pgim, kk, tot, label + (" (보충)" if gi else ""), sub)
        s = min(1.0, Wm / max(i.width for i in g))
        Hh = sum(i.height for i in g) * s + gap * (len(g) - 1)
        if Hh > avail: s *= avail / Hh
        y = top
        for i in g:
            r = i.resize((int(i.width * s), int(i.height * s)), Image.LANCZOS)
            pgim.paste(r, (M, int(y))); y += r.height + gap
        pages.append(pgim)
os.makedirs('/tmp/ec/jp', exist_ok=True); js = []
for i, pgim in enumerate(pages):
    f = f'/tmp/ec/jp/{k}_{i:03d}.jpg'; pgim.save(f, quality=88); js.append(f)
open(outpdf, 'wb').write(img2pdf.convert(js, layout_fun=img2pdf.get_layout_fun((img2pdf.mm_to_pt(210), img2pdf.mm_to_pt(297)))))
print(outpdf, len(pages), '쪽')
