import { describe, expect, it } from "vitest";
import { parseInlineText } from "@jagger-ui/components/editorial/PaperInlineText";
import { getPaperBySlug, papers } from "./papers";
import { docHref } from "./editorial";
import { renderInteractiveAfterBlock } from "../features/papers/interactive/Erdos558InteractiveRegistry";
import { renderErdos273InteractiveAfterBlock } from "../features/papers/interactive/Erdos273InteractiveRegistry";
import { renderErdos195InteractiveAfterBlock } from "../features/papers/interactive/erdos195/Erdos195InteractiveRegistry";

describe("jagger-papers catalog", () => {
  it("builds all 14 project papers with rich sections and Roman eyebrows", () => {
    expect(papers.length).toBe(14);
    for (const paper of papers) {
      expect(getPaperBySlug(paper.slug)).toBe(paper);
      expect(paper.sections.length).toBeGreaterThanOrEqual(5);
      for (const section of paper.sections) {
        expect(section.eyebrow).toBeTruthy();
        expect(section.blocks.length).toBeGreaterThan(0);
      }
    }
    expect(getPaperBySlug("erdos-195")?.hasDocs).toBe(false);
    expect(getPaperBySlug("erdos-273")?.hasDocs).toBe(false);
    expect(getPaperBySlug("erdos-558")?.hasDocs).toBe(false);
    expect(getPaperBySlug("nfl-rulebook-verification")?.hasDocs).toBe(false);
    expect(getPaperBySlug("boss-rush")?.hasDocs).toBe(false);
    expect(getPaperBySlug("pipsnet")?.hasDocs).toBe(false);
  });

  it("links every documentation reference to docs.jaggerbrulato.com", () => {
    expect(docHref("ojaml", "thesis")).toBe(
      "https://docs.jaggerbrulato.com/ojaml/explanation/thesis",
    );
    expect(docHref("ojaml", "runtime-layout")).toBe(
      "https://docs.jaggerbrulato.com/ojaml/reference/runtime-layout",
    );
    for (const paper of papers) {
      for (const section of paper.sections) {
        for (const block of section.blocks) {
          if (block.kind === "doc-link") {
            expect(
              block.href.startsWith("https://docs.jaggerbrulato.com/"),
            ).toBe(true);
          }
        }
      }
    }
  });

  it("gives every paper substantive technical blocks instead of doc-link stubs", () => {
    const technicalKinds = new Set([
      "equation",
      "example",
      "diagram",
      "graph",
      "image",
      "audio-samples",
    ]);

    for (const paper of papers) {
      const allBlocks = paper.sections.flatMap((s) => s.blocks);
      expect(allBlocks.some((b) => b.kind === "flow")).toBe(true);

      const technicalCount = allBlocks.filter((b) =>
        technicalKinds.has(b.kind),
      ).length;
      expect(technicalCount).toBeGreaterThanOrEqual(4);

      const paragraphCount = allBlocks.filter(
        (b) => b.kind === "paragraph",
      ).length;
      expect(paragraphCount).toBeGreaterThanOrEqual(10);

      // Projects with docs should retain tasteful companion links without spamming every section.
      if (paper.hasDocs !== false) {
        const docLinks = allBlocks.filter((b) => b.kind === "doc-link");
        expect(docLinks.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("parses inline code and inline LaTeX math cleanly across all papers", () => {
    expect(
      parseInlineText("Call `RunState.validate_invariants()` in $O(N)$ using `$heap`."),
    ).toEqual([
      { kind: "text", value: "Call " },
      { kind: "code", value: "RunState.validate_invariants()" },
      { kind: "text", value: " in " },
      { kind: "math", value: "O(N)" },
      { kind: "text", value: " using " },
      { kind: "code", value: "$heap" },
      { kind: "text", value: "." },
    ]);

    // Verify no stray unclosed backticks or dollar delimiters leaked into any text segment.
    for (const paper of papers) {
      const texts: string[] = [paper.subtitle, paper.abstract, paper.description];
      for (const section of paper.sections) {
        for (const block of section.blocks) {
          if (block.kind === "paragraph") texts.push(block.text);
          else if (block.kind === "bullets") texts.push(...block.items);
          else if ("caption" in block) texts.push(block.caption);
        }
      }
      for (const t of texts) {
        const segments = parseInlineText(t);
        for (const seg of segments) {
          if (seg.kind === "text") {
            expect(seg.value).not.toContain("`");
            expect(seg.value).not.toContain("$");
            if (paper.slug.startsWith("erdos-")) {
              expect(seg.value).not.toContain("**");
              expect(seg.value).not.toMatch(/(^|\s)\*[A-Za-z0-9]/);
            }
          }
        }
      }
    }
  });

  it("mounts all 12 Erdős interactive laboratories at exact existing block indices", () => {
    const checkCount = (
      slug: string,
      fn: (s: string, sec: string, idx: number) => unknown,
    ) => {
      const paper = getPaperBySlug(slug);
      expect(paper).toBeDefined();
      let mounted = 0;
      for (const sec of paper!.sections) {
        for (let i = 0; i < sec.blocks.length; i++) {
          if (fn(slug, sec.id, i)) mounted += 1;
        }
      }
      expect(mounted).toBe(4);
    };

    checkCount("erdos-558", renderInteractiveAfterBlock);
    checkCount("erdos-273", renderErdos273InteractiveAfterBlock);
    checkCount("erdos-195", renderErdos195InteractiveAfterBlock);
  });
});
