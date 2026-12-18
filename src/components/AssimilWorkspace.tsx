import React, { useMemo, useState } from 'react';
import { BookOpen, Tablet, Library, ArrowRight, Usb } from 'lucide-react';
import { BOOK_DATA } from '../data/book/index';
import { PDF_META, STANDARD_PDF_META } from '../data/book/pdfMeta';
import { BilingualReader, ReaderSelection } from './BilingualReader';
import { KindlePreviewer } from './KindlePreviewer';
import { GrammarAndIndex } from './GrammarAndIndex';
import { PdfDownloadButton } from './PdfDownloadButton';

type ActiveTab = 'overview' | 'kindle' | 'reader' | 'grammar';

export const AssimilWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [readerSelection, setReaderSelection] = useState<ReaderSelection>({
    type: 'lesson',
    number: 1,
  });

  const editionStats = useMemo(() => {
    const standardCount = BOOK_DATA.lessons.filter((l) => l.kind === 'standard').length;
    const reviewCount = BOOK_DATA.lessons.filter((l) => l.kind === 'review').length;
    const phraseCount = BOOK_DATA.lessons.reduce((acc, l) => {
      if (l.kind === 'standard') {
        return acc + l.phrases.length + (l.exercise?.items.length || 0);
      }
      return acc;
    }, 0);
    return {
      totalLessons: BOOK_DATA.lessons.length,
      standardCount,
      reviewCount,
      appendixCount: BOOK_DATA.appendix.length,
      phraseCount,
    };
  }, []);

  const openLessonInReader = (lessonNum: number) => {
    setReaderSelection({ type: 'lesson', number: lessonNum });
    setActiveTab('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFrontMatterInReader = (id: string) => {
    setReaderSelection({ type: 'front', id });
    setActiveTab('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation bar for Assimil: Latin Without Toil */}
      <div className="border-b border-[#D6D0C6] flex flex-wrap items-center justify-between gap-3 pb-0">
        <nav className="flex items-center gap-1 overflow-x-auto">
          {(
            [
              { id: 'overview', label: 'Overview', icon: Library },
              { id: 'kindle', label: '6" Kindle Edition', icon: Tablet },
              { id: 'reader', label: 'Bilingual Reader', icon: BookOpen },
              { id: 'grammar', label: 'Grammar & Index', icon: Library },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2.5 text-sm transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  active
                    ? 'border-[#1E3A8A] text-[#1E3A8A] font-semibold'
                    : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 pb-2 sm:pb-1.5">
          <PdfDownloadButton
            url={STANDARD_PDF_META.downloadUrl}
            filename={STANDARD_PDF_META.filename}
            label="Standard A4 PDF"
            compactLabel="A4 PDF"
            title="Download Standard A4 PDF (210 × 297 mm)"
            variant="secondary"
            icon="file"
            className="px-3 py-1.5 text-xs"
          />
          <PdfDownloadButton
            url={PDF_META.downloadUrl}
            filename={PDF_META.filename}
            label='Kindle 6" PDF'
            compactLabel="Kindle"
            title="Download 6-Inch Kindle E-Ink PDF (90 × 122 mm)"
            variant="primary"
            icon="download"
            className="px-3 py-1.5 text-xs"
          />
        </div>
      </div>

      {/* Main Assimil Views */}
      {activeTab === 'overview' && (
        <div className="space-y-10">
          {/* Editorial Bookplate Hero */}
          <section className="border border-[#D6D0C6] bg-[#EBE6DF]/45 p-7 sm:p-11 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8 space-y-6">
                <div className="font-index text-xs uppercase tracking-[0.16em] text-[#78350F] font-medium">
                  C. Desessard · Original 1966 Method · Complete English Adaptation
                </div>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1917] leading-[1.08] tracking-tight">
                  Assimil: Latin Without Toil
                </h1>
                <p className="text-lg sm:text-xl text-[#44403C] leading-relaxed max-w-2xl">
                  An unabridged English edition of <em>Le Latin Sans Peine</em>—translating all 101 lessons,
                  exercises, songs, proverbs, and §§ 1–80 directly from the original Latin while preserving 100%
                  of the Latin text, macrons, breves, and tonic stress markings intact.
                </p>

                <div className="flex flex-wrap items-start gap-3 pt-2">
                  <PdfDownloadButton
                    url={PDF_META.downloadUrl}
                    filename={PDF_META.filename}
                    label={`6" Kindle PDF (${PDF_META.pageCount.toLocaleString()} pp. · ${PDF_META.fileSizeMB} MB)`}
                    variant="primary"
                    icon="download"
                    className="px-5 py-3.5 text-sm"
                    showFallbackOnDone
                  />
                  <PdfDownloadButton
                    url={STANDARD_PDF_META.downloadUrl}
                    filename={STANDARD_PDF_META.filename}
                    label={`Standard A4 PDF (${STANDARD_PDF_META.pageCount.toLocaleString()} pp. · ${STANDARD_PDF_META.fileSizeMB} MB)`}
                    variant="secondary"
                    icon="file"
                    className="px-5 py-3.5 text-sm"
                    showFallbackOnDone
                  />
                  <button
                    type="button"
                    onClick={() => setActiveTab('kindle')}
                    className="inline-flex items-center gap-2 border border-[#D6D0C6] bg-[#FBF9F5] text-[#44403C] px-4 py-3.5 text-sm font-medium hover:border-[#1C1917] hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Tablet className="w-4 h-4" />
                    <span>Preview 6" E-Ink</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openLessonInReader(1)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] px-2 py-3.5 hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Open Bilingual Reader</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Archival Colophon Folio Card */}
              <div className="lg:col-span-4 border border-[#D6D0C6] bg-[#FBF9F5] p-6 space-y-4">
                <div className="border-b border-[#D6D0C6] pb-3 flex items-center justify-between">
                  <span className="font-index text-[11px] uppercase tracking-[0.14em] text-[#78350F] font-semibold">
                    Downloadable PDF Editions
                  </span>
                  <span className="font-index text-xs text-[#57534E]">UTF-8 Serif</span>
                </div>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-2 border-b border-[#D6D0C6]/60 pb-1.5">
                    <dt className="text-[#57534E]">Kindle 6" Viewport</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      90 × 122 mm · {PDF_META.pageCount} pp.
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#D6D0C6]/60 pb-1.5">
                    <dt className="text-[#57534E]">Standard A4 Folio</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      210 × 297 mm · {STANDARD_PDF_META.pageCount} pp.
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#D6D0C6]/60 pb-1.5">
                    <dt className="text-[#57534E]">Embedded Typeface</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      Liberation Serif
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#D6D0C6]/60 pb-1.5">
                    <dt className="text-[#57534E]">Unicode Diacritics</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      ā ē ī ō ū · ă ĕ ĭ ŏ ŭ
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#57534E]">File Sizes</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      {PDF_META.fileSizeMB} MB · {STANDARD_PDF_META.fileSizeMB} MB
                    </dd>
                  </div>
                </dl>
                <div className="pt-2 border-t border-[#D6D0C6] flex items-start gap-2 text-xs text-[#57534E] leading-relaxed">
                  <Usb className="w-4 h-4 text-[#78350F] shrink-0 mt-0.5" />
                  <span>
                    Transfer the 6" Kindle PDF via USB into{' '}
                    <code className="font-index bg-[#EBE6DF] px-1">documents/</code>, or open the Standard A4
                    bilingual edition on desktop/print.
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Edition Metrics Grid */}
          <section className="grid grid-cols-2 lg:grid-cols-4 border border-[#D6D0C6] divide-y lg:divide-y-0 lg:divide-x divide-[#D6D0C6] bg-[#FBF9F5]">
            <div className="p-6 space-y-1">
              <div className="font-index text-xs uppercase tracking-wider text-[#57534E]">
                Complete Lessons
              </div>
              <div className="font-display text-4xl font-semibold text-[#1C1917]">
                {editionStats.totalLessons}
              </div>
              <div className="text-xs text-[#57534E]">
                {editionStats.standardCount} standard · {editionStats.reviewCount} weekly reviews
              </div>
            </div>
            <div className="p-6 space-y-1">
              <div className="font-index text-xs uppercase tracking-wider text-[#57534E]">
                Bilingual Sentences
              </div>
              <div className="font-display text-4xl font-semibold text-[#1C1917]">
                {editionStats.phraseCount.toLocaleString()}
              </div>
              <div className="text-xs text-[#57534E]">
                1-to-1 dialogues & exercises
              </div>
            </div>
            <div className="p-6 space-y-1">
              <div className="font-index text-xs uppercase tracking-wider text-[#57534E]">
                Grammar Appendix
              </div>
              <div className="font-display text-4xl font-semibold text-[#1C1917]">
                §§ 1–80
              </div>
              <div className="text-xs text-[#57534E]">
                {editionStats.appendixCount} structured sections & paradigms
              </div>
            </div>
            <div className="p-6 space-y-1">
              <div className="font-index text-xs uppercase tracking-wider text-[#57534E]">
                Kindle Folio
              </div>
              <div className="font-display text-4xl font-semibold text-[#1E3A8A]">
                {PDF_META.pageCount}
              </div>
              <div className="text-xs text-[#57534E]">
                6" E-Ink PDF pages with bookmarks
              </div>
            </div>
          </section>

          {/* Three-Column Editorial Architecture */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 space-y-4">
              <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F] font-semibold border-b border-[#D6D0C6] pb-2">
                01 · Editorial Fidelity
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                Direct Latin-to-English Assimil Symbols
              </h2>
              <p className="text-[15px] leading-relaxed text-[#44403C]">
                Every sentence, exercise, and song is translated directly from the Latin original into idiomatic
                English—never relayed blindly through French:
              </p>
              <ul className="space-y-2 text-sm text-[#1C1917]">
                <li className="border-t border-[#D6D0C6]/70 pt-2">
                  <strong className="font-index text-xs text-[#1E3A8A]">[...]</strong> — English words absent in
                  Latin (<span className="italic">[the]</span>, <span className="italic">[a]</span>, implied{' '}
                  <span className="italic">[I]</span> or <span className="italic">[is]</span>).
                </li>
                <li className="border-t border-[#D6D0C6]/70 pt-2">
                  <strong className="font-index text-xs text-[#1E3A8A]">(...)</strong> — Literal word-for-word
                  glosses mirroring Latin cases & order (<em>in_Latin speak-you?</em>).
                </li>
                <li className="border-t border-[#D6D0C6]/70 pt-2">
                  <strong className="font-index text-xs text-[#1E3A8A]">_</strong> — Underscores joining English
                  words rendering one inflected Latin word (<em>we_are_going</em>).
                </li>
              </ul>
            </div>

            <div className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 space-y-4">
              <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F] font-semibold border-b border-[#D6D0C6] pb-2">
                02 · Complete Course Index
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                Jump Directly Into the Text
              </h2>
              <div className="divide-y divide-[#D6D0C6]/80 text-sm">
                <button
                  type="button"
                  onClick={() => openFrontMatterInReader('introduction')}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Introduction & Alphabet Guide</span>
                  <span className="font-index text-xs text-[#78716C]">pp. V–XIV</span>
                </button>
                <button
                  type="button"
                  onClick={() => openLessonInReader(1)}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Lesson 1 · Latine loqueris?</span>
                  <span className="font-index text-xs text-[#78716C]">First Wave</span>
                </button>
                <button
                  type="button"
                  onClick={() => openLessonInReader(50)}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Lesson 50 · Second Wave Begins</span>
                  <span className="font-index text-xs text-[#78716C]">Active Phase</span>
                </button>
                <button
                  type="button"
                  onClick={() => openLessonInReader(71)}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Lesson 71 · Natural Unbolded Text</span>
                  <span className="font-index text-xs text-[#78716C]">Unmarked Stress</span>
                </button>
                <button
                  type="button"
                  onClick={() => openLessonInReader(86)}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Lesson 86 · Classical u/v Orthography</span>
                  <span className="font-index text-xs text-[#78716C]">Pliny & Authors</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('grammar');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Grammatical Appendix & Bibliography</span>
                  <span className="font-index text-xs text-[#78716C]">§§ 1–80</span>
                </button>
              </div>
            </div>

            <div className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F] font-semibold border-b border-[#D6D0C6] pb-2">
                  03 · Kindle Hardware Readiness
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                  Engineered for 6" E-Ink Screens
                </h2>
                <p className="text-[15px] leading-relaxed text-[#44403C]">
                  Standard A4/Letter PDFs become illegible on 6-inch E-Ink screens. This edition is generated
                  natively at <strong>90 × 122 mm</strong> with atomic word-wrapping so intra-word tonic bolding
                  (<em>M<b>a</b>rcus</em>, <em>l<b>o</b>quor</em>) never splits mid-word, and wide multi-column
                  paradigms (§ 11 Numerals, § 41 Irregular Verbs) re-flow into stacked E-Ink cards.
                </p>
              </div>
              <div className="pt-2 space-y-2">
                <PdfDownloadButton
                  url={PDF_META.downloadUrl}
                  filename={PDF_META.filename}
                  label='Download 6" Kindle PDF'
                  variant="outline"
                  icon="download"
                  className="w-full px-4 py-2.5 text-sm"
                  showFallbackOnDone
                />
                <PdfDownloadButton
                  url={STANDARD_PDF_META.downloadUrl}
                  filename={STANDARD_PDF_META.filename}
                  label="Download Standard A4 PDF"
                  variant="subtle"
                  icon="file"
                  className="w-full px-4 py-2.5 text-sm"
                  showFallbackOnDone
                />
              </div>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'kindle' && (
        <KindlePreviewer onOpenInReader={openLessonInReader} />
      )}

      {activeTab === 'reader' && (
        <BilingualReader
          selection={readerSelection}
          onSelect={setReaderSelection}
        />
      )}

      {activeTab === 'grammar' && <GrammarAndIndex />}
    </div>
  );
};
