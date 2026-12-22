# -*- coding: utf-8 -*-
"""홈페이지 최신화: 모든 과목을 index.html 하나로 묶어 GitHub(chaehoon8025/cpa)에 올린다.

사용:  python3 mksite.py <과목파일 폴더> [저장소 폴더]
  - <과목파일 폴더>: app.jsx, common.jsx, tax/fa/econ/law/biz/cost/fin.jsx, quiz.jsx, quiz_tax.js 최신본이 있는 곳
  - [저장소 폴더]: chaehoon8025/cpa 클론 위치 (기본 /home/claude/cpa)
결과: 저장소의 index.html 갱신 → commit → push. 1~2분 뒤 https://chaehoon8025.github.io/cpa/ 반영.
"""
import os, sys, subprocess, datetime

ESBUILD = "/opt/npm-tools/node_modules/@esbuild/linux-x64/bin/esbuild"
NEED = ["app.jsx", "common.jsx", "tax.jsx", "fa.jsx", "econ.jsx", "law.jsx", "biz.jsx", "cost.jsx", "fin.jsx", "audit.jsx", "plan.jsx", "quiz.jsx", "quiz_tax.js"]

src = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "/home/claude/full")
repo = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else "/home/claude/cpa")
missing = [f for f in NEED if not os.path.exists(os.path.join(src, f))]
if missing:
    sys.exit("빠진 파일: " + ", ".join(missing))

work = "/tmp/site_build"
os.makedirs(work, exist_ok=True)
with open(f"{work}/entry.jsx", "w", encoding="utf-8") as f:
    f.write(f'''import React from "react";
import {{ createRoot }} from "react-dom/client";
import App from "{src}/app.jsx";
if (!window.storage) {{
  window.storage = {{
    get: async (k) => {{ try {{ const v = localStorage.getItem("cpa:" + k); return v == null ? null : {{ value: v }}; }} catch (e) {{ return null; }} }},
    set: async (k, v) => {{ try {{ localStorage.setItem("cpa:" + k, v); return true; }} catch (e) {{ return false; }} }},
  }};
}}
createRoot(document.getElementById("root")).render(<App />);
''')

env = dict(os.environ, NODE_PATH="/opt/npm-tools/node_modules")
subprocess.run([ESBUILD, f"{work}/entry.jsx", "--bundle", "--minify", "--format=iife",
                '--define:process.env.NODE_ENV="production"', "--charset=utf8",
                f"--outfile={work}/bundle.js", "--log-level=error"], check=True, env=env)

js = open(f"{work}/bundle.js", encoding="utf-8").read().replace("</script", "<\\/script")
html = """<!doctype html>
<html lang="ko"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>CPA 공부 앱</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap">
<style>
:root { --bg: #12181F; --fg: #EDE7D9; color-scheme: dark; }
html, body { margin: 0; background: var(--bg); color: var(--fg); }
body { font-family: 'Noto Sans KR', system-ui, sans-serif; overflow-x: hidden; }
</style>
</head><body>
<div id="root"></div>
<script>""" + js + """</script>
</body></html>
"""
os.makedirs(repo, exist_ok=True)
open(os.path.join(repo, "index.html"), "w", encoding="utf-8").write(html)
open(os.path.join(repo, ".nojekyll"), "a").close()
print(f"index.html {len(html)/1e6:.2f}MB")

def git(*a, check=True):
    return subprocess.run(["git", "-C", repo, *a], check=check, capture_output=True, text=True)

git("fetch", "--depth", "1", "origin", "main", check=False)
git("add", "index.html", ".nojekyll")
if git("diff", "--cached", "--quiet", check=False).returncode == 0:
    print("변경 없음 — 올릴 것 없음")
    sys.exit(0)
stamp = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M")
git("-c", "user.name=chaehoon8025", "-c", "user.email=shinch8025@gmail.com", "commit", "-q", "-m",
    f"홈페이지 최신화 {stamp}\n\nCo-Authored-By: Claude <noreply@anthropic.com>")
r = git("push", "origin", "HEAD:main", check=False)
print(r.stdout + r.stderr)
print("PUSH_OK" if r.returncode == 0 else "PUSH_FAILED")
