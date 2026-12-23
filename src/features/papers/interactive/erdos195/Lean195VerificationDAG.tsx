import { useMemo, useState } from "react";
import {
  LEAN_195_MODULES,
  LEAN_195_TOTALS,
  REPO_195_BASE_URL,
  type Lean195Category,
} from "./erdos195Data";

const CATEGORY_COLORS: Record<Lean195Category, string> = {
  spec: "#c4a3e5",
  core: "#38b2ac",
  digraph: "#e86a58",
  bridges: "#e6b44c",
  barriers: "#f6ad55",
  continuous: "#4fd1c5",
  barrel: "#9f7aea",
};

// Clean 5-layer coordinates for all 15 files (14 submodules + root Erdos195.lean) in 860 x 430
const NODE_POS: Record<string, { x: number; y: number; w: number; h: number }> = {
  // Layer 0: Independent roots
  Statement: { x: 180, y: 12, w: 160, h: 46 },
  Continuous: { x: 560, y: 12, w: 196, h: 46 },
  // Layer 1: Core foundations
  Basic: { x: 180, y: 84, w: 160, h: 46 },
  MixedRadix: { x: 560, y: 84, w: 196, h: 46 },
  // Layer 2: Primary structural modules
  UpperBound: { x: 18, y: 162, w: 160, h: 48 },
  ForcedDigraph: { x: 192, y: 162, w: 160, h: 48 },
  LanglandsBridges: { x: 366, y: 162, w: 170, h: 48 },
  Obstructions: { x: 550, y: 162, w: 150, h: 48 },
  WaveTheorems: { x: 712, y: 162, w: 136, h: 48 },
  // Layer 3: Wave discoveries & barrier modules
  TwoRay: { x: 18, y: 244, w: 132, h: 48 },
  Phase2Discoveries: { x: 162, y: 244, w: 168, h: 48 },
  BoundedRatioAndBase3: { x: 342, y: 244, w: 174, h: 48 },
  Joint23AndSharpRatio: { x: 528, y: 244, w: 158, h: 48 },
  FlagBarriersAndTwinNoGo: { x: 698, y: 244, w: 150, h: 48 },
  // Layer 4: Root barrel
  Erdos195: { x: 310, y: 342, w: 240, h: 46 },
};

export default function Lean195VerificationDAG() {
  const [selectedId, setSelectedId] = useState<string>("Continuous");

  const selected =
    LEAN_195_MODULES.find((m) => m.id === selectedId) ?? LEAN_195_MODULES[0];

  const edges = useMemo(() => {
    const out: Array<{ from: string; to: string }> = [];
    for (const mod of LEAN_195_MODULES) {
      for (const imp of mod.imports) {
        out.push({ from: imp, to: mod.id });
      }
    }
    return out;
  }, []);

  const relatedIds = useMemo(() => {
    const set = new Set<string>([selected.id]);
    for (const imp of selected.imports) set.add(imp);
    for (const mod of LEAN_195_MODULES) {
      if (mod.imports.includes(selected.id)) set.add(mod.id);
    }
    return set;
  }, [selected]);

  return (
    <figure
      className="e558-lab"
      aria-label="Interactive 14-module Lean 4.35.0 verification dependency DAG for Erdős Problem #195"
    >
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 04 · Lean 4.35.0 + Mathlib Verification Architecture
          </p>
          <h3 className="e558-lab__title">
            {LEAN_195_TOTALS.submodules}-Module (+ Root) Dependency DAG (
            {LEAN_195_TOTALS.lines.toLocaleString()} LOC · {LEAN_195_TOTALS.pubTheorems} Pub /{" "}
            {LEAN_195_TOTALS.totalTheorems} Total Theorems)
          </h3>
        </div>
        <span className="e558-badge e558-badge--ok">
          {LEAN_195_TOTALS.publicDeclsAudited}/{LEAN_195_TOTALS.publicDeclsAudited} std axioms ·{" "}
          {LEAN_195_TOTALS.lakeJobs.toLocaleString()} Lake jobs · 0 sorry
        </span>
      </div>

      <div className="e558-split">
        <div className="e558-stage e558-stage--wide">
          <svg
            viewBox="0 0 860 404"
            role="img"
            aria-label="Dependency graph of all 14 Lean 4 submodules and root Erdos195.lean"
          >
            <g>
              {edges.map(({ from, to }) => {
                const a = NODE_POS[from];
                const b = NODE_POS[to];
                if (!a || !b) return null;
                const active = from === selected.id || to === selected.id;
                const isBarrel = to === "Erdos195";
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
                    strokeWidth={active ? 2.2 : 1.0}
                    strokeOpacity={active ? 0.95 : isBarrel ? 0.28 : 0.52}
                  />
                );
              })}
            </g>

            <g>
              {LEAN_195_MODULES.map((mod) => {
                const pos = NODE_POS[mod.id];
                const isSelected = mod.id === selected.id;
                const isRelated = relatedIds.has(mod.id);
                const accent = CATEGORY_COLORS[mod.category];
                return (
                  <g
                    key={mod.id}
                    style={{ cursor: "pointer" }}
                    opacity={isRelated ? 1 : 0.4}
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
                      strokeWidth={isSelected ? 2 : 1.4}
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
                      y={pos.y + 22}
                      textAnchor="middle"
                      fill={isSelected ? "#fffaf4" : "var(--paper-text)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={10.2}
                      fontWeight={700}
                    >
                      {mod.id}
                    </text>
                    <text
                      x={pos.x + pos.w / 2}
                      y={pos.y + 37}
                      textAnchor="middle"
                      fill={isSelected ? "rgba(255,250,244,0.88)" : "var(--paper-muted)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={8.6}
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
          <h4>195/{selected.githubPath}</h4>
          <p>{selected.role}</p>

          <div className="e558-stat-grid">
            <div className="e558-stat">
              <span>Lines of Lean 4</span>
              <strong>{selected.lines.toLocaleString()}</strong>
            </div>
            <div className="e558-stat">
              <span>Theorems (Pub / Total)</span>
              <strong>
                {selected.pubTheorems} / {selected.totalTheorems}
              </strong>
            </div>
            <div className="e558-stat">
              <span>Library Totals</span>
              <strong>
                {LEAN_195_TOTALS.submodules} + root · {LEAN_195_TOTALS.lines.toLocaleString()} LOC
              </strong>
            </div>
            <div className="e558-stat">
              <span>Axiom Hygiene</span>
              <strong>{LEAN_195_TOTALS.publicDeclsAudited}/451 std axioms</strong>
            </div>
          </div>

          <div>
            <p style={{ marginBottom: 6 }}>
              <strong>Key verified declarations:</strong>
            </p>
            <div className="paper-tag-row">
              {selected.highlights.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
          </div>

          <a
            className="e558-dag-link"
            href={`${REPO_195_BASE_URL}/blob/main/195/${selected.githubPath}`}
            target="_blank"
            rel="noreferrer"
          >
            Inspect {selected.file} on GitHub →
          </a>
        </div>
      </div>

      <figcaption>
        <strong>Lean 4.35.0 Verification Architecture DAG.</strong> Click any of the 14 verified
        submodules or root <code className="paper-inline-code">Erdos195.lean</code> (
        <code className="paper-inline-code">14,309</code> LOC,{" "}
        <code className="paper-inline-code">351</code> public /{" "}
        <code className="paper-inline-code">416</code> total theorems,{" "}
        <code className="paper-inline-code">451/451</code> declarations strictly on{" "}
        <code className="paper-inline-code">[propext, Classical.choice, Quot.sound]</code>,{" "}
        <code className="paper-inline-code">2,874</code> Lake jobs, zero warnings) to trace imports
        and jump directly to the live file on GitHub.
      </figcaption>
    </figure>
  );
}
