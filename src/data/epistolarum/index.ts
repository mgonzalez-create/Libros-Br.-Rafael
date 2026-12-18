import { EPISTOLARUM_FRONT_MATTER } from './frontMatter';
import epistolaeJson from './epistolaeData.json';
import { EpistolaCategory, EpistolaEntry, EpistolarumBook } from './types';

export const EPISTOLARUM_BOOK: EpistolarumBook = {
  frontMatter: EPISTOLARUM_FRONT_MATTER,
  epistolae: epistolaeJson as EpistolaEntry[],
};

export const EPISTOLA_CATEGORY_LABELS: Record<EpistolaCategory | 'all', string> = {
  all: 'Omnes (I–CXLV)',
  pontifices: 'Summi Pontifices (I–IV)',
  'archiepiscopi-episcopi': 'Archiepiscopi & Episcopi',
  'imperatores-principes': 'Imperatores & Principes',
  'abbates-abbatissae': 'Abbates & Abbatissæ',
  'clerus-monastici': 'Clerus & Monastici',
};

export * from './types';
