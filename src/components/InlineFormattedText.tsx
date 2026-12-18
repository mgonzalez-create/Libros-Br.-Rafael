import React from 'react';
import { parseFormattedTokens } from '../utils/formattedText';

interface InlineFormattedTextProps {
  text: string;
  className?: string;
}

export const InlineFormattedText: React.FC<InlineFormattedTextProps> = ({ text, className }) => {
  const tokens = parseFormattedTokens(text);

  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.newline) {
          return <br key={idx} />;
        }

        let node: React.ReactNode = tok.text;

        if (tok.smallCaps) {
          node = (
            <span className="tracking-wide uppercase text-[0.86em]">
              {node}
            </span>
          );
        }
        if (tok.sup) {
          node = <sup className="text-[0.72em] leading-none align-super">{node}</sup>;
        }
        if (tok.italic) {
          node = <em className="italic">{node}</em>;
        }
        if (tok.bold) {
          node = <strong className="font-bold text-[#11100F]">{node}</strong>;
        }

        return <React.Fragment key={idx}>{node}</React.Fragment>;
      })}
    </span>
  );
};
