# 객관식 다이어트 경제학 주요문제 개념 → 챕터 퀴즈 (섹션 X: 주요문제 OX, Y: 주요문제 원문제). 재실행해도 결과 동일.
import json, os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from econ_juyo_data import SRC
by = {}
for s in SRC: by.setdefault(s['file'], []).append(s)
for f, items in by.items():
    p = os.path.join(D, f + '.json'); d = json.load(open(p, encoding='utf-8'))
    d['Q'] = [q for q in d['Q'] if q[0] not in ('X', 'Y')]
    d['S']['X'] = '객다이어트 주요문제 · OX'
    d['S']['Y'] = '객다이어트 주요문제 · 원문제'
    for s in items:
        q = s['q']
        if q.startswith('['):
            i = q.index(']'); q = f"<span style='opacity:.6;font-size:12px'>{q[:i+1]}</span><br>" + q[i+1:].strip()
        opts = ['O (옳다)', 'X (틀리다)'] if s['opts'] == ['O', 'X'] else s['opts']
        row = [s['sec'], q, opts, s['ans'], ('⭕ ' if s['sec'] == 'X' and s['ans'] == 0 else '❌ ' if s['sec'] == 'X' else '') + s['expl']]
        if s.get('fig'): row.append(s['fig'])  # 그래프(SVG) — 문제 아래 표시, 진도 ID(문제 텍스트)와 무관
        d['Q'].append(row)
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f, sum(q[0] == 'X' for q in d['Q']), sum(q[0] == 'Y' for q in d['Q']), len(d['Q']))
