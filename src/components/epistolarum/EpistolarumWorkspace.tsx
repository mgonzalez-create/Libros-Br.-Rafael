import React, { useMemo, useState } from 'react';
import { BookOpen, Library, ArrowRight, FileText } from 'lucide-react';
import { EPISTOLARUM_BOOK, EPISTOLA_CATEGORY_LABELS } from '../../data/epistolarum/index';
import { EPISTOLARUM_PDF_META } from '../../data/epistolarum/pdfMeta';
import { EpistolarumReader, EpistolaSelection } from './EpistolarumReader';
import { PdfDownloadButton } from '../PdfDownloadButton';

type EpView = 'overview' | 'reader';

export const EpistolarumWorkspace: React.FC = () => {
  const [view, setView] = useState<EpView>('overview');
  const [selection, setSelection] = useState<EpistolaSelection>({ type: 'epistola', number: 1 });

  const stats = useMemo(() => {
    const responses = EPISTOLARUM_BOOK.epistolae.filter((e) => Boolean(e.response)).length;
    const footnotes = EPISTOLARUM_BOOK.epistolae.reduce(
      (sum, e) => sum + (e.footnotes?.length ?? 0),
      0
    );
    const parsPrima = EPISTOLARUM_BOOK.epistolae.filter((e) => e.part === 'pars-prima').length;
    const parsSecunda = EPISTOLARUM_BOOK.epistolae.filter((e) => e.part === 'pars-secunda').length;
    return {
      total: EPISTOLARUM_BOOK.epistolae.length,
      responses,
      footnotes,
      parsPrima,
      parsSecunda,
    };
  }, []);

  const openSelection = (sel: EpistolaSelection) => {
    setSelection(sel);
    setView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation bar */}
      <div className="border-b border-[#D6D0C6] flex flex-wrap items-center justify-between gap-3">
        <nav className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setView('overview')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              view === 'overview'
                ? 'border-[#1E3A8A] text-[#1E3A8A] font-semibold'
                : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Library className="w-4 h-4" />
            <span>Overview & Index</span>
          </button>
          <button
            type="button"
            onClick={() => setView('reader')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              view === 'reader'
                ? 'border-[#1E3A8A] text-[#1E3A8A] font-semibold'
                : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Readable Latin Edition</span>
          </button>
        </nav>

        <div className="pb-2 sm:pb-1.5">
          <PdfDownloadButton
            url={EPISTOLARUM_PDF_META.downloadUrl}
            filename={EPISTOLARUM_PDF_META.filename}
            label="Download Readable A4 PDF"
            compactLabel="A4 PDF"
            title="Download single-column readable A4 PDF of Epistolarum liber"
            variant="primary"
            icon="download"
            className="px-3.5 py-1.5 text-xs"
          />
        </div>
      </div>

      {view === 'overview' && (
        <div className="space-y-10">
          {/* Bookplate Hero */}
          <section className="border border-[#D6D0C6] bg-[#EBE6DF]/45 p-7 sm:p-11 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8 space-y-5">
                <div className="font-index text-xs uppercase tracking-[0.16em] text-[#78350F] font-medium">
                  Sanctæ Hildegardis Abbatissæ · Patrologia Latina CXCVII · cols. 145–382
                </div>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1C1917] leading-[1.08] tracking-tight">
                  Epistolarum liber
                </h1>
                <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-2xl">
                  Re-typeset from the two-column Patrologia scan into a clean, natural single-column
                  reading format—preserving <strong>100% of the original Latin text verbatim</strong>{' '}
                  (<em>æ</em>, <em>œ</em>, italic <em>argumenta</em>, <em>Monitum in Epistolas Sequentes</em>,
                  and editorial footnotes (13)–(27)) with zero translation or alteration.
                </p>

                <div className="flex flex-wrap items-start gap-3 pt-2">
                  <PdfDownloadButton
                    url={EPISTOLARUM_PDF_META.downloadUrl}
                    filename={EPISTOLARUM_PDF_META.filename}
                    label={`Readable A4 PDF (${EPISTOLARUM_PDF_META.pageCount} pp. · ${EPISTOLARUM_PDF_META.fileSizeMB} MB)`}
                    variant="primary"
                    icon="download"
                    className="px-5 py-3.5 text-sm"
                    showFallbackOnDone
                  />
                  <button
                    type="button"
                    onClick={() => openSelection({ type: 'epistola', number: 1 })}
                    className="inline-flex items-center gap-2 border border-[#1C1917] bg-[#FBF9F5] text-[#1C1917] px-5 py-3.5 text-sm font-semibold hover:bg-[#EBE6DF] transition-colors whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Open Epistola Prima</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 border border-[#D6D0C6] bg-[#FBF9F5] p-6 space-y-4">
                <div className="border-b border-[#D6D0C6] pb-3 flex items-center justify-between">
                  <span className="font-index text-[11px] uppercase tracking-[0.14em] text-[#78350F] font-semibold">
                    Edition Specification
                  </span>
                  <FileText className="w-4 h-4 text-[#78350F]" />
                </div>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-2 border-b border-[#D6D0C6]/60 pb-1.5">
                    <dt className="text-[#57534E]">Format</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      Single-Column A4
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#D6D0C6]/60 pb-1.5">
                    <dt className="text-[#57534E]">Language</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      Original Latin Only
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#D6D0C6]/60 pb-1.5">
                    <dt className="text-[#57534E]">PDF Pages</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      {EPISTOLARUM_PDF_META.pageCount} pp. · Bookmarks
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#D6D0C6]/60 pb-1.5">
                    <dt className="text-[#57534E]">Embedded Font</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      Liberation Serif
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#57534E]">File Size</dt>
                    <dd className="font-index text-xs font-semibold text-[#1C1917]">
                      {EPISTOLARUM_PDF_META.fileSizeMB} MB
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* Corpus Metrics */}
          <section className="grid grid-cols-2 lg:grid-cols-4 border border-[#D6D0C6] divide-y lg:divide-y-0 lg:divide-x divide-[#D6D0C6] bg-[#FBF9F5]">
            <div className="p-6 space-y-1">
              <div className="font-index text-xs uppercase tracking-wider text-[#57534E]">
                Epistolæ
              </div>
              <div className="font-display text-4xl font-semibold text-[#1C1917]">
                {stats.total}
              </div>
              <div className="text-xs text-[#57534E]">
                Pars I ({stats.parsPrima}) · Pars II ({stats.parsSecunda})
              </div>
            </div>
            <div className="p-6 space-y-1">
              <div className="font-index text-xs uppercase tracking-wider text-[#57534E]">
                Responsa
              </div>
              <div className="font-display text-4xl font-semibold text-[#1C1917]">
                {stats.responses}
              </div>
              <div className="text-xs text-[#57534E]">
                Including Alexandri Papæ & Hildegardis
              </div>
            </div>
            <div className="p-6 space-y-1">
              <div className="font-index text-xs uppercase tracking-wider text-[#57534E]">
                Notæ Editoris
              </div>
              <div className="font-display text-4xl font-semibold text-[#1C1917]">
                {stats.footnotes}
              </div>
              <div className="text-xs text-[#57534E]">
                Footnotes (13)–(27) preserved
              </div>
            </div>
            <div className="p-6 space-y-1">
              <div className="font-index text-xs uppercase tracking-wider text-[#57534E]">
                A4 Pages
              </div>
              <div className="font-display text-4xl font-semibold text-[#1E3A8A]">
                {EPISTOLARUM_PDF_META.pageCount}
              </div>
              <div className="text-xs text-[#57534E]">
                With Index Epistolarum & outlines
              </div>
            </div>
          </section>

          {/* Direct Jump Points */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 space-y-4">
              <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F] font-semibold border-b border-[#D6D0C6] pb-2">
                01 · Structura Operis
              </div>
              <div className="divide-y divide-[#D6D0C6]/80 text-sm">
                <button
                  type="button"
                  onClick={() => openSelection({ type: 'title' })}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Titulus &amp; Descriptio Operis</span>
                  <span className="font-index text-xs text-[#78716C]">cols. 145–146</span>
                </button>
                <button
                  type="button"
                  onClick={() => openSelection({ type: 'epistola', number: 1 })}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Epistola Prima · Eugenii Pontificis</span>
                  <span className="font-index text-xs text-[#78716C]">Pars Prima</span>
                </button>
                <button
                  type="button"
                  onClick={() => openSelection({ type: 'epistola', number: 29 })}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Epistola XXIX · Bernardi Clarevallis</span>
                  <span className="font-index text-xs text-[#78716C]">Abbas</span>
                </button>
                <button
                  type="button"
                  onClick={() => openSelection({ type: 'epistola', number: 47 })}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Epistola XLVII · Ad Prælatos Moguntinenses</span>
                  <span className="font-index text-xs text-[#78716C]">Notæ (18)–(19)</span>
                </button>
                <button
                  type="button"
                  onClick={() => openSelection({ type: 'monitum' })}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Monitum in Epistolas Sequentes</span>
                  <span className="font-index text-xs text-[#78716C]">D. Marten.</span>
                </button>
                <button
                  type="button"
                  onClick={() => openSelection({ type: 'epistola', number: 127 })}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Epistola CXXVII · Parisiensis Magistri Theologi</span>
                  <span className="font-index text-xs text-[#78716C]">Notæ (25)–(26)</span>
                </button>
                <button
                  type="button"
                  onClick={() => openSelection({ type: 'epistola', number: 145 })}
                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                >
                  <span>Epistola CXLV · Henrici [leg. Helingeri]</span>
                  <span className="font-index text-xs text-[#78716C]">Nota (27)</span>
                </button>
              </div>
            </div>

            <div className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 space-y-4">
              <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F] font-semibold border-b border-[#D6D0C6] pb-2">
                02 · Ordines Epistolarum
              </div>
              <div className="divide-y divide-[#D6D0C6]/80 text-sm">
                {(
                  [
                    'pontifices',
                    'archiepiscopi-episcopi',
                    'imperatores-principes',
                    'abbates-abbatissae',
                    'clerus-monastici',
                  ] as const
                ).map((cat) => {
                  const first = EPISTOLARUM_BOOK.epistolae.find((e) => e.category === cat);
                  const count = EPISTOLARUM_BOOK.epistolae.filter((e) => e.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        if (first) openSelection({ type: 'epistola', number: first.number });
                      }}
                      className="w-full py-3 flex items-center justify-between text-left hover:text-[#1E3A8A] transition-colors"
                    >
                      <span>{EPISTOLA_CATEGORY_LABELS[cat]}</span>
                      <span className="font-index text-xs text-[#78716C]">
                        {count} epistolæ
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {view === 'reader' && (
        <EpistolarumReader selection={selection} onSelect={setSelection} />
      )}
    </div>
  );
};
