import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Usb, Check, BookOpen } from 'lucide-react';
import { BOOK_DATA } from '../data/book/index';
import { PDF_META, STANDARD_PDF_META } from '../data/book/pdfMeta';
import { Lesson, StandardLesson } from '../data/book/types';
import { InlineFormattedText } from './InlineFormattedText';
import { PdfDownloadButton } from './PdfDownloadButton';

type PreviewItem =
  | { id: string; label: string; kind: 'front'; title: string }
  | { id: string; label: string; kind: 'lesson'; lesson: Lesson }
  | { id: string; label: string; kind: 'appendix'; secId: string };

const PRESET_SAMPLES = [
  { id: 'L-1', label: 'Lesson 1 · Interleaved + Stress' },
  { id: 'L-4', label: 'Lesson 4 · Standard Facing' },
  { id: 'L-7', label: 'Lesson 7 · Review & Table' },
  { id: 'L-50', label: 'Lesson 50 · Second Wave' },
  { id: 'L-86', label: 'Lesson 86 · Classical u/v' },
  { id: 'APP-11', label: 'Appendix § 11 · Numerals' },
  { id: 'APP-41', label: 'Appendix § 41 · Irregular Verbs' },
];

export const KindlePreviewer: React.FC<{ onOpenInReader?: (lessonNum: number) => void }> = ({
  onOpenInReader,
}) => {
  const [selectedId, setSelectedId] = useState<string>('L-1');
  const [einkSide, setEinkSide] = useState<'latin' | 'english'>('latin');
  const [fontScale, setFontScale] = useState<'compact' | 'standard' | 'large'>('standard');
  const [customLessonNum, setCustomLessonNum] = useState<number>(1);

  const activeItem: PreviewItem = useMemo(() => {
    if (selectedId.startsWith('APP-')) {
      return { id: selectedId, label: selectedId, kind: 'appendix', secId: selectedId.replace('APP-', 'sec-') };
    }
    const num = selectedId.startsWith('L-') ? Number(selectedId.slice(2)) : customLessonNum;
    const lesson = BOOK_DATA.lessons.find((l) => l.number === num) || BOOK_DATA.lessons[0];
    return { id: `L-${lesson.number}`, label: `Lesson ${lesson.number}`, kind: 'lesson', lesson };
  }, [selectedId, customLessonNum]);

  const appendixSection = useMemo(() => {
    if (activeItem.kind !== 'appendix') return null;
    const numStr = activeItem.secId.replace('sec-', '');
    return (
      BOOK_DATA.appendix.find((s) => s.numeral === `§ ${numStr}` || s.id === activeItem.secId) ||
      BOOK_DATA.appendix[0]
    );
  }, [activeItem]);

  const textSizeClass =
    fontScale === 'compact'
      ? 'text-[12px] leading-[1.42]'
      : fontScale === 'large'
        ? 'text-[14.5px] leading-[1.48]'
        : 'text-[13px] leading-[1.45]';

  const handleStepLesson = (delta: number) => {
    const current = activeItem.kind === 'lesson' ? activeItem.lesson.number : customLessonNum;
    const next = Math.max(1, Math.min(101, current + delta));
    setCustomLessonNum(next);
    setSelectedId(`L-${next}`);
  };

  return (
    <section className="space-y-8">
      {/* Top specification banner */}
      <div className="border border-[#D6D0C6] bg-[#EBE6DF]/55 p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="font-index text-xs uppercase tracking-[0.12em] text-[#78350F] font-medium">
              6-Inch Kindle E-Ink Specification · 90 × 122 mm
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Typeset for Zero-Zoom E-Ink Reading
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#44403C]">
              Every page of the downloadable PDF is natively proportioned to a 6-inch Kindle viewport
              (255.12 × 345.83 pt) with 16 pt margins, embedded <strong>Liberation Serif</strong> UTF-8 fonts
              preserving all macrons (ā, ē, ī, ō, ū), breves (ă, ĕ, ĭ, ŏ, ŭ), and intra-word tonic bolding, plus
              stacked paradigm cards for wide tables so nothing ever clips.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
            <PdfDownloadButton
              url={PDF_META.downloadUrl}
              filename={PDF_META.filename}
              label={`Download Kindle PDF (${PDF_META.fileSizeMB} MB)`}
              variant="primary"
              icon="download"
              className="px-5 py-3 text-sm"
              showFallbackOnDone
            />
            <PdfDownloadButton
              url={STANDARD_PDF_META.downloadUrl}
              filename={STANDARD_PDF_META.filename}
              label={`Standard A4 PDF (${STANDARD_PDF_META.pageCount} pp. · ${STANDARD_PDF_META.fileSizeMB} MB)`}
              variant="secondary"
              icon="file"
              className="px-4 py-2 text-xs"
              showFallbackOnDone
            />
            <div className="font-index text-xs text-[#57534E] text-center lg:text-right">
              Kindle: {PDF_META.pageCount.toLocaleString()} pp. · Outline ToC · USB Ready
            </div>
          </div>
        </div>
      </div>

      {/* Main Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Controls & USB Sideloading Instructions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-[#D6D0C6] bg-[#FBF9F5] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#D6D0C6] pb-3">
              <span className="font-index text-xs uppercase tracking-wider text-[#57534E] font-medium">
                Inspect Sample Pages
              </span>
              <span className="font-index text-xs text-[#78350F]">{PDF_META.dimensionsMm}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {PRESET_SAMPLES.map((sample) => {
                const active = selectedId === sample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(sample.id);
                      if (sample.id.startsWith('L-')) {
                        setCustomLessonNum(Number(sample.id.slice(2)));
                      }
                    }}
                    className={`text-left px-3.5 py-2.5 text-sm border transition-colors ${
                      active
                        ? 'border-[#1E3A8A] bg-[#1E3A8A]/8 text-[#1E3A8A] font-semibold'
                        : 'border-[#D6D0C6] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#EBE6DF]/50'
                    }`}
                  >
                    {sample.label}
                  </button>
                );
              })}
            </div>

            {/* Jump to any lesson */}
            <div className="pt-2 border-t border-[#D6D0C6] space-y-2.5">
              <label className="block font-index text-xs uppercase tracking-wider text-[#57534E]">
                Jump to Any Lesson (1–101)
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStepLesson(-1)}
                  className="p-2 border border-[#D6D0C6] hover:bg-[#EBE6DF] transition-colors"
                  aria-label="Previous lesson"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={101}
                  value={customLessonNum}
                  onChange={(e) => {
                    const v = Math.max(1, Math.min(101, Number(e.target.value) || 1));
                    setCustomLessonNum(v);
                    setSelectedId(`L-${v}`);
                  }}
                  className="w-20 border border-[#D6D0C6] bg-white px-3 py-1.5 text-sm font-index text-center focus:outline-none focus:border-[#1E3A8A]"
                />
                <button
                  type="button"
                  onClick={() => handleStepLesson(1)}
                  className="p-2 border border-[#D6D0C6] hover:bg-[#EBE6DF] transition-colors"
                  aria-label="Next lesson"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                {onOpenInReader && activeItem.kind === 'lesson' && (
                  <button
                    type="button"
                    onClick={() => onOpenInReader(activeItem.lesson.number)}
                    className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D6D0C6] hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open Full Lesson</span>
                  </button>
                )}
              </div>
            </div>

            {/* E-Ink Density Controls */}
            <div className="pt-2 border-t border-[#D6D0C6] flex items-center justify-between gap-2">
              <span className="font-index text-xs uppercase tracking-wider text-[#57534E]">
                Preview Scale
              </span>
              <div className="flex border border-[#D6D0C6]">
                {(['compact', 'standard', 'large'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontScale(sz)}
                    className={`px-2.5 py-1 text-xs capitalize transition-colors ${
                      fontScale === sz
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'bg-[#FBF9F5] text-[#44403C] hover:bg-[#EBE6DF]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* USB Transfer Instructions */}
          <div className="border border-[#D6D0C6] bg-[#FBF9F5] p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-[#1C1917] font-semibold text-sm">
              <Usb className="w-4 h-4 text-[#78350F]" />
              <span>USB Transfer to 6" Kindle E-Reader</span>
            </div>
            <ol className="space-y-2.5 text-sm text-[#44403C] leading-relaxed">
              <li className="flex gap-2.5">
                <span className="font-index text-xs font-semibold text-[#1E3A8A] pt-0.5">01</span>
                <span>
                  Click <strong>Download Kindle PDF</strong> above to save{' '}
                  <code className="font-index text-xs bg-[#EBE6DF] px-1 py-0.5">
                    {PDF_META.filename}
                  </code>
                  .
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-index text-xs font-semibold text-[#1E3A8A] pt-0.5">02</span>
                <span>
                  Connect your Kindle via USB cable and open the mounted <strong>Kindle</strong> drive on your computer.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-index text-xs font-semibold text-[#1E3A8A] pt-0.5">03</span>
                <span>
                  Copy the PDF directly into the <code className="font-index text-xs bg-[#EBE6DF] px-1 py-0.5">documents/</code> folder, eject safely, and open from your Kindle library with full Table of Contents bookmarks.
                </span>
              </li>
            </ol>
            <div className="pt-2 border-t border-[#D6D0C6] grid grid-cols-2 gap-2 text-xs text-[#57534E]">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                <span>Zero-clipping margins</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                <span>Full macrons & breves</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                <span>Pure #000 E-Ink contrast</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                <span>101-Lesson PDF Outline</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 6-inch Kindle Device Frame */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full max-w-[390px] bg-[#262523] p-5 sm:p-6 shadow-xl border border-[#3F3D39]">
            {/* Top bezel subtle imprint */}
            <div className="flex items-center justify-between text-[10px] font-index tracking-[0.2em] text-[#A8A29E] uppercase mb-3">
              <span>6" E-INK · 90×122 MM</span>
              <span>300 PPI VIEWPORT</span>
            </div>

            {/* E-Ink Screen with ~90:122 aspect ratio */}
            <div className="eink-screen border border-[#57534E] aspect-[90/122] flex flex-col justify-between p-4 sm:p-5 text-[#11100F] overflow-hidden">
              {/* Top Kindle Running Header */}
              <div className="border-b border-[#44403C] pb-1.5 flex items-baseline justify-between gap-2 text-[10px] text-[#292524]">
                <span className="italic truncate">
                  {activeItem.kind === 'lesson'
                    ? activeItem.lesson.runningHeaderLeft
                    : `Grammatical Appendix · ${appendixSection?.numeral}`}
                </span>
                <span className="font-bold shrink-0">
                  {activeItem.kind === 'lesson'
                    ? activeItem.lesson.runningHeaderRight
                    : 'APPENDIX'}
                </span>
              </div>

              {/* Scrollable inner preview simulating single-column Kindle flow */}
              <div className={`flex-1 overflow-y-auto py-2.5 pr-1 space-y-2.5 ${textSizeClass}`}>
                {activeItem.kind === 'lesson' && activeItem.lesson.kind === 'standard' && (
                  <KindleStandardSample
                    lesson={activeItem.lesson}
                    side={einkSide}
                    onSwitchSide={setEinkSide}
                  />
                )}

                {activeItem.kind === 'lesson' && activeItem.lesson.kind === 'review' && (
                  <div className="space-y-2">
                    <div className="text-[10.5px] text-[#44403C]">
                      <strong>{activeItem.lesson.latinNumeralTitle}</strong> · <em>pp. {activeItem.lesson.pageRange}</em>
                    </div>
                    <div className="font-bold text-[14px] uppercase tracking-tight">
                      {activeItem.lesson.heading}
                    </div>
                    {activeItem.lesson.sections.slice(0, 3).map((sec, idx) => (
                      <div key={idx} className="space-y-1.5 pt-1">
                        {sec.title && <div className="font-bold text-[12.5px]">{sec.title}</div>}
                        {sec.blocks.slice(0, 2).map((b, bIdx) =>
                          b.type === 'table' && b.table ? (
                            <div key={bIdx} className="border border-[#78716C] text-[10.5px]">
                              <div className="bg-[#E5E2DA] px-2 py-1 font-bold border-b border-[#78716C]">
                                {b.table.headers.join(' | ')}
                              </div>
                              {b.table.rows.slice(0, 4).map((r, rIdx) => (
                                <div key={rIdx} className="px-2 py-1 border-b last:border-b-0 border-[#D6D0C6]">
                                  <InlineFormattedText text={r.join('  ·  ')} />
                                </div>
                              ))}
                            </div>
                          ) : b.text ? (
                            <p key={bIdx}>
                              <InlineFormattedText text={b.text} />
                            </p>
                          ) : null
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {activeItem.kind === 'appendix' && appendixSection && (
                  <div className="space-y-2">
                    <div className="font-bold text-[13.5px]">
                      {appendixSection.numeral}. {appendixSection.title}
                    </div>
                    {appendixSection.blocks.map((b, bIdx) => {
                      if (b.type === 'table' && b.table) {
                        const isWide = b.table.headers.length > 4;
                        return (
                          <div key={bIdx} className="space-y-1">
                            {b.table.caption && (
                              <div className="font-bold text-[11px]">{b.table.caption}</div>
                            )}
                            {isWide ? (
                              <div className="space-y-1">
                                <div className="text-[9.5px] text-[#44403C] font-bold">
                                  {b.table.headers.join(' · ')}
                                </div>
                                {b.table.rows.slice(0, 6).map((row, rIdx) => (
                                  <div
                                    key={rIdx}
                                    className="border border-[#A8A29E] bg-[#EAE8E1]/60 px-2 py-1 text-[10.5px]"
                                  >
                                    <strong>{row[0]}</strong> —{' '}
                                    {b.table!.headers
                                      .slice(1)
                                      .map((h, i) =>
                                        row[i + 1] && row[i + 1] !== '—'
                                          ? `${h}: ${row[i + 1]}`
                                          : null
                                      )
                                      .filter(Boolean)
                                      .join(' | ')}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="border border-[#78716C] text-[10.5px]">
                                <div className="bg-[#E5E2DA] px-2 py-1 font-bold border-b border-[#78716C]">
                                  {b.table.headers.join(' | ')}
                                </div>
                                {b.table.rows.slice(0, 5).map((r, rIdx) => (
                                  <div key={rIdx} className="px-2 py-1 border-b last:border-b-0 border-[#D6D0C6]">
                                    <InlineFormattedText text={r.join('  ·  ')} />
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      }
                      if (b.text) {
                        return (
                          <p key={bIdx}>
                            <InlineFormattedText text={b.text} />
                          </p>
                        );
                      }
                      return null;
                    })}
                  </div>
                )}
              </div>

              {/* Bottom Kindle Footer */}
              <div className="border-t border-[#D6D0C6] pt-1.5 flex items-center justify-between text-[10px] text-[#57534E]">
                <span>Liberation Serif · UTF-8</span>
                <span>— Sample Kindle Folio —</span>
              </div>
            </div>

            {/* Bottom Bezel Mark & Latin/English Toggle for Standard L4+ */}
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="font-display italic text-sm text-[#D6D0C6] tracking-wide">
                kindle · latin edition
              </span>
              {activeItem.kind === 'lesson' &&
                activeItem.lesson.kind === 'standard' &&
                !activeItem.lesson.sequentialLayout && (
                  <div className="flex border border-[#57534E] text-[11px] font-index">
                    <button
                      type="button"
                      onClick={() => setEinkSide('latin')}
                      className={`px-2.5 py-1 transition-colors ${
                        einkSide === 'latin'
                          ? 'bg-[#F4F3EE] text-[#11100F] font-semibold'
                          : 'text-[#D6D0C6] hover:text-white'
                      }`}
                    >
                      Latin Side
                    </button>
                    <button
                      type="button"
                      onClick={() => setEinkSide('english')}
                      className={`px-2.5 py-1 transition-colors ${
                        einkSide === 'english'
                          ? 'bg-[#F4F3EE] text-[#11100F] font-semibold'
                          : 'text-[#D6D0C6] hover:text-white'
                      }`}
                    >
                      English Side
                    </button>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const KindleStandardSample: React.FC<{
  lesson: StandardLesson;
  side: 'latin' | 'english';
  onSwitchSide: (s: 'latin' | 'english') => void;
}> = ({ lesson, side }) => {
  if (lesson.sequentialLayout) {
    return (
      <div className="space-y-2">
        <div className="text-[10.5px] text-[#44403C]">
          <strong>{lesson.latinNumeralTitle}</strong> · <em>pp. {lesson.pageRange}</em>
        </div>
        <div className="font-bold text-[14.5px]">
          <InlineFormattedText text={lesson.latinHeading} />
        </div>
        <div className="font-bold text-[11.5px] tracking-wide text-[#292524]">
          {lesson.englishHeading}
        </div>
        {lesson.phrases.map((p) => (
          <div key={p.num} className="pt-1 border-t border-[#D6D0C6]/70 space-y-0.5">
            <div>
              <strong>{p.num}.</strong> <InlineFormattedText text={p.latin} />
            </div>
            {p.pronunciation && (
              <div className="text-[11px] text-[#44403C]">
                <em>Pron.:</em> <InlineFormattedText text={p.pronunciation} />
              </div>
            )}
            <div className="text-[#1C1917]">
              <InlineFormattedText text={p.english} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (side === 'latin') {
    return (
      <div className="space-y-2">
        <div className="text-[10.5px] text-[#44403C]">
          <strong>{lesson.latinNumeralTitle}</strong> · <em>pp. {lesson.pageRange}</em>
        </div>
        <div className="font-bold text-[14.5px]">
          <InlineFormattedText text={lesson.latinHeading} />
        </div>
        {lesson.illustrationCaption && (
          <div className="text-[11px] italic text-[#44403C]">
            [Illustration:] <InlineFormattedText text={lesson.illustrationCaption} />
          </div>
        )}
        <div className="space-y-1.5 pt-1">
          {lesson.phrases.map((p) => (
            <div key={p.num}>
              <strong>{p.num}.</strong> <InlineFormattedText text={p.latin} />
            </div>
          ))}
        </div>
        {lesson.pronuntiatio && (
          <div className="pt-1.5 border-t border-[#D6D0C6] text-[11.5px]">
            <strong>PRONUNTIATIO:</strong> <InlineFormattedText text={lesson.pronuntiatio} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="font-bold text-[13.5px] tracking-tight">{lesson.englishHeading}</div>
      <div className="space-y-1.5">
        {lesson.phrases.map((p) => (
          <div key={p.num}>
            <strong>{p.num}.</strong> <InlineFormattedText text={p.english} />
          </div>
        ))}
      </div>
      {lesson.notes.length > 0 && (
        <div className="pt-1.5 border-t border-[#D6D0C6] space-y-1.5 text-[11.5px]">
          <div className="font-bold">NOTES</div>
          {lesson.notes.slice(0, 3).map((n, idx) => (
            <div key={idx}>
              {n.id && <strong>{n.id} </strong>}
              <InlineFormattedText text={n.text} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
