# -*- coding: utf-8 -*-
"""Claude 아티팩트(계정 저장)판 앱 만들기 — 진행/메모를 Claude 계정(db, 사람별 비공개)에 저장
사용 : python3 mkartifact.py <과목파일 폴더> <출력폴더>
결과 : <출력폴더>/index.html → publish_files 로 아티팩트(slug는 작업규칙 참고)에 올림"""
import os, sys, subprocess
ESBUILD = "/opt/npm-tools/node_modules/@esbuild/linux-x64/bin/esbuild"
src = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "/home/claude/full")
out = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else "/home/claude/art")
work = "/tmp/art_build"; os.makedirs(work, exist_ok=True); os.makedirs(out, exist_ok=True)
SHIM = r'''
(function () {
  const LS = "cpa:";
  const lsGet = (k) => { try { return localStorage.getItem(LS + k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(LS + k, v); } catch (e) {} };
  const docId = (k) => String(k).replace(/[^A-Za-z0-9_-]/g, (c) => "_" + c.codePointAt(0).toString(16) + "_");
  let ready = null;
  function conn() {
    if (ready) return ready;
    ready = (async () => {
      try {
        if (!window.claude || !window.claude.use) return null;
        const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
        if (!db || !user) return null;
        const id = await user.id();
        if (!id) return null;
        return db.collection("data/users/" + id);
      } catch (e) { return null; }
    })();
    return ready;
  }
  const within = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(() => r(undefined), ms))]);
  window.storage = {
    get: async (k) => {
      const col = await within(conn(), 15000);
      if (col) {
        try {
          const snap = await within(col.doc(docId(k)).get(), 10000);
          if (snap && snap.exists) {
            const d = snap.data();
            if (d && typeof d.v === "string") { lsSet(k, d.v); return { value: d.v }; }
          }
        } catch (e) {}
      }
      const v = lsGet(k);
      return v == null ? null : { value: v };
    },
    set: async (k, v) => {
      lsSet(k, v);
      const col = await within(conn(), 15000);
      if (!col) return true;
      try { await col.doc(docId(k)).set({ v: String(v), t: Date.now() }); } catch (e) {}
      return true;
    },
  };
  window.__CPA_SYNC = true;
  conn();
})();
'''
open(f"{work}/shim.js", "w", encoding="utf-8").write(SHIM)
open(f"{work}/entry.jsx", "w", encoding="utf-8").write(f'''import "{work}/shim.js";
import React from "react";
import {{ createRoot }} from "react-dom/client";
import App from "{src}/app.jsx";
import AskClaude from "{src}/ask.jsx";
createRoot(document.getElementById("root")).render(<App />);
createRoot(document.getElementById("ask-root")).render(<AskClaude />);
''')
env = dict(os.environ, NODE_PATH="/opt/npm-tools/node_modules")
subprocess.run([ESBUILD, f"{work}/entry.jsx", "--bundle", "--minify", "--format=iife",
                '--define:process.env.NODE_ENV="production"', "--charset=utf8",
                f"--outfile={work}/bundle.js", "--log-level=error"], check=True, env=env)
js = open(f"{work}/bundle.js", encoding="utf-8").read().replace("</script", "<\\/script")
html = """<!DOCTYPE html>
<html lang="ko"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CPA 공부 앱</title>
<meta name="claude:search" content="공인회계사 시험 공부용 앱. 과목별 챕터 정리 화면과 챕터별 반복 암기 퀴즈가 있고, 퀴즈 진도와 메모가 계정에 저장되어 여러 기기에서 이어진다. 어두운 배경의 노트형 화면.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap">
<style>
:root { --bg: #12181F; --fg: #EDE7D9; color-scheme: dark; }
html, body { margin: 0; background: var(--bg); color: var(--fg); }
body { font-family: 'Noto Sans KR', system-ui, sans-serif; overflow-x: hidden; }
</style>
</head><body>
<div id="root"></div>
<div id="ask-root"></div>
<script>""" + js + """</script>
</body></html>
"""
open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(html)
print(f"index.html {len(html)/1e6:.2f}MB → {out}")
