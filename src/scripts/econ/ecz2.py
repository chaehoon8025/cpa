# 경제학 주요문제 짜집기 v2 : 문제 쪽(아래 풀이공간) → 다음 쪽에 교재 해설 + 보충
import json, sys, os, runpy, img2pdf
from PIL import Image, ImageDraw, ImageFont
k, outpdf = sys.argv[1:3]
S = json.load(open('/tmp/ec/segs2.json'))[k]
from titles2 import T
pre = '미시' if k.startswith('mi') else '거시'; title = f"{pre} {k[2:]}장 {T[k]}"
OFF = {'mi': -6, 'mi2': 310, 'ma': -7, 'mb': 383}
N = runpy.run_path(f'/tmp/ec/n_{k}.py')['NOTES'] if os.path.exists(f'/tmp/ec/n_{k}.py') else {}
FONT = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
PW, PH, M = 1654, 2339, 90
f_lab = ImageFont.truetype(FONT, 34, index=1); f_sm = ImageFont.truetype(FONT, 26, index=1); f_cnt = ImageFont.truetype(FONT, 24, index=1)
NB = {}
if N:
    from playwright.sync_api import sync_playwright
    sys.path.insert(0, '/tmp/ec'); E = runpy.run_path('/tmp/ec/ecz.py', run_name='lib') if False else None
    CSS = open('/tmp/ec/note.css').read()
    def html(x):
        rows = ''.join(f"<tr><td class=f>{f}</td><td>{m}</td><td>{w}</td></tr>" for f, m, w in x.get('f', []))
        tb = f"<table><tr><th>공식</th><th>기호 · 뜻</th><th>왜 이 공식?</th></tr>{rows}</table>" if rows else ''
        tip = ''.join(f"<div class=tip>{t}</div>" for t in ([x['tip']] if isinstance(x.get('tip'), str) else x.get('tip', [])))
        return f"<div class=b><div class=t>보충 <span class=a>정답 {x.get('ans','')}</span></div>{tb}{tip}</div>"
    os.makedirs('/tmp/ec/nb', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1500, 'height': 800})
        for n, _, _ in S['items']:
            if n in N:
                pg.set_content(f"<style>{CSS}</style>{html(N[n])}"); f = f'/tmp/ec/nb/{k}_{n}.png'
                pg.query_selector('.b').screenshot(path=f); NB[n] = f
        b.close()
def crop(d, p, a, bb): return Image.open(f'/tmp/ec/{d}/p-{p:03d}.png').convert('RGB').crop((40, a, 1400, bb))
def stack(ims, gap=10):
    W = max(i.width for i in ims); H = sum(i.height for i in ims) + gap * (len(ims) - 1)
    o = Image.new('RGB', (W, H), 'white'); y = 0
    for i in ims: o.paste(i, (0, y)); y += i.height + gap
    return o
def head(pg, kk, n, label, sub, sol=False):
    dr = ImageDraw.Draw(pg)
    dr.text((M, 14), f"전체 {n}문제 중 {kk}번째", fill=(150, 150, 150), font=f_cnt)
    bx0, bx1 = M + 300, PW - M
    dr.rounded_rectangle([bx0, 22, bx1, 32], radius=5, fill=(230, 233, 240))
    dr.rounded_rectangle([bx0, 22, bx0 + int((bx1 - bx0) * kk / n), 32], radius=5, fill=(120, 150, 200))
    dr.text((M, 50), label, fill=(200, 70, 70) if sol else (30, 60, 120), font=f_lab)
    dr.text((PW - M, 58), sub, fill=(110, 110, 110), font=f_sm, anchor="ra")
    dr.line([(M, 108), (PW - M, 108)], fill=(200, 70, 70) if sol else (30, 60, 120), width=3)
def place(pg, parts, top=130, bot=PH - 50, gap=40, maxfrac=1.0):
    Wm = PW - 2 * M; avail = (bot - top) * maxfrac
    s = min(1.0, Wm / max(i.width for i in parts))
    Hh = sum(i.height for i in parts) * s + gap * (len(parts) - 1)
    if Hh > avail: s *= avail / Hh
    y = top
    for i in parts:
        r = i.resize((int(i.width * s), int(i.height * s)), Image.LANCZOS); pg.paste(r, (M, int(y))); y += r.height + gap
    return y
pages = []; tot = len(S['items'])
for kk, (n, prob, sol) in enumerate(S['items'], 1):
    bp = sorted(set(p + OFF[d] for d, p, _, _ in prob + sol))
    sub = f"교재 p.{'·'.join(map(str, bp))}"
    label = f"{title} · 문제 {n}"
    pg = Image.new('RGB', (PW, PH), 'white'); head(pg, kk, tot, label, sub)
    y = place(pg, [stack([crop(*s) for s in prob])], maxfrac=0.62)
    dr = ImageDraw.Draw(pg); dr.text((M, y + 10), "풀이", fill=(190, 190, 190), font=f_sm)
    dr.line([(M, y + 50), (PW - M, y + 50)], fill=(225, 225, 225), width=2)
    pages.append(pg)
    parts = ([stack([crop(*s) for s in sol])] if sol else []) + ([Image.open(NB[n])] if n in NB else [])
    if parts:
        pg = Image.new('RGB', (PW, PH), 'white'); head(pg, kk, tot, label + " · 해설", sub, sol=True)
        place(pg, parts); pages.append(pg)
os.makedirs('/tmp/ec/jp2', exist_ok=True); js = []
for i, pg in enumerate(pages):
    f = f'/tmp/ec/jp2/{k}_{i:03d}.jpg'; pg.save(f, quality=85); js.append(f)
open(outpdf, 'wb').write(img2pdf.convert(js, layout_fun=img2pdf.get_layout_fun((img2pdf.mm_to_pt(210), img2pdf.mm_to_pt(297)))))
for f in js: os.remove(f)
print(outpdf, len(pages), '쪽')
