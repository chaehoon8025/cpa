# -*- coding: utf-8 -*-
"""앱 블록을 그대로 캡처: python3 blk.py <과목tag> <출력폴더> "frameKey|블록라벨일부[|부분문구]" ...
부분문구를 주면 블록에서 그 문구가 든 표 행(또는 문단)만 남기고 나머지는 숨겨 캡처 (블록 라벨 · 표 머리는 유지)
→ <출력폴더>/<frameKey>__<n>.png  (상세해설에 이미지로 넣음)
라벨 일부 대신 숫자를 주면 그 화면의 n번째 블록(1부터)."""
import os, subprocess, sys, json, re
W = "/home/claude/w"
S = "/tmp/claude-0/-home-claude/a1fb0f29-21e8-57d1-bf0e-27ffeeed3ead/scratchpad/blk"
tag, out, reqs = sys.argv[1], sys.argv[2], sys.argv[3:]
P = {"fa": "FA", "tax": "TAX", "econ": "ECON", "biz": "BIZ", "law": "LAW", "fin": "FIN"}[tag]
os.makedirs(S, exist_ok=True); os.makedirs(out, exist_ok=True)
subprocess.run(["python3", "mkpreview.py", tag], cwd=W, check=True, capture_output=True)
src = open(f"{W}/{tag}-preview.jsx", encoding="utf-8").read() + f"\nexport {{ {P}_FRAMES }};\n"
open(f"{S}/t.jsx", "w", encoding="utf-8").write(src)
keys = sorted({r.split("|")[0] for r in reqs})
open(f"{S}/run.jsx", "w").write(f'''import React from "react";
import {{ renderToStaticMarkup }} from "react-dom/server";
import fs from "fs";
import {{ {P}_FRAMES as F }} from "./t.jsx";
let html = "";
for (const k of {json.dumps(keys)}) {{ const C = F[k]; if (!C) {{ console.log("MISSING", k); continue; }}
  html += `<section id="${{k}}" style="width:760px;padding:10px">${{renderToStaticMarkup(<C crumbItems={{[]}} />)}}</section>`; }}
fs.writeFileSync("b.html", `<html><head><meta charset="utf-8"><style>body{{margin:0;background:#12181F;font-family:'Noto Sans CJK KR',sans-serif}}</style></head><body>${{html}}</body></html>`);
''')
env = dict(os.environ, NODE_PATH="/opt/npm-tools/node_modules")
subprocess.run(["/opt/npm-tools/node_modules/.bin/esbuild", "run.jsx", "--bundle", "--platform=node", "--outfile=run.cjs", "--log-level=error"], cwd=S, check=True, env=env)
r = subprocess.run(["node", "run.cjs"], cwd=S, env=env, capture_output=True, text=True); print(r.stdout, end="")
from playwright.sync_api import sync_playwright
JS = """([key, lab, part]) => {
  const sec = document.getElementById(key); if (!sec) return null;
  const btns = [...sec.querySelectorAll('button')].filter(b => b.textContent.trim() === '빈칸');
  const boxes = btns.map(b => b.parentElement.parentElement);
  let box = null;
  if (/^\\d+$/.test(lab)) box = boxes[+lab - 1];
  else box = boxes.find(x => x.firstElementChild.textContent.replace(/\\s+/g,'').includes(lab.replace(/\\s+/g,'')));
  if (!box) return null;
  document.querySelectorAll('[data-pick]').forEach(e => e.removeAttribute('data-pick'));
  box.setAttribute('data-pick', '1'); box.querySelectorAll('button').forEach(b => b.style.visibility = 'hidden');
  if (part) {
    const n = t => (t || '').replace(/\\s+/g, '');
    const tableMode = part.startsWith('@'); if (tableMode) part = part.slice(1);
    const want = n(part);
    let deep = null;
    for (const e of box.querySelectorAll(tableMode ? 'table *' : '*')) if (!box.firstElementChild.contains(e) && n(e.textContent).includes(want) && ![...e.children].some(ch => n(ch.textContent).includes(want))) { deep = e; break; }
    if (!deep) return null;
    const groups = c => { const out = []; let L = [];
      for (const nd of [...c.childNodes]) {
        if (nd.nodeType === 3 && !nd.textContent.trim()) { L.push(nd); continue; }
        const blk = nd.nodeType === 1 && ['block','flex','table','list-item','grid'].includes(getComputedStyle(nd).display);
        if (blk && L.some(x => x.nodeType === 1 || x.textContent.trim())) { out.push(L); L = []; }
        L.push(nd);
        if (nd.nodeName === 'BR' || blk) { out.push(L); L = []; } }
      if (L.length) out.push(L); return out.filter(g => g.some(x => x.nodeType === 1 ? x.nodeName !== 'BR' : x.textContent.trim())); };
    const txt = L => n(L.map(x => x.textContent).join(''));
    const MK = /^[★]*([①-⑳ⓐ-ⓩ㉠-㉭❶-❿]|\\(\\d+\\)|참고사항|2차세부|공통세부|정리사항)/;
    const lvOf = t => { if (/^★*(\\(\\d+\\)|참고사항|2차세부|공통세부|정리사항)/.test(t)) return 0; const c = t.replace(/^★*/, '')[0]; return /[①-⑳❶-❿]/.test(c) ? 1 : /[ⓐ-ⓩ]/.test(c) ? 2 : /[㉠-㉭]/.test(c) ? 3 : 0; };
    const hide = x => { if (x === box.firstElementChild) return; if (x.nodeType === 3) { if (!x.textContent.trim()) return; const sp = document.createElement('span'); x.replaceWith(sp); sp.appendChild(x); sp.style.display = 'none'; } else x.style.display = 'none'; };
    const keep = (c, si, withHead) => { const G = groups(c); let ei = si + 1; let hi = -1;
      if (withHead) { const lc = MK.test(txt(G[si])) ? lvOf(txt(G[si])) : 9;
        for (let h = si - 1; h >= 0; h--) if (MK.test(txt(G[h])) && lvOf(txt(G[h])) < lc) { hi = h; break; } }
      const t0 = txt(G[si]);
      if (MK.test(t0)) { const lv = lvOf(t0); while (ei < G.length && !(MK.test(txt(G[ei])) && lvOf(txt(G[ei])) <= lv)) ei++; }
      else while (ei < G.length && G[ei].length === 1 && G[ei][0].nodeType === 1 && !MK.test(txt(G[ei])) && getComputedStyle(G[ei][0]).display === 'block' && G[ei][0].tagName === 'DIV' && G[ei][0].style.paddingLeft) ei++;
      G.forEach((L, i) => { if ((i < si && i !== hi) || i >= ei) L.forEach(hide); });
      const last = G[ei - 1][G[ei - 1].length - 1]; if (last && last.nodeName === 'BR') last.style.display = 'none'; };
    if (tableMode) {
      const tb = deep.closest('table'); if (!tb) return null;
      let w = tb; while (w.parentElement !== box) w = w.parentElement;
      const kids = [...box.children];
      let wrapTarget = tb.parentElement;
      kids.forEach((k, i) => { if (i === 0 || k === w) return; k.style.display = 'none'; });
      if (wrapTarget !== w) { let c2 = wrapTarget; while (c2 !== w) { const par = c2.parentElement;
          const G = groups(par); if (G.length > 1) { const si = G.findIndex(L => L.includes(c2));
            if (si >= 0) G.forEach((L, i) => { if (i !== si && i !== si - 1) L.forEach(hide); }); }
          c2 = par; } }
      return true;
    }
    let cur = deep, done = false;
    while (cur !== box) { const par = cur.parentElement;
      if (!done) { const G = groups(cur.nodeType === 1 ? cur : par);
        if (cur.nodeType === 1 && G.length > 1) { const si = G.findIndex(L => txt(L).includes(want)); if (si >= 0) { keep(cur, si); done = true; } } }
      if (cur.tagName === 'TR' && !done) done = true;
      if (!done && par === box) { const G = groups(box); const si = G.findIndex(L => L.includes(cur)); if (si >= 0) keep(box, si, false); break; }
      if (done) {
        if (par.tagName === 'TR') { }
        else if (['TBODY','TABLE','THEAD'].includes(par.tagName) || par === box) {
          for (const sib of par.children) if (sib !== cur && sib.tagName !== 'THEAD' && !(par === box && sib === box.firstElementChild)) sib.style.display = 'none'; }
        else { const G = groups(par); if (G.length > 1) { const si = G.findIndex(L => L.includes(cur)); if (si >= 0) keep(par, si, true); } }
      }
      cur = par; }
  }
  for (const tb of box.querySelectorAll('table')) {
    const rows = [...tb.querySelectorAll('tbody > tr')];
    const span = [];
    rows.forEach((tr, ri) => { [...tr.children].forEach(td => { const rs = +td.getAttribute('rowspan') || 1; if (rs > 1) span.push([ri, rs, td]); }); });
    rows.forEach((tr, ri) => { if (tr.style.display === 'none') return;
      const add = span.filter(([r0, rs, td]) => r0 < ri && ri < r0 + rs && rows[r0].style.display === 'none' && !rows.slice(r0 + 1, ri).some(x => x.style.display !== 'none'));
      add.reverse().forEach(([r0, rs, td]) => { const c = td.cloneNode(true); c.setAttribute('rowspan', '1'); tr.insertBefore(c, tr.firstChild); });
    });
    rows.forEach((tr, ri) => { if (tr.style.display === 'none') return; [...tr.children].forEach(td => {
      const rs = +td.getAttribute('rowspan') || 1; if (rs > 1) { let vis = 0; for (let k = ri; k < ri + rs && k < rows.length; k++) if (rows[k].style.display !== 'none') vis++; td.setAttribute('rowspan', String(Math.max(1, vis))); } }); });
  }
  return true; }"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 800, "height": 1000}, device_scale_factor=2)
    pg.goto(f"file://{S}/b.html"); pg.wait_for_timeout(300)
    for i, rq in enumerate(reqs):
        k, lab, *pt = rq.split("|"); part = pt[0] if pt else ""
        pg.goto(f"file://{S}/b.html"); pg.wait_for_timeout(150)
        if not pg.evaluate(JS, [k, lab, part]): print("NOT FOUND", rq); continue
        fn = f"{out}/{k}__{re.sub(r'[^0-9A-Za-z가-힣]', '', lab + ('_' + part if part else ''))[:40]}.png"
        pg.locator("[data-pick]").screenshot(path=fn); print("OK", fn)
    b.close()
