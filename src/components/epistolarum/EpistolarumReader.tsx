import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, Minus, Plus } from 'lucide-react';
import {
  EPISTOLARUM_BOOK,
  EPISTOLA_CATEGORY_LABELS,
  EpistolaCategory,
} from '../../data/epistolarum/index';
import { InlineFormattedText } from '../InlineFormattedText';

export type EpistolaSelection =
  | { type: 'title' }
  | { type: 'monitum' }
  | { type: 'epistola'; number: number };

interface EpistolarumReaderProps {
  selection: EpistolaSelection;
  onSelect: (sel: EpistolaSelection) => void;
}

const FONT_SIZE_CLASSES = [
  'text-[15.5px]',
  'text-[17.5px]',
  'text-[19.5px]',
  'text-[21.5px]',
] as const;

const LEADING_CLASSES = [
  'leading-[1.68]',
  'leading-[1.82]',
  'leading-[1.95]',
] as const;

export const EpistolarumReader: React.FC<EpistolarumReaderProps> = ({
  selection,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const [partFilter, setPartFilter] = useState<'all' | 'pars-prima' | 'pars-secunda'>('all');
  const [catFilter, setCatFilter] = useState<EpistolaCategory | 'all'>('all');
  const [fontIdx, setFontIdx] = useState(1);
  const [leadIdx, setLeadIdx] = useState(1);

  const filteredEpistolae = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EPISTOLARUM_BOOK.epistolae.filter((ep) => {
      if (partFilter !== 'all' && ep.part !== partFilter) return false;
      if (catFilter !== 'all' && ep.category !== catFilter) return false;
      if (!q) return true;
      return (
        ep.heading.toLowerCase().includes(q) ||
        ep.roman.toLowerCase().includes(q) ||
        String(ep.number) === q ||
        ep.recipientHeading.toLowerCase().includes(q) ||
        (ep.argumentum && ep.argumentum.toLowerCase().includes(q))
      );
    });
  }, [query, partFilter, catFilter]);

  const currentEp = useMemo(() => {
    if (selection.type !== 'epistola') return null;
    return EPISTOLARUM_BOOK.epistolae.find((e) => e.number === selection.number) ?? null;
  }, [selection]);

  const goPrev = () => {
    if (selection.type === 'title') return;
    if (selection.type === 'monitum') {
      onSelect({ type: 'epistola', number: 61 });
    } else if (selection.number === 1) {
      onSelect({ type: 'title' });
    } else if (selection.number === 62) {
      onSelect({ type: 'monitum' });
    } else {
      onSelect({ type: 'epistola', number: selection.number - 1 });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goNext = () => {
    if (selection.type === 'title') {
      onSelect({ type: 'epistola', number: 1 });
    } else if (selection.type === 'monitum') {
      onSelect({ type: 'epistola', number: 62 });
    } else if (selection.number === 61) {
      onSelect({ type: 'monitum' });
    } else if (selection.number < 145) {
      onSelect({ type: 'epistola', number: selection.number + 1 });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bodySizeClass = FONT_SIZE_CLASSES[fontIdx];
  const bodyLeadClass = LEADING_CLASSES[leadIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Archival Index Sidebar */}
      <aside className="lg:col-span-4 xl:col-span-3 border border-[#D6D0C6] bg-[#FBF9F5] lg:sticky lg:top-20 max-h-[80vh] flex flex-col">
        <div className="p-4 border-b border-[#D6D0C6] space-y-3">
          <div className="font-index text-[11px] uppercase tracking-[0.14em] text-[#78350F] font-semibold">
            Index Epistolarum · I–CXLV
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Roman no., recipient, topic…"
              className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-[#FBF9F5] border border-[#D6D0C6] focus:outline-none focus:border-[#1E3A8A]"
            />
          </div>
          <div className="flex items-center gap-1 border border-[#D6D0C6] p-0.5 bg-[#EBE6DF]/50 text-[11px]">
            {(
              [
                { id: 'all', label: 'Omnes' },
                { id: 'pars-prima', label: 'I–LXI' },
                { id: 'pars-secunda', label: 'LXII–CXLV' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPartFilter(opt.id)}
                className={`flex-1 py-1 font-index transition-colors ${
                  partFilter === opt.id
                    ? 'bg-[#1E3A8A] text-[#FBF9F5] font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value as EpistolaCategory | 'all')}
            aria-label="Filter letters by recipient category"
            className="w-full py-1.5 px-2 text-xs bg-[#FBF9F5] border border-[#D6D0C6] text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
          >
            {(Object.keys(EPISTOLA_CATEGORY_LABELS) as Array<EpistolaCategory | 'all'>).map(
              (key) => (
                <option key={key} value={key}>
                  {EPISTOLA_CATEGORY_LABELS[key]}
                </option>
              )
            )}
          </select>
        </div>

        <div className="overflow-y-auto divide-y divide-[#D6D0C6]/60 text-xs flex-1">
          <button
            type="button"
            onClick={() => {
              onSelect({ type: 'title' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`w-full px-3.5 py-2.5 text-left transition-colors ${
              selection.type === 'title'
                ? 'bg-[#1E3A8A] text-[#FBF9F5] font-semibold'
                : 'text-[#1C1917] hover:bg-[#EBE6DF]/60'
            }`}
          >
            Titulus · Frontispicium
          </button>

          {filteredEpistolae.map((ep) => {
            const isSelected =
              selection.type === 'epistola' && selection.number === ep.number;
            const showMonitumRow =
              ep.number === 62 && !query.trim() && catFilter === 'all' && partFilter === 'all';
            return (
              <React.Fragment key={ep.number}>
                {showMonitumRow && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelect({ type: 'monitum' });
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full px-3.5 py-2.5 text-left border-y border-[#D6D0C6] transition-colors ${
                      selection.type === 'monitum'
                        ? 'bg-[#78350F] text-[#FBF9F5] font-semibold'
                        : 'bg-[#EBE6DF]/45 text-[#78350F] hover:bg-[#EBE6DF]'
                    }`}
                  >
                    <div className="font-index text-[10px] uppercase tracking-[0.1em]">
                      Pars II · Præfatio
                    </div>
                    <div className="truncate font-semibold">Monitum in Epistolas Sequentes</div>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onSelect({ type: 'epistola', number: ep.number });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full px-3.5 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#1E3A8A] text-[#FBF9F5]'
                      : 'text-[#1C1917] hover:bg-[#EBE6DF]/55'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-index font-semibold tracking-wide">
                      Ep. {ep.roman}
                    </span>
                    <span
                      className={`font-index text-[10px] ${
                        isSelected ? 'text-[#EBE6DF]' : 'text-[#78716C]'
                      }`}
                    >
                      {ep.cols}
                    </span>
                  </div>
                  <div
                    className={`mt-0.5 line-clamp-1 ${
                      isSelected ? 'text-[#FBF9F5]/90' : 'text-[#57534E]'
                    }`}
                  >
                    {ep.recipientHeading.replace(/\s*AD\s+(S\.\s*)?HILDEGARDEM\.?$/i, '')}
                  </div>
                </button>
              </React.Fragment>
            );
          })}

          {filteredEpistolae.length === 0 && (
            <div className="p-6 text-center text-[#78716C] italic">
              Nulla epistola inventa est.
            </div>
          )}
        </div>
      </aside>

      {/* Main Single-Column Reading Folio */}
      <article className="lg:col-span-8 xl:col-span-9 border border-[#D6D0C6] bg-[#FBF9F5]">
        {/* Reader Typography Toolbar */}
        <div className="px-5 sm:px-8 py-3 border-b border-[#D6D0C6] bg-[#EBE6DF]/35 flex flex-wrap items-center justify-between gap-3">
          <div className="font-index text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
            {selection.type === 'title' && 'Titulus · Bibliotheca Patrum Lugdun., t. XXIII'}
            {selection.type === 'monitum' && 'Monitum in Epistolas Sequentes · D. Marten.'}
            {currentEp && `${currentEp.heading} · ${currentEp.cols} · ${currentEp.part === 'pars-prima' ? 'Pars Prima' : 'Pars Secunda'}`}
          </div>

          <div className="flex items-center gap-4 text-xs text-[#44403C]">
            <div className="flex items-center gap-1.5">
              <span className="font-index text-[10px] uppercase tracking-wider text-[#78716C]">
                Text
              </span>
              <button
                type="button"
                onClick={() => setFontIdx((i) => Math.max(0, i - 1))}
                aria-label="Decrease reading font size"
                className="p-1 border border-[#D6D0C6] bg-[#FBF9F5] hover:border-[#1C1917]"
              >
                <Minus className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setFontIdx((i) => Math.min(FONT_SIZE_CLASSES.length - 1, i + 1))}
                aria-label="Increase reading font size"
                className="p-1 border border-[#D6D0C6] bg-[#FBF9F5] hover:border-[#1C1917]"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setLeadIdx((i) => (i + 1) % LEADING_CLASSES.length)}
              className="font-index text-[10px] uppercase tracking-wider border border-[#D6D0C6] bg-[#FBF9F5] px-2 py-1 hover:border-[#1C1917]"
            >
              Spacing: {['Tight', 'Natural', 'Open'][leadIdx]}
            </button>
          </div>
        </div>

        {/* Single-Column Natural Prose Body */}
        <div className="px-6 sm:px-12 lg:px-16 py-10 sm:py-14">
          <div className="max-w-2xl mx-auto">
            {selection.type === 'title' && (
              <div className="text-center space-y-6 py-8">
                <div className="font-index text-xs uppercase tracking-[0.18em] text-[#78350F]">
                  Patrologia Latina · Tomus CXCVII · cols. 145–382
                </div>
                <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#1C1917]">
                  {EPISTOLARUM_BOOK.frontMatter.title}
                </h2>
                <div className="font-display text-2xl tracking-wide text-[#44403C]">
                  ABBATISSÆ
                </div>
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#1E3A8A]">
                  EPISTOLARUM LIBER
                </div>
                <div className="w-24 h-px bg-[#B8AEA0] mx-auto my-4" />
                <div className="font-index text-xs uppercase tracking-[0.18em] text-[#78350F] font-semibold">
                  {EPISTOLARUM_BOOK.frontMatter.continensLabel}
                </div>
                <p className={`${bodySizeClass} ${bodyLeadClass} text-[#292524] max-w-xl mx-auto`}>
                  {EPISTOLARUM_BOOK.frontMatter.description}
                </p>
                <p className="text-sm italic text-[#57534E]">
                  {EPISTOLARUM_BOOK.frontMatter.sourceCitation}
                </p>
                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => onSelect({ type: 'epistola', number: 1 })}
                    className="inline-flex items-center gap-2 bg-[#1E3A8A] text-[#FBF9F5] px-5 py-2.5 text-sm font-semibold hover:bg-[#172D6B] transition-colors"
                  >
                    <span>Legere Epistolam Primam</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {selection.type === 'monitum' && (
              <div className="space-y-6">
                <header className="text-center space-y-2 pb-4 border-b border-[#D6D0C6]">
                  <div className="font-index text-[11px] uppercase tracking-[0.14em] text-[#78350F]">
                    Præfatio ad Partem Secundam
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A8A]">
                    {EPISTOLARUM_BOOK.frontMatter.monitum.heading}
                  </h2>
                  <div className="text-sm italic text-[#57534E]">
                    {EPISTOLARUM_BOOK.frontMatter.monitum.source}
                  </div>
                </header>
                <div className={`space-y-5 ${bodySizeClass} ${bodyLeadClass} text-[#292524]`}>
                  {EPISTOLARUM_BOOK.frontMatter.monitum.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-justify hyphens-auto">
                      <InlineFormattedText text={p} />
                    </p>
                  ))}
                </div>
              </div>
            )}

            {currentEp && (
              <div className="space-y-6">
                {currentEp.editorialBeforeNote && (
                  <div className="border-y border-[#D6D0C6] bg-[#EBE6DF]/35 px-5 py-4 text-[15px] leading-relaxed text-[#44403C]">
                    <InlineFormattedText text={currentEp.editorialBeforeNote} />
                  </div>
                )}

                <header className="text-center space-y-2.5 pb-5 border-b border-[#D6D0C6]">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1E3A8A]">
                    {currentEp.heading}
                  </h2>
                  <div className="font-index text-xs uppercase tracking-[0.1em] text-[#1C1917] font-semibold max-w-xl mx-auto leading-relaxed">
                    {currentEp.recipientHeading}
                  </div>
                  {currentEp.argumentum && (
                    <p className="text-[15.5px] leading-relaxed text-[#44403C] max-w-xl mx-auto pt-1">
                      <InlineFormattedText text={currentEp.argumentum} />
                    </p>
                  )}
                </header>

                {currentEp.bodyParagraphs.length > 0 && (
                  <div className={`space-y-5 ${bodySizeClass} ${bodyLeadClass} text-[#1C1917]`}>
                    {currentEp.bodyParagraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className={`text-justify hyphens-auto ${idx > 0 ? 'indent-6' : ''}`}
                      >
                        <InlineFormattedText text={para} />
                      </p>
                    ))}
                  </div>
                )}

                {currentEp.response && (
                  <section className="pt-8 mt-8 border-t border-[#D6D0C6] space-y-5">
                    <header className="text-center space-y-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#78350F] tracking-wide">
                        {currentEp.response.heading}
                      </h3>
                      {currentEp.response.addressee && (
                        <div className="font-index text-[11px] uppercase tracking-[0.1em] text-[#44403C] font-semibold">
                          {currentEp.response.addressee}
                        </div>
                      )}
                      {currentEp.response.argumentum && (
                        <p className="text-[15px] leading-relaxed text-[#44403C] max-w-xl mx-auto">
                          <InlineFormattedText text={currentEp.response.argumentum} />
                        </p>
                      )}
                    </header>

                    <div className={`space-y-5 ${bodySizeClass} ${bodyLeadClass} text-[#1C1917]`}>
                      {currentEp.response.paragraphs.map((para, idx) => (
                        <p
                          key={idx}
                          className={`text-justify hyphens-auto ${idx > 0 ? 'indent-6' : ''}`}
                        >
                          <InlineFormattedText text={para} />
                        </p>
                      ))}
                    </div>
                  </section>
                )}

                {currentEp.editorialAfterNote && (
                  <div className="pt-4 text-[14.5px] leading-relaxed text-[#57534E]">
                    <InlineFormattedText text={currentEp.editorialAfterNote} />
                  </div>
                )}

                {currentEp.footnotes && currentEp.footnotes.length > 0 && (
                  <footer className="pt-6 mt-6 border-t border-[#D6D0C6] space-y-2">
                    <div className="font-index text-[10px] uppercase tracking-[0.14em] text-[#78350F] font-semibold">
                      Notæ Editoris
                    </div>
                    {currentEp.footnotes.map((fn) => (
                      <p key={fn.marker} className="text-[13.5px] leading-relaxed text-[#44403C]">
                        <strong className="font-semibold text-[#1C1917] mr-1.5">
                          {fn.marker}
                        </strong>
                        <InlineFormattedText text={fn.text} />
                      </p>
                    ))}
                  </footer>
                )}
              </div>
            )}

            {/* Previous / Next Navigation */}
            <nav className="mt-12 pt-6 border-t border-[#D6D0C6] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={goPrev}
                disabled={selection.type === 'title'}
                className="inline-flex items-center gap-1.5 text-sm text-[#44403C] hover:text-[#1E3A8A] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>
                  {selection.type === 'monitum'
                    ? 'Epistola LXI'
                    : currentEp?.number === 1
                      ? 'Titulus'
                      : currentEp?.number === 62
                        ? 'Monitum'
                        : currentEp
                          ? `Epistola ${EPISTOLARUM_BOOK.epistolae[currentEp.number - 2]?.roman ?? ''}`
                          : 'Previous'}
                </span>
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={selection.type === 'epistola' && selection.number === 145}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:underline disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                <span>
                  {selection.type === 'title'
                    ? 'Epistola Prima'
                    : selection.type === 'monitum'
                      ? 'Epistola LXII'
                      : currentEp?.number === 61
                        ? 'Monitum'
                        : currentEp && currentEp.number < 145
                          ? `Epistola ${EPISTOLARUM_BOOK.epistolae[currentEp.number]?.roman ?? ''}`
                          : 'Finis'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          </div>
        </div>
      </article>
    </div>
  );
};
