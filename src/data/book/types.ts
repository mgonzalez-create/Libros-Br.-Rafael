export interface TableData {
  caption?: string;
  headers: string[];
  rows: string[][];
  colWidths?: number[]; // relative weights for PDF layout
  compact?: boolean;
}

export interface TextBlock {
  type: 'paragraph' | 'heading' | 'subheading' | 'note' | 'quote' | 'list' | 'table' | 'divider' | 'verse';
  text?: string;
  items?: string[];
  table?: TableData;
}

export interface FrontMatterPage {
  id: string;
  title: string;
  romanPage?: string;
  blocks: TextBlock[];
}

export interface LessonPhrase {
  num: string;
  latin: string;
  pronunciation?: string;
  english: string;
  inlineNote?: string;
}

export interface LessonNote {
  id: string; // e.g. "(1)" or "N.B."
  text: string;
  table?: TableData;
}

export interface ExerciseItem {
  num: string;
  latin: string;
  english: string;
}

export interface SongBlock {
  latinTitle: string;
  englishTitle: string;
  latinHeading: string;
  englishHeading: string;
  stanzas: {
    num?: string;
    latinLines: string[];
    englishLines: string[];
  }[];
  sourceNote?: string;
  englishSourceNote?: string;
  extraNotes?: string[];
}

export interface StandardLesson {
  kind: 'standard';
  number: number;
  sequentialLayout?: boolean; // Lessons 1-3 use interleaved L/E phrase-by-phrase layout
  latinNumeralTitle: string; // e.g. "Lectio prima (1)"
  runningHeaderLeft: string; // e.g. "1 — unus (ounouss); f., una (ouna); n., unum (ounoumm)"
  runningHeaderRight: string; // e.g. "LECTIO PRIMA (1ᵃ)"
  pageRange: string; // e.g. "1–3"
  latinHeading: string;
  englishHeading: string; // ALL CAPS per Rule 3
  latinAttribution?: string;
  englishAttribution?: string;
  illustrationCaption?: string; // Preserved in Latin per Rule 1
  phrases: LessonPhrase[];
  pronuntiatio?: string;
  latinPreNotes?: TextBlock[];
  latinPostNotes?: TextBlock[];
  notes: LessonNote[];
  song?: SongBlock;
  proverbs?: {
    latinTitle: string;
    englishTitle: string;
    items: { num: string; latin: string; english: string }[];
  };
  curiosity?: {
    latinTitle: string;
    englishTitle: string;
    latinText: string;
    englishText: string;
    commentary?: string;
  };
  exercise?: {
    intro?: string;
    items: ExerciseItem[];
    latinFootnote?: string;
    postNotes?: string[];
    secondTitle?: string;
    secondItems?: ExerciseItem[];
    secondPostNotes?: string[];
  };
  latinClosingNote?: string;
  closingRemarks?: string[];
  secondWavePrompt?: string;
}

export interface ReviewSection {
  title?: string;
  blocks: TextBlock[];
}

export interface ReviewLesson {
  kind: 'review';
  number: number; // 7, 14, 21, 28, ... 98
  latinNumeralTitle: string;
  runningHeaderLeft: string;
  runningHeaderRight: string;
  pageRange: string;
  heading: string; // "Revision and Notes" or "Revisio et annotationes"
  subtitle?: string;
  illustrationCaption?: string;
  sections: ReviewSection[];
  secondWavePrompt?: string;
}

export type Lesson = StandardLesson | ReviewLesson;

export interface AppendixSection {
  id: string;
  numeral: string; // e.g. "§ 1", "§ 21"
  title: string;
  part?: string;
  subpart?: string;
  blocks: TextBlock[];
}

export interface BookData {
  frontMatter: FrontMatterPage[];
  lessons: Lesson[];
  appendix: AppendixSection[];
  bibliography: {
    title: string;
    intro: string;
    categories: {
      heading: string;
      note?: string;
      entries: string[];
    }[];
    colophon: string[];
  };
}
