import React, { useState } from "react";

import {
  SUBJECT_COLOR,
  CATEGORY_SUBJECT,
  CHAPTER_WORKSHEETS,
  SubjectScreen,
  SubsectionScreen,
  ComingSoonScreen,
  ChapterSearch,
  ChapterFindButton,
  FindScope,
} from "./common.jsx";

import {
  TAX_CATEGORIES,
  TAX_SUBSECTIONS,
  TAX_SUBS_INTRO,
  TAX_FRAMES,
  TaxChapterScreen,
} from "./tax.jsx";

import {
  FINANCIAL_ACCOUNTING_CATEGORIES,
  FA_SUBSECTIONS,
  FA_SUBS_INTRO,
  FA_FRAMES,
  FinancialChapterScreen,
} from "./fa.jsx";

import {
  ECONOMICS_CATEGORIES,
  ECON_SUBSECTIONS,
  ECON_SUBS_INTRO,
  ECON_FRAMES,
  EconomicsChapterScreen,
} from "./econ.jsx";

import {
  BUSINESS_PARTS,
  BIZ_SUBSECTIONS,
  BIZ_SUBS_INTRO,
  BIZ_FRAMES,
  BusinessChapterScreen,
} from "./biz.jsx";

import {
  LAW_CATEGORIES,
  LAW_SUBSECTIONS,
  LAW_SUBS_INTRO,
  LAW_FRAMES,
  LawChapterScreen,
} from "./law.jsx";
import { COST_SUBSECTIONS, COST_SUBS_INTRO, COST_FRAMES } from "./cost.jsx";
import { QuizScreen, QuizButton } from "./quiz.jsx";
import { TAX_QUIZ } from "./quiz_tax.js";
import { StudyTimetable } from "./plan.jsx";
import { AUDIT_CATEGORIES, AUDIT_WORKSHEETS, AUDIT_FRAMES, AuditChapterScreen } from "./audit.jsx";
Object.assign(CHAPTER_WORKSHEETS, AUDIT_WORKSHEETS);
import { FIN_CATEGORIES, FIN_SUBSECTIONS, FIN_SUBS_INTRO, FIN_FRAMES, FinanceChapterScreen } from "./fin.jsx";

/* ===================================================
   과목별 파일에서 모은 것들을 하나로 합침
   - 새 과목 파일을 만들면 위에 import 를 추가하고
     아래 세 곳에만 펼쳐 넣으면 된다
=================================================== */
const CHAPTER_SUBSECTIONS = {
  ...TAX_SUBSECTIONS,
  ...FA_SUBSECTIONS,
  ...ECON_SUBSECTIONS,
  ...BIZ_SUBSECTIONS,
  ...LAW_SUBSECTIONS,
  ...COST_SUBSECTIONS,
  ...FIN_SUBSECTIONS,
};

const SUBS_INTRO = {
  ...TAX_SUBS_INTRO,
  ...FA_SUBS_INTRO,
  ...ECON_SUBS_INTRO,
  ...BIZ_SUBS_INTRO,
  ...LAW_SUBS_INTRO,
  ...COST_SUBS_INTRO,
  ...FIN_SUBS_INTRO,
};

const FRAMES = {
  ...TAX_FRAMES,
  ...FA_FRAMES,
  ...ECON_FRAMES,
  ...BIZ_FRAMES,
  ...LAW_FRAMES,
  ...COST_FRAMES,
  ...FIN_FRAMES,
  ...AUDIT_FRAMES,
};

/* ===================================================
   찾기 : 과목 전체의 내용 화면 목록 (모든 챕터 · 소분류를 끝까지 펼침)
=================================================== */
function chapterTitle(category, num) {
  if (TAX_CATEGORIES[category]) return TAX_CATEGORIES[category][num - 1];
  if (ECONOMICS_CATEGORIES[category]) return ECONOMICS_CATEGORIES[category].flatMap((p) => p.chapters)[num - 1];
  if (FINANCIAL_ACCOUNTING_CATEGORIES[category]) return FINANCIAL_ACCOUNTING_CATEGORIES[category][num - 1];
  if (LAW_CATEGORIES[category]) return num === 0 ? "두문자 모음" : LAW_CATEGORIES[category][num - 1];
  if (category === "경영학") return BUSINESS_PARTS.flatMap((p) => p.chapters)[num - 1];
  if (FIN_CATEGORIES[category]) return num === 0 ? "공식 모음" : FIN_CATEGORIES[category][num - 1];
  if (AUDIT_CATEGORIES[category]) return AUDIT_CATEGORIES[category][num - 1];
  return null;
}

function subjectEntries(subjectLabel) {
  const out = [];
  const keys = new Set([...Object.keys(CHAPTER_SUBSECTIONS), ...Object.keys(CHAPTER_WORKSHEETS)]);
  const sorted = [...keys]
    .map((k) => {
      const i = k.lastIndexOf("-");
      return { k, category: k.slice(0, i), num: Number(k.slice(i + 1)) };
    })
    .filter((c) => (CATEGORY_SUBJECT[c.category] || {}).label === subjectLabel)
    .sort((a, b) => {
      const order = Object.keys(CATEGORY_SUBJECT);
      return order.indexOf(a.category) - order.indexOf(b.category) || a.num - b.num;
    });
  sorted.forEach(({ k, category, num }) => {
    const title = chapterTitle(category, num);
    if (!title) return;
    const chapter = { category, num, title };
    const head = `${category} CH.${String(num).padStart(2, "0")} ${title}`;
    const subs = CHAPTER_SUBSECTIONS[k];
    if (subs) {
      const walk = (list, path) =>
        list.forEach((sub) => {
          const p = [...path, sub];
          if (sub.subs) walk(sub.subs, p);
          else if (sub.frame && FRAMES[sub.frame])
            out.push({
              key: k + "/" + p.map((x) => x.key).join("/"),
              chapter,
              path: p,
              label: [head, ...p.map((x) => x.label)].join(" › "),
              Frame: FRAMES[sub.frame],
            });
        });
      walk(subs, []);
    } else {
      const direct = CHAPTER_WORKSHEETS[k];
      if (direct && direct !== "has-subs" && FRAMES[direct])
        out.push({ key: k, chapter, direct: true, sub: { label: title, frame: direct }, label: head, Frame: FRAMES[direct] });
    }
  });
  return out;
}
const CHAPTER_QUERY = {}; // 챕터별 마지막 검색어 (챕터 돋보기)
const SUBJECT_QUERY = {}; // 과목별 마지막 검색어 (되돌아왔을 때 유지)

/* ===================================================
   미리보기 시작 위치
   - 최근에 내용을 추가한 화면에서 바로 열리게 함
   - null 로 바꾸면 홈에서 시작
   - 어느 화면에서든 상단 "홈"을 눌러 홈으로 이동 가능
=================================================== */
const START_AT = null;

function resolveStartRoute() {
  try {
    if (!START_AT) return { screen: "home" };
    const [category, numStr] = START_AT.chapter.split("-");
    const num = Number(numStr);

    let title = null;
    if (TAX_CATEGORIES[category]) {
      title = TAX_CATEGORIES[category][num - 1];
    } else if (ECONOMICS_CATEGORIES[category]) {
      const flat = ECONOMICS_CATEGORIES[category].flatMap((p) => p.chapters);
      title = flat[num - 1];
    } else if (FINANCIAL_ACCOUNTING_CATEGORIES[category]) {
      title = FINANCIAL_ACCOUNTING_CATEGORIES[category][num - 1];
    } else if (LAW_CATEGORIES[category]) {
      title = LAW_CATEGORIES[category][num - 1];
    } else if (category === "경영학") {
      title = BUSINESS_PARTS.flatMap((p) => p.chapters)[num - 1];
    } else if (FIN_CATEGORIES[category]) {
      title = FIN_CATEGORIES[category][num - 1];
    } else if (AUDIT_CATEGORIES[category]) {
      title = AUDIT_CATEGORIES[category][num - 1];
    }
    if (!title) return { screen: "home" };
    const chapter = { category, num, title };

    let list = CHAPTER_SUBSECTIONS[START_AT.chapter];
    const path = [];
    for (const key of START_AT.subKeys) {
      const found = list && list.find((s) => s.key === key);
      if (!found) return { screen: "home" };
      path.push(found);
      list = found.subs;
    }
    const last = path[path.length - 1];
    // 소분류를 지정하지 않으면 해당 챕터의 소분류 목록 화면으로
    if (!last) {
      const subs = CHAPTER_SUBSECTIONS[START_AT.chapter];
      if (subs) return { screen: "subs", chapter, path: [], subsections: subs };
      const direct = CHAPTER_WORKSHEETS[START_AT.chapter];
      if (direct && direct !== "has-subs") {
        return { screen: "frame", chapter, sub: { label: chapter.title, frame: direct }, direct: true };
      }
      return { screen: "home" };
    }
    if (last.subs) return { screen: "subs", chapter, path, subsections: last.subs };
    if (last.frame) return { screen: "frame", chapter, sub: last, path };
    return { screen: "home" };
  } catch (e) {
    return { screen: "home" };
  }
}

/* ===================================================
   라우팅
=================================================== */
function CpaExamAppRouter({ route, setRoute }) {
  const goHome = () => setRoute({ screen: "home" });

  // 과목 전체에서 찾기 : 과목 첫 화면(챕터 목록)에 · 챕터 안에서는 돋보기(이 챕터에서 찾기)
  const subjectSearch = (label) => (
    <ChapterSearch
      key={label}
      entries={subjectEntries(label)}
      accent={SUBJECT_COLOR[label]}
      initialQuery={SUBJECT_QUERY[label] || ""}
      onQueryChange={(v) => (SUBJECT_QUERY[label] = v)}
      onOpen={(e, q, i) =>
        e.direct
          ? setRoute({ screen: "frame", chapter: e.chapter, sub: e.sub, direct: true, find: q, findIndex: i })
          : setRoute({ screen: "frame", chapter: e.chapter, sub: e.path[e.path.length - 1], path: e.path, find: q, findIndex: i })
      }
    />
  );
  const goTax = () => setRoute({ screen: "tax" });

  // path: 현재까지 거쳐온 소분류 배열 (마지막 항목이 현재 위치)
  const crumbTo = (ch, path = []) => {
    const subj = CATEGORY_SUBJECT[ch.category] || { label: "세무회계", screen: "tax" };
    const items = [
      { label: "홈", onClick: goHome },
      { label: subj.label, onClick: () => setRoute({ screen: subj.screen }) },
      {
        label: ch.title,
        onClick: () =>
          setRoute({
            screen: "subs",
            chapter: ch,
            path: [],
            subsections: CHAPTER_SUBSECTIONS[`${ch.category}-${ch.num}`],
          }),
      },
    ];
    path.forEach((sub, i) => {
      const isLast = i === path.length - 1;
      items.push(
        isLast
          ? { label: sub.label }
          : {
              label: sub.label,
              onClick: () =>
                setRoute({
                  screen: "subs",
                  chapter: ch,
                  path: path.slice(0, i + 1),
                  subsections: sub.subs,
                }),
            }
      );
    });
    return items;
  };

  if (route.screen === "home") {
    return (
      <SubjectScreen
        top={<StudyTimetable />}
        onSelect={(s) => {
          if (s.name === "세무회계") setRoute({ screen: "tax" });
          else if (s.name === "재무회계") setRoute({ screen: "financial" });
          else if (s.name === "경제학") setRoute({ screen: "economics" });
          else if (s.name === "경영학") setRoute({ screen: "business" });
          else if (s.name === "상법") setRoute({ screen: "law" });
          else if (s.name === "재무관리") setRoute({ screen: "finance" });
          else if (s.name === "외부감사법") setRoute({ screen: "audit" });
          else if (s.name === "공인회계사법") setRoute({ screen: "cpalaw" });
          else setRoute({ screen: "soon-subject", subject: s });
        }}
      />
    );
  }

  if (route.screen === "business") {
    return (
      <BusinessChapterScreen
        search={subjectSearch("경영학")}
        onHome={goHome}
        onOpen={(ch) => {
          const key = `${ch.category}-${ch.num}`;
          const subs = CHAPTER_SUBSECTIONS[key];
          if (subs) {
            setRoute({ screen: "subs", chapter: ch, path: [], subsections: subs });
            return;
          }
          const direct = CHAPTER_WORKSHEETS[key];
          if (direct && direct !== "has-subs") {
            setRoute({ screen: "frame", chapter: ch, sub: { label: ch.title, frame: direct }, direct: true });
            return;
          }
          setRoute({
            screen: "soon-chapter",
            chapter: ch,
            backScreen: "business",
            backLabel: "경영학",
          });
        }}
      />
    );
  }

  if (route.screen === "economics") {
    return (
      <EconomicsChapterScreen
        quiz={TAX_QUIZ}
        QuizButton={QuizButton}
        onQuiz={(ch) => setRoute({ screen: "quiz", chapter: ch })}
        search={subjectSearch("경제학")}
        onHome={goHome}
        onOpen={(ch) => {
          const key = `${ch.category}-${ch.num}`;
          const subs = CHAPTER_SUBSECTIONS[key];
          if (subs) {
            setRoute({ screen: "subs", chapter: ch, path: [], subsections: subs });
            return;
          }
          const direct = CHAPTER_WORKSHEETS[key];
          if (direct && direct !== "has-subs") {
            setRoute({ screen: "frame", chapter: ch, sub: { label: ch.title, frame: direct }, direct: true });
            return;
          }
          setRoute({
            screen: "soon-chapter",
            chapter: ch,
            backScreen: "economics",
            backLabel: "경제학",
          });
        }}
      />
    );
  }

  if (route.screen === "audit" || route.screen === "cpalaw") {
    const law = route.screen === "audit" ? "외감법" : "공회법";
    const label = route.screen === "audit" ? "외부감사법" : "공인회계사법";
    return (
      <AuditChapterScreen
        key={law}
        law={law}
        search={subjectSearch(label)}
        quiz={TAX_QUIZ}
        QuizButton={QuizButton}
        onQuiz={(ch) => setRoute({ screen: "quiz", chapter: ch })}
        onHome={goHome}
        onOpen={(ch) => {
          const direct = CHAPTER_WORKSHEETS[`${ch.category}-${ch.num}`];
          if (direct) setRoute({ screen: "frame", chapter: ch, sub: { label: ch.title, frame: direct }, direct: true });
          else setRoute({ screen: "soon-chapter", chapter: ch, backScreen: route.screen, backLabel: label });
        }}
      />
    );
  }

  if (route.screen === "law") {
    return (
      <LawChapterScreen
        search={subjectSearch("상법")}
        quiz={TAX_QUIZ}
        QuizButton={QuizButton}
        onQuiz={(ch) => setRoute({ screen: "quiz", chapter: ch })}
        onHome={goHome}
        onOpen={(ch) => {
          const key = `${ch.category}-${ch.num}`;
          const subs = CHAPTER_SUBSECTIONS[key];
          if (subs) {
            setRoute({ screen: "subs", chapter: ch, path: [], subsections: subs });
            return;
          }
          const direct = CHAPTER_WORKSHEETS[key];
          if (direct && direct !== "has-subs") {
            setRoute({ screen: "frame", chapter: ch, sub: { label: ch.title, frame: direct }, direct: true });
            return;
          }
          setRoute({ screen: "soon-chapter", chapter: ch, backScreen: "law", backLabel: "상법" });
        }}
      />
    );
  }

  if (route.screen === "finance") {
    return (
      <FinanceChapterScreen
        quiz={TAX_QUIZ}
        QuizButton={QuizButton}
        onQuiz={(ch) => setRoute({ screen: "quiz", chapter: ch })}
        search={subjectSearch("재무관리")}
        onHome={goHome}
        onOpen={(ch) => {
          const key = `${ch.category}-${ch.num}`;
          const subs = CHAPTER_SUBSECTIONS[key];
          if (subs) {
            setRoute({ screen: "subs", chapter: ch, path: [], subsections: subs });
            return;
          }
          const direct = CHAPTER_WORKSHEETS[key];
          if (direct && direct !== "has-subs") {
            setRoute({ screen: "frame", chapter: ch, sub: { label: ch.title, frame: direct }, direct: true });
            return;
          }
          setRoute({ screen: "soon-chapter", chapter: ch, backScreen: "finance", backLabel: "재무관리" });
        }}
      />
    );
  }

  if (route.screen === "soon-subject") {
    return (
      <ComingSoonScreen
        crumbItems={[{ label: "홈", onClick: goHome }, { label: route.subject.name }]}
        title={route.subject.name}
      />
    );
  }

  if (route.screen === "financial") {
    return (
      <FinancialChapterScreen
        quiz={TAX_QUIZ}
        QuizButton={QuizButton}
        onQuiz={(ch) => setRoute({ screen: "quiz", chapter: ch })}
        search={subjectSearch("재무회계")}
        onHome={goHome}
        onOpen={(ch) => {
          const key = `${ch.category}-${ch.num}`;
          const subs = CHAPTER_SUBSECTIONS[key];
          if (subs) {
            setRoute({ screen: "subs", chapter: ch, path: [], subsections: subs });
            return;
          }
          const direct = CHAPTER_WORKSHEETS[key];
          if (direct && direct !== "has-subs") {
            setRoute({ screen: "frame", chapter: ch, sub: { label: ch.title, frame: direct }, direct: true });
            return;
          }
          setRoute({
            screen: "soon-chapter",
            chapter: ch,
            backScreen: "financial",
            backLabel: "재무회계",
          });
        }}
      />
    );
  }

  if (route.screen === "tax") {
    return (
      <TaxChapterScreen
        search={subjectSearch("세무회계")}
        onHome={goHome}
        quiz={TAX_QUIZ}
        QuizButton={QuizButton}
        onQuiz={(ch) => setRoute({ screen: "quiz", chapter: ch })}
        onOpen={(ch) => {
          const key = `${ch.category}-${ch.num}`;
          const subs = CHAPTER_SUBSECTIONS[key];
          if (subs) {
            setRoute({ screen: "subs", chapter: ch, path: [], subsections: subs });
            return;
          }
          const direct = CHAPTER_WORKSHEETS[key];
          if (direct && direct !== "has-subs") {
            setRoute({ screen: "frame", chapter: ch, sub: { label: ch.title, frame: direct }, direct: true });
            return;
          }
          setRoute({ screen: "soon-chapter", chapter: ch, backScreen: "tax", backLabel: "세무회계" });
        }}
      />
    );
  }

  if (route.screen === "quiz") {
    const ch = route.chapter;
    const key = `${ch.category}-${ch.num}`;
    const subj = CATEGORY_SUBJECT[ch.category] || { label: "세무회계", screen: "tax" };
    const data = { ...TAX_QUIZ }[key];
    if (!data) return <ComingSoonScreen crumbItems={[{ label: "홈", onClick: goHome }]} title="퀴즈 준비 중" />;
    return (
      <QuizScreen
        key={key}
        crumbItems={[
          { label: "홈", onClick: goHome },
          { label: subj.label, onClick: () => setRoute({ screen: subj.screen }) },
          { label: `${ch.title} 퀴즈` },
        ]}
        eyebrow={`${ch.category} · CH.${String(ch.num).padStart(2, "0")} 퀴즈`}
        title={ch.title}
        data={data}
        storageKey={`quiz-${key}-v1`}
        accent={SUBJECT_COLOR[subj.label]}
      />
    );
  }

  if (route.screen === "soon-chapter") {
    const ch = route.chapter;
    return (
      <ComingSoonScreen
        crumbItems={[
          { label: "홈", onClick: goHome },
          { label: route.backLabel, onClick: () => setRoute({ screen: route.backScreen }) },
          { label: ch.title },
        ]}
        title={`${ch.category} CH.${String(ch.num).padStart(2, "0")} ${ch.title}`}
      />
    );
  }

  if (route.screen === "subs") {
    const ch = route.chapter;
    const path = route.path || [];
    const current = path.length ? path[path.length - 1] : null;
    const subjLabel = (CATEGORY_SUBJECT[ch.category] || {}).label;
    const chKey = `${ch.category}-${ch.num}`;
    return (
      <SubsectionScreen
        accent={SUBJECT_COLOR[subjLabel] || SUBJECT_COLOR["세무회계"]}
        find={
          subjLabel ? (
            <ChapterFindButton
              key={chKey}
              entries={subjectEntries(subjLabel).filter((e) => e.chapter.category === ch.category && e.chapter.num === ch.num)}
              accent={SUBJECT_COLOR[subjLabel]}
              initialQuery={CHAPTER_QUERY[chKey] || ""}
              onQueryChange={(v) => (CHAPTER_QUERY[chKey] = v)}
              onOpen={(e, q, i) =>
                setRoute({ screen: "frame", chapter: e.chapter, sub: e.path[e.path.length - 1], path: e.path, find: q, findIndex: i })
              }
            />
          ) : null
        }
        intro={current ? (current.intro ? SUBS_INTRO[current.intro] : null) : SUBS_INTRO[`${ch.category}-${ch.num}`] || null}
        crumbItems={crumbTo(ch, path)}
        eyebrow={
          current ? `${ch.category} · CH.${String(ch.num).padStart(2, "0")} ${ch.title}` : `${ch.category} · CH.${String(ch.num).padStart(2, "0")}`
        }
        title={current ? current.label : ch.title}
        subsections={route.subsections}
        onSelect={(sub) => {
          const nextPath = [...path, sub];
          if (sub.subs) setRoute({ screen: "subs", chapter: ch, path: nextPath, subsections: sub.subs });
          else if (sub.frame) setRoute({ screen: "frame", chapter: ch, sub, path: nextPath });
          else setRoute({ screen: "soon-sub", chapter: ch, sub, path: nextPath });
        }}
      />
    );
  }

  if (route.screen === "soon-sub") {
    return (
      <ComingSoonScreen
        crumbItems={crumbTo(route.chapter, route.path || [route.sub])}
        title={route.sub.label}
      />
    );
  }

  if (route.screen === "frame") {
    const { chapter: ch, sub, direct } = route;
    const crumbs = direct
      ? (() => {
          const subj = CATEGORY_SUBJECT[ch.category] || { label: "세무회계", screen: "tax" };
          return [
            { label: "홈", onClick: goHome },
            { label: subj.label, onClick: () => setRoute({ screen: subj.screen }) },
            { label: ch.title },
          ];
        })()
      : crumbTo(ch, route.path || [sub]);

    const Frame = FRAMES[sub.frame];
    if (Frame)
      return (
        <FindScope
          key={`${sub.frame}|${route.find || ""}|${route.findIndex || 0}`}
          initialQuery={route.find || ""}
          initialIndex={route.findIndex || 0}
          accent={SUBJECT_COLOR[(CATEGORY_SUBJECT[ch.category] || {}).label]}
        >
          <Frame crumbItems={crumbs} />
        </FindScope>
      );

    // 메뉴에는 있지만 아직 내용을 만들지 않은 화면
    return <ComingSoonScreen crumbItems={crumbs} title={sub.label} />;
  }

  return null;
}

export default function CpaExamApp() {
  const [route, setRoute] = useState(resolveStartRoute);
  return <CpaExamAppRouter route={route} setRoute={setRoute} />;
}
