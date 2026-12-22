import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  BASE_PRATT_STEPS,
  COMPACT_SYSTEM_O_CONGS,
  COMPACT_SYSTEM_O_SUMMARY,
  COMPACT_SYSTEM_O_TREE,
  CONSERVATION_CURVE,
  LEAN_273_MODULES,
  LEAN_273_TOTALS,
  PARTITION_SCENARIOS,
  SYSTEM_O_CONGS,
  SYSTEM_O_SUMMARY,
  SYSTEM_O_TREE,
  type CompactCoverTree,
  type SystemOCongTuple,
  modPos,
  traceCoverTree,
  verifyPrattCertificate,
} from "./erdos273Data";
import CoveringSystemPlayground from "./CoveringSystemPlayground";
import CoverTreePrattInspector from "./CoverTreePrattInspector";
import BbmstConservationExplorer from "./BbmstConservationExplorer";
import Lean273VerificationDAG from "./Lean273VerificationDAG";

function verifyFullCoverTree(
  tree: CompactCoverTree,
  congs: SystemOCongTuple[],
  expectedNodes: number,
  expectedLeaves: number,
) {
  let nodes = 0;
  let leaves = 0;
  const usedIndices = new Set<number>();

  function walk(node: CompactCoverTree, M: bigint, rem: bigint) {
    nodes += 1;
    if (typeof node === "number") {
      leaves += 1;
      usedIndices.add(node);
      const [q, r] = congs[node];
      const qBig = BigInt(q);
      const rBig = BigInt(r);
      expect(q).toBeGreaterThanOrEqual(3);
      expect(M % qBig).toBe(0n);
      expect(rem % qBig).toBe(rBig % qBig);
      return;
    }
    expect(node.length).toBeGreaterThanOrEqual(2);
    const sf = BigInt(node.length);
    for (let j = 0; j < node.length; j++) {
      walk(node[j], M * sf, rem + BigInt(j) * M);
    }
  }

  walk(tree, 1n, 0n);
  expect(nodes).toBe(expectedNodes);
  expect(leaves).toBe(expectedLeaves);
  expect(usedIndices.size).toBe(congs.length);
}

describe("Erdős #273 embedded System O mathematical certificates (252 Compact + 432 Original)", () => {
  it("exhaustively verifies ALL 1,013 Compact nodes AND ALL 1,880 Original CoverTree nodes", () => {
    verifyFullCoverTree(
      COMPACT_SYSTEM_O_TREE,
      COMPACT_SYSTEM_O_CONGS,
      COMPACT_SYSTEM_O_SUMMARY.treeNodes,
      COMPACT_SYSTEM_O_SUMMARY.treeLeaves,
    );
    verifyFullCoverTree(
      SYSTEM_O_TREE,
      SYSTEM_O_CONGS,
      SYSTEM_O_SUMMARY.treeNodes,
      SYSTEM_O_SUMMARY.treeLeaves,
    );
  });

  it("verifies strictly distinct moduli and ALL 6 base + 252 compact + 432 original Pratt proofs", () => {
    expect(COMPACT_SYSTEM_O_CONGS.length).toBe(252);
    expect(SYSTEM_O_CONGS.length).toBe(432);

    const verifiedPrimes = new Set<number>([2]);
    for (const bp of BASE_PRATT_STEPS) {
      for (const [r] of bp.factors) expect(verifiedPrimes.has(r)).toBe(true);
      expect(verifyPrattCertificate(bp.p, bp.a, bp.factors).allPassed).toBe(true);
      verifiedPrimes.add(bp.p);
    }

    for (const [congs, maxP] of [
      [COMPACT_SYSTEM_O_CONGS, 604801] as const,
      [SYSTEM_O_CONGS, 121080961] as const,
    ]) {
      let prevQ = 2;
      let observedMaxP = 0;
      for (const [q, r, a, factors] of congs) {
        expect(q).toBeGreaterThan(prevQ);
        expect(r).toBeGreaterThanOrEqual(0);
        expect(r).toBeLessThan(q);
        for (const [facPrime] of factors) expect(verifiedPrimes.has(facPrime)).toBe(true);
        const p = 2 * q + 1;
        if (p > observedMaxP) observedMaxP = p;
        expect(verifyPrattCertificate(p, a, factors).allPassed).toBe(true);
        prevQ = q;
      }
      expect(observedMaxP).toBe(maxP);
    }
  });

  it("traces positive, negative, and 12-digit integers cleanly in BOTH editions", () => {
    const samples: bigint[] = [
      -1000003n,
      -17n,
      -1n,
      0n,
      1n,
      42n,
      273n,
      15437822399n,
      987654321013n,
    ];
    for (let i = 0; i < 150; i++) samples.push(BigInt(i));
    for (const edition of ["compact252", "original432"] as const) {
      for (const n of samples) {
        const tr = traceCoverTree(n, edition);
        expect(modPos(n, BigInt(tr.q))).toBe(BigInt(tr.r));
        expect(tr.p).toBe(2 * tr.q + 1);
      }
    }
  });

  it("matches exact measured 8-module Lean 4.35.0 totals and conservation/partition data", () => {
    expect(LEAN_273_MODULES.length).toBe(8);
    expect(LEAN_273_TOTALS).toEqual({
      files: 8,
      lines: 16632,
      pubTheorems: 362,
      totalTheorems: 477,
    });
    expect(CONSERVATION_CURVE.length).toBe(19);
    expect(PARTITION_SCENARIOS.length).toBe(6);
  });
});

describe("Erdős #273 interactive visualizations", () => {
  it("renders CoveringSystemPlayground (default Compact 252) and switches modes cleanly", () => {
    render(<CoveringSystemPlayground />);
    expect(screen.getByText(/All 252 Verified System O Congruences/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /No-p=5 Full ℤ/i }));
    expect(screen.getByText(/253-Congruence No-p=5/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /\{2,3,4,6,12\} Sandbox/i }));
    expect(screen.getByText(/12\/12 DAYS COVERED FOREVER/i)).toBeInTheDocument();
  });

  it("renders CoverTreePrattInspector (default 1,013-node Compact) and verifies p = 604,801 live", () => {
    render(<CoverTreePrattInspector />);
    expect(screen.getByText(/1,013-Node Adaptive CoverTree/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Pratt Primality Proofs/i }));
    expect(screen.getByText(/NAT\.PRIME 604,801 VERIFIED LIVE/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Original \(432 mods/i }));
    expect(screen.getByText(/NAT\.PRIME 121,080,961 VERIFIED LIVE/i)).toBeInTheDocument();
  });

  it("renders BbmstConservationExplorer and toggles all partition strategies including Mod-3 Chebotarev", () => {
    render(<BbmstConservationExplorer />);
    expect(screen.getByText(/BOTH FEASIBLE/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Mod-3 Chebotarev Split/i }));
    expect(screen.getByText(/PARAMETER-FREE OPTIMAL/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Naive 50\/50 Split/i }));
    expect(screen.getByText(/BOTH FAIL BBMST/i)).toBeInTheDocument();
  });

  it("renders 8-module Lean273VerificationDAG with exact GitHub source links", () => {
    render(<Lean273VerificationDAG />);
    expect(screen.getByText(/8-Module Dependency DAG/i)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /Inspect BBMST\.lean on GitHub/i });
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/JBoss925/erdos-problems/blob/main/273/Erdos273/BBMST.lean",
    );
  });
});
