# 객잼관 짜집기 개념문제 → 챕터 퀴즈 (섹션 X: 기출 OX, Y: 기출 원문제). 재실행해도 결과 동일.
import json, re, os
D = os.path.dirname(os.path.abspath(__file__))
import sys; sys.path.insert(0, D)
from gichul_data import SRC as src
CIRC = '①②③④⑤'
def short(k): return k.replace('기출문제 ', '기출 ').replace('실전문제 ', '실전 ')
by = {}
for s in src: by.setdefault(s['file'], []).append(s)
for f, items in by.items():
    p = os.path.join(D, f + '.json'); d = json.load(open(p, encoding='utf-8'))
    d['Q'] = [q for q in d['Q'] if q[0] not in ('X', 'Y')]
    d['S']['X'] = '객잼관 기출 · 선지 OX'
    d['S']['Y'] = '객잼관 기출 · 원문제'
    for s in items:
        tag = f"<span style='opacity:.6;font-size:12px'>[객잼관 {s['ch'][:2]} {short(s['key'])} · {{n}}]</span><br>"
        for o in s['opts']:
            q = tag.replace('{n}', o['n'] + ' 선지') + o['text']
            e = ('⭕ 옳은 설명.' if o['ok'] else '❌ 틀린 설명.') + (' ' + o['why'] if o['why'] else '')
            d['Q'].append(['X', q, ['O (옳다)', 'X (틀리다)'], 0 if o['ok'] else 1, e])
        oks = [o for o in s['opts'] if o['ok']]; bad = [o for o in s['opts'] if not o['ok']]
        circ = all(o['n'] in CIRC for o in s['opts'])
        if circ and (len(bad) == 1 or len(oks) == 1):
            target = bad[0] if len(bad) == 1 else oks[0]
            ask = '옳지 않은 것은?' if len(bad) == 1 else '옳은 것은?'
            q = tag.replace('{n}', '원문제') + (s['pre'] + '<br>' if s['pre'] else '') + '다음 중 ' + ask
            opts = [o['text'] for o in s['opts']]
            e = '<br>'.join(f"{o['n']} {'⭕' if o['ok'] else '❌'} {o['why'] or ('옳은 설명' if o['ok'] else '')}" for o in s['opts'])
            d['Q'].append(['Y', q, opts, s['opts'].index(target), e])
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f, sum(q[0] == 'X' for q in d['Q']), sum(q[0] == 'Y' for q in d['Q']), len(d['Q']))
