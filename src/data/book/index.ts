import { FRONT_MATTER } from './frontMatter';
import { LESSONS_01_14 } from './lessons01_14';
import { LESSONS_15_28 } from './lessons15_28';
import { LESSONS_29_42 } from './lessons29_42';
import { LESSONS_43_56 } from './lessons43_56';
import { LESSONS_57_70 } from './lessons57_70';
import { LESSONS_71_84 } from './lessons71_84';
import { LESSONS_85_95 } from './lessons85_95';
import { LESSONS_96_101 } from './lessons96_101';
import { APPENDIX_SECTIONS, BIBLIOGRAPHY } from './appendix';
import { BookData, Lesson } from './types';

export * from './types';

export const ALL_LESSONS: Lesson[] = [
  ...LESSONS_01_14,
  ...LESSONS_15_28,
  ...LESSONS_29_42,
  ...LESSONS_43_56,
  ...LESSONS_57_70,
  ...LESSONS_71_84,
  ...LESSONS_85_95,
  ...LESSONS_96_101,
];

export const BOOK_DATA: BookData = {
  frontMatter: FRONT_MATTER,
  lessons: ALL_LESSONS,
  appendix: APPENDIX_SECTIONS,
  bibliography: BIBLIOGRAPHY,
};
