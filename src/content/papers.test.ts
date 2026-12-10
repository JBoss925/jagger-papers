import { describe, expect, it } from "vitest";
import { getPaperBySlug, papers } from "./papers";
import { docHref } from "./editorial";

describe("jagger-papers catalog", () => {
  it("builds all 10 project papers with rich sections and Roman eyebrows", () => {
    expect(papers.length).toBe(10);
    for (const paper of papers) {
      expect(getPaperBySlug(paper.slug)).toBe(paper);
      expect(paper.sections.length).toBeGreaterThanOrEqual(5);
      for (const section of paper.sections) {
        expect(section.eyebrow).toBeTruthy();
        expect(section.blocks.length).toBeGreaterThan(0);
      }
    }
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
});
