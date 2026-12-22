import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { parseInlineText } from "@jagger-ui/components/editorial/PaperInlineText";
import { erdos195Paper } from "../../../../content/standalonePapers/erdos195";
import {
  EXACT_RATIONAL_FLAG_CERT,
  EXTINCTION_CASCADE,
  FIVE_WAY_UNIFICATION,
  KG_195_DOMAINS,
  KG_195_SUMMARY,
  LANGLANDS_CORRIDORS,
  LEAN_195_MODULES,
  LEAN_195_TOTALS,
  P16_AMBIENT_CYCLE,
  P16_HULL,
  P16_PREFIX,
  bitFlip,
  findLongestMonotoneAP,
  mixedRadixApply,
  staggeredShellApply,
} from "./erdos195Data";
import ContinuousBitflipLab from "./ContinuousBitflipLab";
import DigraphExtinctionLab from "./DigraphExtinctionLab";
import LanglandsKnowledgeGraphExplorer from "./LanglandsKnowledgeGraphExplorer";
import Lean195VerificationDAG from "./Lean195VerificationDAG";

describe("Erdős #195 verified ground-truth data & mathematical invariants", () => {
  it("matches exact 14-module (+ root) Lean 4.35.0 totals (14,309 LOC, 351 pub / 416 total)", () => {
    expect(LEAN_195_MODULES).toHaveLength(15);
    const totalLines = LEAN_195_MODULES.reduce((acc, m) => acc + m.lines, 0);
    const totalPub = LEAN_195_MODULES.reduce((acc, m) => acc + m.pubTheorems, 0);
    const totalAll = LEAN_195_MODULES.reduce((acc, m) => acc + m.totalTheorems, 0);

    expect(totalLines).toBe(14309);
    expect(totalPub).toBe(351);
    expect(totalAll).toBe(416);
    expect(LEAN_195_TOTALS).toEqual({
      submodules: 14,
      files: 15,
      lines: 14309,
      pubTheorems: 351,
      totalTheorems: 416,
      publicDeclsAudited: 451,
      lakeJobs: 2874,
    });
  });

  it("matches exact 102-node, 491-edge, 12-domain Living Knowledge Graph totals", () => {
    expect(KG_195_DOMAINS).toHaveLength(12);
    const domainSum = KG_195_DOMAINS.reduce((acc, d) => acc + d.nodes, 0);
    expect(domainSum).toBe(102);
    expect(KG_195_SUMMARY.totalNodes).toBe(102);
    expect(KG_195_SUMMARY.totalEdges).toBe(491);
    expect(KG_195_SUMMARY.crossDomainEdges).toBe(377);
    expect(Number(((377 / 491) * 100).toFixed(2))).toBe(KG_195_SUMMARY.bridgeRatioPct);
    expect(LANGLANDS_CORRIDORS).toHaveLength(6);
    expect(FIVE_WAY_UNIFICATION).toHaveLength(5);
  });

  it("verifies h(x) = x ⊕ 1/3 involution & zero monotone 5-APs on both bitFlip and staggered (4,2) shells", () => {
    // Involution check h(h(x)) = x on irrational samples outside triadic dyadics
    for (const u of [0.113, 0.271828, 0.314159, 0.618034, 0.87321]) {
      expect(bitFlip(bitFlip(u))).toBeCloseTo(u, 10);
    }

    // Live monotone AP check on dense uniform grids
    const bfVals = Array.from({ length: 128 }, (_, j) => bitFlip((j + 0.23) / 128));
    expect(findLongestMonotoneAP(bfVals).length).toBeLessThanOrEqual(4);

    const stagVals = Array.from({ length: 128 }, (_, j) =>
      staggeredShellApply(-16 + ((j + 0.23) * 48) / 128),
    );
    expect(findLongestMonotoneAP(stagVals).length).toBeLessThanOrEqual(4);

    // Universal Mixed-Radix 4-AP Theorem check: base-3 (1,0,2) always has >= 4-AP
    const m3Vals = Array.from({ length: 81 }, (_, j) =>
      mixedRadixApply((j + 0.2) / 81, 3, [1, 0, 2]),
    );
    expect(findLongestMonotoneAP(m3Vals).length).toBeGreaterThanOrEqual(4);
  });

  it("verifies P_16 ambient-halo 4-cycle lies strictly outside conv(P_16) = [-14, 9] and flag cert metadata", () => {
    expect(P16_PREFIX).toHaveLength(16);
    expect(Math.min(...P16_PREFIX)).toBe(P16_HULL.min);
    expect(Math.max(...P16_PREFIX)).toBe(P16_HULL.max);
    expect(P16_AMBIENT_CYCLE).toHaveLength(4);
    for (const step of P16_AMBIENT_CYCLE) {
      expect(step.from < P16_HULL.min || step.from > P16_HULL.max).toBe(true);
      expect(step.to < P16_HULL.min || step.to > P16_HULL.max).toBe(true);
    }
    expect(EXTINCTION_CASCADE).toHaveLength(7);
    expect(EXACT_RATIONAL_FLAG_CERT.nActiveRows).toBe(40);
    expect(EXACT_RATIONAL_FLAG_CERT.nBins).toBe(473);
    expect(
      Object.values(EXACT_RATIONAL_FLAG_CERT.familyCounts).reduce((a, b) => a + b, 0),
    ).toBe(40);
  });

  it("contains ZERO stray LaTeX delimiters and ZERO raw Markdown bold/italic asterisks in prose", () => {
    const texts: string[] = [
      erdos195Paper.title,
      erdos195Paper.subtitle,
      erdos195Paper.abstract,
      erdos195Paper.description,
      erdos195Paper.previewCaption,
    ];
    for (const section of erdos195Paper.sections) {
      texts.push(section.title);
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
          expect(seg.value).not.toContain("**");
          expect(seg.value).not.toMatch(/(^|\s)\*[A-Za-z0-9]/);
        }
      }
    }
  });
});

describe("Erdős #195 interactive laboratories", () => {
  it("renders ContinuousBitflipLab and toggles Staggered (4,2) Shells & Base-3 Mixed-Radix", () => {
    render(<ContinuousBitflipLab />);
    expect(screen.getByText(/PROVED 5-AP-FREE/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Staggered \(4, 2\) Shells/i }));
    expect(screen.getByText("ADENWALLA COUNTERPART")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Base-3 \(1, 0, 2\)/i }));
    expect(screen.getByText("UNIVERSAL 4-AP THEOREM")).toBeInTheDocument();
  });

  it("renders DigraphExtinctionLab and switches between P_16 4-Cycle and CEGAR Extinction Cascade", () => {
    render(<DigraphExtinctionLab />);
    expect(screen.getByText(/Inspect Cycle Derivation Steps/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /CEGAR Extinction Cascade/i }));
    expect(screen.getByText("24 → 18 → 17")).toBeInTheDocument();
  });

  it("renders LanglandsKnowledgeGraphExplorer with 102 nodes, 6 corridors, and 5-way unification", () => {
    render(<LanglandsKnowledgeGraphExplorer />);
    expect(screen.getByText(/102 Nodes · 491 Resolved Edges/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Corridor VI/i }));
    expect(screen.getByText(/Continuous Erdős #195, Mixed-Radix/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /5-Way \(1,0,3,2\) Unification/i }));
    expect(screen.getByText(/Unique m = 4 Torus Partition/i)).toBeInTheDocument();
  });

  it("renders 14-module Lean195VerificationDAG with live GitHub source links", () => {
    render(<Lean195VerificationDAG />);
    expect(screen.getByText(/14-Module \(\+ Root\) Dependency DAG/i)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /Inspect Continuous\.lean on GitHub/i });
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/JBoss925/erdos-problems/blob/main/195/Erdos195/Continuous.lean",
    );
  });
});
