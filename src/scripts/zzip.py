# -*- coding: utf-8 -*-
# 짜집기방: 문제 PDF + 해설 PDF (+ 워크북 PDF) → 한 쪽에 한 문제, 해설은 맨 아래
# 사용: python3 zzip.py cfg.py      (cfg.py 형식은 작업규칙 0-5 참고)
# 결과: out.pdf (+ ex/NN.pdf 가 있으면 문제 뒤에 끼운 final.pdf)
# 2026-10 개정 : ① 자르는 경계가 글자 줄을 지나가면 빈 줄이 나올 때까지 자동으로 늘림
#               (같은 쪽의 앞뒤 구간은 침범하지 않음) ② 폭이 좁은 쪽(휴대폰 사진)은 오른쪽 여백을 덜 자름
#               ③ 문제 쪽은 JPEG(170dpi, q80)로 저장 + 해설 쪽 중복 객체 제거 → 업로드 한도 30MB 대응
import sys, os, glob, runpy, subprocess
from PIL import Image, ImageDraw, ImageFont
import numpy as np

cfg = runpy.run_path(sys.argv[1])
SRC = cfg["SRC"]            # {"wb": "wb.pdf", "obj": "obj.pdf", "sol": "sol.pdf"}
REF_W = 1433                # 200dpi 기준 폭 — 폭이 다른 쪽(스캔 사진)은 이 폭에 맞춰 축소/확대
FONT = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"

# 1) 200dpi 래스터화 (한 번만)
for k, f in SRC.items():
    d = f"hi_{k}"
    if not os.path.isdir(d) or not glob.glob(f"{d}/p-*.png"):
        os.makedirs(d, exist_ok=True)
        subprocess.run(["pdftoppm", "-r", "200", "-png", f, f"{d}/p"], check=True, stderr=subprocess.DEVNULL)

def load(src, p):
    fs = sorted(glob.glob(f"hi_{src}/p-*.png"))
    return Image.open(fs[p - 1]).convert("RGB")

def crop(src, p, y0, y1, x0=None, x1=None):
    """(원본쪽, 페이지, y시작, y끝[, x시작, x끝]) — 좌표는 ruler 시트의 빨간 눈금(원본 px)"""
    im = load(src, p); W, H = im.size
    s = REF_W / W
    x0 = x0 if x0 is not None else int(W * 0.03)
    x1 = x1 if x1 is not None else int(W * (0.915 if W >= 1400 else 0.985))
    # 잘린 줄 자동 보정 : 경계가 글자를 지나가면 빈 줄 25px 나올 때까지 늘린다
    g = np.asarray(im.convert("L").crop((x0, 0, x1, H))) < 200
    rowink = g.sum(1) > 2
    y0, y1 = int(y0), min(int(y1), H)
    lo, hi = EXT.get((src, p, int(y0)), (110, 99999)); hi = min(hi, H - 120)
    def ext(y, step, lim):
        blank = 0
        while (y - lim) * step < 0:
            blank = blank + 1 if not rowink[y] else 0
            if blank >= 25: return y - step * 24
            y += step
        return y
    if rowink[max(y1 - 4, 0):y1].any(): y1 = max(y1, ext(y1, 1, hi))
    if rowink[y0:y0 + 4].any(): y0 = min(y0, ext(y0, -1, lo))
    c = im.crop((x0, y0, x1, y1))
    a = np.asarray(c.convert("L")); ink = a < 200          # 여백 자동 트림
    rows = np.where(ink.sum(1) > 2)[0]; cols = np.where(ink.sum(0) > 2)[0]
    if len(rows):
        c = c.crop((max(cols[0] - 15, 0), max(rows[0] - 15, 0),
                    min(cols[-1] + 15, c.size[0]), min(rows[-1] + 15, c.size[1])))
    if abs(s - 1) > 0.02:
        c = c.resize((int(c.size[0] * s), int(c.size[1] * s)), Image.LANCZOS)
    return c

def stack(parts, gap=20):
    W = max(p.size[0] for p in parts); H = sum(p.size[1] for p in parts) + gap * (len(parts) - 1)
    out = Image.new("RGB", (W, H), "white"); y = 0
    for p in parts: out.paste(p, (0, y)); y += p.size[1] + gap
    return out

PW, PH, M = 1654, 2339, 90   # A4 @200dpi
f_lab = ImageFont.truetype(FONT, 34, index=1); f_sm = ImageFont.truetype(FONT, 26, index=1)

f_cnt = ImageFont.truetype(FONT, 24, index=1)

def _head(pg, label, sub, k, n, sol=False):
    d = ImageDraw.Draw(pg)
    if k and n:
        d.text((M, 14), f"전체 {n}문제 중 {k}번째", fill=(150, 150, 150), font=f_cnt)
        bx0, bx1 = M + 300, PW - M
        d.rounded_rectangle([bx0, 22, bx1, 32], radius=5, fill=(230, 233, 240))
        d.rounded_rectangle([bx0, 22, bx0 + int((bx1 - bx0) * k / n), 32], radius=5, fill=(120, 150, 200))
    col = (200, 70, 70) if sol else (30, 60, 120)
    d.text((M, 50), label + (" · 해설" if sol else ""), fill=col, font=f_lab)
    d.text((PW - M, 58), sub, fill=(110, 110, 110), font=f_sm, anchor="ra")
    d.line([(M, 108), (PW - M, 108)], fill=col, width=3)
    return d

def _put(pg, im, top, bot):
    sc = min(1.0, (PW - 2 * M) / im.size[0])
    if im.size[1] * sc > bot - top: sc = (bot - top) / im.size[1]
    r = im.resize((int(im.size[0] * sc), int(im.size[1] * sc)), Image.LANCZOS)
    pg.paste(r, (M, top)); return top + r.size[1]

def page(label, sub, prob, sol, k=None, n=None):
    """(2026-12-21 사용자 지시) 문제 쪽은 문제만 + 아래 풀이공간, 해설은 다음 쪽"""
    p1 = Image.new("RGB", (PW, PH), "white"); d = _head(p1, label, sub, k, n)
    y = _put(p1, prob, 130, int(130 + (PH - 180) * 0.62))
    d.text((M, y + 10), "풀이", fill=(190, 190, 190), font=f_sm)
    d.line([(M, y + 50), (PW - M, y + 50)], fill=(225, 225, 225), width=2)
    p2 = Image.new("RGB", (PW, PH), "white"); _head(p2, label, sub, k, n, sol=True)
    _put(p2, sol, 130, PH - 50)
    return [p1, p2]

# 같은 쪽의 앞뒤 구간까지만 늘어나도록 한계 계산
EXT = {}
_seg = {}
for _l, _ps, _ss, _sub in cfg["ITEMS"]:
    for x in list(_ps) + list(_ss): _seg.setdefault((x[0], x[1]), []).append((x[2], x[3]))
for (k, p), L in _seg.items():
    L = sorted(set(L))
    for i, (a, b) in enumerate(L):
        lo = L[i - 1][1] + 5 if i > 0 else 110
        hi = L[i + 1][0] - 5 if i + 1 < len(L) else 99999
        EXT[(k, p, a)] = (lo, hi)
pages = []
# 2) 문제 목록 — cfg["ITEMS"] = [(라벨, 문제구간들, 해설구간들, 오른쪽위 표기), ...]
#    구간 = (원본키, 페이지, y0, y1[, x0, x1])
_N = len(cfg["ITEMS"])
GROUP = []
for _k, (label, ps, ss, sub) in enumerate(cfg["ITEMS"], 1):
    GROUP.append(page(label, sub, stack([crop(*x) for x in ps]), stack([crop(*x) for x in ss]), _k, _N))
pages = [p for g in GROUP for p in g]
if pages:
    os.makedirs("prev", exist_ok=True)
    os.makedirs("jp", exist_ok=True)
    jps = []
    for i, p in enumerate(pages):
        p.resize((PW // 3, PH // 3)).save(f"prev/{i:02d}.jpg")
        q = p.resize((PW * 170 // 200, PH * 170 // 200), Image.LANCZOS)
        f = f"jp/{i:02d}.jpg"; q.save(f, quality=80, dpi=(170, 170)); jps.append(f)
    try:
        import img2pdf
        a4 = img2pdf.get_layout_fun((img2pdf.mm_to_pt(210), img2pdf.mm_to_pt(297)))
        open("out.pdf", "wb").write(img2pdf.convert(jps, layout_fun=a4))
    except ImportError:
        pages[0].save("out.pdf", save_all=True, append_images=pages[1:], resolution=200)
    print("out.pdf", len(pages), "쪽")

# 3) 상세 해설(ex/NN.pdf)이 있으면 각 문제 뒤에 끼워 final.pdf
if pages and os.path.isdir("ex") and glob.glob("ex/*.pdf"):
    import pypdf
    w = pypdf.PdfWriter(); base = pypdf.PdfReader("out.pdf")
    bi = 0
    for i, g in enumerate(GROUP):
        for _ in g: w.add_page(base.pages[bi]); bi += 1
        f = f"ex/{i:02d}.pdf"
        if os.path.exists(f):
            for q in pypdf.PdfReader(f).pages: w.add_page(q)
    w.compress_identical_objects(remove_identicals=True, remove_orphans=True)
    w.write("final.pdf")
    print("final.pdf", len(w.pages), "쪽", f"{os.path.getsize('final.pdf') / 1e6:.1f}MB")
