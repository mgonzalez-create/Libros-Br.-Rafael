import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, Eye, EyeOff, Menu, X } from 'lucide-react';
import { BOOK_DATA } from '../data/book/index';
import { FrontMatterPage, Lesson, ReviewLesson, StandardLesson } from '../data/book/types';
import { stripFormattingTags } from '../utils/formattedText';
import { BlockRenderer, BookTable } from './BlockRenderer';
import { InlineFormattedText } from './InlineFormattedText';

export type ReaderSelection =
  | { type: 'front'; id: string }
  | { type: 'lesson'; number: number };

interface BilingualReaderProps {
  selection: ReaderSelection;
  onSelect: (sel: ReaderSelection) => void;
  onJumpToAppendix?: (secNum: string) => void;
}

export const BilingualReader: React.FC<BilingualReaderProps> = ({
  selection,
  onSelect,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [lessonFilter, setLessonFilter] = useState<'all' | 'standard' | 'review' | 'secondWave'>('all');
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOOK_DATA.lessons.filter((lesson) => {
      if (lessonFilter === 'standard' && lesson.kind !== 'standard') return false;
      if (lessonFilter === 'review' && lesson.kind !== 'review') return false;
      if (lessonFilter === 'secondWave' && lesson.number < 50) return false;

      if (!q) return true;
      const numMatch = String(lesson.number) === q || `lesson ${lesson.number}`.includes(q);
      if (numMatch) return true;

      if (lesson.kind === 'standard') {
        const hay = [
          stripFormattingTags(lesson.latinHeading),
          lesson.englishHeading,
          lesson.latinNumeralTitle,
          ...lesson.phrases.map((p) => `${stripFormattingTags(p.latin)} ${stripFormattingTags(p.english)}`),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      } else {
        const hay = [
          lesson.heading,
          lesson.latinNumeralTitle,
          ...lesson.sections.map((s) => s.title || ''),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      }
    });
  }, [searchQuery, lessonFilter]);

  const activeFront: FrontMatterPage | null = useMemo(() => {
    if (selection.type !== 'front') return null;
    return BOOK_DATA.frontMatter.find((f) => f.id === selection.id) || BOOK_DATA.frontMatter[0];
  }, [selection]);

  const activeLesson: Lesson | null = useMemo(() => {
    if (selection.type !== 'lesson') return null;
    return BOOK_DATA.lessons.find((l) => l.number === selection.number) || BOOK_DATA.lessons[0];
  }, [selection]);

  const handleStep = (delta: number) => {
    if (selection.type === 'front') {
      const idx = BOOK_DATA.frontMatter.findIndex((f) => f.id === selection.id);
      if (delta > 0 && idx === BOOK_DATA.frontMatter.length - 1) {
        onSelect({ type: 'lesson', number: 1 });
        return;
      }
      const nextIdx = Math.max(0, Math.min(BOOK_DATA.frontMatter.length - 1, idx + delta));
      onSelect({ type: 'front', id: BOOK_DATA.frontMatter[nextIdx].id });
    } else {
      if (delta < 0 && selection.number === 1) {
        onSelect({
          type: 'front',
          id: BOOK_DATA.frontMatter[BOOK_DATA.frontMatter.length - 1].id,
        });
        return;
      }
      const nextNum = Math.max(1, Math.min(101, selection.number + delta));
      onSelect({ type: 'lesson', number: nextNum });
    }
  };

  const indexRailContent = (
    <div className="flex flex-col h-full">
      {/* Search box */}
      <div className="p-3 border-b border-[#D6D0C6] space-y-2.5 bg-[#EBE6DF]/50">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#57534E] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Latin or English..."
            className="w-full bg-[#FBF9F5] border border-[#D6D0C6] pl-8 pr-2.5 py-1.5 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1E3A8A]"
          />
        </div>
        <div className="grid grid-cols-2 gap-1 text-[11px] font-index">
          {(
            [
              { id: 'all', label: 'All (101)' },
              { id: 'standard', label: 'Standard' },
              { id: 'review', label: 'Reviews (14)' },
              { id: 'secondWave', label: '2nd Wave (50+)' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setLessonFilter(f.id)}
              className={`px-2 py-1 border text-center transition-colors ${
                lessonFilter === f.id
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-[#FBF9F5]'
                  : 'border-[#D6D0C6] bg-[#FBF9F5] text-[#44403C] hover:bg-[#EBE6DF]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Index */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#D6D0C6]/70">
        {!searchQuery && lessonFilter === 'all' && (
          <div className="bg-[#F5F2EC]">
            <div className="px-3 py-1.5 font-index text-[10px] uppercase tracking-[0.12em] text-[#78350F] font-semibold border-b border-[#D6D0C6]">
              Preliminary Pages
            </div>
            {BOOK_DATA.frontMatter.map((fm) => {
              const active = selection.type === 'front' && selection.id === fm.id;
              return (
                <button
                  key={fm.id}
                  type="button"
                  onClick={() => {
                    onSelect({ type: 'front', id: fm.id });
                    setMobileIndexOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs transition-colors flex items-baseline justify-between gap-2 ${
                    active
                      ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold'
                      : 'text-[#1C1917] hover:bg-[#EBE6DF]/60'
                  }`}
                >
                  <span className="truncate">{fm.title}</span>
                  {fm.romanPage && (
                    <span className="font-index text-[10px] text-[#78716C] shrink-0">
                      {fm.romanPage}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        <div>
          <div className="px-3 py-1.5 font-index text-[10px] uppercase tracking-[0.12em] text-[#78350F] font-semibold bg-[#F5F2EC] border-b border-[#D6D0C6]">
            Lessons ({filteredLessons.length})
          </div>
          {filteredLessons.length === 0 ? (
            <div className="p-4 text-xs text-[#57534E] italic">
              No lessons matched “{searchQuery}”.
            </div>
          ) : (
            filteredLessons.map((lesson) => {
              const active = selection.type === 'lesson' && selection.number === lesson.number;
              const titleText =
                lesson.kind === 'standard'
                  ? stripFormattingTags(lesson.latinHeading)
                  : lesson.heading;
              return (
                <button
                  key={lesson.number}
                  type="button"
                  onClick={() => {
                    onSelect({ type: 'lesson', number: lesson.number });
                    setMobileIndexOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 transition-colors border-b border-[#D6D0C6]/50 ${
                    active
                      ? 'bg-[#1E3A8A]/10 text-[#1E3A8A]'
                      : lesson.kind === 'review'
                        ? 'bg-[#EBE6DF]/35 text-[#1C1917] hover:bg-[#EBE6DF]/70'
                        : 'bg-[#FBF9F5] text-[#1C1917] hover:bg-[#EBE6DF]/50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-index text-[11px] font-semibold">
                      L. {String(lesson.number).padStart(3, '0')}
                      {lesson.kind === 'review' ? ' · REV' : ''}
                    </span>
                    <span className="font-index text-[10px] text-[#78716C]">
                      p. {lesson.pageRange}
                    </span>
                  </div>
                  <div className={`text-xs truncate mt-0.5 ${active ? 'font-semibold' : ''}`}>
                    {titleText}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Mobile index drawer trigger */}
      <div className="lg:hidden flex items-center justify-between gap-3 border border-[#D6D0C6] bg-[#EBE6DF]/60 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setMobileIndexOpen(!mobileIndexOpen)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#1C1917]"
        >
          {mobileIndexOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span>{mobileIndexOpen ? 'Close Index' : 'Browse Front Matter & 101 Lessons'}</span>
        </button>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            className="p-1.5 border border-[#D6D0C6] bg-[#FBF9F5]"
            aria-label="Previous section"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            className="p-1.5 border border-[#D6D0C6] bg-[#FBF9F5]"
            aria-label="Next section"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {mobileIndexOpen && (
        <div className="lg:hidden border border-[#D6D0C6] bg-[#FBF9F5] max-h-[65vh] overflow-hidden flex flex-col">
          {indexRailContent}
        </div>
      )}

      {/* Desktop Left Index Rail */}
      <aside className="hidden lg:flex lg:col-span-3 border border-[#D6D0C6] bg-[#FBF9F5] sticky top-6 max-h-[calc(100vh-3rem)] flex-col overflow-hidden">
        {indexRailContent}
      </aside>

      {/* Main Folio Reader */}
      <div className="lg:col-span-9 space-y-5">
        {/* Top Toolbar */}
        <div className="border border-[#D6D0C6] bg-[#EBE6DF]/50 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#D6D0C6] bg-[#FBF9F5] hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#D6D0C6] bg-[#FBF9F5] hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {activeLesson && activeLesson.kind === 'standard' && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setShowPronunciation((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border transition-colors ${
                  showPronunciation
                    ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                    : 'border-[#D6D0C6] bg-[#FBF9F5] text-[#44403C]'
                }`}
              >
                {showPronunciation ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>Pronunciation</span>
              </button>
              <button
                type="button"
                onClick={() => setShowNotes((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border transition-colors ${
                  showNotes
                    ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                    : 'border-[#D6D0C6] bg-[#FBF9F5] text-[#44403C]'
                }`}
              >
                {showNotes ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>Notes & Remarks</span>
              </button>
            </div>
          )}
        </div>

        {/* Front Matter Rendering */}
        {activeFront && (
          <article className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 sm:p-10 space-y-6">
            <header className="border-b border-[#D6D0C6] pb-4 flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F] mb-1">
                  Preliminary Matter
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                  {activeFront.title}
                </h2>
              </div>
              {activeFront.romanPage && (
                <span className="font-index text-xs text-[#57534E]">
                  Original pp. {activeFront.romanPage}
                </span>
              )}
            </header>
            <BlockRenderer blocks={activeFront.blocks} />
          </article>
        )}

        {/* Lesson Rendering */}
        {activeLesson && activeLesson.kind === 'standard' && (
          <StandardLessonFolio
            lesson={activeLesson}
            showPronunciation={showPronunciation}
            showNotes={showNotes}
          />
        )}

        {activeLesson && activeLesson.kind === 'review' && (
          <ReviewLessonFolio lesson={activeLesson} />
        )}
      </div>
    </div>
  );
};

const StandardLessonFolio: React.FC<{
  lesson: StandardLesson;
  showPronunciation: boolean;
  showNotes: boolean;
}> = ({ lesson, showPronunciation, showNotes }) => {
  return (
    <article className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 sm:p-9 space-y-7">
      {/* Running Cardinal Header */}
      <div className="border-b border-[#D6D0C6] pb-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#57534E]">
        <span className="italic">{lesson.runningHeaderLeft}</span>
        <span className="font-index font-semibold text-[#1C1917]">
          {lesson.runningHeaderRight} · pp. {lesson.pageRange}
        </span>
      </div>

      {/* Dual Heading */}
      <header className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 border-b border-[#D6D0C6] pb-5">
        <div className="space-y-1">
          <div className="font-index text-xs text-[#78350F] uppercase tracking-wider">
            {lesson.latinNumeralTitle}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] latin-tonic">
            <InlineFormattedText text={lesson.latinHeading} />
          </h2>
          {lesson.latinAttribution && (
            <div className="text-xs italic text-[#57534E]">
              <InlineFormattedText text={lesson.latinAttribution} />
            </div>
          )}
        </div>
        <div className="space-y-1 md:border-l md:border-[#D6D0C6] md:pl-8">
          <div className="font-index text-xs text-[#1E3A8A] uppercase tracking-wider">
            English Translation
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917] tracking-wide">
            {lesson.englishHeading}
          </h3>
          {lesson.englishAttribution && (
            <div className="text-xs italic text-[#57534E]">
              <InlineFormattedText text={lesson.englishAttribution} />
            </div>
          )}
        </div>
      </header>

      {/* Illustration Caption */}
      {lesson.illustrationCaption && (
        <div className="border border-[#D6D0C6] bg-[#EBE6DF]/55 px-4 py-2.5 text-sm text-[#292524] flex flex-wrap items-baseline gap-2">
          <span className="font-index text-[11px] uppercase tracking-wider text-[#78350F] font-semibold">
            Illustration Caption:
          </span>
          <span className="italic latin-tonic">
            <InlineFormattedText text={lesson.illustrationCaption} />
          </span>
        </div>
      )}

      {/* Pre-notes (e.g. Lesson 1) */}
      {lesson.latinPreNotes && lesson.latinPreNotes.length > 0 && (
        <BlockRenderer blocks={lesson.latinPreNotes} compact />
      )}

      {/* Dialogue / Text Phrases */}
      <div className="space-y-1">
        {lesson.sequentialLayout ? (
          <div className="divide-y divide-[#D6D0C6]/80 border-y border-[#D6D0C6]">
            {lesson.phrases.map((p) => (
              <div key={p.num} className="py-4 space-y-1.5">
                <div className="text-[17px] leading-relaxed text-[#1C1917] latin-tonic">
                  <span className="font-index text-xs font-semibold text-[#78350F] mr-2.5">
                    {p.num}
                  </span>
                  <InlineFormattedText text={p.latin} />
                </div>
                {showPronunciation && p.pronunciation && (
                  <div className="pl-6 text-[13.5px] text-[#57534E]">
                    <span className="font-index text-[10px] uppercase tracking-wider mr-1.5">
                      Pron.:
                    </span>
                    <InlineFormattedText text={p.pronunciation} />
                  </div>
                )}
                <div className="pl-6 text-[15.5px] leading-relaxed text-[#1E3A8A]/95">
                  <InlineFormattedText text={p.english} />
                </div>
                {showNotes && p.inlineNote && (
                  <div className="pl-6 pt-1 text-[13.5px] text-[#44403C] bg-[#EBE6DF]/40 px-3 py-1.5 border border-[#D6D0C6]/70">
                    <InlineFormattedText text={p.inlineNote} />
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-[#D6D0C6]/80 border-y border-[#D6D0C6]">
            {lesson.phrases.map((p) => (
              <div
                key={p.num}
                className="py-3 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 items-baseline"
              >
                <div className="text-[16.5px] leading-[1.65] text-[#1C1917] latin-tonic">
                  <span className="font-index text-xs font-semibold text-[#78350F] mr-2.5">
                    {p.num}
                  </span>
                  <InlineFormattedText text={p.latin} />
                </div>
                <div className="text-[15.5px] leading-[1.65] text-[#292524] md:border-l md:border-[#D6D0C6]/70 md:pl-8 pl-6">
                  <span className="font-index text-xs text-[#78716C] mr-2 md:hidden">{p.num}</span>
                  <InlineFormattedText text={p.english} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PRONUNTIATIO */}
      {showPronunciation && lesson.pronuntiatio && (
        <div className="border border-[#D6D0C6] bg-[#F5F2EC] p-4 space-y-1">
          <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F] font-semibold">
            Pronuntiatio
          </div>
          <p className="text-[14.5px] leading-relaxed text-[#1C1917]">
            <InlineFormattedText text={lesson.pronuntiatio} />
          </p>
        </div>
      )}

      {/* Latin Post-Notes */}
      {lesson.latinPostNotes && lesson.latinPostNotes.length > 0 && (
        <BlockRenderer blocks={lesson.latinPostNotes} compact />
      )}

      {/* NOTES */}
      {showNotes && lesson.notes && lesson.notes.length > 0 && (
        <section className="space-y-3 pt-1">
          <h4 className="font-index text-xs uppercase tracking-[0.14em] text-[#1E3A8A] font-semibold border-b border-[#D6D0C6] pb-1.5">
            Notes & Explanations
          </h4>
          <div className="space-y-3">
            {lesson.notes.map((n, idx) => (
              <div key={idx} className="space-y-2 text-[15px] leading-[1.66] text-[#1C1917]">
                <p>
                  {n.id && (
                    <strong className="font-index text-xs text-[#78350F] mr-2">{n.id}</strong>
                  )}
                  <InlineFormattedText text={n.text} />
                </p>
                {n.table && <BookTable table={n.table} compactMode />}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* EXERCITATIO / EXERCISE */}
      {lesson.exercise && (
        <section className="space-y-3 pt-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 border-b border-[#D6D0C6] pb-1.5">
            <h4 className="font-index text-xs uppercase tracking-[0.14em] text-[#78350F] font-semibold">
              Exercitatio
            </h4>
            <h4 className="hidden md:block font-index text-xs uppercase tracking-[0.14em] text-[#1E3A8A] font-semibold md:pl-8">
              Exercise
            </h4>
          </div>
          {lesson.exercise.intro && (
            <p className="text-sm italic text-[#57534E]">
              <InlineFormattedText text={lesson.exercise.intro} />
            </p>
          )}
          <div className="divide-y divide-[#D6D0C6]/70 border-b border-[#D6D0C6]">
            {lesson.exercise.items.map((ex) => (
              <div
                key={ex.num}
                className="py-2.5 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 items-baseline"
              >
                <div className="text-[15.5px] leading-relaxed text-[#1C1917] latin-tonic">
                  <span className="font-index text-xs font-semibold text-[#78350F] mr-2">
                    {ex.num}
                  </span>
                  <InlineFormattedText text={ex.latin} />
                </div>
                <div className="text-[15px] leading-relaxed text-[#292524] md:border-l md:border-[#D6D0C6]/70 md:pl-8 pl-6">
                  <InlineFormattedText text={ex.english} />
                </div>
              </div>
            ))}
          </div>

          {lesson.exercise.latinFootnote && (
            <p className="text-xs italic text-[#57534E]">
              <InlineFormattedText text={lesson.exercise.latinFootnote} />
            </p>
          )}
          {lesson.exercise.postNotes &&
            lesson.exercise.postNotes.map((pn, i) => (
              <p key={i} className="text-sm text-[#44403C]">
                <InlineFormattedText text={pn} />
              </p>
            ))}

          {lesson.exercise.secondTitle && lesson.exercise.secondItems && (
            <div className="pt-4 space-y-2.5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 border-b border-[#D6D0C6] pb-1.5">
                <h5 className="font-index text-xs uppercase tracking-[0.14em] text-[#78350F] font-semibold">
                  {lesson.exercise.secondTitle}
                </h5>
                <h5 className="hidden md:block font-index text-xs uppercase tracking-[0.14em] text-[#1E3A8A] font-semibold md:pl-8">
                  Second Exercise
                </h5>
              </div>
              <div className="divide-y divide-[#D6D0C6]/70 border-b border-[#D6D0C6]">
                {lesson.exercise.secondItems.map((ex) => (
                  <div
                    key={ex.num}
                    className="py-2.5 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 items-baseline"
                  >
                    <div className="text-[15.5px] leading-relaxed text-[#1C1917] latin-tonic">
                      <span className="font-index text-xs font-semibold text-[#78350F] mr-2">
                        {ex.num}
                      </span>
                      <InlineFormattedText text={ex.latin} />
                    </div>
                    <div className="text-[15px] leading-relaxed text-[#292524] md:border-l md:border-[#D6D0C6]/70 md:pl-8 pl-6">
                      <InlineFormattedText text={ex.english} />
                    </div>
                  </div>
                ))}
              </div>
              {lesson.exercise.secondPostNotes &&
                lesson.exercise.secondPostNotes.map((pn, i) => (
                  <p key={i} className="text-sm text-[#44403C]">
                    <InlineFormattedText text={pn} />
                  </p>
                ))}
            </div>
          )}
        </section>
      )}

      {/* PROVERBS */}
      {lesson.proverbs && (
        <section className="space-y-2.5 pt-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 border-b border-[#D6D0C6] pb-1.5">
            <h4 className="font-index text-xs uppercase tracking-[0.14em] text-[#78350F] font-semibold">
              {lesson.proverbs.latinTitle}
            </h4>
            <h4 className="hidden md:block font-index text-xs uppercase tracking-[0.14em] text-[#1E3A8A] font-semibold md:pl-8">
              {lesson.proverbs.englishTitle}
            </h4>
          </div>
          <div className="divide-y divide-[#D6D0C6]/70 border-b border-[#D6D0C6]">
            {lesson.proverbs.items.map((item) => (
              <div
                key={item.num}
                className="py-2.5 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 items-baseline"
              >
                <div className="text-[15.5px] leading-relaxed text-[#1C1917] latin-tonic">
                  <span className="font-index text-xs font-semibold text-[#78350F] mr-2">
                    {item.num}
                  </span>
                  <InlineFormattedText text={item.latin} />
                </div>
                <div className="text-[15px] leading-relaxed text-[#292524] md:border-l md:border-[#D6D0C6]/70 md:pl-8 pl-6">
                  <InlineFormattedText text={item.english} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CURIOSITY */}
      {lesson.curiosity && (
        <section className="border border-[#D6D0C6] bg-[#EBE6DF]/45 p-5 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <div className="space-y-1.5">
              <div className="font-index text-xs uppercase tracking-wider text-[#78350F] font-semibold">
                {lesson.curiosity.latinTitle}
              </div>
              <p className="text-[15px] leading-relaxed latin-tonic">
                <InlineFormattedText text={lesson.curiosity.latinText} />
              </p>
            </div>
            <div className="space-y-1.5 md:border-l md:border-[#D6D0C6] md:pl-8">
              <div className="font-index text-xs uppercase tracking-wider text-[#1E3A8A] font-semibold">
                {lesson.curiosity.englishTitle}
              </div>
              <p className="text-[15px] leading-relaxed">
                <InlineFormattedText text={lesson.curiosity.englishText} />
              </p>
            </div>
          </div>
          {lesson.curiosity.commentary && (
            <p className="text-sm text-[#44403C] border-t border-[#D6D0C6] pt-2.5">
              <InlineFormattedText text={lesson.curiosity.commentary} />
            </p>
          )}
        </section>
      )}

      {/* SONG / CANTILENA / CARMEN */}
      {lesson.song && (
        <section className="border border-[#D6D0C6] bg-[#F5F2EC] p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 border-b border-[#D6D0C6] pb-2">
            <h4 className="font-index text-xs uppercase tracking-[0.14em] text-[#78350F] font-semibold">
              {lesson.song.latinTitle
                ? `${lesson.song.latinHeading} — ${lesson.song.latinTitle}`
                : lesson.song.latinHeading}
            </h4>
            <h4 className="hidden md:block font-index text-xs uppercase tracking-[0.14em] text-[#1E3A8A] font-semibold md:pl-8">
              {lesson.song.englishTitle
                ? `${lesson.song.englishHeading} — ${lesson.song.englishTitle}`
                : lesson.song.englishHeading}
            </h4>
          </div>
          <div className="space-y-4">
            {lesson.song.stanzas.map((st, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8">
                <div className="text-[15px] leading-relaxed latin-tonic">
                  {st.num && <strong className="font-index text-xs mr-2">{st.num}</strong>}
                  {st.latinLines.map((line, lIdx) => (
                    <div key={lIdx}>
                      <InlineFormattedText text={line} />
                    </div>
                  ))}
                </div>
                <div className="text-[14.5px] leading-relaxed text-[#292524] md:border-l md:border-[#D6D0C6] md:pl-8">
                  {st.englishLines.map((line, lIdx) => (
                    <div key={lIdx}>
                      <InlineFormattedText text={line} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {(lesson.song.sourceNote || lesson.song.englishSourceNote) && (
            <div className="text-xs italic text-[#57534E] border-t border-[#D6D0C6] pt-2">
              <InlineFormattedText
                text={lesson.song.englishSourceNote || lesson.song.sourceNote || ''}
              />
            </div>
          )}
          {lesson.song.extraNotes &&
            lesson.song.extraNotes.map((en, idx) => (
              <p key={idx} className="text-sm text-[#44403C]">
                <InlineFormattedText text={en} />
              </p>
            ))}
        </section>
      )}

      {/* Latin Closing Note */}
      {lesson.latinClosingNote && (
        <p className="text-sm italic text-[#57534E]">
          <InlineFormattedText text={lesson.latinClosingNote} />
        </p>
      )}

      {/* Closing Remarks */}
      {showNotes && lesson.closingRemarks && lesson.closingRemarks.length > 0 && (
        <footer className="border-t border-[#D6D0C6] pt-5 space-y-2.5">
          <div className="font-index text-xs uppercase tracking-[0.12em] text-[#57534E]">
            Author’s Closing Remarks
          </div>
          {lesson.closingRemarks.map((rem, idx) => (
            <p key={idx} className="text-[15px] leading-[1.66] text-[#292524]">
              <InlineFormattedText text={rem} />
            </p>
          ))}
        </footer>
      )}

      {/* Second Wave Prompt */}
      {lesson.secondWavePrompt && (
        <div className="border border-[#1E3A8A]/40 bg-[#1E3A8A]/6 px-4 py-3 text-sm text-[#1C1917]">
          <InlineFormattedText text={lesson.secondWavePrompt} />
        </div>
      )}
    </article>
  );
};

const ReviewLessonFolio: React.FC<{ lesson: ReviewLesson }> = ({ lesson }) => {
  return (
    <article className="border border-[#D6D0C6] bg-[#FBF9F5] p-6 sm:p-9 space-y-6">
      <div className="border-b border-[#D6D0C6] pb-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#57534E]">
        <span className="italic">{lesson.runningHeaderLeft}</span>
        <span className="font-index font-semibold text-[#1C1917]">
          {lesson.runningHeaderRight} · pp. {lesson.pageRange}
        </span>
      </div>

      <header className="border-b border-[#D6D0C6] pb-4 space-y-1.5">
        <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F] font-semibold">
          {lesson.latinNumeralTitle} · Weekly Revision
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
          {lesson.heading}
        </h2>
        {lesson.subtitle && (
          <p className="text-sm italic text-[#57534E]">
            <InlineFormattedText text={lesson.subtitle} />
          </p>
        )}
      </header>

      {lesson.illustrationCaption && (
        <div className="border border-[#D6D0C6] bg-[#EBE6DF]/55 px-4 py-2.5 text-sm text-[#292524]">
          <span className="font-index text-[11px] uppercase tracking-wider text-[#78350F] font-semibold mr-2">
            Illustration Caption:
          </span>
          <span className="italic latin-tonic">
            <InlineFormattedText text={lesson.illustrationCaption} />
          </span>
        </div>
      )}

      <div className="space-y-8">
        {lesson.sections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            {sec.title && (
              <h3 className="font-display text-2xl font-semibold text-[#1C1917] border-b border-[#D6D0C6] pb-1.5">
                <InlineFormattedText text={sec.title} />
              </h3>
            )}
            <BlockRenderer blocks={sec.blocks} />
          </section>
        ))}
      </div>

      {lesson.secondWavePrompt && (
        <div className="border border-[#1E3A8A]/40 bg-[#1E3A8A]/6 px-4 py-3 text-sm text-[#1C1917]">
          <InlineFormattedText text={lesson.secondWavePrompt} />
        </div>
      )}
    </article>
  );
};
