import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  BASE_PRATT_STEPS,
  CONSERVATION_CURVE,
  LEAN_273_MODULES,
  LEAN_273_TOTALS,
  PARTITION_SCENARIOS,
  SYSTEM_O_CONGS,
  SYSTEM_O_SUMMARY,
  SYSTEM_O_TREE,
  type CompactCoverTree,
  modPos,
  traceCoverTree,
  verifyPrattCertificate,
} from "./erdos273Data";
import CoveringSystemPlayground from "./CoveringSystemPlayground";
import CoverTreePrattInspector from "./CoverTreePrattInspector";
import BbmstConservationExplorer from "./BbmstConservationExplorer";
import Lean273VerificationDAG from "./Lean273VerificationDAG";

describe("Erdős #273 embedded System O mathematical certificates", () => {
  it("exhaustively verifies all 1,880 nodes and 1,535 leaves of the real CoverTree", () => {
    let nodes = 0;
    let leaves = 0;
    const usedIndices = new Set<number>();

    function verifyNode(node: CompactCoverTree, M: bigint, rem: bigint) {
      nodes += 1;
      if (typeof node === "number") {
        leaves += 1;
        usedIndices.add(node);
        const [q, r] = SYSTEM_O_CONGS[node];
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
        verifyNode(node[j], M * sf, rem + BigInt(j) * M);
      }
    }

    verifyNode(SYSTEM_O_TREE, 1n, 0n);
    expect(nodes).toBe(SYSTEM_O_SUMMARY.treeNodes);
    expect(leaves).toBe(SYSTEM_O_SUMMARY.treeLeaves);
    expect(usedIndices.size).toBe(432);
  });

  it("verifies strictly distinct moduli q >= 3 and ALL 6 base + 432 Pratt primality proofs", () => {
    expect(SYSTEM_O_CONGS.length).toBe(432);

    const verifiedPrimes = new Set<number>([2]);
    for (const bp of BASE_PRATT_STEPS) {
      for (const [r] of bp.factors) {
        expect(verifiedPrimes.has(r)).toBe(true);
      }
      const res = verifyPrattCertificate(bp.p, bp.a, bp.factors);
      expect(res.allPassed).toBe(true);
      verifiedPrimes.add(bp.p);
    }

    let prevQ = 2;
    for (const [q, r, a, factors] of SYSTEM_O_CONGS) {
      expect(q).toBeGreaterThan(prevQ);
      expect(r).toBeGreaterThanOrEqual(0);
      expect(r).toBeLessThan(q);
      for (const [facPrime] of factors) {
        expect(verifiedPrimes.has(facPrime)).toBe(true);
      }
      const res = verifyPrattCertificate(2 * q + 1, a, factors);
      expect(res.allPassed).toBe(true);
      prevQ = q;
    }
  });

  it("traces arbitrary positive, negative, and 12-digit integers to valid covering leaves", () => {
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
    for (let i = 0; i < 200; i++) samples.push(BigInt(i));
    for (const n of samples) {
      const tr = traceCoverTree(n);
      expect(modPos(n, BigInt(tr.q))).toBe(BigInt(tr.r));
      expect(tr.p).toBe(2 * tr.q + 1);
    }
  });

  it("matches exact measured Lean 4.35.0 totals and conservation/partition data", () => {
    expect(LEAN_273_MODULES.length).toBe(4);
    expect(LEAN_273_TOTALS).toEqual({
      files: 4,
      lines: 4580,
      pubTheorems: 141,
      totalTheorems: 153,
      lakeJobs: 1626,
    });
    expect(CONSERVATION_CURVE.length).toBe(19);
    expect(PARTITION_SCENARIOS.length).toBe(5);
  });
});

describe("Erdős #273 interactive visualizations", () => {
  it("renders CoveringSystemPlayground and switches between System O, No-p=5, and Sandbox", () => {
    render(<CoveringSystemPlayground />);
    expect(screen.getByText(/100% of ℤ covered/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /No-p=5 Full ℤ/i }));
    expect(screen.getByText(/433-Congruence No-p=5/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /\{2,3,4,6,12\} Sandbox/i }));
    expect(screen.getByText(/12\/12 DAYS COVERED FOREVER/i)).toBeInTheDocument();
  });

  it("renders CoverTreePrattInspector, zooms into a branch, and checks Pratt proof live", () => {
    render(<CoverTreePrattInspector />);
    expect(screen.getByText(/SPLIT ×3 · CLASS 0 MOD 1/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /1 mod 3/i }));
    expect(screen.getByText(/VERIFIED TERMINAL LEAF/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Pratt Primality Proofs/i }));
    expect(screen.getByText(/NAT\.PRIME 121,080,961 VERIFIED LIVE/i)).toBeInTheDocument();
  });

  it("renders BbmstConservationExplorer and toggles pool partition strategies", () => {
    render(<BbmstConservationExplorer />);
    expect(screen.getByText(/BOTH FEASIBLE/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Naive 50\/50 Split/i }));
    expect(screen.getByText(/BOTH FAIL BBMST/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /Starvation Trap/i }));
    expect(screen.getByText(/SYSTEM E STARVED/i)).toBeInTheDocument();
  });

  it("renders Lean273VerificationDAG with exact GitHub source links", () => {
    render(<Lean273VerificationDAG />);
    expect(screen.getByText(/4-Module Dependency DAG/i)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /Inspect SystemO\.lean on GitHub/i });
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/JBoss925/erdos-problems/blob/main/273/Erdos273/SystemO.lean",
    );
  });
});
