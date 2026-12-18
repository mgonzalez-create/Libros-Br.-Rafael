export interface TextToken {
  text: string;
  bold: boolean;
  italic: boolean;
  sup: boolean;
  smallCaps: boolean;
  newline?: boolean;
}

const TAG_REGEX = /(<\/?(?:b|i|bi|sup|span)(?:\s+[^>]*)?>|<br\s*\/?>)/gi;

/**
 * Parses Assimil inline formatting tags (`<b>`, `<i>`, `<bi>`, `<sup>`, `<span style="font-variant:small-caps">`, `<br/>`, `&nbsp;`)
 * into a flat array of styled text tokens, gracefully tolerating any unmatched closing tags.
 */
export function parseFormattedTokens(input: string): TextToken[] {
  if (!input) return [];
  const normalized = input.replace(/&nbsp;/g, ' ');
  const parts = normalized.split(TAG_REGEX);

  const tokens: TextToken[] = [];
  let boldDepth = 0;
  let italicDepth = 0;
  let supDepth = 0;
  let smallCapsDepth = 0;

  for (const part of parts) {
    if (!part) continue;
    const lower = part.toLowerCase();

    if (lower === '<b>') {
      boldDepth++;
    } else if (lower === '</b>') {
      if (boldDepth > 0) boldDepth--;
    } else if (lower === '<i>') {
      italicDepth++;
    } else if (lower === '</i>') {
      if (italicDepth > 0) italicDepth--;
    } else if (lower === '<bi>') {
      boldDepth++;
      italicDepth++;
    } else if (lower === '</bi>') {
      if (boldDepth > 0) boldDepth--;
      if (italicDepth > 0) italicDepth--;
    } else if (lower === '<sup>') {
      supDepth++;
    } else if (lower === '</sup>') {
      if (supDepth > 0) supDepth--;
    } else if (lower.startsWith('<span')) {
      smallCapsDepth++;
    } else if (lower === '</span>') {
      if (smallCapsDepth > 0) smallCapsDepth--;
    } else if (lower === '<br>' || lower === '<br/>' || lower === '<br />') {
      tokens.push({
        text: '\n',
        bold: boldDepth > 0,
        italic: italicDepth > 0,
        sup: supDepth > 0,
        smallCaps: smallCapsDepth > 0,
        newline: true,
      });
    } else {
      // Split embedded newlines if any
      const lines = part.split('\n');
      lines.forEach((line, idx) => {
        if (idx > 0) {
          tokens.push({
            text: '\n',
            bold: boldDepth > 0,
            italic: italicDepth > 0,
            sup: supDepth > 0,
            smallCaps: smallCapsDepth > 0,
            newline: true,
          });
        }
        if (line.length > 0) {
          tokens.push({
            text: line,
            bold: boldDepth > 0,
            italic: italicDepth > 0,
            sup: supDepth > 0,
            smallCaps: smallCapsDepth > 0,
          });
        }
      });
    }
  }

  return tokens;
}

export function stripFormattingTags(input: string): string {
  return parseFormattedTokens(input)
    .map((t) => (t.newline ? ' ' : t.text))
    .join('');
}
