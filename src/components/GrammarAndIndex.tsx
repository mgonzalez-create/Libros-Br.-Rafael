import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { BOOK_DATA } from '../data/book/index';
import { stripFormattingTags } from '../utils/formattedText';
import { BlockRenderer } from './BlockRenderer';
import { InlineFormattedText } from './InlineFormattedText';

export const GrammarAndIndex: React.FC<{ initialSectionId?: string }> = ({
  initialSectionId,
}) => {
  const [viewMode, setViewMode] = useState<'appendix' | 'bibliography'>('appendix');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    initialSectionId || BOOK_DATA.appendix[0]?.id || 'appendix-intro'
  );

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BOOK_DATA.appendix;
    return BOOK_DATA.appendix.filter((sec) => {
      const hay = [
        sec.numeral,
        sec.title,
        sec.part || '',
        sec.subpart || '',
        ...sec.blocks.map((b) => stripFormattingTags(b.text || '')),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery]);

  const activeSection = useMemo(() => {
    return (
      filteredSections.find((s) => s.id === selectedId) ||
      filteredSections[0] ||
      BOOK_DATA.appendix[0]
    );
  }, [filteredSections, selectedId]);

  return (
    <section className="space-y-6">
      {/* Sub-navigation bar */}
      <div className="border border-[#D6D0C6] bg-[#EBE6DF]/55 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex border border-[#D6D0C6] bg-[#FBF9F5]">
          <button
            type="button"
            onClick={() => setViewMode('appendix')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              viewMode === 'appendix'
                ? 'bg-[#1C1917] text-[#FBF9F5]'
                : 'text-[#44403C] hover:bg-[#EBE6DF]/60'
            }`}
          >
            Grammatical Appendix (§§ 1–80)
          </button>
          <button
            type="button"
            onClick={() => setViewMode('bibliography')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold transition-colors border-l border-[#D6D0C6] whitespace-nowrap ${
              viewMode === 'bibliography'
                ? 'bg-[#1C1917] text-[#FBF9F5]'
                : 'text-[#44403C] hover:bg-[#EBE6DF]/60'
            }`}
          >
            Bibliographical Index (1°–6°) & Colophon
          </button>
        </div>
        <div className="font-index text-xs text-[#57534E]">
          {BOOK_DATA.appendix.length} Grammar Sections · Original pp. 477–547
        </div>
      </div>

      {viewMode === 'appendix' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Paragraph Index */}
          <aside className="lg:col-span-4 border border-[#D6D0C6] bg-[#FBF9F5] lg:sticky lg:top-6 max-h-[60vh] lg:max-h-[calc(100vh-3rem)] flex flex-col overflow-hidden">
            <div className="p-3 border-b border-[#D6D0C6] bg-[#EBE6DF]/50">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#57534E] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter §§ (e.g. subjunctive, ablative, § 41)..."
                  className="w-full bg-[#FBF9F5] border border-[#D6D0C6] pl-8 pr-2.5 py-1.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-[#D6D0C6]/70">
              {filteredSections.map((sec) => {
                const active = activeSection?.id === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSelectedId(sec.id)}
                    className={`w-full text-left px-3.5 py-2.5 transition-colors ${
                      active
                        ? 'bg-[#1E3A8A]/10 text-[#1E3A8A]'
                        : 'bg-[#FBF9F5] text-[#1C1917] hover:bg-[#EBE6DF]/55'
                    }`}
                  >
                    {sec.part && (
                      <div className="font-index text-[10px] uppercase tracking-wider text-[#78350F] mb-0.5">
                        {sec.part}
                      </div>
                    )}
                    <div className="flex items-baseline gap-2">
                      <span className="font-index text-xs font-semibold shrink-0">
                        {sec.numeral}
                      </span>
                      <span className={`text-xs ${active ? 'font-semibold' : ''}`}>
                        {sec.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Section Content */}
          <div className="lg:col-span-8">
            {activeSection ? (
              <article className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 sm:p-9 space-y-5">
                <header className="border-b border-[#D6D0C6] pb-4 space-y-1.5">
                  {(activeSection.part || activeSection.subpart) && (
                    <div className="font-index text-xs uppercase tracking-[0.1em] text-[#78350F]">
                      {[activeSection.part, activeSection.subpart].filter(Boolean).join(' · ')}
                    </div>
                  )}
                  <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
                    {activeSection.numeral !== 'Intro' ? `${activeSection.numeral}. ` : ''}
                    {activeSection.title}
                  </h2>
                </header>
                <BlockRenderer blocks={activeSection.blocks} />
              </article>
            ) : (
              <div className="border border-[#D6D0C6] bg-[#FBF9F5] p-8 text-sm text-[#57534E]">
                No appendix sections matched your search.
              </div>
            )}
          </div>
        </div>
      ) : (
        <article className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 sm:p-10 space-y-8">
          <header className="border-b border-[#D6D0C6] pb-4 space-y-2">
            <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F]">
              Original pp. 542–547
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              {BOOK_DATA.bibliography.title}
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#44403C]">
              <InlineFormattedText text={BOOK_DATA.bibliography.intro} />
            </p>
          </header>

          <div className="space-y-8">
            {BOOK_DATA.bibliography.categories.map((cat, idx) => (
              <section key={idx} className="space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#1C1917] border-b border-[#D6D0C6] pb-1.5">
                  {cat.heading}
                </h3>
                {cat.note && (
                  <p className="text-sm italic text-[#57534E]">
                    <InlineFormattedText text={cat.note} />
                  </p>
                )}
                <ul className="space-y-2.5 pl-5 list-disc text-[15px] leading-relaxed text-[#1C1917]">
                  {cat.entries.map((entry, eIdx) => (
                    <li key={eIdx}>
                      <InlineFormattedText text={entry} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <footer className="border-t border-[#D6D0C6] pt-6 text-center space-y-1.5 text-sm text-[#57534E]">
            {BOOK_DATA.bibliography.colophon.map((line, idx) => (
              <p key={idx}>
                <InlineFormattedText text={line} />
              </p>
            ))}
          </footer>
        </article>
      )}
    </section>
  );
};
