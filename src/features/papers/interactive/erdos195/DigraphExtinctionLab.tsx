import { useState } from "react";
import {
  EXTINCTION_CASCADE,
  P16_AMBIENT_CYCLE,
  P16_HULL,
  P16_PREFIX,
} from "./erdos195Data";

const CYCLE_NODES: Record<number, { x: number; y: number }> = {
  [-22]: { x: 105, y: 78 },
  [-18]: { x: 385, y: 78 },
  [-21]: { x: 385, y: 202 },
  [-17]: { x: 105, y: 202 },
};

const LEVEL_COLORS: Record<"L1" | "L2" | "L3", string> = {
  L1: "#38b2ac",
  L2: "#e6b44c",
  L3: "#e86a58",
};

export default function DigraphExtinctionLab() {
  const [tab, setTab] = useState<"p16" | "cascade">("p16");
  const [activeStepId, setActiveStepId] = useState<string>("step-2");
  const [activeRegimeId, setActiveRegimeId] = useState<string>("log15");

  const activeStep =
    P16_AMBIENT_CYCLE.find((s) => s.id === activeStepId) ?? P16_AMBIENT_CYCLE[0];
  const activeRegime =
    EXTINCTION_CASCADE.find((r) => r.id === activeRegimeId) ?? EXTINCTION_CASCADE[0];

  const maxR = 42;

  return (
    <figure
      className="e558-lab"
      aria-label="Interactive Forced-Precedence Digraph D^(infinity) and CEGAR Extinction Cascade Laboratory"
    >
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 02 · Forced-Precedence Digraph D^(∞) &amp; Sound CEGAR
          </p>
          <h3 className="e558-lab__title">
            Ambient-Halo Delocalization (P₁₆ 4-Cycle) &amp; 3-Stage Extinction Cascade
          </h3>
        </div>
        <span className="e558-badge e558-badge--ok">
          D^(1) ⊊ D^(2) ⊊ D^(∞) · −15.6% to −29.2% R* Drop
        </span>
      </div>

      <div
        className="e558-lab__tabs"
        role="tablist"
        aria-label="Choose digraph or extinction view"
        style={{ marginBottom: 12 }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "p16"}
          className={`e558-btn${tab === "p16" ? " is-active" : ""}`}
          onClick={() => setTab("p16")}
        >
          P₁₆ Ambient-Halo 4-Cycle
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "cascade"}
          className={`e558-btn${tab === "cascade" ? " is-active" : ""}`}
          onClick={() => setTab("cascade")}
        >
          CEGAR Extinction Cascade (c = 3.00..4.25)
        </button>
      </div>

      {tab === "p16" ? (
        <div className="e558-split">
          <div className="e558-stage">
            <svg
              viewBox="0 0 510 278"
              role="img"
              aria-label="Ambient-halo directed 4-cycle -22 to -18 to -21 to -17 to -22 lying strictly outside the convex hull [-14, 9] of P_16"
            >
              {/* Ambient halo zone background */}
              <rect
                x={16}
                y={14}
                width={478}
                height={248}
                rx={5}
                fill="rgba(232, 106, 88, 0.06)"
                stroke="#e86a58"
                strokeOpacity={0.4}
                strokeDasharray="5 4"
              />
              <text
                x={28}
                y={34}
                fill="#e86a58"
                fontFamily="'IBM Plex Mono', Consolas, monospace"
                fontSize={10}
                fontWeight={700}
              >
                AMBIENT HALO OUTSIDE conv(P₁₆) = [{P16_HULL.min}, {P16_HULL.max}] · R_W* ={" "}
                {P16_HULL.minHaloRadius} (3.00×)
              </text>

              {/* Edges of the 4-cycle */}
              {P16_AMBIENT_CYCLE.map((step) => {
                const a = CYCLE_NODES[step.from];
                const b = CYCLE_NODES[step.to];
                const isAct = step.id === activeStep.id;
                const col = LEVEL_COLORS[step.level];
                const mx = (a.x + b.x) / 2;
                const my = (a.y + b.y) / 2;
                const offsetY = step.id === "step-1" ? -14 : step.id === "step-3" ? 18 : 0;
                const offsetX = step.id === "step-2" ? 42 : step.id === "step-4" ? -42 : 0;

                return (
                  <g
                    key={step.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => setActiveStepId(step.id)}
                  >
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={col}
                      strokeWidth={isAct ? 3.4 : 2.0}
                      strokeOpacity={isAct ? 1 : 0.65}
                    />
                    <rect
                      x={mx + offsetX - 38}
                      y={my + offsetY - 11}
                      width={76}
                      height={20}
                      rx={3}
                      fill={isAct ? col : "var(--paper-surface)"}
                      stroke={col}
                      strokeWidth={1.3}
                    />
                    <text
                      x={mx + offsetX}
                      y={my + offsetY + 3}
                      textAnchor="middle"
                      fill={isAct ? "#10151f" : "var(--paper-text)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={9.5}
                      fontWeight={700}
                    >
                      [{step.level}] {step.from}→{step.to}
                    </text>
                  </g>
                );
              })}

              {/* Cycle vertices */}
              {[-22, -18, -21, -17].map((v) => {
                const pos = CYCLE_NODES[v];
                const isEnd = v === activeStep.from || v === activeStep.to;
                return (
                  <g key={v}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={24}
                      fill={isEnd ? "var(--paper-accent)" : "var(--paper-surface)"}
                      stroke={isEnd ? "#ffffff" : "#e86a58"}
                      strokeWidth={isEnd ? 2.2 : 1.6}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fill={isEnd ? "#fffaf4" : "var(--paper-text)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={12.5}
                      fontWeight={700}
                    >
                      {v}
                    </text>
                  </g>
                );
              })}

              {/* Center invariant box */}
              <rect
                x={168}
                y={114}
                width={154}
                height={52}
                rx={4}
                fill="var(--paper-surface)"
                stroke="var(--paper-line)"
              />
              <text
                x={245}
                y={135}
                textAnchor="middle"
                fill="#38b2ac"
                fontFamily="'IBM Plex Mono', Consolas, monospace"
                fontSize={10}
                fontWeight={700}
              >
                D^(1) &amp; D^(2) ACYCLIC
              </text>
              <text
                x={245}
                y={153}
                textAnchor="middle"
                fill="#e86a58"
                fontFamily="'IBM Plex Mono', Consolas, monospace"
                fontSize={10}
                fontWeight={700}
              >
                D^(∞) CYCLIC!
              </text>
            </svg>

            <div style={{ marginTop: 10 }}>
              <span style={{ fontSize: "0.74rem", color: "var(--paper-muted)" }}>
                16-element witness prefix P₁₆ (0 internal 4-APs, 0 open 3-APs; highlighted anchors
                fire L1/L2 edges):
              </span>
              <div className="e195-prefix-strip">
                {P16_PREFIX.map((x, idx) => (
                  <span
                    key={`${x}-${idx}`}
                    className={`e195-prefix-pill${
                      x === -10 || x === -14 || x === -13 ? " is-anchor" : ""
                    }`}
                  >
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="e558-inspector">
            <h4>Inspect Cycle Derivation Steps</h4>
            <div className="e195-cycle-list">
              {P16_AMBIENT_CYCLE.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  className={`e195-cycle-step level-${step.level}${
                    step.id === activeStep.id ? " is-active" : ""
                  }`}
                  onClick={() => setActiveStepId(step.id)}
                >
                  <strong>
                    [{step.level}] {step.from} → {step.to} · {step.rule}
                  </strong>
                  <span>AP: ({step.apTerms.join(", ")})</span>
                </button>
              ))}
            </div>
            <p style={{ marginTop: 10 }}>{activeStep.explanation}</p>
            <p style={{ marginTop: 6 }}>
              <strong>Contrast with 6-Term Pincer 2-Cycle (D^(1)):</strong> Placing{" "}
              <code className="paper-inline-code">a ≺ a+d</code> and{" "}
              <code className="paper-inline-code">a+5d ≺ a+4d</code> before{" "}
              <code className="paper-inline-code">{"{a+2d, a+3d}"}</code> traps a 2-cycle{" "}
              <code className="paper-inline-code">a+3d ↔ a+2d</code> strictly inside{" "}
              <code className="paper-inline-code">conv(P_n)</code>; P₁₆ breaks Convex-Hull
              Localization completely at Level 3!
            </p>
          </div>
        </div>
      ) : (
        <div className="e558-split">
          <div className="e558-stage">
            <svg
              viewBox="0 0 540 278"
              role="img"
              aria-label="Grouped bar chart comparing extinction radius R* across Base SAT, Ghost-Halo SAT, and CEGAR D^(infinity)"
            >
              {[10, 20, 30, 40].map((v) => {
                const y = 236 - (v / maxR) * 196;
                return (
                  <g key={v}>
                    <line
                      x1={42}
                      y1={y}
                      x2={522}
                      y2={y}
                      stroke="var(--paper-line)"
                      strokeOpacity={0.5}
                      strokeDasharray="3 3"
                    />
                    <text
                      x={36}
                      y={y + 3}
                      textAnchor="end"
                      fill="var(--paper-muted)"
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={9.2}
                    >
                      {v}
                    </text>
                  </g>
                );
              })}

              {EXTINCTION_CASCADE.map((row, idx) => {
                const gx = 52 + idx * 67;
                const isSel = row.id === activeRegime.id;
                const hBase = (row.baseR / maxR) * 196;
                const hGhost = (row.ghostR / maxR) * 196;
                const hCegar = (row.cegarR / maxR) * 196;
                return (
                  <g
                    key={row.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => setActiveRegimeId(row.id)}
                  >
                    {isSel ? (
                      <rect
                        x={gx - 5}
                        y={28}
                        width={56}
                        height={216}
                        rx={3}
                        fill="rgba(56, 178, 172, 0.10)"
                        stroke="#38b2ac"
                        strokeOpacity={0.5}
                      />
                    ) : null}
                    <rect
                      x={gx}
                      y={236 - hBase}
                      width={14}
                      height={hBase}
                      rx={1.5}
                      fill="#64748b"
                    />
                    <rect
                      x={gx + 16}
                      y={236 - hGhost}
                      width={14}
                      height={hGhost}
                      rx={1.5}
                      fill="#e6b44c"
                    />
                    <rect
                      x={gx + 32}
                      y={236 - hCegar}
                      width={14}
                      height={hCegar}
                      rx={1.5}
                      fill="#38b2ac"
                    />
                    <text
                      x={gx + 23}
                      y={254}
                      textAnchor="middle"
                      fill={isSel ? "var(--paper-text)" : "var(--paper-muted)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={8.5}
                      fontWeight={isSel ? 700 : 500}
                    >
                      {row.label}
                    </text>
                  </g>
                );
              })}

              {/* Legend */}
              <g transform="translate(52, 12)" fontFamily="'IBM Plex Mono', Consolas, monospace" fontSize={9.2}>
                <rect x={0} y={0} width={10} height={10} rx={1.5} fill="#64748b" />
                <text x={14} y={9} fill="var(--paper-text)">Base SAT R*</text>
                <rect x={112} y={0} width={10} height={10} rx={1.5} fill="#e6b44c" />
                <text x={126} y={9} fill="var(--paper-text)">Ghost-Halo R*</text>
                <rect x={236} y={0} width={10} height={10} rx={1.5} fill="#38b2ac" />
                <text x={250} y={9} fill="var(--paper-text)">CEGAR D^(∞) R*</text>
              </g>
            </svg>
          </div>

          <div className="e558-inspector">
            <h4>
              {activeRegime.regime} ({activeRegime.certStatus})
            </h4>
            <div className="e558-stat-grid">
              <div className="e558-stat">
                <span>Base → Ghost → CEGAR</span>
                <strong>
                  {activeRegime.baseR} → {activeRegime.ghostR} → {activeRegime.cegarR}
                </strong>
              </div>
              <div className="e558-stat">
                <span>Radius Reduction</span>
                <strong style={{ color: "#38b2ac" }}>−{activeRegime.dropPct.toFixed(1)}%</strong>
              </div>
            </div>
            <p style={{ marginTop: 8 }}>{activeRegime.notes}</p>

            <div className="e558-table-wrap" style={{ marginTop: 8 }}>
              <table className="e195-cascade-table">
                <thead>
                  <tr>
                    <th>Regime</th>
                    <th>Base</th>
                    <th>Ghost</th>
                    <th>CEGAR</th>
                    <th>Drop</th>
                  </tr>
                </thead>
                <tbody>
                  {EXTINCTION_CASCADE.map((r) => (
                    <tr
                      key={r.id}
                      className={r.id === activeRegime.id ? "is-selected" : undefined}
                      onClick={() => setActiveRegimeId(r.id)}
                    >
                      <td>{r.label}</td>
                      <td>{r.baseR}</td>
                      <td>{r.ghostR}</td>
                      <td>{r.cegarR}</td>
                      <td>−{r.dropPct.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <figcaption>
        <strong>Forced-Precedence Digraph D^(∞) &amp; Ambient-Halo CEGAR Explorer.</strong> Left
        tab: interactive proof that <code className="paper-inline-code">P₁₆</code> has acyclic{" "}
        <code className="paper-inline-code">D^(1)</code> and{" "}
        <code className="paper-inline-code">D^(2)</code> yet dies in{" "}
        <code className="paper-inline-code">D^(∞)</code> via a 4-cycle{" "}
        <code className="paper-inline-code">{"{-22, -18, -21, -17}"}</code> strictly outside{" "}
        <code className="paper-inline-code">[-14, 9]</code>. Right tab: verified extinction radius
        drop from Base SAT to Ghost-Halo and Sound CEGAR{" "}
        <code className="paper-inline-code">D^(∞)</code> (DRAT-certified through{" "}
        <code className="paper-inline-code">c = 3.75</code>; solver-verified UNSAT through{" "}
        <code className="paper-inline-code">c = 4.25</code> and{" "}
        <code className="paper-inline-code">1.5r log₂(r+2)</code>).
      </figcaption>
    </figure>
  );
}
