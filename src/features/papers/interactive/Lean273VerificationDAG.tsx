import { useMemo, useState } from "react";
import {
  LEAN_273_MODULES,
  LEAN_273_TOTALS,
  REPO_273_BASE_URL,
  type Lean273ModuleNode,
} from "./erdos273Data";

const CATEGORY_COLORS: Record<Lean273ModuleNode["category"], string> = {
  spec: "#c4a3e5",
  engine: "#38b2ac",
  constructive: "#4fd1c5",
  obstruction: "#e6b44c",
  bbmst: "#e86a58",
  barrel: "#9f7aea",
};

// Clean 4-layer coordinates for all 8 verified Lean 4 modules in 720 × 360 viewBox
const NODE_POS: Record<string, { x: number; y: number; w: number; h: number }> = {
  Statement: { x: 170, y: 14, w: 170, h: 46 },
  BBMSTData: { x: 460, y: 14, w: 190, h: 46 },
  Basic: { x: 150, y: 90, w: 210, h: 48 },
  SystemO: { x: 12, y: 176, w: 158, h: 52 },
  SystemOCompact: { x: 184, y: 176, w: 168, h: 52 },
  Obstructions: { x: 366, y: 176, w: 160, h: 52 },
  BBMST: { x: 540, y: 176, w: 168, h: 52 },
  Erdos273: { x: 250, y: 274, w: 220, h: 44 },
};

const EDGES: Array<{ from: string; to: string }> = [
  { from: "Statement", to: "Basic" },
  { from: "Basic", to: "SystemO" },
  { from: "Basic", to: "SystemOCompact" },
  { from: "Basic", to: "Obstructions" },
  { from: "Basic", to: "BBMST" },
  { from: "BBMSTData", to: "BBMST" },
  { from: "SystemO", to: "Erdos273" },
  { from: "SystemOCompact", to: "Erdos273" },
  { from: "Obstructions", to: "Erdos273" },
  { from: "BBMST", to: "Erdos273" },
];

export default function Lean273VerificationDAG() {
  const [selectedId, setSelectedId] = useState<string>("BBMST");

  const selected =
    LEAN_273_MODULES.find((m) => m.id === selectedId) ?? LEAN_273_MODULES[0];

  const relatedIds = useMemo(() => {
    const set = new Set<string>([selected.id]);
    for (const imp of selected.imports) set.add(imp);
    for (const mod of LEAN_273_MODULES) {
      if (mod.imports.includes(selected.id)) set.add(mod.id);
    }
    return set;
  }, [selected]);

  return (
    <figure
      className="e558-lab"
      aria-label="Interactive Lean 4 verification architecture DAG for Erdős Problem #273"
    >
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 04 · Lean 4.35.0 Verification Architecture
          </p>
          <h3 className="e558-lab__title">
            8-Module Dependency DAG ({LEAN_273_TOTALS.lines.toLocaleString()} LOC ·{" "}
            {LEAN_273_TOTALS.totalTheorems} Theorems · First Lean 4 BBMST Proof)
          </h3>
        </div>
        <span className="e558-badge e558-badge--ok">
          0 sorry · 0 native_decide · 0 set_option · [propext, Classical.choice, Quot.sound]
        </span>
      </div>

      <div className="e558-split">
        <div className="e558-stage e558-stage--wide">
          <svg
            viewBox="0 0 720 334"
            role="img"
            aria-label="Dependency graph of the 8 Lean 4 modules in Erdos273"
          >
            <g>
              {EDGES.map(({ from, to }) => {
                const a = NODE_POS[from];
                const b = NODE_POS[to];
                const active = from === selected.id || to === selected.id;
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
                    strokeWidth={active ? 2.4 : 1.3}
                    strokeOpacity={active ? 0.95 : 0.68}
                  />
                );
              })}
            </g>

            <g>
              {LEAN_273_MODULES.map((mod) => {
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
                      rx={4}
                      fill={isSelected ? "var(--paper-accent)" : "var(--paper-surface)"}
                      stroke={isSelected ? "#ffffff" : accent}
                      strokeWidth={isSelected ? 2 : 1.5}
                    />
                    <rect
                      x={pos.x}
                      y={pos.y}
                      width={pos.w}
                      height={4}
                      rx={1}
                      fill={accent}
                    />
                    <text
                      x={pos.x + pos.w / 2}
                      y={pos.y + 23}
                      textAnchor="middle"
                      fill={isSelected ? "#fffaf4" : "var(--paper-text)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={11.2}
                      fontWeight={700}
                    >
                      {mod.id}
                    </text>
                    <text
                      x={pos.x + pos.w / 2}
                      y={pos.y + 39}
                      textAnchor="middle"
                      fill={isSelected ? "rgba(255,250,244,0.88)" : "var(--paper-muted)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={9.2}
                    >
                      {mod.lines.toLocaleString()}L · {mod.pubTheorems}/{mod.totalTheorems} thms
                    </text>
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
          <h4>273/{selected.githubPath}</h4>
          <p>{selected.role}</p>

          <div className="e558-stat-grid">
            <div className="e558-stat">
              <span>Lines of Lean 4</span>
              <strong>{selected.lines.toLocaleString()}</strong>
            </div>
            <div className="e558-stat">
              <span>Theorems (Pub / All)</span>
              <strong>
                {selected.pubTheorems} / {selected.totalTheorems}
              </strong>
            </div>
            <div className="e558-stat">
              <span>Library Totals</span>
              <strong>
                {LEAN_273_TOTALS.files} files · {LEAN_273_TOTALS.lines.toLocaleString()} LOC
              </strong>
            </div>
            <div className="e558-stat">
              <span>Toolchain</span>
              <strong>Lean v4.35.0</strong>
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
            href={`${REPO_273_BASE_URL}/blob/main/273/${selected.githubPath}`}
            target="_blank"
            rel="noreferrer"
          >
            Inspect {selected.file} on GitHub →
          </a>
        </div>
      </div>

      <figcaption>
        <strong>Lean 4.35.0 Verification Architecture DAG.</strong> Click any of the 8 verified
        modules—including our compact 252-congruence System O record, 8-family obstruction library,
        and first-ever Lean 4 BBMST (2022) formalization—to inspect exact comment-stripped counts
        and jump directly to GitHub.
      </figcaption>
    </figure>
  );
}
