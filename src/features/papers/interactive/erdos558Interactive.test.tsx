import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  COLORING_DATASETS,
  FRONTIER_INTERVALS,
  LEAN_MODULES,
  LEAN_TOTALS,
  SYMMETRIC_GH_DATASETS,
  ghGroupSub,
} from "./erdos558Data";
import RamseyColoringExplorer from "./RamseyColoringExplorer";
import FrontierAsymptoticsExplorer from "./FrontierAsymptoticsExplorer";
import SymmetricGHVerifier from "./SymmetricGHVerifier";
import LeanVerificationDAG from "./LeanVerificationDAG";

describe("Erdős #558 embedded mathematical certificates", () => {
  it("brute-force verifies all 4 avoiding coloring matrices have 0 K_{2,t} violations", () => {
    for (const ds of COLORING_DATASETS) {
      expect(ds.matrix.length).toBe(ds.n);
      const counts = Array.from({ length: ds.k }, () => 0);

      for (let i = 0; i < ds.n; i++) {
        expect(ds.matrix[i].length).toBe(ds.n);
        for (let j = i + 1; j < ds.n; j++) {
          expect(ds.matrix[i][j]).toBe(ds.matrix[j][i]);
          const c = ds.matrix[i][j];
          expect(c).toBeGreaterThanOrEqual(0);
          expect(c).toBeLessThan(ds.k);
          counts[c] += 1;
        }
      }
      expect(counts).toEqual(ds.edgeCounts);

      let observedMaxCodegree = 0;
      for (let u = 0; u < ds.n; u++) {
        for (let v = u + 1; v < ds.n; v++) {
          const common = Array.from({ length: ds.k }, () => 0);
          for (let w = 0; w < ds.n; w++) {
            if (w === u || w === v) continue;
            if (ds.matrix[u][w] === ds.matrix[v][w]) {
              common[ds.matrix[u][w]] += 1;
            }
          }
          for (const cnt of common) {
            expect(cnt).toBeLessThan(ds.t);
            if (cnt > observedMaxCodegree) observedMaxCodegree = cnt;
          }
        }
      }
      expect(observedMaxCodegree).toBe(ds.maxCodegree);
    }
  });

  it("brute-force verifies all 3 Symmetric GH matrices satisfy F = F^T and row-diff <= L", () => {
    for (const gh of SYMMETRIC_GH_DATASETS) {
      expect(gh.matrix.length).toBe(gh.m);
      for (let i = 0; i < gh.m; i++) {
        expect(gh.matrix[i].length).toBe(gh.m);
        for (let j = 0; j < gh.m; j++) {
          expect(gh.matrix[i][j]).toBe(gh.matrix[j][i]);
          expect(gh.matrix[i][j]).toBeGreaterThanOrEqual(0);
          expect(gh.matrix[i][j]).toBeLessThan(gh.k);
        }
      }
      for (let i = 0; i < gh.m; i++) {
        for (let j = i + 1; j < gh.m; j++) {
          const hist = Array.from({ length: gh.k }, () => 0);
          for (let u = 0; u < gh.m; u++) {
            const d = ghGroupSub(gh.matrix[i][u], gh.matrix[j][u], gh.k, gh.groupOp);
            hist[d] += 1;
          }
          for (const mult of hist) {
            expect(mult).toBe(gh.L);
          }
        }
      }
    }
  });

  it("matches exact measured Lean 4.35.0 module totals and 7 spectral frontier intervals", () => {
    expect(LEAN_MODULES.length).toBe(13);
    expect(LEAN_TOTALS).toEqual({
      files: 13,
      lines: 6593,
      pubTheorems: 237,
      totalTheorems: 271,
    });
    expect(FRONTIER_INTERVALS.length).toBe(7);
    expect(FRONTIER_INTERVALS.filter((f) => f.isNewRecord).length).toBe(3);
  });
});

describe("Erdős #558 interactive visualizations", () => {
  it("renders RamseyColoringExplorer and switches datasets cleanly", () => {
    render(<RamseyColoringExplorer />);
    expect(screen.getByText(/0 violations/i)).toBeInTheDocument();
    const tabs = screen.getAllByRole("tab");
    fireEvent.click(tabs[0]);
    expect(screen.getByText(/R_2\(C_4\) ≥ 6/)).toBeInTheDocument();
  });

  it("renders FrontierAsymptoticsExplorer and toggles scaling view", () => {
    render(<FrontierAsymptoticsExplorer />);
    expect(screen.getByText(/erdos558_3_2_5_bounds/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /k-Scaling Regimes/i }));
    expect(screen.getByText(/Proved Bounds at k = 6 Colors/i)).toBeInTheDocument();
  });

  it("renders SymmetricGHVerifier and switches between all 3 GH matrices", () => {
    render(<SymmetricGHVerifier />);
    expect(screen.getByText(/66\/66 row pairs ≤ L=4/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /GH\(Z_5, 2\)/i }));
    expect(screen.getByText(/45\/45 row pairs ≤ L=2/)).toBeInTheDocument();
  });

  it("renders LeanVerificationDAG with GitHub links", () => {
    render(<LeanVerificationDAG />);
    expect(screen.getByText(/13-Module Dependency DAG/)).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /Inspect Frontier\.lean on GitHub/i });
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/JBoss925/erdos-problems/blob/main/558/Erdos558/Frontier.lean",
    );
  });
});
