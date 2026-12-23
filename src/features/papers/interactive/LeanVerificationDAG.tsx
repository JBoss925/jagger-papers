import { useMemo, useState } from "react";
import {
  LEAN_MODULES,
  LEAN_TOTALS,
  REPO_BASE_URL,
  type LeanModuleNode,
} from "./erdos558Data";

const CATEGORY_COLORS: Record<LeanModuleNode["category"], string> = {
  foundation: "#c4a3e5",
  exact: "#38b2ac",
  upper: "#e6b44c",
  lower: "#63b3ed",
  frontier: "#e86a58",
  summary: "#9f7aea",
};

// Hand-tuned clean layered coordinates in 720 × 380 SVG viewBox
const NODE_POS: Record<string, { x: number; y: number; w: number; h: number }> = {
  Statement: { x: 290, y: 14, w: 140, h: 40 },
  Basic: { x: 290, y: 74, w: 140, h: 40 },
  ExactFamilies: { x: 10, y: 144, w: 94, h: 44 },
  BurrRoberts: { x: 112, y: 144, w: 94, h: 44 },
  UpperBounds: { x: 214, y: 144, w: 94, h: 44 },
  LowerBoundsC4: { x: 316, y: 144, w: 96, h: 44 },
  LowerBoundsK33: { x: 420, y: 144, w: 96, h: 44 },
  SmallValues: { x: 524, y: 144, w: 90, h: 44 },
  Frontier: { x: 622, y: 144, w: 88, h: 44 },
  SpectralUpperBounds: { x: 174, y: 218, w: 158, h: 42 },
  LowerBoundsK2t: { x: 368, y: 218, w: 150, h: 42 },
  Summary: { x: 266, y: 286, w: 188, h: 40 },
  Erdos558: { x: 290, y: 340, w: 140, h: 32 },
};

export default function LeanVerificationDAG() {
  const [selectedId, setSelectedId] = useState<string>("Frontier");

  const selected =
    LEAN_MODULES.find((m) => m.id === selectedId) ?? LEAN_MODULES[0];

  // Clean structural edges (excluding redundant transitive edges to Summary so graph stays crisp)
  const edges = useMemo(() => {
    const list: Array<{ from: string; to: string }> = [
      { from: "Statement", to: "Basic" },
      { from: "Basic", to: "ExactFamilies" },
      { from: "Basic", to: "BurrRoberts" },
      { from: "Basic", to: "UpperBounds" },
      { from: "Basic", to: "LowerBoundsC4" },
      { from: "Basic", to: "LowerBoundsK33" },
      { from: "Basic", to: "SmallValues" },
      { from: "Basic", to: "Frontier" },
      { from: "UpperBounds", to: "SpectralUpperBounds" },
      { from: "LowerBoundsC4", to: "LowerBoundsK2t" },
      { from: "ExactFamilies", to: "Summary" },
      { from: "BurrRoberts", to: "Summary" },
      { from: "SpectralUpperBounds", to: "Summary" },
      { from: "LowerBoundsK2t", to: "Summary" },
      { from: "LowerBoundsK33", to: "Summary" },
      { from: "SmallValues", to: "Summary" },
      { from: "Frontier", to: "Summary" },
      { from: "Summary", to: "Erdos558" },
    ];
    return list;
  }, []);

  const relatedIds = useMemo(() => {
    const set = new Set<string>([selected.id]);
    for (const imp of selected.imports) set.add(imp);
    for (const mod of LEAN_MODULES) {
      if (mod.imports.includes(selected.id)) set.add(mod.id);
    }
    return set;
  }, [selected]);

  return (
    <figure className="e558-lab" aria-label="Interactive Lean 4 verification architecture DAG">
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 04 · Lean 4.35.0 Verification Architecture
          </p>
          <h3 className="e558-lab__title">
            13-Module Dependency DAG ({LEAN_TOTALS.lines.toLocaleString()} LOC ·{" "}
            {LEAN_TOTALS.totalTheorems} Theorems)
          </h3>
        </div>
        <span className="e558-badge e558-badge--ok">
          0 sorry · 0 native_decide · [propext, Classical.choice, Quot.sound]
        </span>
      </div>

      <div className="e558-split">
        <div className="e558-stage e558-stage--wide">
          <svg
            viewBox="0 0 720 382"
            role="img"
            aria-label="Dependency graph of the 13 Lean 4 modules in Erdos558"
          >
            {/* Directed dependency edges */}
            <g>
              {edges.map(({ from, to }) => {
                const a = NODE_POS[from];
                const b = NODE_POS[to];
                const active =
                  from === selected.id || to === selected.id;
                const x1 = a.x + a.w / 2;
                const y1 = a.y + a.h;
                const x2 = b.x + b.w / 2;
                const y2 = b.y;
                const midY = (y1 + y2) / 2;
                return (
                  <path
                    key={`${from}-${to}`}
                    d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                    fill="none"
                    stroke={active ? "var(--paper-accent-strong)" : "var(--paper-line)"}
                    strokeWidth={active ? 2.2 : 1.15}
                    strokeOpacity={active ? 0.95 : 0.65}
                  />
                );
              })}
            </g>

            {/* Module boxes */}
            <g>
              {LEAN_MODULES.map((mod) => {
                const pos = NODE_POS[mod.id];
                const isSelected = mod.id === selected.id;
                const isRelated = relatedIds.has(mod.id);
                const accent = CATEGORY_COLORS[mod.category];
                return (
                  <g
                    key={mod.id}
                    style={{ cursor: "pointer" }}
                    opacity={isRelated ? 1 : 0.45}
                    onClick={() => setSelectedId(mod.id)}
                  >
                    <rect
                      x={pos.x}
                      y={pos.y}
                      width={pos.w}
                      height={pos.h}
                      rx={3}
                      fill={isSelected ? "var(--paper-accent)" : "var(--paper-surface)"}
                      stroke={isSelected ? "#ffffff" : accent}
                      strokeWidth={isSelected ? 2 : 1.4}
                    />
                    <rect
                      x={pos.x}
                      y={pos.y}
                      width={pos.w}
                      height={3.5}
                      rx={1}
                      fill={accent}
                    />
                    <text
                      x={pos.x + pos.w / 2}
                      y={pos.y + (pos.h > 36 ? 21 : 20)}
                      textAnchor="middle"
                      fill={isSelected ? "#fffaf4" : "var(--paper-text)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={pos.w < 100 ? 8.8 : 10.2}
                      fontWeight={700}
                    >
                      {mod.id}
                    </text>
                    {pos.h > 36 ? (
                      <text
                        x={pos.x + pos.w / 2}
                        y={pos.y + 34}
                        textAnchor="middle"
                        fill={isSelected ? "rgba(255,250,244,0.85)" : "var(--paper-muted)"}
                        fontFamily="'IBM Plex Mono', Consolas, monospace"
                        fontSize={8.2}
                      >
                        {mod.lines}L · {mod.totalTheorems} thms
                      </text>
                    ) : null}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <div className="e558-inspector">
          <div
            className="e558-badge"
            style={{ borderColor: CATEGORY_COLORS[selected.category] }}
          >
            {selected.category.toUpperCase()} MODULE
          </div>
          <h4>{selected.githubPath}</h4>
          <p>{selected.role}</p>

          <div className="e558-stat-grid">
            <div className="e558-stat">
              <span>Lines of Lean 4</span>
              <strong>{selected.lines}</strong>
            </div>
            <div className="e558-stat">
              <span>Theorems (Pub / All)</span>
              <strong>
                {selected.pubTheorems} / {selected.totalTheorems}
              </strong>
            </div>
          </div>

          <div>
            <p style={{ marginBottom: 6 }}>
              <strong>Key declarations:</strong>
            </p>
            <div className="paper-tag-row">
              {selected.highlights.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
          </div>

          <a
            className="e558-dag-link"
            href={`${REPO_BASE_URL}/blob/main/558/${selected.githubPath}`}
            target="_blank"
            rel="noreferrer"
          >
            Inspect {selected.file} on GitHub →
          </a>
        </div>
      </div>

      <figcaption>
        <strong>Lean 4.35.0 Verification Architecture DAG.</strong> Click any module to highlight its
        direct upstream imports and downstream dependents, inspect its exact line and theorem
        counts, and jump directly to the verified source file on GitHub. All {LEAN_TOTALS.files}{" "}
        files compile cleanly via <code className="paper-inline-code">lake build</code> with 0
        warnings and strictly standard axioms.
      </figcaption>
    </figure>
  );
}
