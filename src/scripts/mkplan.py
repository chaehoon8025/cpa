# -*- coding: utf-8 -*-
"""공부 계획표 페이지: plan.jsx(StudyTimetable) + econ.jsx(EconPlan)를 plan/index.html 로 묶어 GitHub에 올린다.

사용:  python3 mkplan.py <과목파일 폴더> [저장소 폴더]
결과: https://chaehoon8025.github.io/cpa/plan/  (체크 기록은 브라우저 localStorage "cpa:" 키에 저장)
"""
import os, sys, subprocess, datetime

ESBUILD = "/opt/npm-tools/node_modules/@esbuild/linux-x64/bin/esbuild"
src = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "/home/claude/w")
repo = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else "/home/claude/cpa")
work = "/tmp/plan_build"
os.makedirs(work, exist_ok=True)
open(f"{work}/entry.jsx", "w", encoding="utf-8").write(f'''import React from "react";
import {{ createRoot }} from "react-dom/client";
import {{ StudyTimetable }} from "{src}/plan.jsx";
import {{ EconPlan }} from "{src}/econ.jsx";
import {{ SUBJECT_COLOR }} from "{src}/common.jsx";
if (!window.storage) {{
  window.storage = {{
    get: async (k) => {{ try {{ const v = localStorage.getItem("cpa:" + k); return v == null ? null : {{ value: v }}; }} catch (e) {{ return null; }} }},
    set: async (k, v) => {{ try {{ localStorage.setItem("cpa:" + k, v); return true; }} catch (e) {{ return false; }} }},
  }};
}}
function Page() {{
  return (
    <div style={{{{ maxWidth: 1180, margin: "0 auto", padding: "28px 18px 60px" }}}}>
      <div style={{{{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}}}>
        <div style={{{{ fontSize: 12, letterSpacing: 3, color: "#8A8F98", marginBottom: 6 }}}}>CPA 1차 · 2/28 시험</div>
        <a href="../" style={{{{ fontSize: 12.5, color: "#C7C2B4" }}}}>← 공부 앱</a>
      </div>
      <h1 style={{{{ fontSize: 26, margin: "0 0 20px", color: "#EDE7D9" }}}}>공부 계획표</h1>
      <StudyTimetable defaultOpen />
      <EconPlan accent={{SUBJECT_COLOR["경제학"]}} defaultOpen />
    </div>
  );
}}
createRoot(document.getElementById("root")).render(<Page />);
''')
env = dict(os.environ, NODE_PATH="/opt/npm-tools/node_modules")
subprocess.run([ESBUILD, f"{work}/entry.jsx", "--bundle", "--minify", "--format=iife",
                '--define:process.env.NODE_ENV="production"', "--charset=utf8",
                f"--outfile={work}/bundle.js", "--log-level=error"], check=True, env=env)
js = open(f"{work}/bundle.js", encoding="utf-8").read().replace("</script", "<\\/script")
html = """<!doctype html>
<html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>CPA 공부 계획표</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap">
<style>:root{color-scheme:dark}html,body{margin:0;background:#12181F;color:#EDE7D9}body{font-family:'Noto Sans KR',system-ui,sans-serif}</style>
</head><body><div id="root"></div><script>""" + js + """</script></body></html>
"""
os.makedirs(os.path.join(repo, "plan"), exist_ok=True)
open(os.path.join(repo, "plan", "index.html"), "w", encoding="utf-8").write(html)
print(f"plan/index.html {len(html)/1e3:.0f}KB")
def git(*a, check=True):
    return subprocess.run(["git", "-C", repo, *a], check=check, capture_output=True, text=True)
git("add", "plan/index.html", "src/scripts/mkplan.py")
if git("diff", "--cached", "--quiet", check=False).returncode == 0:
    print("변경 없음"); sys.exit(0)
stamp = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M")
git("-c", "user.name=chaehoon8025", "-c", "user.email=shinch8025@gmail.com", "commit", "-q", "-m",
    f"공부 계획표 최신화 {stamp}\n\nCo-Authored-By: Claude <noreply@anthropic.com>")
r = git("push", "origin", "HEAD:main", check=False)
print(r.stdout + r.stderr)
print("PUSH_OK" if r.returncode == 0 else "PUSH_FAILED")
