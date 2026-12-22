# -*- coding: utf-8 -*-
"""「최신화」 — 작업 폴더의 원본을 저장소 src/ 에 올린다 (2026-12-08부터 프로젝트 대신 저장소에 보관)
사용 : python3 savesrc.py <작업폴더> <저장소폴더> [파일 ...]
  파일을 안 주면 과목 파일 9개(app/common/tax/fa/econ/law/biz/cost/fin.jsx) + quiz.jsx · quiz_tax.js · qz/(퀴즈 원본 JSON) 중 바뀐 것만 올림
결과 : commit → push → SAVE_OK"""
import os, sys, shutil, subprocess, datetime
w, repo, files = sys.argv[1], sys.argv[2], sys.argv[3:]
if not files:
    files = ["app.jsx", "common.jsx", "tax.jsx", "fa.jsx", "econ.jsx", "law.jsx", "biz.jsx", "cost.jsx", "fin.jsx", "audit.jsx", "plan.jsx", "quiz.jsx", "quiz_tax.js", "ask.jsx"]
    import glob
    files += [os.path.relpath(x, w) for x in sorted(glob.glob(os.path.join(w, "qz", "*.js*")) + glob.glob(os.path.join(w, "qz", "*.py")))]
def git(*a, check=True):
    return subprocess.run(["git", "-C", repo, *a], check=check, capture_output=True, text=True)
git("pull", "-q", "--ff-only", "origin", "main", check=False)
os.makedirs(os.path.join(repo, "src"), exist_ok=True)
for f in files:
    src = os.path.join(w, f)
    if not os.path.exists(src):
        print("없음 :", f); continue
    dst = os.path.join(repo, "src", f)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copyfile(src, dst)
git("add", "src")
if git("diff", "--cached", "--quiet", check=False).returncode == 0:
    print("변경 없음 — 올릴 것 없음"); sys.exit(0)
changed = git("diff", "--cached", "--name-only").stdout.split()
stamp = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M")
git("-c", "user.name=chaehoon8025", "-c", "user.email=shinch8025@gmail.com", "commit", "-q", "-m",
    f"코드 최신화 {stamp} ({', '.join(os.path.basename(c) for c in changed)})\n\nCo-Authored-By: Claude <noreply@anthropic.com>")
r = git("push", "origin", "HEAD:main", check=False)
print(r.stdout + r.stderr)
print("SAVE_OK" if r.returncode == 0 else "SAVE_FAILED", changed)
