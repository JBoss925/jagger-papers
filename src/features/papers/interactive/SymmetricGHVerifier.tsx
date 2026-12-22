import { useMemo, useState } from "react";
import PaperInlineText from "@jagger-ui/components/editorial/PaperInlineText";
import {
  RAMSEY_COLOR_PALETTE,
  SYMMETRIC_GH_DATASETS,
  ghGroupSub,
  type SymmetricGHDataset,
} from "./erdos558Data";

export default function SymmetricGHVerifier() {
  const [ghId, setGhId] = useState<string>(SYMMETRIC_GH_DATASETS[0].id);
  const ds =
    SYMMETRIC_GH_DATASETS.find((item) => item.id === ghId) ??
    SYMMETRIC_GH_DATASETS[0];

  const [rowA, setRowA] = useState<number>(0);
  const [rowB, setRowB] = useState<number>(1);
  const [nextSlot, setNextSlot] = useState<"A" | "B">("B");

  function selectDataset(next: SymmetricGHDataset) {
    setGhId(next.id);
    setRowA(0);
    setRowB(1);
    setNextSlot("B");
  }

  function handleRowClick(r: number) {
    if (r === rowA || r === rowB) return;
    if (nextSlot === "A") {
      setRowA(r);
      setNextSlot("B");
    } else {
      setRowB(r);
      setNextSlot("A");
    }
  }

  const diffVector = useMemo(() => {
    return Array.from({ length: ds.m }, (_, u) =>
      ghGroupSub(ds.matrix[rowA][u], ds.matrix[rowB][u], ds.k, ds.groupOp),
    );
  }, [ds, rowA, rowB]);

  const counts = useMemo(() => {
    const arr = Array.from({ length: ds.k }, () => 0);
    for (const d of diffVector) arr[d] += 1;
    return arr;
  }, [diffVector, ds.k]);

  const globalAudit = useMemo(() => {
    let totalPairs = 0;
    let passingPairs = 0;
    let symmetric = true;
    for (let i = 0; i < ds.m; i++) {
      for (let j = i + 1; j < ds.m; j++) {
        if (ds.matrix[i][j] !== ds.matrix[j][i]) symmetric = false;
        totalPairs += 1;
        const c = Array.from({ length: ds.k }, () => 0);
        for (let u = 0; u < ds.m; u++) {
          c[ghGroupSub(ds.matrix[i][u], ds.matrix[j][u], ds.k, ds.groupOp)] += 1;
        }
        if (Math.max(...c) <= ds.L) passingPairs += 1;
      }
    }
    return { totalPairs, passingPairs, symmetric };
  }, [ds]);

  return (
    <figure className="e558-lab" aria-label="Interactive Symmetric GH matrix difference verifier">
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 03 · Symmetric Generalized Hadamard Verifier
          </p>
          <h3 className="e558-lab__title">{ds.title}</h3>
        </div>
        <div className="e558-lab__tabs" role="tablist" aria-label="Choose Symmetric GH witness">
          {SYMMETRIC_GH_DATASETS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === ds.id}
              className={`e558-btn${item.id === ds.id ? " is-active" : ""}`}
              onClick={() => selectDataset(item)}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="e558-toolbar">
        <span className="e558-badge e558-badge--ok">
          {globalAudit.symmetric ? "F = F^T verified" : "Asymmetric"} ·{" "}
          {globalAudit.passingPairs}/{globalAudit.totalPairs} row pairs ≤ L={ds.L}
        </span>
        <button
          type="button"
          className="e558-btn"
          onClick={() => {
            const nextB = (rowB + 1) % ds.m;
            setRowB(nextB === rowA ? (nextB + 1) % ds.m : nextB);
          }}
        >
          Compare next row pair
        </button>
      </div>

      <div className="e558-split">
        <div className="e558-stage e558-matrix-wrap">
          <table className="e558-matrix" aria-label={`${ds.m} by ${ds.m} Symmetric GH matrix`}>
            <thead>
              <tr>
                <th>row</th>
                {Array.from({ length: ds.m }, (_, col) => (
                  <th key={`c-${col}`}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ds.matrix.map((row, i) => {
                const isA = i === rowA;
                const isB = i === rowB;
                const dimmed = !isA && !isB;
                return (
                  <tr key={`r-${i}`} className={dimmed ? "is-dimmed" : undefined}>
                    <th>
                      <button
                        type="button"
                        className={`e558-matrix__row-btn${
                          isA ? " is-row-a" : isB ? " is-row-b" : ""
                        }`}
                        onClick={() => handleRowClick(i)}
                      >
                        r{i}
                      </button>
                    </th>
                    {row.map((val, j) => (
                      <td
                        key={`cell-${i}-${j}`}
                        className={i === j ? "is-diag" : undefined}
                        style={{
                          backgroundColor: RAMSEY_COLOR_PALETTE[val].hex,
                        }}
                        title={`F[${i},${j}] = ${ds.elementLabels[val]}`}
                      >
                        {ds.elementLabels[val]}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="e558-inspector">
          <h4>
            Live Row Difference: Row {rowA} ⊖ Row {rowB} in {ds.groupName}
          </h4>
          <p>
            Click any two row buttons (<code className="paper-inline-code">r0..r{ds.m - 1}</code>)
            to compute{" "}
            <PaperInlineText text={`$d_u = F_{${rowA},u} - F_{${rowB},u}$`} /> across all{" "}
            {ds.m} columns.
          </p>

          <div className="e558-diff-strip" aria-label="Row difference vector">
            {diffVector.map((d, u) => (
              <span
                key={`diff-${u}`}
                className="e558-diff-cell"
                style={{ backgroundColor: RAMSEY_COLOR_PALETTE[d].hex }}
                title={`u=${u}: ${ds.elementLabels[ds.matrix[rowA][u]]} - ${ds.elementLabels[ds.matrix[rowB][u]]} = ${ds.elementLabels[d]}`}
              >
                {ds.elementLabels[d]}
              </span>
            ))}
          </div>

          <div className="e558-meter-list">
            {counts.map((count, g) => (
              <div key={`g-${g}`} className="e558-meter">
                <div className="e558-meter__row">
                  <span>
                    <span
                      className="e558-dot"
                      style={{
                        backgroundColor: RAMSEY_COLOR_PALETTE[g].hex,
                        marginRight: 6,
                      }}
                    />
                    Difference {ds.elementLabels[g]}
                  </span>
                  <span>
                    {count} / max L = {ds.L}
                  </span>
                </div>
                <div className="e558-meter__track">
                  <div
                    className="e558-meter__fill"
                    style={{
                      width: `${Math.min(100, (count / (ds.L + 1)) * 100)}%`,
                      backgroundColor: RAMSEY_COLOR_PALETTE[g].hex,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="e558-stat-grid">
            <div className="e558-stat">
              <span>Proves</span>
              <strong>{ds.provesBound}</strong>
            </div>
            <div className="e558-stat">
              <span>New Interval</span>
              <strong>{ds.fullInterval}</strong>
            </div>
            <div className="e558-stat">
              <span>Edges / Color</span>
              <strong>
                {ds.edgesPerColor} × {ds.k}
              </strong>
            </div>
            <div className="e558-stat">
              <span>Host Graph</span>
              <strong>
                K_{ds.m * ds.k} ({ds.m} × {ds.k})
              </strong>
            </div>
          </div>

          <p>
            <strong>Why no monochromatic <PaperInlineText text={`$K_{2,${ds.L + 1}}$`} /> exists:</strong>{" "}
            For vertices <PaperInlineText text={`$(${rowA}, y_1)$`} /> and{" "}
            <PaperInlineText text={`$(${rowB}, y_2)$`} />, any common neighbor{" "}
            <PaperInlineText text="$(u, v)$" /> in color <PaperInlineText text="$c$" /> must solve{" "}
            <PaperInlineText text={`$F_{${rowA},u} - F_{${rowB},u} = y_2 - y_1$`} /> (at most{" "}
            {ds.L} values of <PaperInlineText text="$u$" /> above) and then uniquely fixes{" "}
            <PaperInlineText text={`$v = c - y_1 - F_{${rowA},u}$`} />. Verified by Lean kernel{" "}
            <code className="paper-inline-code">decide</code> in{" "}
            <code className="paper-inline-code">{ds.leanTheorem}</code>.
          </p>
        </div>
      </div>

      <figcaption>
        <strong>Symmetric Generalized Hadamard Matrix Verifier.</strong> All three matrices are
        transcribed verbatim from <code className="paper-inline-code">Erdos558/Frontier.lean</code>{" "}
        and <code className="paper-inline-code">erdos-problems/558/data/</code>. Each pair of distinct rows
        attains every element of <PaperInlineText text="$G$" /> exactly{" "}
        <PaperInlineText text="$L$" /> times, breaking Lazebnik–Mubayi's same-prime-power
        restriction in the coprime regimes <PaperInlineText text="$(3, 4)$" />,{" "}
        <PaperInlineText text="$(4, 3)$" />, and <PaperInlineText text="$(5, 2)$" />.
      </figcaption>
    </figure>
  );
}
