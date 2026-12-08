# CPA 공부 앱 — 원본 코드 (src/)

2026-12-08부터 앱 원본은 claude.ai 프로젝트가 아니라 **이 폴더**에 보관합니다 (프로젝트 용량 문제).
저장소 루트의 `index.html` 은 이 원본으로 만든 홈페이지(https://chaehoon8025.github.io/cpa/)입니다.

| 경로 | 내용 |
|---|---|
| `*.jsx` | 앱 원본 — app / common / 과목 7개(tax · fa · econ · law · biz · cost · fin) |
| `작업규칙_7.md` | 작업 규칙 (프로젝트에도 같은 파일이 있음 — 프로젝트본이 기준) |
| `README_구조.md` | 파일 분할 구조 안내 |
| `mkpreview.py` | 과목별 미리보기 생성 |
| `scripts/mksite.py` | 「반영」 — index.html 생성 · push |
| `scripts/savesrc.py` | 「최신화」 — 작업 폴더의 원본을 src/ 에 commit · push |
| `scripts/` 나머지 | 짜집기방 스크립트 (zzip · hae · ruler · blk · 예시 cfg/notes) |
| `build/` | 조립용 조각 파일 (소득세 inc/ + ins_inc.py, 재무관리 fin/ + build.py) |

## 세션 시작

```bash
git clone https://github.com/chaehoon8025/cpa /home/claude/cpa   # add_repo(owner="chaehoon8025", repo="cpa", access="push") 먼저
mkdir -p /home/claude/w && cp /home/claude/cpa/src/*.jsx /home/claude/cpa/src/mkpreview.py /home/claude/cpa/src/scripts/*.py /home/claude/w/
```

## 「반영 최신화」

```bash
cd /home/claude/w
python3 savesrc.py /home/claude/w /home/claude/cpa            # 최신화 → SAVE_OK
mkdir -p /home/claude/full && cp app.jsx common.jsx tax.jsx fa.jsx econ.jsx law.jsx biz.jsx cost.jsx fin.jsx /home/claude/full/
python3 mksite.py /home/claude/full /home/claude/cpa          # 반영 → PUSH_OK
```
