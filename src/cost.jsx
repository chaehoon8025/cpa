import React from "react";
import {
  SUBJECT_COLOR,
  CHAPTER_WORKSHEETS,
  pageWrap,
  inner,
  divider,
  mono,
  serif,
  Breadcrumb,
  K,
  VK,
  Mn,
  FrameBox,
  ContentBox,
  NotesSection,
  FrameHeader,
} from "./common.jsx";

/* ===================================================
   원가관리회계 - 대분류 / 챕터 구조
   TODO: 실제 교재 목차에 맞게 채울 것
   형식 예)
   export const COST_CATEGORIES = {
     "원가관리회계": ["CH.01 제목", "CH.02 제목"],
   };
=================================================== */
export const COST_CATEGORIES = {};

/* ===================================================
   원가관리회계 소분류 구조
   형식 예)
   "원가관리회계-1": [
     { key: "소분류키", label: "화면에 보일 이름", frame: "cost-xxx" },
   ]
=================================================== */
export const COST_SUBSECTIONS = {};

/* 소분류 목록 화면 상단에 붙는 안내 */
export const COST_SUBS_INTRO = {};

/* ===================================================
   frame 키 → 컴포넌트
   내용 컴포넌트를 만든 뒤 여기에 등록하면 바로 열린다
   예) "cost-xxx": CostXxxContent,
=================================================== */
export const COST_FRAMES = {};
