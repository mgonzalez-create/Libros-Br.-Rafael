import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import { BOOK_DATA } from '../src/data/book/index';
import {
  AppendixSection,
  FrontMatterPage,
  Lesson,
  ReviewLesson,
  StandardLesson,
  TableData,
  TextBlock,
} from '../src/data/book/types';
import { parseFormattedTokens, stripFormattingTags } from '../src/utils/formattedText';

interface PdfProfile {
  id: 'kindle' | 'standard';
  filename: string;
  dimensionsMm: string;
  pageWidth: number;
  pageHeight: number;
  marginX: number;
  marginTop: number;
  marginBottom: number;
  fontScale: number;
  maxGridCols: number;
  minColWidth: number;
  bilingualColumns: boolean;
  coverSubtitle: string;
  docTitle: string;
  docAuthor: string;
}

const KINDLE_PROFILE: PdfProfile = {
  id: 'kindle',
  filename: 'Assimil_Latin_Without_Toil_Kindle_6in.pdf',
  dimensionsMm: '90 × 122 mm (6" Kindle E-Ink)',
  pageWidth: 255.12, // 90 mm
  pageHeight: 345.83, // 122 mm
  marginX: 16,
  marginTop: 20,
  marginBottom: 22,
  fontScale: 1.0,
  maxGridCols: 4,
  minColWidth: 42,
  bilingualColumns: false,
  coverSubtitle: 'Formatted for 6-Inch Kindle E-Ink Readers (90 × 122 mm)',
  docTitle: 'Assimil: Latin Without Toil (English Kindle Edition)',
  docAuthor: 'C. Desessard (English 6" Kindle Edition)',
};

const STANDARD_PROFILE: PdfProfile = {
  id: 'standard',
  filename: 'Assimil_Latin_Without_Toil_Standard_A4.pdf',
  dimensionsMm: '210 × 297 mm (Standard A4)',
  pageWidth: 595.28, // A4 width
  pageHeight: 841.89, // A4 height
  marginX: 48,
  marginTop: 46,
  marginBottom: 48,
  fontScale: 1.06,
  maxGridCols: 8,
  minColWidth: 34,
  bilingualColumns: true,
  coverSubtitle: 'Standard A4 Desktop & Print Edition (210 × 297 mm)',
  docTitle: 'Assimil: Latin Without Toil (English Standard A4 Edition)',
  docAuthor: 'C. Desessard (English Standard A4 Edition)',
};

const FONT_DIR = '/usr/share/fonts/truetype/liberation';
const FONTS = {
  regular: path.join(FONT_DIR, 'LiberationSerif-Regular.ttf'),
  bold: path.join(FONT_DIR, 'LiberationSerif-Bold.ttf'),
  italic: path.join(FONT_DIR, 'LiberationSerif-Italic.ttf'),
  boldItalic: path.join(FONT_DIR, 'LiberationSerif-BoldItalic.ttf'),
};

const OUTPUT_DIR = path.resolve('public');
const META_TS = path.resolve('src/data/book/pdfMeta.ts');

type FontKey = 'regular' | 'bold' | 'italic' | 'boldItalic';

interface StyledSegment {
  text: string;
  font: FontKey;
  size: number;
  sup: boolean;
}

interface WrappedLine {
  segments: { text: string; font: FontKey; size: number; sup: boolean; width: number }[];
  isParagraphEnd?: boolean;
}

function normalizeForLiberationSerif(raw: string): string {
  return raw
    .replace(/ᵃ/g, '<sup>a</sup>')
    .replace(/ᵉ/g, '<sup>e</sup>')
    .replace(/₁/g, '1')
    .replace(/₂/g, '2')
    .replace(/⅓/g, '1/3');
}

function resolveFont(bold: boolean, italic: boolean): FontKey {
  if (bold && italic) return 'boldItalic';
  if (bold) return 'bold';
  if (italic) return 'italic';
  return 'regular';
}

class AssimilPdfBuilder {
  public doc: PDFKit.PDFDocument;
  public cursorY: number;
  public pageCount = 0;
  public readonly profile: PdfProfile;
  public readonly contentWidth: number;
  public readonly contentBottom: number;
  private spacingScale = 1.0;
  private keepSecondWaveOnPage = false;

  constructor(profile: PdfProfile) {
    this.profile = profile;
    this.contentWidth = profile.pageWidth - profile.marginX * 2;
    this.contentBottom = profile.pageHeight - profile.marginBottom;
    this.cursorY = profile.marginTop;

    this.doc = new PDFDocument({
      size: [profile.pageWidth, profile.pageHeight],
      margins: {
        top: profile.marginTop,
        bottom: profile.marginBottom,
        left: profile.marginX,
        right: profile.marginX,
      },
      bufferPages: true,
      autoFirstPage: true,
      info: {
        Title: profile.docTitle,
        Author: profile.docAuthor,
        Subject: 'Complete Assimil Latin Method — 101 Lessons, Grammar Appendix & Bibliography',
        Creator: 'Assimil Latin Without Toil PDF Builder',
      },
    });

    this.doc.registerFont('regular', FONTS.regular);
    this.doc.registerFont('bold', FONTS.bold);
    this.doc.registerFont('italic', FONTS.italic);
    this.doc.registerFont('boldItalic', FONTS.boldItalic);

    this.pageCount = 1;
  }

  private sz(base: number): number {
    return Number((base * this.profile.fontScale).toFixed(2));
  }

  public newPage(): void {
    this.doc.addPage({
      size: [this.profile.pageWidth, this.profile.pageHeight],
      margins: {
        top: this.profile.marginTop,
        bottom: this.profile.marginBottom,
        left: this.profile.marginX,
        right: this.profile.marginX,
      },
    });
    this.pageCount++;
    this.cursorY = this.profile.marginTop;
  }

  public ensureSpace(neededHeight: number, bottomLimit?: number): void {
    const limit = bottomLimit ?? this.contentBottom;
    if (this.cursorY + neededHeight > limit) {
      this.newPage();
    }
  }

  private measureSegment(text: string, font: FontKey, size: number): number {
    this.doc.font(font).fontSize(size);
    return this.doc.widthOfString(text);
  }

  private buildWrappedLines(
    rawText: string,
    maxWidth: number,
    baseSize: number,
    forceBold = false,
    forceItalic = false
  ): WrappedLine[] {
    const tokens = parseFormattedTokens(normalizeForLiberationSerif(rawText));

    const logicalLines: typeof tokens[] = [[]];
    for (const tok of tokens) {
      if (tok.newline) {
        logicalLines.push([]);
      } else {
        logicalLines[logicalLines.length - 1].push(tok);
      }
    }

    const wrappedLines: WrappedLine[] = [];

    for (const lineTokens of logicalLines) {
      if (lineTokens.length === 0) {
        wrappedLines.push({ segments: [], isParagraphEnd: true });
        continue;
      }

      const atoms: { isSpace: boolean; segs: StyledSegment[] }[] = [];
      let currentWord: StyledSegment[] = [];

      const flushWord = () => {
        if (currentWord.length > 0) {
          atoms.push({ isSpace: false, segs: currentWord });
          currentWord = [];
        }
      };

      for (const tok of lineTokens) {
        const font = resolveFont(tok.bold || forceBold, tok.italic || forceItalic);
        const size = tok.sup
          ? Math.max(6.2, baseSize * 0.72)
          : tok.smallCaps
            ? Math.max(7.2, baseSize * 0.88)
            : baseSize;
        const text = tok.smallCaps ? tok.text.toUpperCase() : tok.text;

        const parts = text.split(/( +)/);
        for (const part of parts) {
          if (!part) continue;
          if (/^ +$/.test(part)) {
            flushWord();
            atoms.push({
              isSpace: true,
              segs: [{ text: ' ', font, size: baseSize, sup: false }],
            });
          } else {
            currentWord.push({
              text: part,
              font,
              size,
              sup: tok.sup,
            });
          }
        }
      }
      flushWord();

      let currentLineSegs: {
        text: string;
        font: FontKey;
        size: number;
        sup: boolean;
        width: number;
      }[] = [];
      let currentWidth = 0;

      const pushCurrentLine = () => {
        while (
          currentLineSegs.length > 0 &&
          currentLineSegs[currentLineSegs.length - 1].text.trim() === ''
        ) {
          currentLineSegs.pop();
        }
        wrappedLines.push({ segments: currentLineSegs });
        currentLineSegs = [];
        currentWidth = 0;
      };

      for (const atom of atoms) {
        if (atom.isSpace) {
          if (currentLineSegs.length === 0) continue;
          const sw = this.measureSegment(' ', atom.segs[0].font, atom.segs[0].size);
          if (currentWidth + sw <= maxWidth) {
            currentLineSegs.push({
              text: ' ',
              font: atom.segs[0].font,
              size: atom.segs[0].size,
              sup: false,
              width: sw,
            });
            currentWidth += sw;
          } else {
            pushCurrentLine();
          }
          continue;
        }

        const measuredSegs = atom.segs.map((s) => ({
          ...s,
          width: this.measureSegment(s.text, s.font, s.size),
        }));
        const wordWidth = measuredSegs.reduce((acc, s) => acc + s.width, 0);

        if (currentWidth > 0 && currentWidth + wordWidth <= maxWidth) {
          currentLineSegs.push(...measuredSegs);
          currentWidth += wordWidth;
        } else if (wordWidth <= maxWidth) {
          if (currentLineSegs.length > 0) {
            pushCurrentLine();
          }
          currentLineSegs.push(...measuredSegs);
          currentWidth = wordWidth;
        } else {
          if (currentLineSegs.length > 0) {
            pushCurrentLine();
          }
          for (const seg of atom.segs) {
            for (const ch of seg.text) {
              const cw = this.measureSegment(ch, seg.font, seg.size);
              if (currentWidth > 0 && currentWidth + cw > maxWidth) {
                pushCurrentLine();
              }
              currentLineSegs.push({
                text: ch,
                font: seg.font,
                size: seg.size,
                sup: seg.sup,
                width: cw,
              });
              currentWidth += cw;
            }
          }
        }
      }

      if (currentLineSegs.length > 0) {
        pushCurrentLine();
      }
      if (wrappedLines.length > 0) {
        wrappedLines[wrappedLines.length - 1].isParagraphEnd = true;
      }
    }

    return wrappedLines;
  }

  public measureRichText(
    rawText: string,
    opts: {
      width?: number;
      fontSize?: number;
      lineHeight?: number;
      bold?: boolean;
      italic?: boolean;
    } = {}
  ): { lines: WrappedLine[]; height: number; lineHeight: number } {
    const width = opts.width ?? this.contentWidth;
    const fontSize = opts.fontSize ?? this.sz(10.5);
    const lineHeight = opts.lineHeight ?? fontSize * 1.32;
    const lines = this.buildWrappedLines(rawText, width, fontSize, opts.bold, opts.italic);
    const height = Math.max(lineHeight, lines.length * lineHeight);
    return { lines, height, lineHeight };
  }

  public renderLinesAt(
    lines: WrappedLine[],
    x: number,
    startY: number,
    lineHeight: number,
    baseSize: number,
    opts: { align?: 'left' | 'center' | 'right'; maxWidth?: number; color?: string } = {}
  ): void {
    const color = opts.color ?? '#000000';
    const maxWidth = opts.maxWidth ?? this.contentWidth;
    this.doc.fillColor(color);

    let y = startY;
    for (const line of lines) {
      const lineWidth = line.segments.reduce((s, seg) => s + seg.width, 0);
      let curX = x;
      if (opts.align === 'center') {
        curX = x + Math.max(0, (maxWidth - lineWidth) / 2);
      } else if (opts.align === 'right') {
        curX = x + Math.max(0, maxWidth - lineWidth);
      }

      for (const seg of line.segments) {
        const yOffset = seg.sup ? -baseSize * 0.25 : 0;
        this.doc
          .font(seg.font)
          .fontSize(seg.size)
          .text(seg.text, curX, y + yOffset, { lineBreak: false });
        curX += seg.width;
      }
      y += lineHeight;
    }
  }

  public drawRichParagraph(
    rawText: string,
    opts: {
      x?: number;
      width?: number;
      fontSize?: number;
      lineHeight?: number;
      spaceAfter?: number;
      bold?: boolean;
      italic?: boolean;
      align?: 'left' | 'center' | 'right';
      color?: string;
      keepTogether?: boolean;
    } = {}
  ): void {
    const x = opts.x ?? this.profile.marginX;
    const width = opts.width ?? this.contentWidth;
    const fontSize = opts.fontSize ?? this.sz(10.5);
    const lineHeight =
      (opts.lineHeight ?? fontSize * 1.32) * (this.spacingScale < 1 ? 0.96 : 1);
    const spaceAfter = (opts.spaceAfter ?? 4) * this.spacingScale;
    const align = opts.align ?? 'left';
    const color = opts.color ?? '#000000';

    const lines = this.buildWrappedLines(rawText, width, fontSize, opts.bold, opts.italic);
    if (lines.length === 0) return;

    const totalH = lines.length * lineHeight;
    if (opts.keepTogether && totalH <= this.contentBottom - this.profile.marginTop) {
      this.ensureSpace(totalH);
    }

    this.doc.fillColor(color);
    for (let i = 0; i < lines.length; i++) {
      if (i === 0 && lines.length >= 2) {
        this.ensureSpace(lineHeight * 2);
      } else {
        this.ensureSpace(lineHeight);
      }

      const line = lines[i];
      const lineWidth = line.segments.reduce((s, seg) => s + seg.width, 0);
      let curX = x;
      if (align === 'center') {
        curX = x + Math.max(0, (width - lineWidth) / 2);
      } else if (align === 'right') {
        curX = x + Math.max(0, width - lineWidth);
      }

      for (const seg of line.segments) {
        const yOffset = seg.sup ? -fontSize * 0.25 : 0;
        this.doc
          .font(seg.font)
          .fontSize(seg.size)
          .text(seg.text, curX, this.cursorY + yOffset, { lineBreak: false });
        curX += seg.width;
      }
      this.cursorY += lineHeight;
    }
    this.cursorY += spaceAfter;
  }

  public drawBilingualRow(leftText: string, rightText: string, baseSize = 10.2): void {
    const size = this.sz(baseSize);
    const gutter = 18;
    const colW = (this.contentWidth - gutter) / 2;
    const leftX = this.profile.marginX;
    const rightX = leftX + colW + gutter;

    const lhScale = this.spacingScale < 1 ? 0.96 : 1;
    const leftM = this.measureRichText(leftText, {
      width: colW,
      fontSize: size,
      lineHeight: size * 1.32 * lhScale,
    });
    const rightM = this.measureRichText(rightText, {
      width: colW,
      fontSize: size,
      lineHeight: size * 1.32 * lhScale,
    });
    const rowH = Math.max(leftM.height, rightM.height);
    const rowGap = 4 * this.spacingScale;

    if (rowH <= this.contentBottom - this.profile.marginTop) {
      this.ensureSpace(rowH + rowGap);
    }

    const y = this.cursorY;
    this.renderLinesAt(leftM.lines, leftX, y, leftM.lineHeight, size);

    // Subtle vertical gutter hairline
    this.doc
      .save()
      .strokeColor('#D0CCC4')
      .lineWidth(0.35)
      .moveTo(leftX + colW + gutter / 2, y)
      .lineTo(leftX + colW + gutter / 2, y + rowH - 2)
      .stroke()
      .restore();

    this.renderLinesAt(rightM.lines, rightX, y, rightM.lineHeight, size);
    this.cursorY = y + rowH + rowGap;
  }

  public drawDivider(spaceBefore = 4, spaceAfter = 6, weight = 0.45): void {
    const sb = spaceBefore * this.spacingScale;
    const sa = spaceAfter * this.spacingScale;
    this.ensureSpace(sb + sa + 2);
    this.cursorY += sb;
    this.doc
      .save()
      .strokeColor('#333333')
      .lineWidth(weight)
      .moveTo(this.profile.marginX, this.cursorY)
      .lineTo(this.profile.pageWidth - this.profile.marginX, this.cursorY)
      .stroke()
      .restore();
    this.cursorY += sa;
  }

  public drawRunningHeader(leftText: string, rightText: string): void {
    const headerSize = this.sz(7.8);
    this.ensureSpace(18);
    this.doc.fillColor('#222222');
    const cleanLeft = stripFormattingTags(normalizeForLiberationSerif(leftText))
      .replace(/<sup>/g, '')
      .replace(/<\/sup>/g, '');
    const cleanRight = stripFormattingTags(normalizeForLiberationSerif(rightText))
      .replace(/<sup>/g, '')
      .replace(/<\/sup>/g, '');

    this.doc.font('italic').fontSize(headerSize);
    const leftW = this.doc.widthOfString(cleanLeft);
    this.doc.font('bold').fontSize(headerSize);
    const rightW = this.doc.widthOfString(cleanRight);

    if (leftW + rightW + 12 <= this.contentWidth) {
      this.doc
        .font('italic')
        .fontSize(headerSize)
        .text(cleanLeft, this.profile.marginX, this.cursorY, { lineBreak: false });
      this.doc
        .font('bold')
        .fontSize(headerSize)
        .text(cleanRight, this.profile.pageWidth - this.profile.marginX - rightW, this.cursorY, {
          lineBreak: false,
        });
      this.cursorY += 11;
    } else {
      this.drawRichParagraph(cleanRight, {
        fontSize: headerSize,
        bold: true,
        spaceAfter: 1,
        align: 'right',
      });
      this.drawRichParagraph(cleanLeft, { fontSize: headerSize, italic: true, spaceAfter: 2 });
    }
    this.drawDivider(1, 6, 0.5);
  }

  public drawBoxedText(
    text: string,
    opts: { italic?: boolean; fontSize?: number; label?: string; isSecondWave?: boolean } = {}
  ): void {
    const fontSize = opts.fontSize ?? this.sz(9.5);
    const padX = 7;
    const padY = opts.isSecondWave && this.keepSecondWaveOnPage ? 4 : 5.5;
    const innerWidth = this.contentWidth - padX * 2;
    const fullText = opts.label ? `<b>${opts.label}</b> ${text}` : text;
    const measured = this.measureRichText(fullText, {
      width: innerWidth,
      fontSize,
      lineHeight: fontSize * 1.3,
      italic: opts.italic,
    });

    const bottomLimit =
      opts.isSecondWave && this.keepSecondWaveOnPage
        ? this.profile.pageHeight - 34
        : this.contentBottom;

    if (measured.height + padY * 2 <= bottomLimit - this.profile.marginTop) {
      this.ensureSpace(measured.height + padY * 2 + (opts.isSecondWave ? 2 : 5), bottomLimit);
      const boxTop = this.cursorY;
      this.doc
        .save()
        .fillColor('#F5F5F5')
        .strokeColor('#555555')
        .lineWidth(0.45)
        .rect(this.profile.marginX, boxTop, this.contentWidth, measured.height + padY * 2)
        .fillAndStroke()
        .restore();
      this.renderLinesAt(
        measured.lines,
        this.profile.marginX + padX,
        boxTop + padY,
        measured.lineHeight,
        fontSize
      );
      this.cursorY = boxTop + measured.height + padY * 2 + (opts.isSecondWave ? 3 : 6);
    } else {
      this.drawRichParagraph(fullText, {
        x: this.profile.marginX + 5,
        width: this.contentWidth - 5,
        fontSize,
        italic: opts.italic,
        spaceAfter: 5,
      });
    }
  }

  public drawTable(table: TableData): void {
    if (table.caption) {
      this.drawRichParagraph(table.caption, {
        fontSize: this.sz(9),
        bold: true,
        spaceAfter: 3,
      });
    }

    const colCount = table.headers.length;
    if (colCount === 0) return;

    const weights =
      table.colWidths && table.colWidths.length === colCount
        ? table.colWidths
        : new Array(colCount).fill(1);
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const colWidths = weights.map((w) => (w / totalWeight) * this.contentWidth);
    const minColW = Math.min(...colWidths);

    if (colCount > this.profile.maxGridCols || minColW < this.profile.minColWidth) {
      this.drawWideTableAsCards(table);
      return;
    }

    const baseTableSize = colCount >= 6 ? 7.8 : table.compact ? 8.3 : 8.8;
    const cellSize = this.sz(baseTableSize);
    const cellLineH = cellSize * 1.25;
    const padX = colCount >= 6 ? 2.5 : 3.5;
    const padY = 3;

    const measureRow = (cells: string[], isHeader: boolean) => {
      const measured = cells.map((cell, i) =>
        this.measureRichText(cell || '', {
          width: Math.max(16, colWidths[i] - padX * 2),
          fontSize: cellSize,
          lineHeight: cellLineH,
          bold: isHeader,
        })
      );
      const maxH = Math.max(...measured.map((m) => m.height));
      return { measured, rowH: maxH + padY * 2 };
    };

    const headerMeasured = measureRow(table.headers, true);

    const drawRowAt = (
      cells: ReturnType<typeof measureRow>,
      y: number,
      isHeader: boolean,
      isAlt: boolean
    ) => {
      let curX = this.profile.marginX;
      for (let i = 0; i < colCount; i++) {
        const w = colWidths[i];
        this.doc
          .save()
          .fillColor(isHeader ? '#E8E8E8' : isAlt ? '#F8F8F8' : '#FFFFFF')
          .strokeColor('#555555')
          .lineWidth(0.4)
          .rect(curX, y, w, cells.rowH)
          .fillAndStroke()
          .restore();
        this.renderLinesAt(
          cells.measured[i].lines,
          curX + padX,
          y + padY,
          cells.measured[i].lineHeight,
          cellSize
        );
        curX += w;
      }
    };

    const firstRow = table.rows[0] ? measureRow(table.rows[0], false) : null;
    this.ensureSpace(headerMeasured.rowH + (firstRow ? Math.min(firstRow.rowH, 40) : 0));

    drawRowAt(headerMeasured, this.cursorY, true, false);
    this.cursorY += headerMeasured.rowH;

    for (let r = 0; r < table.rows.length; r++) {
      const rowData = table.rows[r];
      const normalizedRow = Array.from({ length: colCount }, (_, idx) => rowData[idx] ?? '');
      const rm = measureRow(normalizedRow, false);

      if (this.cursorY + rm.rowH > this.contentBottom) {
        this.newPage();
        drawRowAt(headerMeasured, this.cursorY, true, false);
        this.cursorY += headerMeasured.rowH;
      }

      drawRowAt(rm, this.cursorY, false, r % 2 === 1);
      this.cursorY += rm.rowH;
    }

    this.cursorY += 5;
  }

  private drawWideTableAsCards(table: TableData): void {
    const size = this.sz(8.4);
    const lh = size * 1.28;
    const padX = 4;
    const padY = 3;

    const legend = table.headers.map((h) => `<b>${stripFormattingTags(h)}</b>`).join(' · ');
    this.drawRichParagraph(legend, {
      fontSize: this.sz(7.8),
      spaceAfter: 3,
      color: '#222222',
    });

    for (let r = 0; r < table.rows.length; r++) {
      const row = table.rows[r];
      const primary = row[0] || '';
      const restParts: string[] = [];
      for (let c = 1; c < table.headers.length; c++) {
        const val = (row[c] ?? '').trim();
        if (!val || val === '—' || val === '-') continue;
        const hdr = stripFormattingTags(table.headers[c]);
        restParts.push(`<i>${hdr}:</i> ${val}`);
      }
      const cardText =
        restParts.length > 0 ? `<b>${primary}</b> — ${restParts.join('  |  ')}` : `<b>${primary}</b>`;

      const measured = this.measureRichText(cardText, {
        width: this.contentWidth - padX * 2,
        fontSize: size,
        lineHeight: lh,
      });
      const boxH = measured.height + padY * 2;
      this.ensureSpace(boxH + 2);

      const y = this.cursorY;
      this.doc
        .save()
        .fillColor(r % 2 === 0 ? '#F6F6F6' : '#FFFFFF')
        .strokeColor('#AAAAAA')
        .lineWidth(0.35)
        .rect(this.profile.marginX, y, this.contentWidth, boxH)
        .fillAndStroke()
        .restore();

      this.renderLinesAt(measured.lines, this.profile.marginX + padX, y + padY, lh, size);
      this.cursorY = y + boxH + 1.5;
    }
    this.cursorY += 4;
  }

  public drawTextBlock(block: TextBlock): void {
    switch (block.type) {
      case 'heading':
        this.ensureSpace(26);
        this.drawRichParagraph(block.text || '', {
          fontSize: this.sz(12.5),
          bold: true,
          spaceAfter: 5,
          keepTogether: true,
        });
        break;
      case 'subheading':
        this.ensureSpace(20);
        this.drawRichParagraph(block.text || '', {
          fontSize: this.sz(10.8),
          bold: true,
          spaceAfter: 4,
          keepTogether: true,
        });
        break;
      case 'paragraph':
        this.drawRichParagraph(block.text || '', {
          fontSize: this.sz(10.2),
          spaceAfter: 4.5,
        });
        break;
      case 'note':
        this.drawBoxedText(block.text || '', { fontSize: this.sz(9.4) });
        break;
      case 'quote':
        this.drawRichParagraph(block.text || '', {
          x: this.profile.marginX + 8,
          width: this.contentWidth - 8,
          fontSize: this.sz(9.8),
          italic: true,
          spaceAfter: 4.5,
        });
        break;
      case 'verse':
        this.drawRichParagraph(block.text || '', {
          x: this.profile.marginX + 10,
          width: this.contentWidth - 10,
          fontSize: this.sz(9.8),
          spaceAfter: 4.5,
        });
        break;
      case 'list':
        if (block.items) {
          for (const item of block.items) {
            this.drawRichParagraph(`• ${item}`, {
              x: this.profile.marginX + 6,
              width: this.contentWidth - 6,
              fontSize: this.sz(9.8),
              spaceAfter: 3,
            });
          }
          this.cursorY += 2;
        }
        break;
      case 'table':
        if (block.table) {
          this.drawTable(block.table);
        }
        break;
      case 'divider':
        this.drawDivider(4, 6, 0.45);
        break;
    }
  }

  public drawCoverPage(): void {
    this.cursorY = this.profile.id === 'standard' ? 180 : 48;
    this.drawRichParagraph('“ASSIMIL” DAILY METHOD', {
      fontSize: this.sz(10),
      bold: true,
      align: 'center',
      spaceAfter: 16,
    });
    this.drawDivider(2, 18, 0.7);
    this.drawRichParagraph('LATIN WITHOUT TOIL', {
      fontSize: this.sz(20),
      bold: true,
      align: 'center',
      spaceAfter: 10,
    });
    this.drawRichParagraph('<i>Le Latin Sans Peine</i> — Complete English Edition', {
      fontSize: this.sz(11),
      align: 'center',
      spaceAfter: 14,
    });
    this.drawRichParagraph('BY <b>C. DESESSARD</b>', {
      fontSize: this.sz(11.5),
      align: 'center',
      spaceAfter: 6,
    });
    this.drawRichParagraph('<i>Illustrations referenced from Pierre Soymier & Robert Gring</i>', {
      fontSize: this.sz(9),
      align: 'center',
      spaceAfter: 22,
    });
    this.drawDivider(4, 16, 0.5);
    this.drawRichParagraph('100% Intact Original Latin · Direct Latin-to-English Translation', {
      fontSize: this.sz(9.2),
      bold: true,
      align: 'center',
      spaceAfter: 5,
    });
    this.drawRichParagraph(
      'Front Matter · 101 Lessons (14 Reviews) · Appendix (§§ 1–80) · Bibliographical Index',
      {
        fontSize: this.sz(8.6),
        align: 'center',
        spaceAfter: 20,
      }
    );
    this.drawRichParagraph(this.profile.coverSubtitle, {
      fontSize: this.sz(8.4),
      italic: true,
      align: 'center',
      spaceAfter: 0,
    });
  }

  public renderFrontMatterPage(page: FrontMatterPage, outlineParent: any): void {
    this.newPage();
    outlineParent.addItem(page.romanPage ? `${page.title} (${page.romanPage})` : page.title);
    if (page.romanPage) {
      this.drawRichParagraph(`Pages ${page.romanPage}`, {
        fontSize: this.sz(8),
        italic: true,
        align: 'right',
        spaceAfter: 2,
      });
    }
    this.drawRichParagraph(page.title.toUpperCase(), {
      fontSize: this.sz(12.8),
      bold: true,
      spaceAfter: 6,
    });
    this.drawDivider(0, 6, 0.5);
    for (const block of page.blocks) {
      this.drawTextBlock(block);
    }
  }

  public renderStandardLesson(lesson: StandardLesson, outlineParent: any): void {
    const isTight = this.profile.id === 'standard' && [52, 61, 82].includes(lesson.number);
    this.spacingScale = isTight ? 0.72 : 1.0;
    this.keepSecondWaveOnPage = isTight;

    this.newPage();
    const cleanTitle = stripFormattingTags(lesson.latinHeading);
    outlineParent.addItem(`Lesson ${lesson.number}: ${cleanTitle}`);

    this.drawRunningHeader(lesson.runningHeaderLeft, lesson.runningHeaderRight);

    this.drawRichParagraph(
      `<b>${lesson.latinNumeralTitle}</b>  ·  <i>pp. ${lesson.pageRange}</i>`,
      { fontSize: this.sz(8.8), spaceAfter: 2, color: '#333333' }
    );

    if (this.profile.bilingualColumns && !lesson.sequentialLayout) {
      this.drawBilingualRow(`<b>${lesson.latinHeading}</b>`, `<b>${lesson.englishHeading}</b>`, 11.8);
    } else {
      this.drawRichParagraph(lesson.latinHeading, {
        fontSize: this.sz(12.5),
        bold: true,
        spaceAfter: 2,
      });
      this.drawRichParagraph(lesson.englishHeading, {
        fontSize: this.sz(10),
        bold: true,
        spaceAfter: 3,
        color: '#222222',
      });
    }

    if (lesson.latinAttribution || lesson.englishAttribution) {
      const attr = [lesson.latinAttribution, lesson.englishAttribution].filter(Boolean).join(' · ');
      this.drawRichParagraph(attr, { fontSize: this.sz(8.6), italic: true, spaceAfter: 3 });
    }

    if (lesson.illustrationCaption) {
      this.drawRichParagraph(`<i>[Illustration caption:]</i> ${lesson.illustrationCaption}`, {
        fontSize: this.sz(8.8),
        spaceAfter: 4,
      });
    }

    if (lesson.latinPreNotes && lesson.latinPreNotes.length > 0) {
      for (const b of lesson.latinPreNotes) {
        this.drawTextBlock(b);
      }
    }

    this.drawDivider(2, 6, 0.4);

    if (lesson.sequentialLayout) {
      for (const p of lesson.phrases) {
        const blockLines: string[] = [];
        blockLines.push(`<b>${p.num}.</b>  ${p.latin}`);
        if (p.pronunciation) {
          blockLines.push(`<i>Pron.:</i> ${p.pronunciation}`);
        }
        blockLines.push(p.english);
        if (p.inlineNote) {
          blockLines.push(`<i>Note:</i> ${p.inlineNote}`);
        }
        this.drawRichParagraph(blockLines.join('<br/>'), {
          fontSize: this.sz(10.2),
          spaceAfter: 5.5,
          keepTogether: true,
        });
      }
    } else if (this.profile.bilingualColumns) {
      // A4 bilingual parallel columns
      for (const p of lesson.phrases) {
        this.drawBilingualRow(`<b>${p.num}.</b>  ${p.latin}`, `<b>${p.num}.</b>  ${p.english}`, 10.2);
      }
    } else {
      // Kindle single-column: Latin side first
      for (const p of lesson.phrases) {
        this.drawRichParagraph(`<b>${p.num}.</b>  ${p.latin}`, {
          fontSize: this.sz(10.5),
          spaceAfter: 3.5,
          keepTogether: true,
        });
      }
    }

    if (lesson.pronuntiatio) {
      this.cursorY += 2;
      this.drawRichParagraph(`<b>PRONUNTIATIO:</b> ${lesson.pronuntiatio}`, {
        fontSize: this.sz(9.4),
        spaceAfter: 5,
      });
    }

    if (lesson.latinPostNotes && lesson.latinPostNotes.length > 0) {
      for (const b of lesson.latinPostNotes) {
        this.drawTextBlock(b);
      }
    }

    // Standard A4 renders Notes cleanly after dialogue/pronuntiatio, then bilingual Exercise/Proverbs/Songs
    if (this.profile.bilingualColumns) {
      if (lesson.notes && lesson.notes.length > 0) {
        this.drawDivider(3, 5, 0.4);
        this.drawRichParagraph('NOTES', {
          fontSize: this.sz(10.2),
          bold: true,
          spaceAfter: 3,
          keepTogether: true,
        });
        for (const note of lesson.notes) {
          const prefix = note.id ? `<b>${note.id}</b> ` : '';
          this.drawRichParagraph(`${prefix}${note.text}`, {
            fontSize: this.sz(9.5),
            spaceAfter: 3.5,
          });
          if (note.table) {
            this.drawTable(note.table);
          }
        }
      }

      if (!lesson.sequentialLayout && lesson.exercise) {
        this.drawDivider(3, 5, 0.4);
        this.drawBilingualRow('<b>EXERCITATIO</b>', '<b>EXERCISE</b>', 10.2);
        if (lesson.exercise.intro) {
          this.drawRichParagraph(lesson.exercise.intro, {
            fontSize: this.sz(9.4),
            italic: true,
            spaceAfter: 3,
          });
        }
        for (const ex of lesson.exercise.items) {
          this.drawBilingualRow(`<b>${ex.num}.</b>  ${ex.latin}`, `<b>${ex.num}.</b>  ${ex.english}`, 9.8);
        }
        if (lesson.exercise.latinFootnote) {
          this.drawRichParagraph(lesson.exercise.latinFootnote, {
            fontSize: this.sz(8.8),
            italic: true,
            spaceAfter: 3,
          });
        }
        if (lesson.exercise.postNotes) {
          for (const pn of lesson.exercise.postNotes) {
            this.drawRichParagraph(pn, { fontSize: this.sz(9.2), spaceAfter: 3 });
          }
        }
        if (lesson.exercise.secondTitle && lesson.exercise.secondItems) {
          this.cursorY += 3;
          this.drawBilingualRow(`<b>${lesson.exercise.secondTitle}</b>`, '<b>SECOND EXERCISE</b>', 9.8);
          for (const ex of lesson.exercise.secondItems) {
            this.drawBilingualRow(`<b>${ex.num}.</b>  ${ex.latin}`, `<b>${ex.num}.</b>  ${ex.english}`, 9.8);
          }
          if (lesson.exercise.secondPostNotes) {
            for (const pn of lesson.exercise.secondPostNotes) {
              this.drawRichParagraph(pn, { fontSize: this.sz(9.2), spaceAfter: 3 });
            }
          }
        }
      }

      if (lesson.proverbs) {
        this.cursorY += 3;
        this.drawBilingualRow(
          `<b>${lesson.proverbs.latinTitle}</b>`,
          `<b>${lesson.proverbs.englishTitle}</b>`,
          10
        );
        for (const item of lesson.proverbs.items) {
          this.drawBilingualRow(
            `<b>${item.num}.</b>  ${item.latin}`,
            `<b>${item.num}.</b>  ${item.english}`,
            9.8
          );
        }
      }

      if (lesson.curiosity) {
        this.cursorY += 3;
        this.drawBilingualRow(
          `<b>${lesson.curiosity.latinTitle}</b>`,
          `<b>${lesson.curiosity.englishTitle}</b>`,
          10
        );
        this.drawBilingualRow(lesson.curiosity.latinText, lesson.curiosity.englishText, 9.6);
        if (lesson.curiosity.commentary) {
          this.drawRichParagraph(lesson.curiosity.commentary, { fontSize: this.sz(9.2), spaceAfter: 3.5 });
        }
      }

      if (lesson.song) {
        this.cursorY += 3;
        this.drawBilingualRow(
          `<b>${lesson.song.latinTitle ? `${lesson.song.latinHeading} — ${lesson.song.latinTitle}` : lesson.song.latinHeading}</b>`,
          `<b>${lesson.song.englishTitle ? `${lesson.song.englishHeading} — ${lesson.song.englishTitle}` : lesson.song.englishHeading}</b>`,
          10
        );
        for (const st of lesson.song.stanzas) {
          const prefix = st.num ? `<b>${st.num}</b> ` : '';
          this.drawBilingualRow(prefix + st.latinLines.join('<br/>'), prefix + st.englishLines.join('<br/>'), 9.6);
        }
        if (lesson.song.englishSourceNote || lesson.song.sourceNote) {
          this.drawRichParagraph(lesson.song.englishSourceNote || lesson.song.sourceNote || '', {
            fontSize: this.sz(8.6),
            italic: true,
            spaceAfter: 3,
          });
        }
        if (lesson.song.extraNotes) {
          for (const en of lesson.song.extraNotes) {
            this.drawRichParagraph(en, { fontSize: this.sz(9.2), spaceAfter: 3 });
          }
        }
      }

      if (lesson.latinClosingNote) {
        this.drawRichParagraph(lesson.latinClosingNote, {
          fontSize: this.sz(9.2),
          italic: true,
          spaceAfter: 4,
        });
      }
    } else {
      // Kindle sequential flow: Latin Exercitatio / Proverbs / Curiosity / Song first, then English side
      if (!lesson.sequentialLayout && lesson.exercise) {
        this.cursorY += 2;
        this.drawRichParagraph('EXERCITATIO', {
          fontSize: this.sz(10.5),
          bold: true,
          spaceAfter: 3,
          keepTogether: true,
        });
        if (lesson.exercise.intro) {
          this.drawRichParagraph(lesson.exercise.intro, {
            fontSize: this.sz(9.4),
            italic: true,
            spaceAfter: 3,
          });
        }
        for (const ex of lesson.exercise.items) {
          this.drawRichParagraph(`<b>${ex.num}.</b>  ${ex.latin}`, {
            fontSize: this.sz(10),
            spaceAfter: 3,
            keepTogether: true,
          });
        }
        if (lesson.exercise.latinFootnote) {
          this.drawRichParagraph(lesson.exercise.latinFootnote, {
            fontSize: this.sz(8.8),
            italic: true,
            spaceAfter: 3,
          });
        }
        if (lesson.exercise.secondTitle && lesson.exercise.secondItems) {
          this.drawRichParagraph(lesson.exercise.secondTitle, {
            fontSize: this.sz(10),
            bold: true,
            spaceAfter: 3,
          });
          for (const ex of lesson.exercise.secondItems) {
            this.drawRichParagraph(`<b>${ex.num}.</b>  ${ex.latin}`, {
              fontSize: this.sz(10),
              spaceAfter: 3,
              keepTogether: true,
            });
          }
        }
      }

      if (lesson.proverbs) {
        this.cursorY += 2;
        this.drawRichParagraph(lesson.proverbs.latinTitle, {
          fontSize: this.sz(10.2),
          bold: true,
          spaceAfter: 3,
        });
        for (const item of lesson.proverbs.items) {
          this.drawRichParagraph(`<b>${item.num}.</b>  ${item.latin}`, {
            fontSize: this.sz(10),
            spaceAfter: 3,
            keepTogether: true,
          });
        }
      }

      if (lesson.curiosity) {
        this.cursorY += 2;
        this.drawRichParagraph(lesson.curiosity.latinTitle, {
          fontSize: this.sz(10.2),
          bold: true,
          spaceAfter: 2.5,
        });
        this.drawRichParagraph(lesson.curiosity.latinText, {
          fontSize: this.sz(9.8),
          spaceAfter: 4,
        });
      }

      if (lesson.song) {
        this.cursorY += 2;
        this.drawRichParagraph(
          lesson.song.latinTitle
            ? `${lesson.song.latinHeading} — ${lesson.song.latinTitle}`
            : lesson.song.latinHeading,
          { fontSize: this.sz(10.2), bold: true, spaceAfter: 3 }
        );
        for (const st of lesson.song.stanzas) {
          const prefix = st.num ? `<b>${st.num}</b> ` : '';
          this.drawRichParagraph(prefix + st.latinLines.join('<br/>'), {
            x: this.profile.marginX + 8,
            width: this.contentWidth - 8,
            fontSize: this.sz(9.8),
            spaceAfter: 3.5,
            keepTogether: true,
          });
        }
        if (lesson.song.sourceNote) {
          this.drawRichParagraph(lesson.song.sourceNote, {
            fontSize: this.sz(8.6),
            italic: true,
            spaceAfter: 3,
          });
        }
      }

      if (lesson.latinClosingNote) {
        this.drawRichParagraph(lesson.latinClosingNote, {
          fontSize: this.sz(9.2),
          italic: true,
          spaceAfter: 4,
        });
      }

      if (!lesson.sequentialLayout) {
        this.drawDivider(4, 6, 0.5);
        this.drawRichParagraph(lesson.englishHeading, {
          fontSize: this.sz(11.2),
          bold: true,
          spaceAfter: 4,
          keepTogether: true,
        });
        for (const p of lesson.phrases) {
          this.drawRichParagraph(`<b>${p.num}.</b>  ${p.english}`, {
            fontSize: this.sz(10.2),
            spaceAfter: 3.5,
            keepTogether: true,
          });
        }
      }

      if (lesson.notes && lesson.notes.length > 0) {
        this.drawDivider(3, 5, 0.4);
        this.drawRichParagraph('NOTES', {
          fontSize: this.sz(10.2),
          bold: true,
          spaceAfter: 3,
          keepTogether: true,
        });
        for (const note of lesson.notes) {
          const prefix = note.id ? `<b>${note.id}</b> ` : '';
          this.drawRichParagraph(`${prefix}${note.text}`, {
            fontSize: this.sz(9.5),
            spaceAfter: 3.5,
          });
          if (note.table) {
            this.drawTable(note.table);
          }
        }
      }

      if (!lesson.sequentialLayout && lesson.exercise) {
        this.cursorY += 2;
        this.drawRichParagraph('EXERCISE', {
          fontSize: this.sz(10.2),
          bold: true,
          spaceAfter: 3,
          keepTogether: true,
        });
        for (const ex of lesson.exercise.items) {
          this.drawRichParagraph(`<b>${ex.num}.</b>  ${ex.english}`, {
            fontSize: this.sz(9.8),
            spaceAfter: 3,
            keepTogether: true,
          });
        }
        if (lesson.exercise.postNotes) {
          for (const pn of lesson.exercise.postNotes) {
            this.drawRichParagraph(pn, { fontSize: this.sz(9.2), spaceAfter: 3 });
          }
        }
        if (lesson.exercise.secondItems) {
          this.drawRichParagraph('SECOND EXERCISE', {
            fontSize: this.sz(9.8),
            bold: true,
            spaceAfter: 2.5,
          });
          for (const ex of lesson.exercise.secondItems) {
            this.drawRichParagraph(`<b>${ex.num}.</b>  ${ex.english}`, {
              fontSize: this.sz(9.8),
              spaceAfter: 3,
              keepTogether: true,
            });
          }
          if (lesson.exercise.secondPostNotes) {
            for (const pn of lesson.exercise.secondPostNotes) {
              this.drawRichParagraph(pn, { fontSize: this.sz(9.2), spaceAfter: 3 });
            }
          }
        }
      }

      if (lesson.proverbs) {
        this.cursorY += 2;
        this.drawRichParagraph(lesson.proverbs.englishTitle, {
          fontSize: this.sz(10),
          bold: true,
          spaceAfter: 3,
        });
        for (const item of lesson.proverbs.items) {
          this.drawRichParagraph(`<b>${item.num}.</b>  ${item.english}`, {
            fontSize: this.sz(9.8),
            spaceAfter: 3,
            keepTogether: true,
          });
        }
      }

      if (lesson.curiosity) {
        this.cursorY += 2;
        this.drawRichParagraph(lesson.curiosity.englishTitle, {
          fontSize: this.sz(10),
          bold: true,
          spaceAfter: 2.5,
        });
        this.drawRichParagraph(lesson.curiosity.englishText, { fontSize: this.sz(9.6), spaceAfter: 3 });
        if (lesson.curiosity.commentary) {
          this.drawRichParagraph(lesson.curiosity.commentary, { fontSize: this.sz(9.2), spaceAfter: 3.5 });
        }
      }

      if (lesson.song) {
        this.cursorY += 2;
        this.drawRichParagraph(
          lesson.song.englishTitle
            ? `${lesson.song.englishHeading} — ${lesson.song.englishTitle}`
            : lesson.song.englishHeading,
          { fontSize: this.sz(10), bold: true, spaceAfter: 3 }
        );
        for (const st of lesson.song.stanzas) {
          const prefix = st.num ? `<b>${st.num}</b> ` : '';
          this.drawRichParagraph(prefix + st.englishLines.join('<br/>'), {
            x: this.profile.marginX + 8,
            width: this.contentWidth - 8,
            fontSize: this.sz(9.6),
            spaceAfter: 3.5,
            keepTogether: true,
          });
        }
        if (lesson.song.englishSourceNote) {
          this.drawRichParagraph(lesson.song.englishSourceNote, {
            fontSize: this.sz(8.6),
            italic: true,
            spaceAfter: 3,
          });
        }
        if (lesson.song.extraNotes) {
          for (const en of lesson.song.extraNotes) {
            this.drawRichParagraph(en, { fontSize: this.sz(9.2), spaceAfter: 3 });
          }
        }
      }
    }

    if (lesson.closingRemarks && lesson.closingRemarks.length > 0) {
      this.drawDivider(2, 4, 0.35);
      for (const rem of lesson.closingRemarks) {
        this.drawRichParagraph(rem, { fontSize: this.sz(9.4), spaceAfter: 3.5 });
      }
    }

    if (lesson.secondWavePrompt) {
      this.drawBoxedText(lesson.secondWavePrompt, {
        fontSize: this.sz(9.1),
        isSecondWave: true,
      });
    }
    this.spacingScale = 1.0;
    this.keepSecondWaveOnPage = false;
  }

  public renderReviewLesson(lesson: ReviewLesson, outlineParent: any): void {
    const isTight = this.profile.id === 'standard' && lesson.number === 63;
    this.spacingScale = isTight ? 0.72 : 1.0;
    this.keepSecondWaveOnPage = isTight;

    this.newPage();
    outlineParent.addItem(`Lesson ${lesson.number} (Review): ${lesson.heading}`);

    this.drawRunningHeader(lesson.runningHeaderLeft, lesson.runningHeaderRight);

    this.drawRichParagraph(
      `<b>${lesson.latinNumeralTitle}</b>  ·  <i>pp. ${lesson.pageRange}</i>`,
      { fontSize: this.sz(8.8), spaceAfter: 2, color: '#333333' }
    );
    this.drawRichParagraph(lesson.heading.toUpperCase(), {
      fontSize: this.sz(12.5),
      bold: true,
      spaceAfter: 2,
    });
    if (lesson.subtitle) {
      this.drawRichParagraph(lesson.subtitle, { fontSize: this.sz(9.6), italic: true, spaceAfter: 3 });
    }
    if (lesson.illustrationCaption) {
      this.drawRichParagraph(`<i>[Illustration caption:]</i> ${lesson.illustrationCaption}`, {
        fontSize: this.sz(8.8),
        spaceAfter: 4,
      });
    }
    this.drawDivider(2, 6, 0.5);

    for (const sec of lesson.sections) {
      if (sec.title) {
        this.ensureSpace(22);
        this.drawRichParagraph(sec.title, {
          fontSize: this.sz(10.6),
          bold: true,
          spaceAfter: 4,
          keepTogether: true,
        });
      }
      for (const b of sec.blocks) {
        this.drawTextBlock(b);
      }
    }

    if (lesson.secondWavePrompt) {
      this.drawBoxedText(lesson.secondWavePrompt, {
        fontSize: this.sz(9.1),
        isSecondWave: true,
      });
    }
    this.spacingScale = 1.0;
    this.keepSecondWaveOnPage = false;
  }

  public renderAppendixSection(sec: AppendixSection, outlineParent: any): void {
    this.ensureSpace(50);
    const label = sec.numeral ? `${sec.numeral} — ${sec.title}` : sec.title;
    outlineParent.addItem(stripFormattingTags(label));

    if (sec.part) {
      this.drawRichParagraph(sec.part.toUpperCase(), {
        fontSize: this.sz(9),
        bold: true,
        spaceAfter: 2,
        color: '#333333',
      });
    }
    if (sec.subpart) {
      this.drawRichParagraph(sec.subpart, {
        fontSize: this.sz(8.8),
        italic: true,
        spaceAfter: 2,
      });
    }

    this.drawRichParagraph(sec.numeral ? `<b>${sec.numeral}.</b>  ${sec.title}` : sec.title, {
      fontSize: this.sz(11.4),
      bold: true,
      spaceAfter: 4,
      keepTogether: true,
    });

    for (const b of sec.blocks) {
      this.drawTextBlock(b);
    }
    this.drawDivider(3, 6, 0.35);
  }

  public renderBibliography(outlineParent: any): void {
    this.newPage();
    outlineParent.addItem('Bibliographical Index & Colophon');
    const bib = BOOK_DATA.bibliography;

    this.drawRichParagraph(bib.title.toUpperCase(), {
      fontSize: this.sz(12.5),
      bold: true,
      spaceAfter: 5,
    });
    this.drawDivider(0, 5, 0.5);
    this.drawRichParagraph(bib.intro, { fontSize: this.sz(9.8), spaceAfter: 5 });

    for (const cat of bib.categories) {
      this.ensureSpace(24);
      this.drawRichParagraph(cat.heading, {
        fontSize: this.sz(10.4),
        bold: true,
        spaceAfter: 3,
        keepTogether: true,
      });
      if (cat.note) {
        this.drawRichParagraph(cat.note, { fontSize: this.sz(9.2), italic: true, spaceAfter: 3 });
      }
      for (const entry of cat.entries) {
        this.drawRichParagraph(`• ${entry}`, {
          x: this.profile.marginX + 5,
          width: this.contentWidth - 5,
          fontSize: this.sz(9.4),
          spaceAfter: 3,
        });
      }
      this.cursorY += 3;
    }

    this.drawDivider(4, 6, 0.5);
    for (const line of bib.colophon) {
      this.drawRichParagraph(line, {
        fontSize: this.sz(8.6),
        align: 'center',
        spaceAfter: 3,
      });
    }
  }

  public stampPageNumbers(): void {
    const range = this.doc.bufferedPageRange();
    const footerSize = this.sz(7.8);
    const footerY = this.profile.pageHeight - (this.profile.id === 'standard' ? 28 : 14);
    for (let i = 1; i < range.count; i++) {
      this.doc.switchToPage(range.start + i);
      const label = `— ${i + 1} / ${range.count} —`;
      this.doc.font('regular').fontSize(footerSize).fillColor('#444444');
      const w = this.doc.widthOfString(label);
      this.doc.text(label, (this.profile.pageWidth - w) / 2, footerY, { lineBreak: false });
    }
  }
}

async function generateProfilePdf(profile: PdfProfile) {
  const outPath = path.join(OUTPUT_DIR, profile.filename);
  const builder = new AssimilPdfBuilder(profile);
  const stream = fs.createWriteStream(outPath);
  builder.doc.pipe(stream);

  const rootOutline = builder.doc.outline;

  builder.drawCoverPage();

  const fmOutline = rootOutline.addItem('Front Matter');
  for (const fm of BOOK_DATA.frontMatter) {
    builder.renderFrontMatterPage(fm, fmOutline);
  }

  const lessonsOutline = rootOutline.addItem('Lessons 1–101');
  const groups = [
    { label: 'Lessons 1–14 (First Fortnight)', min: 1, max: 14 },
    { label: 'Lessons 15–28', min: 15, max: 28 },
    { label: 'Lessons 29–42', min: 29, max: 42 },
    { label: 'Lessons 43–56 (Second Wave Begins at 50)', min: 43, max: 56 },
    { label: 'Lessons 57–70', min: 57, max: 70 },
    { label: 'Lessons 71–84 (Unmarked Stress)', min: 71, max: 84 },
    { label: 'Lessons 85–95', min: 85, max: 95 },
    { label: 'Lessons 96–101', min: 96, max: 101 },
  ];

  for (const grp of groups) {
    const grpOutline = lessonsOutline.addItem(grp.label);
    const slice = BOOK_DATA.lessons.filter(
      (l: Lesson) => l.number >= grp.min && l.number <= grp.max
    );
    for (const lesson of slice) {
      if (lesson.kind === 'standard') {
        builder.renderStandardLesson(lesson, grpOutline);
      } else {
        builder.renderReviewLesson(lesson, grpOutline);
      }
    }
  }

  builder.newPage();
  const appOutline = rootOutline.addItem('Grammatical Appendix (§§ 1–80)');
  builder.drawRichParagraph('GRAMMATICAL APPENDIX', {
    fontSize: 13 * profile.fontScale,
    bold: true,
    spaceAfter: 5,
  });
  builder.drawDivider(0, 6, 0.5);
  for (const sec of BOOK_DATA.appendix) {
    builder.renderAppendixSection(sec, appOutline);
  }

  builder.renderBibliography(rootOutline);
  builder.stampPageNumbers();

  builder.doc.end();

  await new Promise<void>((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  const stats = fs.statSync(outPath);
  const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
  console.log(`Generated ${outPath}: ${builder.pageCount} pages, ${sizeMB} MB`);

  return {
    filename: profile.filename,
    downloadUrl: `/${profile.filename}`,
    pageCount: builder.pageCount,
    fileSizeBytes: stats.size,
    fileSizeMB: sizeMB,
    dimensionsMm: profile.dimensionsMm,
    fontFamily: 'Liberation Serif (Embedded UTF-8)',
    generatedAt: new Date().toISOString(),
  };
}

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const kindleMeta = await generateProfilePdf(KINDLE_PROFILE);
  const standardMeta = await generateProfilePdf(STANDARD_PROFILE);

  fs.writeFileSync(
    META_TS,
    `export const PDF_META = ${JSON.stringify(kindleMeta, null, 2)} as const;\n\nexport const STANDARD_PDF_META = ${JSON.stringify(standardMeta, null, 2)} as const;\n`,
    'utf8'
  );
}

main().catch((err) => {
  console.error('Failed to build PDFs:', err);
  process.exit(1);
});
