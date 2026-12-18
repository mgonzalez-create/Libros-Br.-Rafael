import React from 'react';
import { TableData, TextBlock } from '../data/book/types';
import { InlineFormattedText } from './InlineFormattedText';

export const BookTable: React.FC<{ table: TableData; compactMode?: boolean }> = ({
  table,
  compactMode = false,
}) => {
  return (
    <div className="my-4">
      {table.caption && (
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#57534E] font-index">
          <InlineFormattedText text={table.caption} />
        </div>
      )}
      <div className="overflow-x-auto border border-[#D6D0C6] bg-[#FBF9F5]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#EBE6DF] border-b border-[#D6D0C6]">
              {table.headers.map((hdr, idx) => (
                <th
                  key={idx}
                  className={`${
                    compactMode || table.compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'
                  } font-semibold text-[#1C1917] border-r last:border-r-0 border-[#D6D0C6] align-top`}
                >
                  <InlineFormattedText text={hdr} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={`border-b last:border-b-0 border-[#D6D0C6] ${
                  rIdx % 2 === 1 ? 'bg-[#F5F2EC]' : 'bg-[#FBF9F5]'
                }`}
              >
                {table.headers.map((_, cIdx) => (
                  <td
                    key={cIdx}
                    className={`${
                      compactMode || table.compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'
                    } text-[#1C1917] border-r last:border-r-0 border-[#D6D0C6] align-top leading-relaxed`}
                  >
                    <InlineFormattedText text={row[cIdx] ?? ''} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const BlockRenderer: React.FC<{ blocks: TextBlock[]; compact?: boolean }> = ({
  blocks,
  compact = false,
}) => {
  return (
    <div className={compact ? 'space-y-2.5' : 'space-y-3.5'}>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'heading':
            return (
              <h3
                key={idx}
                className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] pt-2"
              >
                <InlineFormattedText text={block.text || ''} />
              </h3>
            );
          case 'subheading':
            return (
              <h4
                key={idx}
                className="text-sm font-semibold uppercase tracking-[0.08em] text-[#78350F] pt-2"
              >
                <InlineFormattedText text={block.text || ''} />
              </h4>
            );
          case 'paragraph':
            return (
              <p
                key={idx}
                className={`${
                  compact ? 'text-[15px]' : 'text-[16px]'
                } leading-[1.68] text-[#1C1917] latin-tonic`}
              >
                <InlineFormattedText text={block.text || ''} />
              </p>
            );
          case 'note':
            return (
              <div
                key={idx}
                className="border border-[#D6D0C6] bg-[#EBE6DF]/60 px-4 py-3 text-[14.5px] leading-[1.62] text-[#1C1917]"
              >
                <InlineFormattedText text={block.text || ''} />
              </div>
            );
          case 'quote':
            return (
              <blockquote
                key={idx}
                className="border-y border-[#D6D0C6] bg-[#F5F2EC] px-4 py-3 italic text-[15px] leading-[1.65] text-[#292524]"
              >
                <InlineFormattedText text={block.text || ''} />
              </blockquote>
            );
          case 'verse':
            return (
              <div
                key={idx}
                className="pl-5 py-1 text-[15px] leading-[1.7] text-[#1C1917] font-book"
              >
                <InlineFormattedText text={block.text || ''} />
              </div>
            );
          case 'list':
            return (
              <ul key={idx} className="space-y-1.5 pl-5 list-disc text-[15px] leading-[1.65] text-[#1C1917]">
                {(block.items || []).map((item, iIdx) => (
                  <li key={iIdx}>
                    <InlineFormattedText text={item} />
                  </li>
                ))}
              </ul>
            );
          case 'table':
            return block.table ? <BookTable key={idx} table={block.table} compactMode={compact} /> : null;
          case 'divider':
            return <hr key={idx} className="border-t border-[#D6D0C6] my-4" />;
          default:
            return null;
        }
      })}
    </div>
  );
};
