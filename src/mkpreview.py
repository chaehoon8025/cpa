# -*- coding: utf-8 -*-
"""과목 파일 + common.jsx → import 없는 단일 미리보기 파일
사용: python3 mkpreview.py fa
"""
import re, sys

SPEC = {
    "fa":   dict(subj="재무회계",   P="FA",   cats="FINANCIAL_ACCOUNTING_CATEGORIES", screen="FinancialChapterScreen"),
    "tax":  dict(subj="세무회계",   P="TAX",  cats="TAX_CATEGORIES",                  screen="TaxChapterScreen"),
    "econ": dict(subj="경제학",     P="ECON", cats="ECONOMICS_CATEGORIES",            screen="EconomicsChapterScreen"),
    "biz":  dict(subj="경영학",     P="BIZ",  cats=None,                              screen="BusinessChapterScreen"),
    "law":  dict(subj="상법",       P="LAW",  cats="LAW_CATEGORIES",                  screen="LawChapterScreen"),
    "fin":  dict(subj="재무관리",   P="FIN",  cats="FIN_CATEGORIES",                  screen="FinanceChapterScreen"),
}

tag = sys.argv[1]
sp = SPEC[tag]
P, cats, screen, subj = sp["P"], sp["cats"], sp["screen"], sp["subj"]

common = open("common.jsx", encoding="utf-8").read()
body   = open(tag + ".jsx", encoding="utf-8").read()

common = re.sub(r'^import .*?;\n', '', common, flags=re.S | re.M)
common = re.sub(r'/\* =+\n   내보내기\n=+ \*/\nexport \{.*?\};\n', '', common, flags=re.S)

body = re.sub(r'^import React.*?from "\./common\.jsx";\n', '', body, flags=re.S)
body = body.replace("export const ", "const ")
body = re.sub(r'\nexport \{[^}]*\};\n', '\n', body)

# 경제학은 parts 구조라 챕터 목록을 평탄화해야 함
if tag == "econ":
    title_lookup = f'''const flat = {cats}[category].flatMap((p) => p.chapters);
    const title = flat[num - 1];'''
elif tag == "biz":
    title_lookup = '''const title = BUSINESS_PARTS.flatMap((p) => p.chapters)[num - 1];'''
else:
    title_lookup = f'''const title = {cats}[category][num - 1];'''

router = f'''
/* ===================================================
   미리보기 라우팅 ({subj} 단독)
   - 이 과목 안에서는 챕터·소분류를 자유롭게 오갈 수 있음
   - 브레드크럼의 밑줄 친 항목을 누르면 그 단계로 돌아감
=================================================== */
function {P}Preview() {{
  const START = {P}_START_AT;

  const resolveStart = () => {{
    try {{
      if (!START) return {{ screen: "chapters" }};
      const [category, numStr] = START.chapter.split("-");
      const num = Number(numStr);
      {title_lookup}
      if (!title) return {{ screen: "chapters" }};
      const chapter = {{ category, num, title }};
      let list = {P}_SUBSECTIONS[START.chapter];
      const path = [];
      for (const key of START.subKeys) {{
        const found = list && list.find((s) => s.key === key);
        if (!found) return {{ screen: "chapters" }};
        path.push(found);
        list = found.subs;
      }}
      const last = path[path.length - 1];
      if (!last) {{
        const subs = {P}_SUBSECTIONS[START.chapter];
        if (subs) return {{ screen: "subs", chapter, path: [], subsections: subs }};
        const direct = CHAPTER_WORKSHEETS[START.chapter];
        if (direct && direct !== "has-subs")
          return {{ screen: "frame", chapter, sub: {{ label: title, frame: direct }}, path: [] }};
        return {{ screen: "chapters" }};
      }}
      if (last.subs) return {{ screen: "subs", chapter, path, subsections: last.subs }};
      if (last.frame) return {{ screen: "frame", chapter, sub: last, path }};
      return {{ screen: "chapters" }};
    }} catch (e) {{
      return {{ screen: "chapters" }};
    }}
  }};

  const [route, setRoute] = useState(resolveStart);
  const queryRef = React.useRef({{}});

  // 찾기 : 과목 전체의 내용 화면 목록
  const subjectEntries = () => {{
    const out = [];
    Object.keys({P}_SUBSECTIONS).forEach((k) => {{
      const i = k.lastIndexOf("-");
      const category = k.slice(0, i);
      const num = Number(k.slice(i + 1));
      let title = null;
      try {{
        title = (() => {{
          {title_lookup}
          return title;
        }})();
      }} catch (e) {{}}
      if (!title) return;
      const chapter = {{ category, num, title }};
      const head = category + " CH." + String(num).padStart(2, "0") + " " + title;
      const walk = (list, path) =>
        (list || []).forEach((sub) => {{
          const p = [...path, sub];
          if (sub.subs) walk(sub.subs, p);
          else if (sub.frame && {P}_FRAMES[sub.frame])
            out.push({{ key: k + "/" + p.map((x) => x.key).join("/"), chapter, path: p, label: [head, ...p.map((x) => x.label)].join(" › "), Frame: {P}_FRAMES[sub.frame] }});
        }});
      walk({P}_SUBSECTIONS[k], []);
    }});
    return out;
  }};
  const goChapters = () => setRoute({{ screen: "chapters" }});

  const openChapter = (chapter) => {{
    const key = chapter.category + "-" + chapter.num;
    const subs = {P}_SUBSECTIONS[key];
    if (subs) return setRoute({{ screen: "subs", chapter, path: [], subsections: subs }});
    const direct = CHAPTER_WORKSHEETS[key];
    if (direct && direct !== "has-subs")
      return setRoute({{ screen: "frame", chapter, sub: {{ label: chapter.title, frame: direct }}, path: [] }});
    setRoute({{ screen: "soon", chapter, path: [] }});
  }};

  // 브레드크럼: 마지막 항목만 고정 텍스트, 나머지는 눌러서 이동
  const crumbTo = (ch, path = []) => {{
    const items = [
      {{ label: "{subj}", onClick: goChapters }},
      {{ label: ch.title, onClick: () => openChapter(ch) }},
    ];
    path.forEach((sub, i) => {{
      const isLast = i === path.length - 1;
      items.push(
        isLast
          ? {{ label: sub.label }}
          : {{
              label: sub.label,
              onClick: () =>
                setRoute({{ screen: "subs", chapter: ch, path: path.slice(0, i + 1), subsections: sub.subs }}),
            }}
      );
    }});
    return items;
  }};

  if (route.screen === "chapters") {{
    return (
      <{screen}
        onHome={{goChapters}}
        onOpen={{openChapter}}
      />
    );
  }}

  if (route.screen === "subs") {{
    const ch = route.chapter;
    const path = route.path || [];
    const cur = path.length ? path[path.length - 1] : null;
    return (
      <SubsectionScreen
        accent={{SUBJECT_COLOR["{subj}"]}}
        intro={{cur ? (cur.intro ? {P}_SUBS_INTRO[cur.intro] : null) : {P}_SUBS_INTRO[`${{ch.category}}-${{ch.num}}`] || null}}
        crumbItems={{crumbTo(ch, path)}}
        eyebrow={{
          cur
            ? ch.category + " · CH." + String(ch.num).padStart(2, "0") + " " + ch.title
            : ch.category + " · CH." + String(ch.num).padStart(2, "0")
        }}
        title={{cur ? cur.label : ch.title}}
        subsections={{route.subsections}}
        search={{
          <ChapterSearch
            entries={{subjectEntries()}}
            accent={{SUBJECT_COLOR["{subj}"]}}
            initialQuery={{queryRef.current.q || ""}}
            onQueryChange={{(v) => (queryRef.current.q = v)}}
            onOpen={{(e, q, i) =>
              setRoute({{ screen: "frame", chapter: e.chapter, sub: e.path[e.path.length - 1], path: e.path, find: q, findIndex: i }})
            }}
          />
        }}
        onSelect={{(sub) => {{
          const nextPath = [...path, sub];
          if (sub.subs) setRoute({{ screen: "subs", chapter: ch, path: nextPath, subsections: sub.subs }});
          else if (sub.frame) setRoute({{ screen: "frame", chapter: ch, sub, path: nextPath }});
          else setRoute({{ screen: "soon", chapter: ch, sub, path: nextPath }});
        }}}}
      />
    );
  }}

  const ch = route.chapter;
  const crumbs = crumbTo(ch, route.path || []);

  if (route.screen === "frame") {{
    const Frame = {P}_FRAMES[route.sub.frame];
    if (Frame)
      return (
        <FindScope
          key={{route.sub.frame + "|" + (route.find || "") + "|" + (route.findIndex || 0)}}
          initialQuery={{route.find || ""}}
          initialIndex={{route.findIndex || 0}}
          accent={{SUBJECT_COLOR["{subj}"]}}
        >
          <Frame crumbItems={{crumbs}} />
        </FindScope>
      );
    return <ComingSoonScreen crumbItems={{crumbs}} title={{route.sub.label}} />;
  }}

  return (
    <ComingSoonScreen
      crumbItems={{crumbs}}
      title={{(route.sub && route.sub.label) || ch.title}}
    />
  );
}}

export default {P}Preview;
'''

out = 'import React, { useState, useEffect, useRef, useLayoutEffect } from "react";\n\n' + common + "\n" + body + "\n" + router
open(tag + "-preview.jsx", "w", encoding="utf-8").write(out)
print(tag + "-preview.jsx", len(out.split("\n")), "lines")
