import type { PaperGraph, PaperSectionBlock } from "@jagger-ui/types/content";

export type ChapterDocLink = {
  sourceId: string;
  label: string;
};

export type NarrativeChapter = {
  sourceId: string;
  title: string;
  paragraphs: string[];
  /** Optional explicit ordered block sequence for self-contained technical narratives. */
  blocks?: PaperSectionBlock[];
  /** Companion documentation references appended selectively at the end of a chapter. */
  docLinks?: ChapterDocLink[];
  relatedSourceIds?: string[];
};

export type NarrativePlan = {
  name: string;
  subtitle: string;
  abstract: string;
  sections: NarrativeChapter[];
};

export function chapter(
  sourceId: string,
  title: string,
  text: string,
  relatedSourceIds?: string[],
): NarrativeChapter {
  return {
    sourceId,
    title,
    paragraphs: text
      .trim()
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.replace(/\s+/g, " ").trim()),
    ...(relatedSourceIds ? { relatedSourceIds } : {}),
  };
}

export function richChapter(
  sourceId: string,
  title: string,
  blocks: PaperSectionBlock[],
  options?: {
    relatedSourceIds?: string[];
    docLinks?: ChapterDocLink[];
  },
): NarrativeChapter {
  return {
    sourceId,
    title,
    paragraphs: [],
    blocks,
    ...(options?.relatedSourceIds
      ? { relatedSourceIds: options.relatedSourceIds }
      : {}),
    ...(options?.docLinks ? { docLinks: options.docLinks } : {}),
  };
}

export function p(text: string): PaperSectionBlock {
  return {
    kind: "paragraph",
    text: text.replace(/\s+/g, " ").trim(),
  };
}

export function flow(
  label: string,
  stages: string[],
  caption: string,
): PaperSectionBlock {
  return { kind: "flow", label, stages, caption };
}

export function eq(
  label: string,
  tex: string,
  caption: string,
): PaperSectionBlock {
  return { kind: "equation", label, tex, caption };
}

export function code(
  label: string,
  body: string,
  caption: string,
  language?: string,
): PaperSectionBlock {
  return {
    kind: "example",
    label,
    code: body.trimEnd(),
    ...(language ? { language } : {}),
    caption,
  };
}

export function diagram(
  label: string,
  body: string,
  caption: string,
): PaperSectionBlock {
  return { kind: "diagram", label, body: body.trimEnd(), caption };
}

export function bullets(items: string[]): PaperSectionBlock {
  return { kind: "bullets", items };
}

export function graph(graphData: PaperGraph): PaperSectionBlock {
  return { kind: "graph", graph: graphData };
}

export function audioSamplesBlock(): PaperSectionBlock {
  return { kind: "audio-samples" };
}
