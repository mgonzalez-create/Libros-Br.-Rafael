export type EpistolaCategory =
  | 'pontifices'
  | 'imperatores-principes'
  | 'archiepiscopi-episcopi'
  | 'abbates-abbatissae'
  | 'clerus-monastici';

export interface EpistolaFootnote {
  marker: string; // e.g. "(13)"
  text: string;
}

export interface EpistolaResponse {
  heading: string; // e.g. "RESPONSUM HILDEGARDIS.", "HILDEGARDIS RESPONSUM.", "RESPONSIO ALEXANDRI PAPÆ.", "RESCRIPTUM HILDEGARDIS."
  addressee?: string; // e.g. "AD WEZELINUM PRÆPOSITUM."
  argumentum?: string; // italicized summary
  paragraphs: string[];
}

export interface EpistolaEntry {
  number: number; // 1..145
  roman: string; // "I".."CXLV"
  part: 'pars-prima' | 'pars-secunda';
  category: EpistolaCategory;
  cols: string; // original Migne PL CXCVII column numbers, e.g. "cols. 145–150"
  heading: string; // e.g. "EPISTOLA PRIMA.", "EPISTOLA II."
  recipientHeading: string; // e.g. "EUGENII PONTIFICIS AD HILDEGARDEM."
  argumentum?: string;
  bodyParagraphs: string[];
  response?: EpistolaResponse;
  footnotes?: EpistolaFootnote[];
  editorialBeforeNote?: string;
  editorialAfterNote?: string;
}

export interface EpistolarumFrontMatter {
  title: string;
  subtitle: string;
  continensLabel: string;
  description: string;
  sourceCitation: string;
  monitum: {
    heading: string;
    source: string;
    paragraphs: string[];
  };
}

export interface EpistolarumBook {
  frontMatter: EpistolarumFrontMatter;
  epistolae: EpistolaEntry[];
}
