import { PDF_META, STANDARD_PDF_META } from './book/pdfMeta';
import { EPISTOLARUM_PDF_META } from './epistolarum/pdfMeta';

export type BuiltInFolderId = 'assimil-latin' | 'epistolarum-liber';

export interface LibraryFolder {
  id: string;
  name: string;
  subtitle: string;
  author: string;
  language: string;
  editionNote: string;
  statsLine: string;
  primaryPdf?: {
    label: string;
    url: string;
    filename: string;
    metaLine: string;
  };
  secondaryPdf?: {
    label: string;
    url: string;
    filename: string;
    metaLine: string;
  };
  builtIn?: BuiltInFolderId;
  createdAt?: string;
}

export const BUILT_IN_FOLDERS: LibraryFolder[] = [
  {
    id: 'assimil-latin',
    name: 'Assimil: Latin Without Toil',
    subtitle: 'Complete English Edition · Bilingual Method & Grammar',
    author: 'C. Desessard (1966)',
    language: 'Latin – English',
    editionNote:
      'All 101 lessons, exercises, songs, proverbs, and grammatical appendix §§ 1–80 translated directly from Latin with macrons, breves, and tonic bolding preserved.',
    statsLine: `101 lessons · §§ 1–80 · Kindle ${PDF_META.pageCount} pp. · A4 ${STANDARD_PDF_META.pageCount} pp.`,
    primaryPdf: {
      label: 'Kindle 6" PDF',
      url: PDF_META.downloadUrl,
      filename: PDF_META.filename,
      metaLine: `${PDF_META.pageCount} pp. · ${PDF_META.fileSizeMB} MB`,
    },
    secondaryPdf: {
      label: 'Standard A4 PDF',
      url: STANDARD_PDF_META.downloadUrl,
      filename: STANDARD_PDF_META.filename,
      metaLine: `${STANDARD_PDF_META.pageCount} pp. · ${STANDARD_PDF_META.fileSizeMB} MB`,
    },
    builtIn: 'assimil-latin',
  },
  {
    id: 'epistolarum-liber',
    name: 'Epistolarum liber',
    subtitle: 'Sanctæ Hildegardis Abbatissæ · Readable Single-Column Edition',
    author: 'S. Hildegardis (PL CXCVII)',
    language: 'Latin (Original Unchanged)',
    editionNote:
      'Letters I–CXLV, Monitum in Epistolas Sequentes, and editorial footnotes (13)–(27) re-typeset from two-column scan into natural single-column prose without altering a single word of the Latin.',
    statsLine: `145 epistolæ · 134 responsa · A4 ${EPISTOLARUM_PDF_META.pageCount} pp.`,
    primaryPdf: {
      label: 'Readable A4 PDF',
      url: EPISTOLARUM_PDF_META.downloadUrl,
      filename: EPISTOLARUM_PDF_META.filename,
      metaLine: `${EPISTOLARUM_PDF_META.pageCount} pp. · ${EPISTOLARUM_PDF_META.fileSizeMB} MB`,
    },
    builtIn: 'epistolarum-liber',
  },
];

export const CUSTOM_FOLDERS_STORAGE_KEY = 'latin_library_custom_folders_v1';

export function loadCustomFolders(): LibraryFolder[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_FOLDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (f): f is LibraryFolder =>
        f && typeof f.id === 'string' && typeof f.name === 'string' && !f.builtIn
    );
  } catch {
    return [];
  }
}

export function saveCustomFolders(folders: LibraryFolder[]): void {
  try {
    window.localStorage.setItem(CUSTOM_FOLDERS_STORAGE_KEY, JSON.stringify(folders));
  } catch {
    // Ignore storage quota errors
  }
}
