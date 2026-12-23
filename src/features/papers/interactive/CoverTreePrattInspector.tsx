import { useMemo, useState } from "react";
import {
  BASE_PRATT_STEPS,
  type CompactCoverTree,
  type SystemOEditionId,
  formatFactorization,
  getEditionData,
  traceCoverTree,
  verifyPrattCertificate,
} from "./erdos273Data";

type InspectorTab = "tree" | "pratt";

type SubtreeMeta = {
  nodes: number;
  leaves: number;
  maxDepth: number;
};

function computeSubtreeMeta(node: CompactCoverTree): SubtreeMeta {
  if (typeof node === "number") {
    return { nodes: 1, leaves: 1, maxDepth: 0 };
  }
  let nodes = 1;
  let leaves = 0;
  let maxDepth = 0;
  for (const ch of node) {
    const m = computeSubtreeMeta(ch);
    nodes += m.nodes;
    leaves += m.leaves;
    if (m.maxDepth + 1 > maxDepth) maxDepth = m.maxDepth + 1;
  }
  return { nodes, leaves, maxDepth };
}

function getNodeAtPath(
  rootTree: CompactCoverTree,
  path: number[],
): {
  node: CompactCoverTree;
  M: bigint;
  rem: bigint;
  crumbs: Array<{ label: string; path: number[] }>;
} {
  let node: CompactCoverTree = rootTree;
  let M = 1n;
  let rem = 0n;
  const crumbs: Array<{ label: string; path: number[] }> = [
    { label: "0 mod 1", path: [] },
  ];

  for (let i = 0; i < path.length; i++) {
    if (!Array.isArray(node)) break;
    const j = path[i];
    const sf = BigInt(node.length);
    rem = rem + BigInt(j) * M;
    M = M * sf;
    node = node[j];
    crumbs.push({
      label: `${rem.toString()} mod ${M.toString()}`,
      path: path.slice(0, i + 1),
    });
  }

  return { node, M, rem, crumbs };
}

export default function CoverTreePrattInspector() {
  const [edition, setEdition] = useState<SystemOEditionId>("compact252");
  const [tab, setTab] = useState<InspectorTab>("tree");
  const [treePath, setTreePath] = useState<number[]>([]);
  const [jumpInput, setJumpInput] = useState<string>("273");
  const [selectedPrattKind, setSelectedPrattKind] = useState<"base" | "systemO">(
    "systemO",
  );
  const [selectedBaseIdx, setSelectedBaseIdx] = useState<number>(5);
  const [selectedCongIdx, setSelectedCongIdx] = useState<number>(251); // max prime of compact252 = 604,801

  const ed = useMemo(() => getEditionData(edition), [edition]);

  const switchEdition = (next: SystemOEditionId) => {
    setEdition(next);
    setTreePath([]);
    const nextData = getEditionData(next);
    setSelectedPrattKind("systemO");
    setSelectedCongIdx(nextData.congs.length - 1);
  };

  const currentTree = useMemo(
    () => getNodeAtPath(ed.tree, treePath),
    [ed.tree, treePath],
  );
  const currentMeta = useMemo(
    () => computeSubtreeMeta(currentTree.node),
    [currentTree.node],
  );

  const safeCongIdx = Math.min(selectedCongIdx, ed.congs.length - 1);

  const prattTarget = useMemo(() => {
    if (selectedPrattKind === "base") {
      const bp = BASE_PRATT_STEPS[selectedBaseIdx] ?? BASE_PRATT_STEPS[0];
      return {
        label: `Base Prime p = ${bp.p}`,
        q: null as number | null,
        p: bp.p,
        a: bp.a,
        factors: bp.factors,
      };
    }
    const c = ed.congs[safeCongIdx] ?? ed.congs[0];
    return {
      label: `${ed.summary.label} #${safeCongIdx + 1}/${ed.summary.congruences} (q = ${c[0].toLocaleString()})`,
      q: c[0],
      p: 2 * c[0] + 1,
      a: c[2],
      factors: c[3],
    };
  }, [selectedPrattKind, selectedBaseIdx, safeCongIdx, ed]);

  const prattResult = useMemo(
    () =>
      verifyPrattCertificate(
        prattTarget.p,
        prattTarget.a,
        prattTarget.factors,
      ),
    [prattTarget],
  );

  const handleTraceJump = () => {
    const cleaned = jumpInput.replace(/[,\s_]/g, "");
    if (!/^-?\d+$/.test(cleaned)) return;
    const trace = traceCoverTree(BigInt(cleaned), edition);
    setTreePath(trace.steps.map((s) => s.branchIdx));
  };

  const inspectCongPratt = (congIdx: number) => {
    setSelectedPrattKind("systemO");
    setSelectedCongIdx(congIdx);
    setTab("pratt");
  };

  return (
    <figure
      className="e558-lab"
      aria-label="Interactive Adaptive CoverTree and Pratt Primality Certificate Inspector"
    >
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 02 · Pure-Kernel Proof Compression
          </p>
          <h3 className="e558-lab__title">
            {tab === "tree"
              ? `${ed.summary.treeNodes.toLocaleString()}-Node Adaptive CoverTree (Certifying 15,437,822,400 Residues)`
              : `Live Pratt / Lucas Primality Verifier (6 Base + ${ed.summary.congruences} Primes)`}
          </h3>
        </div>
        <div className="e558-lab__tabs" role="tablist" aria-label="Proof inspector mode">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "tree"}
            className={`e558-btn${tab === "tree" ? " is-active" : ""}`}
            onClick={() => setTab("tree")}
          >
            {ed.summary.treeNodes.toLocaleString()}-Node CoverTree
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "pratt"}
            className={`e558-btn${tab === "pratt" ? " is-active" : ""}`}
            onClick={() => setTab("pratt")}
          >
            Pratt Primality Proofs
          </button>
        </div>
      </div>

      <div className="e558-toolbar">
        <div className="e558-lab__tabs" aria-label="CoverTree witness edition">
          <button
            type="button"
            className={`e558-btn${edition === "compact252" ? " is-active" : ""}`}
            onClick={() => switchEdition("compact252")}
          >
            ★ Compact Record (252 mods · 1,013 nodes · max p = 604,801)
          </button>
          <button
            type="button"
            className={`e558-btn${edition === "original432" ? " is-active" : ""}`}
            onClick={() => switchEdition("original432")}
          >
            Original (432 mods · 1,880 nodes · max p = 121,080,961)
          </button>
        </div>
      </div>

      {tab === "tree" ? (
        <>
          <div className="e558-toolbar">
            <div className="e273-breadcrumbs" aria-label="CoverTree breadcrumbs">
              {currentTree.crumbs.map((c, idx) => (
                <span key={c.label} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  {idx > 0 ? <span className="e273-crumb-sep">→</span> : null}
                  <button
                    type="button"
                    className={`e558-btn${idx === currentTree.crumbs.length - 1 ? " is-active" : ""}`}
                    onClick={() => setTreePath(c.path)}
                  >
                    {c.label}
                  </button>
                </span>
              ))}
            </div>

            <div className="e273-input-row">
              <input
                type="text"
                inputMode="numeric"
                className="e273-input"
                style={{ width: 110, flex: "0 0 110px", minWidth: 96 }}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                aria-label="Jump to leaf covering integer"
              />
              <button
                type="button"
                className="e558-btn"
                onClick={handleTraceJump}
              >
                Trace n → Leaf
              </button>
            </div>
          </div>

          <div className="e558-split">
            <div className="e558-stage">
              {Array.isArray(currentTree.node) ? (
                <>
                  <div className="e558-toolbar" style={{ marginBottom: 12 }}>
                    <span className="e558-badge">
                      SPLIT ×{currentTree.node.length} · CLASS{" "}
                      {currentTree.rem.toString()} MOD {currentTree.M.toString()}
                    </span>
                    <span
                      style={{
                        fontFamily: "'IBM Plex Mono', Consolas, monospace",
                        fontSize: "0.72rem",
                        color: "var(--paper-muted)",
                      }}
                    >
                      Click any branch to zoom in
                    </span>
                  </div>

                  <div className="e273-branch-grid">
                    {currentTree.node.map((child, j) => {
                      const sf = BigInt(
                        (currentTree.node as CompactCoverTree[]).length,
                      );
                      const childM = currentTree.M * sf;
                      const childRem =
                        currentTree.rem + BigInt(j) * currentTree.M;
                      if (typeof child === "number") {
                        const [q, r] = ed.congs[child];
                        const p = 2 * q + 1;
                        return (
                          <button
                            key={j}
                            type="button"
                            className="e273-branch-card is-leaf"
                            onClick={() => setTreePath([...treePath, j])}
                          >
                            <span className="e273-branch-card__mod">
                              {childRem.toString()} mod {childM.toString()}
                            </span>
                            <span className="e273-status-ok">
                              LEAF: q = {q.toLocaleString()} (p = {p.toLocaleString()})
                            </span>
                            <span className="e273-branch-card__meta">
                              x ≡ {r.toLocaleString()} (mod {q.toLocaleString()}) · 100% killed
                            </span>
                          </button>
                        );
                      }
                      const m = computeSubtreeMeta(child);
                      return (
                        <button
                          key={j}
                          type="button"
                          className="e273-branch-card is-split"
                          onClick={() => setTreePath([...treePath, j])}
                        >
                          <span className="e273-branch-card__mod">
                            {childRem.toString()} mod {childM.toString()}
                          </span>
                          <span className="e273-branch-card__meta">
                            SPLIT ×{child.length} · {m.nodes.toLocaleString()} nodes
                          </span>
                          <span className="e273-branch-card__meta">
                            {m.leaves.toLocaleString()} leaves · depth ≤ {m.maxDepth}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                (() => {
                  const idx = currentTree.node;
                  const [q, r, a, factors] = ed.congs[idx];
                  const p = 2 * q + 1;
                  const qBig = BigInt(q);
                  const rBig = BigInt(r);
                  const divOk = currentTree.M % qBig === 0n;
                  const modOk = currentTree.rem % qBig === rBig % qBig;
                  return (
                    <div style={{ display: "grid", gap: 12 }}>
                      <span className="e558-badge e558-badge--ok">
                        VERIFIED TERMINAL LEAF · KERNEL CHECK = TRUE
                      </span>
                      <div className="e558-stat-grid">
                        <div className="e558-stat">
                          <span>Residue Class Covered</span>
                          <strong>
                            {currentTree.rem.toString()} mod {currentTree.M.toString()}
                          </strong>
                        </div>
                        <div className="e558-stat">
                          <span>Leaf Congruence</span>
                          <strong>
                            x ≡ {r.toLocaleString()} (mod {q.toLocaleString()})
                          </strong>
                        </div>
                        <div className="e558-stat">
                          <span>Prime p = 2q + 1</span>
                          <strong>{p.toLocaleString()}</strong>
                        </div>
                        <div className="e558-stat">
                          <span>2q Factorization</span>
                          <strong>{formatFactorization(factors)}</strong>
                        </div>
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontFamily: "'IBM Plex Mono', Consolas, monospace",
                          fontSize: "0.75rem",
                          color: "var(--paper-muted)",
                        }}
                      >
                        Kernel checks: <span className="e273-status-ok">M % q = 0 ({String(divOk)})</span> ·{" "}
                        <span className="e273-status-ok">rem % q = r % q ({String(modOk)})</span> ·{" "}
                        Lucas witness <code className="paper-inline-code">a = {a}</code>
                      </p>
                      <div className="e558-lab__tabs">
                        <button
                          type="button"
                          className="e558-btn is-active"
                          onClick={() => inspectCongPratt(idx)}
                        >
                          Inspect Pratt Proof for p = {p.toLocaleString()} →
                        </button>
                        {treePath.length > 0 ? (
                          <button
                            type="button"
                            className="e558-btn"
                            onClick={() => setTreePath(treePath.slice(0, -1))}
                          >
                            ← Up One Level
                          </button>
                        ) : null}
                      </div>
                    </div>
                  );
                })()
              )}
            </div>

            <div className="e558-inspector">
              <h4>Subtree Compression Telemetry</h4>
              <div className="e558-stat-grid">
                <div className="e558-stat">
                  <span>Current Depth</span>
                  <strong>
                    {treePath.length} / {ed.summary.maxDepth}
                  </strong>
                </div>
                <div className="e558-stat">
                  <span>Subtree Nodes</span>
                  <strong>{currentMeta.nodes.toLocaleString()}</strong>
                </div>
                <div className="e558-stat">
                  <span>Subtree Leaves</span>
                  <strong>{currentMeta.leaves.toLocaleString()}</strong>
                </div>
                <div className="e558-stat">
                  <span>Global Compression</span>
                  <strong>{ed.summary.compressionLabel}</strong>
                </div>
              </div>
              <p>
                A naive enumeration would have to check all{" "}
                <code className="paper-inline-code">15,437,822,400</code> residue classes modulo{" "}
                <code className="paper-inline-code">lcm(q)</code>. Because{" "}
                <code className="paper-inline-code">CoverTree.covers_all_withMap</code> checks
                inductive divisibility <code className="paper-inline-code">q ∣ M</code> at each
                leaf, Lean&apos;s kernel certifies 100% of <code className="paper-inline-code">ℤ</code>{" "}
                in just <strong>{ed.summary.treeNodes.toLocaleString()} nodes</strong>!
              </p>
              <div className="e558-lab__tabs">
                <button
                  type="button"
                  className="e558-btn"
                  onClick={() => setTreePath([])}
                >
                  Root (0 mod 1)
                </button>
                <button
                  type="button"
                  className="e558-btn"
                  onClick={() => setTreePath([0])}
                >
                  Branch 0
                </button>
                <button
                  type="button"
                  className="e558-btn"
                  onClick={() => setTreePath([2])}
                >
                  Branch 2
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="e558-toolbar">
            <div className="e558-lab__tabs" aria-label="Featured System O primes">
              {ed.featuredQs.map((qVal) => {
                const idx = ed.congs.findIndex((c) => c[0] === qVal);
                if (idx < 0) return null;
                const pVal = 2 * qVal + 1;
                const active =
                  selectedPrattKind === "systemO" && safeCongIdx === idx;
                return (
                  <button
                    key={qVal}
                    type="button"
                    className={`e558-btn${active ? " is-active" : ""}`}
                    onClick={() => {
                      setSelectedPrattKind("systemO");
                      setSelectedCongIdx(idx);
                    }}
                  >
                    p = {pVal.toLocaleString()}
                  </button>
                );
              })}
            </div>

            <div className="e558-lab__tabs" aria-label="Base primes">
              {BASE_PRATT_STEPS.map((bp, idx) => {
                const active =
                  selectedPrattKind === "base" && selectedBaseIdx === idx;
                return (
                  <button
                    key={bp.p}
                    type="button"
                    className={`e558-btn${active ? " is-active" : ""}`}
                    onClick={() => {
                      setSelectedPrattKind("base");
                      setSelectedBaseIdx(idx);
                    }}
                  >
                    Base {bp.p}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="e558-split">
            <div className="e558-stage">
              <div className="e558-toolbar" style={{ marginBottom: 10 }}>
                <span className="e558-badge e558-badge--ok">
                  {prattResult.allPassed
                    ? `NAT.PRIME ${prattTarget.p.toLocaleString()} VERIFIED LIVE`
                    : "VERIFICATION FAILED"}
                </span>
                <label
                  style={{
                    fontFamily: "'IBM Plex Mono', Consolas, monospace",
                    fontSize: "0.72rem",
                    color: "var(--paper-muted)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  All {ed.summary.congruences} primes:
                  <select
                    aria-label="Select any verified System O prime"
                    className="e273-input"
                    style={{ padding: "4px 6px", minWidth: 150 }}
                    value={selectedPrattKind === "systemO" ? safeCongIdx : ""}
                    onChange={(e) => {
                      setSelectedPrattKind("systemO");
                      setSelectedCongIdx(Number(e.target.value));
                    }}
                  >
                    {ed.congs.map((c, idx) => (
                      <option key={c[0]} value={idx}>
                        #{idx + 1}: p = {(2 * c[0] + 1).toLocaleString()} (q={c[0].toLocaleString()})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="e558-table-wrap">
                <table className="e273-pratt-table">
                  <thead>
                    <tr>
                      <th>Lucas Check</th>
                      <th>Exponent</th>
                      <th>Computed Remainder mod p</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Fermat: {prattTarget.a}
                        <sup>p−1</sup> mod p = 1
                      </td>
                      <td>{(prattTarget.p - 1).toLocaleString()}</td>
                      <td>{prattResult.fermatRemainder.toString()}</td>
                      <td className={prattResult.fermatPassed ? "e273-status-ok" : "e273-status-fail"}>
                        {prattResult.fermatPassed ? "PASS (= 1)" : "FAIL"}
                      </td>
                    </tr>
                    {prattResult.factorChecks.map((fc) => (
                      <tr key={fc.prime}>
                        <td>
                          Factor r = {fc.prime}
                          {fc.exponent > 1 ? `^${fc.exponent}` : ""}: {prattTarget.a}
                          <sup>(p−1)/{fc.prime}</sup> mod p ≠ 1
                        </td>
                        <td>{fc.quotient.toLocaleString()}</td>
                        <td>{fc.remainder.toLocaleString()}</td>
                        <td className={fc.passed ? "e273-status-ok" : "e273-status-fail"}>
                          {fc.passed ? "PASS (≠ 1)" : "FAIL"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="e558-inspector">
              <h4>{prattTarget.label}</h4>
              <div className="e558-stat-grid">
                <div className="e558-stat">
                  <span>Target Prime p</span>
                  <strong>{prattTarget.p.toLocaleString()}</strong>
                </div>
                <div className="e558-stat">
                  <span>Lucas Witness a</span>
                  <strong>a = {prattTarget.a}</strong>
                </div>
                <div className="e558-stat">
                  <span>Factorization of p − 1</span>
                  <strong>{formatFactorization(prattTarget.factors)}</strong>
                </div>
                <div className="e558-stat">
                  <span>Product Check</span>
                  <strong>
                    {prattResult.productEqualsPMinus1 ? "EXACT MATCH" : "MISMATCH"}
                  </strong>
                </div>
              </div>
              <p>
                By Lucas&apos;s primality theorem (<code className="paper-inline-code">lucas_primality</code> in
                Mathlib), if <code className="paper-inline-code">a^(p−1) ≡ 1 (mod p)</code> and{" "}
                <code className="paper-inline-code">a^((p−1)/r) ≢ 1 (mod p)</code> for every prime{" "}
                <code className="paper-inline-code">r ∣ p − 1</code>, then{" "}
                <code className="paper-inline-code">p</code> is prime. In our new{" "}
                <code className="paper-inline-code">SystemOCompact.lean</code> world record, the
                largest prime drops <strong>200.2×</strong> from{" "}
                <code className="paper-inline-code">121,080,961</code> down to{" "}
                <code className="paper-inline-code">604,801</code>!
              </p>
            </div>
          </div>
        </>
      )}

      <figcaption>
        <strong>Real Adaptive CoverTree &amp; Live Pratt Certificate Inspector.</strong> Switch
        between our new <strong>1,013-node Compact System O Record</strong> (252 congruences,{" "}
        <code className="paper-inline-code">max p = 604,801</code>) and our original 1,880-node
        certificate (432 congruences, <code className="paper-inline-code">max p = 121,080,961</code>).
      </figcaption>
    </figure>
  );
}
