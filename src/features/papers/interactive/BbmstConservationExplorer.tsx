import { useState } from "react";
import {
  BLS_CLOSURE_WALL,
  CONSERVATION_CURVE,
  PARTITION_SCENARIOS,
} from "./erdos273Data";

const CHART_W = 540;
const CHART_H = 260;
const PAD_L = 48;
const PAD_R = 20;
const PAD_T = 20;
const PAD_B = 36;
const Y_MIN = 1.1;
const Y_MAX = 3.2;

function xPos(idx: number): number {
  const usableW = CHART_W - PAD_L - PAD_R;
  return PAD_L + (idx / (CONSERVATION_CURVE.length - 1)) * usableW;
}

function yPos(val: number): number {
  const usableH = CHART_H - PAD_T - PAD_B;
  return PAD_T + ((Y_MAX - val) / (Y_MAX - Y_MIN)) * usableH;
}

export default function BbmstConservationExplorer() {
  const [selectedIdx, setSelectedIdx] = useState<number>(9); // P = 53 crossover!
  const [scenarioId, setScenarioId] = useState<string>("pmax-zero-cross");

  const pt = CONSERVATION_CURVE[selectedIdx] ?? CONSERVATION_CURVE[0];
  const scenario =
    PARTITION_SCENARIOS.find((s) => s.id === scenarioId) ??
    PARTITION_SCENARIOS[0];

  const sAllPath = CONSERVATION_CURVE.map(
    (p, i) => `${i === 0 ? "M" : "L"} ${xPos(i).toFixed(1)} ${yPos(p.sAll).toFixed(1)}`,
  ).join(" ");

  const sStarPath = CONSERVATION_CURVE.map(
    (p, i) => `${i === 0 ? "M" : "L"} ${xPos(i).toFixed(1)} ${yPos(p.sStar).toFixed(1)}`,
  ).join(" ");

  const wallY = yPos(BLS_CLOSURE_WALL);
  const etaScaleMax = 2.0;

  return (
    <figure
      className="e558-lab"
      aria-label="Interactive BBMST Distortion and Parity Conservation Explorer"
    >
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 03 · BBMST Distortion &amp; Parity Conservation Law
          </p>
          <h3 className="e558-lab__title">
            Why Full Joint #273 Needs P ≥ 53–101+ and Zero-Cross-Term Splits
          </h3>
        </div>
        <span
          className={`e558-badge ${
            scenario.verdict === "feasible"
              ? "e558-badge--ok"
              : "e558-badge--record"
          }`}
        >
          {scenario.verdictLabel}
        </span>
      </div>

      <div className="e558-split">
        {/* Left Panel: Conservation Ceiling S*(P) vs BLS Closure Wall */}
        <div className="e558-stage">
          <div className="e558-slider-row" style={{ marginBottom: 10 }}>
            <label htmlFor="e273-smooth-slider">
              Smooth bound: <strong>P ≤ {pt.P}</strong>
            </label>
            <input
              id="e273-smooth-slider"
              type="range"
              min={0}
              max={CONSERVATION_CURVE.length - 1}
              step={1}
              value={selectedIdx}
              onChange={(e) => setSelectedIdx(Number(e.target.value))}
            />
            <span
              className={
                pt.sStar >= BLS_CLOSURE_WALL
                  ? "e273-status-ok"
                  : "e273-status-fail"
              }
            >
              S* = {pt.sStar.toFixed(4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            role="img"
            aria-label="Parity Conservation Law ceiling S*(P) = 2/3 S_all(P) versus the 1.72 BLS closure wall across prime smoothness bounds P = 13 to 199"
          >
            {/* Horizontal grid lines */}
            {[1.25, 1.5, 1.75, 2.0, 2.5, 3.0].map((v) => {
              const y = yPos(v);
              return (
                <g key={v}>
                  <line
                    x1={PAD_L}
                    y1={y}
                    x2={CHART_W - PAD_R}
                    y2={y}
                    stroke="var(--paper-line)"
                    strokeOpacity={0.55}
                    strokeDasharray="3 3"
                  />
                  <text
                    x={PAD_L - 8}
                    y={y + 4}
                    textAnchor="end"
                    fill="var(--paper-muted)"
                    fontFamily="'IBM Plex Mono', Consolas, monospace"
                    fontSize={9.5}
                  >
                    {v.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* BLS 1.72 closure threshold */}
            <line
              x1={PAD_L}
              y1={wallY}
              x2={CHART_W - PAD_R}
              y2={wallY}
              stroke="#e86a58"
              strokeWidth={1.8}
              strokeDasharray="6 4"
            />
            <text
              x={CHART_W - PAD_R - 4}
              y={wallY - 6}
              textAnchor="end"
              fill="#e86a58"
              fontFamily="'IBM Plex Mono', Consolas, monospace"
              fontSize={9.5}
              fontWeight={700}
            >
              BLS Closure Wall (S ≈ 1.72)
            </text>

            {/* Curves */}
            <path
              d={sAllPath}
              fill="none"
              stroke="#c4a3e5"
              strokeWidth={2.4}
            />
            <path
              d={sStarPath}
              fill="none"
              stroke="#38b2ac"
              strokeWidth={2.6}
            />

            {/* Clickable milestone points */}
            {CONSERVATION_CURVE.map((p, idx) => {
              const cx = xPos(idx);
              const cyStar = yPos(p.sStar);
              const cyAll = yPos(p.sAll);
              const isSel = idx === selectedIdx;
              const isKey = p.P === 17 || p.P === 53 || p.P === 101 || p.P === 199;
              return (
                <g
                  key={p.P}
                  style={{ cursor: "pointer" }}
                  onClick={() => setSelectedIdx(idx)}
                >
                  <circle
                    cx={cx}
                    cy={cyAll}
                    r={isSel ? 5 : 3}
                    fill="#c4a3e5"
                    stroke="var(--paper-surface)"
                    strokeWidth={1.2}
                  />
                  <circle
                    cx={cx}
                    cy={cyStar}
                    r={isSel ? 5.5 : 3.2}
                    fill={p.sStar >= BLS_CLOSURE_WALL ? "#38b2ac" : "#e6b44c"}
                    stroke="var(--paper-surface)"
                    strokeWidth={1.2}
                  />
                  {isKey || isSel ? (
                    <text
                      x={cx}
                      y={CHART_H - 12}
                      textAnchor="middle"
                      fill={isSel ? "var(--paper-text)" : "var(--paper-muted)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={9.2}
                      fontWeight={isSel ? 700 : 500}
                    >
                      P={p.P}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {/* Legend */}
            <g transform={`translate(${PAD_L + 8}, ${PAD_T + 8})`}>
              <line x1={0} y1={0} x2={16} y2={0} stroke="#c4a3e5" strokeWidth={2.5} />
              <text
                x={22}
                y={3}
                fill="var(--paper-text)"
                fontFamily="'IBM Plex Mono', Consolas, monospace"
                fontSize={9.5}
              >
                S_all(P) (Total Budget)
              </text>
              <line x1={0} y1={16} x2={16} y2={16} stroke="#38b2ac" strokeWidth={2.5} />
              <text
                x={22}
                y={19}
                fill="var(--paper-text)"
                fontFamily="'IBM Plex Mono', Consolas, monospace"
                fontSize={9.5}
              >
                S*(P) = ⅔ S_all(P) (Conservation Ceiling)
              </text>
            </g>
          </svg>

          <div className="e558-stat-grid" style={{ marginTop: 10 }}>
            <div className="e558-stat">
              <span>Odd / Even Pool (P ≤ {pt.P})</span>
              <strong>
                A={pt.aOdd.toFixed(3)} · B={pt.bEven.toFixed(3)}
              </strong>
            </div>
            <div className="e558-stat">
              <span>Total vs Balanced Ceiling</span>
              <strong>
                S_all={pt.sAll.toFixed(3)} → S*={pt.sStar.toFixed(4)}
              </strong>
            </div>
          </div>
        </div>

        {/* Right Panel: Pool Partition Lab */}
        <div className="e558-inspector">
          <h4>Toggle Disjoint Pool Partition</h4>
          <div className="e558-lab__tabs" role="tablist" aria-label="Pool partition strategy">
            {PARTITION_SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={scenario.id === s.id}
                className={`e558-btn${scenario.id === s.id ? " is-active" : ""}`}
                onClick={() => setScenarioId(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <p>
            <strong>Pool:</strong> {scenario.pool}
            <br />
            <strong>Rule:</strong> {scenario.rule}
          </p>

          <div className="e558-meter-list">
            <div className="e558-meter">
              <div className="e558-meter__row">
                <span>System O BBMST η_O (need ≥ 1.00)</span>
                <strong className={scenario.etaO >= 1 ? "e273-status-ok" : "e273-status-fail"}>
                  η_O = {scenario.etaO.toFixed(4)} (S_O = {scenario.sO.toFixed(3)})
                </strong>
              </div>
              <div className="e273-meter-marker-track">
                <div
                  className="e558-meter__fill"
                  style={{
                    width: `${Math.min(100, (scenario.etaO / etaScaleMax) * 100)}%`,
                    background: scenario.etaO >= 1 ? "#38b2ac" : "#e86a58",
                  }}
                />
                <div
                  className="e273-meter-threshold"
                  style={{ left: `${(1.0 / etaScaleMax) * 100}%` }}
                  title="BBMST non-existence threshold η = 1.0"
                />
              </div>
            </div>

            <div className="e558-meter">
              <div className="e558-meter__row">
                <span>System E BBMST η_E (need ≥ 1.00)</span>
                <strong className={scenario.etaE >= 1 ? "e273-status-ok" : "e273-status-fail"}>
                  η_E = {scenario.etaE.toFixed(4)} (S_E = {scenario.sE.toFixed(3)})
                </strong>
              </div>
              <div className="e273-meter-marker-track">
                <div
                  className="e558-meter__fill"
                  style={{
                    width: `${Math.min(100, (scenario.etaE / etaScaleMax) * 100)}%`,
                    background: scenario.etaE >= 1 ? "#c4a3e5" : "#e86a58",
                  }}
                />
                <div
                  className="e273-meter-threshold"
                  style={{ left: `${(1.0 / etaScaleMax) * 100}%` }}
                  title="BBMST non-existence threshold η = 1.0"
                />
              </div>
            </div>
          </div>

          <p>{scenario.explanation}</p>
        </div>
      </div>

      <figcaption>
        <strong>BBMST Distortion &amp; Parity Conservation Explorer.</strong> Left: exact{" "}
        <code className="paper-inline-code">S_all(P)</code> and conservation ceiling{" "}
        <code className="paper-inline-code">S*(P) = ⅔ S_all(P)</code> across{" "}
        <code className="paper-inline-code">P ≤ 13..199</code> (crossing the empirical{" "}
        <code className="paper-inline-code">1.72</code> BLS wall at{" "}
        <code className="paper-inline-code">P = 53</code>). Right: live BBMST distortion gauges (red
        marker at the <code className="paper-inline-code">η = 1.0</code> impossibility barrier)
        showing why <code className="paper-inline-code">Naive 50/50</code> fails both halves while{" "}
        <code className="paper-inline-code">P⁺(q) Zero-Cross-Term</code> and{" "}
        <code className="paper-inline-code">Even-Only E</code> clear both simultaneously.
      </figcaption>
    </figure>
  );
}
