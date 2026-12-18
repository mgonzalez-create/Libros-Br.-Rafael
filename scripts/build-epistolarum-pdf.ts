import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import { EPISTOLARUM_BOOK } from '../src/data/epistolarum/index';
import { EpistolaEntry } from '../src/data/epistolarum/types';
import { parseFormattedTokens } from '../src/utils/formattedText';

const PAGE_W = 595.28; // A4 width (210 mm)
const PAGE_H = 841.89; // A4 height (297 mm)
const MARGIN_X = 62;
const MARGIN_TOP = 60;
const MARGIN_BOTTOM = 58;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const CONTENT_BOTTOM = PAGE_H - MARGIN_BOTTOM;

const FONT_DIR = '/usr/share/fonts/truetype/liberation';
const FONTS = {
  regular: path.join(FONT_DIR, 'LiberationSerif-Regular.ttf'),
  bold: path.join(FONT_DIR, 'LiberationSerif-Bold.ttf'),
  italic: path.join(FONT_DIR, 'LiberationSerif-Italic.ttf'),
  boldItalic: path.join(FONT_DIR, 'LiberationSerif-BoldItalic.ttf'),
};

const FILENAME = 'Epistolarum_Liber_Standard_A4.pdf';
const OUTPUT_PDF = path.resolve('public', FILENAME);
const OUTPUT_META = path.resolve('src/data/epistolarum/pdfMeta.ts');

type FontKey = 'regular' | 'bold' | 'italic' | 'boldItalic';

interface StyledWord {
  text: string;
  font: FontKey;
  size: number;
  width: number;
  isSpace: boolean;
}

function resolveFont(bold: boolean, italic: boolean): FontKey {
  if (bold && italic) return 'boldItalic';
  if (bold) return 'bold';
  if (italic) return 'italic';
  return 'regular';
}

interface OutlineNode {
  title: string;
  pageIndex: number; // 0-based
  children?: OutlineNode[];
}

class EpistolarumPdfBuilder {
  public doc: PDFKit.PDFDocument;
  public cursorY = MARGIN_TOP;
  public pageNumber = 0; // 1-based printed page index
  private headerLeft = '';
  private headerRight = '';
  private suppressChrome = true;
  private pageStarts = new Map<number, number>(); // ep_num -> content page number
  private monitumPage = 0;

  constructor(private recordLayout: boolean) {
    this.doc = new PDFDocument({
      size: 'A4',
      margins: { top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_X, right: MARGIN_X },
      bufferPages: true,
      autoFirstPage: false,
      info: {
        Title: 'Sanctæ Hildegardis Abbatissæ Epistolarum Liber',
        Author: 'Sancta Hildegardis Bingensis (Migne PL CXCVII)',
        Subject: 'Single-column readable Latin edition of Epistolæ I–CXLV',
        Keywords: 'Hildegardis, Epistolarum Liber, Patrologia Latina, Latin, Epistolæ',
      },
    });
    this.doc.registerFont('regular', FONTS.regular);
    this.doc.registerFont('bold', FONTS.bold);
    this.doc.registerFont('italic', FONTS.italic);
    this.doc.registerFont('boldItalic', FONTS.boldItalic);
  }

  private setFont(key: FontKey, size: number) {
    this.doc.font(key).fontSize(size);
  }

  public newPage(suppressChrome = false) {
    this.doc.addPage({
      size: 'A4',
      margins: { top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_X, right: MARGIN_X },
    });
    this.pageNumber += 1;
    this.suppressChrome = suppressChrome;
    this.cursorY = MARGIN_TOP;
    if (!suppressChrome) {
      this.drawPageChrome();
    }
  }

  private drawPageChrome() {
    const savedY = this.cursorY;
    this.doc.save();
    this.setFont('regular', 8.2);
    this.doc.fillColor('#57534E');
    if (this.headerLeft) {
      this.doc.text(this.headerLeft, MARGIN_X, 28, { lineBreak: false });
    }
    if (this.headerRight) {
      const w = this.doc.widthOfString(this.headerRight);
      this.doc.text(this.headerRight, PAGE_W - MARGIN_X - w, 28, { lineBreak: false });
    }
    this.doc
      .strokeColor('#D6D0C6')
      .lineWidth(0.5)
      .moveTo(MARGIN_X, 42)
      .lineTo(PAGE_W - MARGIN_X, 42)
      .stroke();

    // Footer page number
    this.setFont('regular', 9);
    this.doc.fillColor('#44403C');
    const pStr = String(this.pageNumber);
    const pw = this.doc.widthOfString(pStr);
    this.doc.text(pStr, (PAGE_W - pw) / 2, PAGE_H - 36, { lineBreak: false });
    this.doc.restore();
    this.cursorY = savedY;
  }

  private ensureSpace(needed: number) {
    if (this.cursorY + needed > CONTENT_BOTTOM) {
      this.newPage(false);
    }
  }

  private tokenizeStyledText(
    input: string,
    baseSize: number,
    baseItalic = false,
    baseBold = false
  ): StyledWord[] {
    const tokens = parseFormattedTokens(input);
    const words: StyledWord[] = [];
    for (const tok of tokens) {
      if (tok.newline) {
        continue;
      }
      const font = resolveFont(baseBold || tok.bold, baseItalic || tok.italic);
      this.setFont(font, baseSize);
      const chunks = tok.text.split(/(\s+)/);
      for (const ch of chunks) {
        if (!ch) continue;
        const isSpace = /^\s+$/.test(ch);
        const text = isSpace ? ' ' : ch;
        const width = this.doc.widthOfString(text);
        words.push({ text, font, size: baseSize, width, isSpace });
      }
    }
    return words;
  }

  public wrapStyledWords(
    words: StyledWord[],
    maxWidth: number,
    firstLineIndent = 0
  ): { line: StyledWord[]; width: number; indent: number }[] {
    const lines: { line: StyledWord[]; width: number; indent: number }[] = [];
    let current: StyledWord[] = [];
    let curW = 0;
    let curIndent = firstLineIndent;

    for (const w of words) {
      if (w.isSpace && current.length === 0) continue;
      const limit = maxWidth - curIndent;
      if (current.length > 0 && curW + w.width > limit && !w.isSpace) {
        // Trim trailing space
        while (current.length > 0 && current[current.length - 1].isSpace) {
          curW -= current.pop()!.width;
        }
        lines.push({ line: current, width: curW, indent: curIndent });
        current = [w];
        curW = w.width;
        curIndent = 0;
      } else {
        current.push(w);
        curW += w.width;
      }
    }
    if (current.length > 0) {
      while (current.length > 0 && current[current.length - 1].isSpace) {
        curW -= current.pop()!.width;
      }
      if (current.length > 0) {
        lines.push({ line: current, width: curW, indent: curIndent });
      }
    }
    return lines;
  }

  public renderParagraph(
    text: string,
    opts: {
      size?: number;
      lineHeight?: number;
      color?: string;
      align?: 'left' | 'center' | 'justify';
      italic?: boolean;
      bold?: boolean;
      firstLineIndent?: number;
      spaceAfter?: number;
      indentX?: number;
      maxWidth?: number;
    } = {}
  ) {
    const size = opts.size ?? 10.6;
    const lineHeight = opts.lineHeight ?? size * 1.48;
    const color = opts.color ?? '#1C1917';
    const align = opts.align ?? 'justify';
    const indentX = opts.indentX ?? 0;
    const maxWidth = opts.maxWidth ?? CONTENT_W - indentX;
    const firstIndent = opts.firstLineIndent ?? 0;

    const words = this.tokenizeStyledText(text, size, opts.italic ?? false, opts.bold ?? false);
    const lines = this.wrapStyledWords(words, maxWidth, firstIndent);

    for (let li = 0; li < lines.length; li++) {
      this.ensureSpace(lineHeight);
      const { line, width, indent } = lines[li];
      const isLast = li === lines.length - 1;

      let startX = MARGIN_X + indentX + indent;
      if (align === 'center') {
        startX = MARGIN_X + indentX + (maxWidth - width) / 2;
      }

      const spaceCount = line.filter((w) => w.isSpace).length;
      const shouldJustify =
        align === 'justify' && !isLast && spaceCount > 0 && width < maxWidth - indent - 2 && width > (maxWidth - indent) * 0.65;
      const extraSpace = shouldJustify ? (maxWidth - indent - width) / spaceCount : 0;

      let x = startX;
      this.doc.fillColor(color);
      for (const seg of line) {
        if (seg.isSpace) {
          x += seg.width + extraSpace;
          continue;
        }
        this.setFont(seg.font, seg.size);
        this.doc.text(seg.text, x, this.cursorY, { lineBreak: false });
        x += seg.width;
      }
      this.cursorY += lineHeight;
    }
    this.cursorY += opts.spaceAfter ?? 6;
  }

  public renderOrnamentRule(width = 90, spaceBefore = 8, spaceAfter = 12) {
    this.cursorY += spaceBefore;
    this.ensureSpace(10);
    const x0 = (PAGE_W - width) / 2;
    this.doc
      .strokeColor('#B8AEA0')
      .lineWidth(0.6)
      .moveTo(x0, this.cursorY)
      .lineTo(x0 + width, this.cursorY)
      .stroke();
    this.cursorY += spaceAfter;
  }

  public buildTitlePage() {
    const fm = EPISTOLARUM_BOOK.frontMatter;
    this.newPage(true);

    // Outer subtle archival frame
    this.doc
      .strokeColor('#D6D0C6')
      .lineWidth(0.8)
      .rect(42, 42, PAGE_W - 84, PAGE_H - 84)
      .stroke();
    this.doc
      .strokeColor('#E5DFD6')
      .lineWidth(0.4)
      .rect(47, 47, PAGE_W - 94, PAGE_H - 94)
      .stroke();

    this.cursorY = 175;
    this.renderParagraph('PATROLOGIA LATINA · TOMUS CXCVII · COLS. 145–382', {
      size: 8.5,
      color: '#78350F',
      align: 'center',
      spaceAfter: 24,
    });

    this.renderParagraph(fm.title, {
      size: 26,
      bold: true,
      lineHeight: 33,
      color: '#1C1917',
      align: 'center',
      spaceAfter: 10,
    });

    this.renderParagraph('ABBATISSÆ', {
      size: 16,
      bold: false,
      lineHeight: 22,
      color: '#44403C',
      align: 'center',
      spaceAfter: 14,
    });

    this.renderParagraph('EPISTOLARUM LIBER', {
      size: 24,
      bold: true,
      lineHeight: 31,
      color: '#1E3A8A',
      align: 'center',
      spaceAfter: 16,
    });

    this.renderOrnamentRule(120, 8, 20);

    this.renderParagraph(fm.continensLabel, {
      size: 9.5,
      bold: true,
      color: '#78350F',
      align: 'center',
      spaceAfter: 12,
    });

    this.renderParagraph(fm.description, {
      size: 11,
      lineHeight: 17.5,
      color: '#292524',
      align: 'center',
      indentX: 28,
      maxWidth: CONTENT_W - 56,
      spaceAfter: 18,
    });

    this.renderParagraph(fm.sourceCitation, {
      size: 10,
      italic: true,
      color: '#57534E',
      align: 'center',
      spaceAfter: 60,
    });

    this.cursorY = PAGE_H - 135;
    this.renderOrnamentRule(70, 0, 14);
    this.renderParagraph('Editio ad facilem lectionem disposita · I–CXLV', {
      size: 9.2,
      italic: true,
      color: '#57534E',
      align: 'center',
      spaceAfter: 5,
    });
    this.renderParagraph('Textus Latinus integer · Liberatio Serif UTF-8', {
      size: 8.2,
      color: '#78716C',
      align: 'center',
      spaceAfter: 0,
    });
  }

  public buildToc(epPages: Map<number, number>, monitumPageNum: number) {
    this.headerLeft = 'EPISTOLARUM LIBER';
    this.headerRight = 'INDEX EPISTOLARUM';
    this.newPage(false);

    this.renderParagraph('INDEX EPISTOLARUM', {
      size: 15,
      bold: true,
      color: '#1C1917',
      align: 'center',
      spaceAfter: 4,
    });
    this.renderParagraph('Epistolæ I–CXLV · Pars Prima, Monitum et Pars Secunda', {
      size: 9,
      italic: true,
      color: '#78350F',
      align: 'center',
      spaceAfter: 12,
    });
    this.renderOrnamentRule(80, 0, 12);

    const drawPartHeading = (title: string) => {
      this.ensureSpace(24);
      this.cursorY += 6;
      this.setFont('bold', 9.2);
      this.doc.fillColor('#1E3A8A').text(title, MARGIN_X, this.cursorY, { lineBreak: false });
      this.cursorY += 15;
    };

    const drawRow = (label: string, pageNum: number, highlight = false) => {
      this.ensureSpace(13);
      const pStr = pageNum > 0 ? String(pageNum) : '';
      this.setFont(highlight ? 'bold' : 'regular', 8.0);
      const pw = this.doc.widthOfString(pStr);
      const maxLabelW = CONTENT_W - pw - 18;
      let cleanLabel = label.replace(/<[^>]+>/g, '');
      while (cleanLabel.length > 10 && this.doc.widthOfString(cleanLabel) > maxLabelW) {
        cleanLabel = cleanLabel.slice(0, -4).trimEnd() + '…';
      }
      this.doc.fillColor(highlight ? '#78350F' : '#1C1917').text(cleanLabel, MARGIN_X, this.cursorY, {
        lineBreak: false,
      });
      this.doc.fillColor('#57534E').text(pStr, PAGE_W - MARGIN_X - pw, this.cursorY, {
        lineBreak: false,
      });
      this.cursorY += 11.4;
    };

    drawPartHeading('PARS PRIMA — EPISTOLÆ I–LXI');
    for (const ep of EPISTOLARUM_BOOK.epistolae) {
      if (ep.number === 62) {
        drawRow('MONITUM IN EPISTOLAS SEQUENTES', monitumPageNum, true);
        drawPartHeading('PARS SECUNDA — EPISTOLÆ LXII–CXLV');
      }
      const shortRec = ep.recipientHeading.replace(/\s*AD\s+(S\.\s*)?HILDEGARDEM\.?$/i, '');
      drawRow(`${ep.roman}.  ${shortRec}`, epPages.get(ep.number) ?? 0);
    }
  }

  public buildMonitum() {
    const m = EPISTOLARUM_BOOK.frontMatter.monitum;
    this.headerLeft = 'SANCTÆ HILDEGARDIS';
    this.headerRight = 'MONITUM';
    this.newPage(false);
    this.monitumPage = this.pageNumber;

    this.cursorY += 10;
    this.renderParagraph(m.heading, {
      size: 14,
      bold: true,
      color: '#1E3A8A',
      align: 'center',
      spaceAfter: 5,
    });
    this.renderParagraph(m.source, {
      size: 9.5,
      italic: true,
      color: '#78350F',
      align: 'center',
      spaceAfter: 14,
    });
    this.renderOrnamentRule(70, 0, 14);
    for (const p of m.paragraphs) {
      this.renderParagraph(p, {
        size: 10.5,
        lineHeight: 16.0,
        color: '#292524',
        align: 'justify',
        firstLineIndent: 18,
        spaceAfter: 9,
      });
    }
  }

  public buildEpistola(ep: EpistolaEntry) {
    this.headerLeft = `${ep.heading} (${ep.cols})`;
    this.headerRight = 'EPISTOLARUM LIBER';

    // Start major divisions cleanly; otherwise give breathing room or fresh page when low
    if (ep.number === 1 || ep.number === 62) {
      this.newPage(false);
    } else if (this.cursorY + 180 > CONTENT_BOTTOM) {
      this.newPage(false);
    } else if (this.cursorY > MARGIN_TOP + 20) {
      this.renderOrnamentRule(85, 16, 16);
    }

    // Editorial note before Ep 56 (introducing Letters 56–61)
    if (ep.editorialBeforeNote) {
      this.ensureSpace(48);
      this.renderParagraph(ep.editorialBeforeNote, {
        size: 9.6,
        lineHeight: 14.2,
        color: '#44403C',
        align: 'justify',
        indentX: 14,
        maxWidth: CONTENT_W - 28,
        spaceAfter: 14,
      });
      this.renderOrnamentRule(60, 0, 12);
    }

    this.pageStarts.set(ep.number, this.pageNumber);

    // Epistola Heading
    this.renderParagraph(ep.heading, {
      size: 12.2,
      bold: true,
      color: '#1E3A8A',
      align: 'center',
      spaceAfter: 3,
    });

    // Recipient Heading
    this.renderParagraph(ep.recipientHeading, {
      size: 9.0,
      bold: true,
      lineHeight: 12.8,
      color: '#1C1917',
      align: 'center',
      indentX: 16,
      maxWidth: CONTENT_W - 32,
      spaceAfter: ep.argumentum ? 6 : 11,
    });

    // Argumentum (centered italic summary)
    if (ep.argumentum) {
      this.renderParagraph(ep.argumentum, {
        size: 9.8,
        lineHeight: 14.2,
        color: '#44403C',
        align: 'center',
        indentX: 20,
        maxWidth: CONTENT_W - 40,
        spaceAfter: 11,
      });
    }

    // Body Paragraphs (natural single-column measure)
    for (let i = 0; i < ep.bodyParagraphs.length; i++) {
      this.renderParagraph(ep.bodyParagraphs[i], {
        size: 10.6,
        lineHeight: 15.8,
        color: '#1C1917',
        align: 'justify',
        firstLineIndent: i === 0 ? 0 : 18,
        spaceAfter: 7.5,
      });
    }

    // Response Section
    if (ep.response) {
      this.cursorY += 7;
      this.ensureSpace(70);
      this.renderParagraph(ep.response.heading, {
        size: 10.4,
        bold: true,
        color: '#78350F',
        align: 'center',
        spaceAfter: ep.response.addressee ? 2.5 : ep.response.argumentum ? 5 : 9,
      });
      if (ep.response.addressee) {
        this.renderParagraph(ep.response.addressee, {
          size: 8.8,
          bold: true,
          color: '#44403C',
          align: 'center',
          spaceAfter: ep.response.argumentum ? 5 : 8,
        });
      }
      if (ep.response.argumentum) {
        this.renderParagraph(ep.response.argumentum, {
          size: 9.6,
          lineHeight: 13.8,
          color: '#44403C',
          align: 'center',
          indentX: 20,
          maxWidth: CONTENT_W - 40,
          spaceAfter: 10,
        });
      }
      for (let i = 0; i < ep.response.paragraphs.length; i++) {
        this.renderParagraph(ep.response.paragraphs[i], {
          size: 10.6,
          lineHeight: 15.8,
          color: '#1C1917',
          align: 'justify',
          firstLineIndent: i === 0 ? 0 : 18,
          spaceAfter: 7.5,
        });
      }
    }

    // Editorial After Note
    if (ep.editorialAfterNote) {
      this.cursorY += 4;
      this.renderParagraph(ep.editorialAfterNote, {
        size: 9.5,
        lineHeight: 13.8,
        color: '#57534E',
        align: 'justify',
        indentX: 12,
        maxWidth: CONTENT_W - 24,
        spaceAfter: 6,
      });
    }

    // Footnotes for this letter
    if (ep.footnotes && ep.footnotes.length > 0) {
      this.ensureSpace(26);
      this.cursorY += 5;
      this.doc
        .strokeColor('#D6D0C6')
        .lineWidth(0.5)
        .moveTo(MARGIN_X, this.cursorY)
        .lineTo(MARGIN_X + 120, this.cursorY)
        .stroke();
      this.cursorY += 6;
      for (const fn of ep.footnotes) {
        this.renderParagraph(`<b>${fn.marker}</b> ${fn.text}`, {
          size: 8.6,
          lineHeight: 12.2,
          color: '#44403C',
          align: 'left',
          indentX: 4,
          spaceAfter: 3,
        });
      }
    }
  }

  public getPageMap() {
    return { epPages: new Map(this.pageStarts), monitumPage: this.monitumPage };
  }

  public attachOutlines(epPages: Map<number, number>, monitumPageNum: number) {
    const range = this.doc.bufferedPageRange();
    const pagesByIdx = (pageNum1Based: number) => {
      const idx = Math.max(0, Math.min(range.count - 1, pageNum1Based - 1));
      return idx;
    };

    const parsPrima = this.doc.outline.addItem('Pars Prima (Epistolæ I–LXI)', { expanded: false });
    const monitumItem = this.doc.outline.addItem('Monitum in Epistolas Sequentes', { expanded: false });
    void monitumItem;
    const parsSecunda = this.doc.outline.addItem('Pars Secunda (Epistolæ LXII–CXLV)', { expanded: false });

    // PDFKit outline items link to the current page when created unless we navigate via switchToPage
    // Switch to monitum page for its outline
    for (const ep of EPISTOLARUM_BOOK.epistolae) {
      const p1 = epPages.get(ep.number) ?? 1;
      this.doc.switchToPage(pagesByIdx(p1));
      const parent = ep.part === 'pars-prima' ? parsPrima : parsSecunda;
      parent.addItem(`${ep.roman}. ${ep.recipientHeading.replace(/\s*AD\s+(S\.\s*)?HILDEGARDEM\.?$/i, '')}`);
    }
    this.doc.switchToPage(pagesByIdx(monitumPageNum));
  }
}

async function run() {
  console.log('Pass 1: Measuring exact page numbers for Index Epistolarum...');
  const pass1 = new EpistolarumPdfBuilder(false);
  pass1.buildTitlePage();
  // Estimate exact TOC pages by running once with empty map
  pass1.buildToc(new Map(), 0);
  const tocPageCount = pass1.pageNumber - 1;
  for (const ep of EPISTOLARUM_BOOK.epistolae) {
    if (ep.number === 62) {
      pass1.buildMonitum();
    }
    pass1.buildEpistola(ep);
  }
  const { epPages, monitumPage } = pass1.getPageMap();

  console.log(`Pass 2: Generating final PDF (TOC = ${tocPageCount} pp., total = ${pass1.pageNumber} pp.)...`);
  const pass2 = new EpistolarumPdfBuilder(true);
  fs.mkdirSync(path.dirname(OUTPUT_PDF), { recursive: true });
  const stream = fs.createWriteStream(OUTPUT_PDF);
  pass2.doc.pipe(stream);

  pass2.buildTitlePage();
  pass2.buildToc(epPages, monitumPage);
  for (const ep of EPISTOLARUM_BOOK.epistolae) {
    if (ep.number === 62) {
      pass2.buildMonitum();
    }
    pass2.buildEpistola(ep);
  }

  const finalMap = pass2.getPageMap();
  pass2.attachOutlines(finalMap.epPages, finalMap.monitumPage);
  const totalPages = pass2.pageNumber;
  pass2.doc.end();

  await new Promise<void>((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  const stat = fs.statSync(OUTPUT_PDF);
  const fileSizeMB = (stat.size / (1024 * 1024)).toFixed(2);
  const metaContent = `export const EPISTOLARUM_PDF_META = {
  "filename": "${FILENAME}",
  "downloadUrl": "/${FILENAME}",
  "pageCount": ${totalPages},
  "fileSizeBytes": ${stat.size},
  "fileSizeMB": "${fileSizeMB}",
  "dimensionsMm": "210 × 297 mm (Standard A4 Single-Column)",
  "fontFamily": "Liberation Serif (Embedded UTF-8)",
  "generatedAt": "${new Date().toISOString()}"
} as const;
`;
  fs.writeFileSync(OUTPUT_META, metaContent, 'utf-8');
  console.log(`DONE! Wrote ${OUTPUT_PDF} (${totalPages} pp., ${fileSizeMB} MB)`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
