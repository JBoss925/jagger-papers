import { useMemo, useState } from "react";
import {
  CONTINUOUS_MAP_PRESETS,
  STAGGERED_SHELLS_PREVIEW,
  findLongestMonotoneAP,
  type ContinuousMapPresetId,
} from "./erdos195Data";

const PLOT_W = 540;
const PLOT_H = 290;
const PAD_L = 46;
const PAD_R = 18;
const PAD_T = 18;
const PAD_B = 34;

export default function ContinuousBitflipLab() {
  const [presetId, setPresetId] = useState<ContinuousMapPresetId>("bitflip");
  const [sampleCount, setSampleCount] = useState<number>(64);
  const [phaseOffset, setPhaseOffset] = useState<number>(0.23);

  const preset =
    CONTINUOUS_MAP_PRESETS.find((p) => p.id === presetId) ??
    CONTINUOUS_MAP_PRESETS[0];

  const { xs, ys, yMin, yMax, witness } = useMemo(() => {
    const span = preset.domainMax - preset.domainMin;
    const delta = span / sampleCount;
    const xArr: number[] = [];
    const yArr: number[] = [];
    let minVal = Infinity;
    let maxVal = -Infinity;

    for (let j = 0; j < sampleCount; j++) {
      const x = preset.domainMin + (j + phaseOffset) * delta;
      const y = preset.evaluate(x);
      xArr.push(x);
      yArr.push(y);
      if (y < minVal) minVal = y;
      if (y > maxVal) maxVal = y;
    }

    const lo = preset.id === "staggered" ? 0 : 0;
    const hi = preset.id === "staggered" ? Math.max(48, maxVal) : 1;
    const wit = findLongestMonotoneAP(yArr);
    return {
      xs: xArr,
      ys: yArr,
      yMin: Math.min(lo, minVal),
      yMax: Math.max(hi, maxVal),
      witness: wit,
    };
  }, [preset, sampleCount, phaseOffset]);

  const toSvgX = (x: number) =>
    PAD_L +
    ((x - preset.domainMin) / (preset.domainMax - preset.domainMin)) *
      (PLOT_W - PAD_L - PAD_R);

  const toSvgY = (y: number) =>
    PAD_T +
    ((yMax - y) / Math.max(1e-9, yMax - yMin)) * (PLOT_H - PAD_T - PAD_B);

  const witnessSet = useMemo(() => new Set(witness.indices), [witness]);
  const witnessPath = witness.indices
    .map((idx, pos) => `${pos === 0 ? "M" : "L"} ${toSvgX(xs[idx]).toFixed(1)} ${toSvgY(ys[idx]).toFixed(1)}`)
    .join(" ");

  const shellBounds = [-16, -4, -1, 2, 8, 32];

  return (
    <figure
      className="e558-lab"
      aria-label="Interactive Continuous Erdős #195 Alternating-Bit-Flip and Mixed-Radix Explorer"
    >
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 01 · Continuous Adenwalla Counterpart &amp; Mixed-Radix Resolution
          </p>
          <h3 className="e558-lab__title">
            Live Monotone AP Detector: h(x) = x ⊕ ⅓, Staggered (4, 2) Shells &amp; Mixed-Radix Maps
          </h3>
        </div>
        <span
          className={`e558-badge ${
            preset.isFiveApFree ? "e558-badge--ok" : "e558-badge--record"
          }`}
        >
          {preset.verdictBadge}
        </span>
      </div>

      <div
        className="e558-lab__tabs"
        role="tablist"
        aria-label="Select continuous bijection family"
        style={{ marginBottom: 12 }}
      >
        {CONTINUOUS_MAP_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={p.id === preset.id}
            className={`e558-btn${p.id === preset.id ? " is-active" : ""}`}
            onClick={() => setPresetId(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="e558-split">
        <div className="e558-stage">
          <div className="e558-toolbar" style={{ marginBottom: 10 }}>
            <div className="e558-slider-row">
              <label htmlFor="e195-samples">
                Grid <strong>N = {sampleCount}</strong>
              </label>
              <input
                id="e195-samples"
                type="range"
                min={32}
                max={128}
                step={16}
                value={sampleCount}
                onChange={(e) => setSampleCount(Number(e.target.value))}
              />
            </div>
            <div className="e558-slider-row">
              <label htmlFor="e195-phase">
                Offset <strong>θ = {phaseOffset.toFixed(2)}</strong>
              </label>
              <input
                id="e195-phase"
                type="range"
                min={0.11}
                max={0.89}
                step={0.02}
                value={phaseOffset}
                onChange={(e) => setPhaseOffset(Number(e.target.value))}
              />
            </div>
          </div>

          <svg
            viewBox={`0 0 ${PLOT_W} ${PLOT_H}`}
            role="img"
            aria-label={`Scatter plot of ${preset.label} showing detected longest monotone AP of length ${witness.length}`}
          >
            {/* Background grid */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const yVal = yMin + frac * (yMax - yMin);
              const y = toSvgY(yVal);
              return (
                <g key={frac}>
                  <line
                    x1={PAD_L}
                    y1={y}
                    x2={PLOT_W - PAD_R}
                    y2={y}
                    stroke="var(--paper-line)"
                    strokeOpacity={0.5}
                    strokeDasharray="3 3"
                  />
                  <text
                    x={PAD_L - 6}
                    y={y + 3.5}
                    textAnchor="end"
                    fill="var(--paper-muted)"
                    fontFamily="'IBM Plex Mono', Consolas, monospace"
                    fontSize={9}
                  >
                    {preset.id === "staggered" ? yVal.toFixed(0) : yVal.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* Staggered shell vertical seams or base-4 quarter seams */}
            {preset.id === "staggered"
              ? shellBounds.map((bx) => {
                  const sx = toSvgX(bx);
                  return (
                    <g key={bx}>
                      <line
                        x1={sx}
                        y1={PAD_T}
                        x2={sx}
                        y2={PLOT_H - PAD_B}
                        stroke="#c4a3e5"
                        strokeOpacity={0.45}
                        strokeDasharray="4 3"
                      />
                      <text
                        x={sx}
                        y={PLOT_H - 12}
                        textAnchor="middle"
                        fill="var(--paper-muted)"
                        fontFamily="'IBM Plex Mono', Consolas, monospace"
                        fontSize={8.8}
                      >
                        {bx}
                      </text>
                    </g>
                  );
                })
              : [0, 0.25, 0.5, 0.75, 1].map((bx) => {
                  const sx = toSvgX(bx);
                  return (
                    <g key={bx}>
                      <line
                        x1={sx}
                        y1={PAD_T}
                        x2={sx}
                        y2={PLOT_H - PAD_B}
                        stroke="var(--paper-line)"
                        strokeOpacity={0.5}
                        strokeDasharray="3 3"
                      />
                      <text
                        x={sx}
                        y={PLOT_H - 12}
                        textAnchor="middle"
                        fill="var(--paper-muted)"
                        fontFamily="'IBM Plex Mono', Consolas, monospace"
                        fontSize={8.8}
                      >
                        {bx.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

            {/* Highlighted longest monotone AP polyline */}
            <path
              d={witnessPath}
              fill="none"
              stroke={witness.length <= 4 ? "#e6b44c" : "#e86a58"}
              strokeWidth={2.2}
              strokeOpacity={0.92}
            />

            {/* Sample points */}
            {xs.map((x, idx) => {
              const isHit = witnessSet.has(idx);
              return (
                <circle
                  key={idx}
                  cx={toSvgX(x)}
                  cy={toSvgY(ys[idx])}
                  r={isHit ? 4.8 : 2.6}
                  fill={
                    isHit
                      ? witness.length <= 4
                        ? "#e6b44c"
                        : "#e86a58"
                      : preset.isFiveApFree
                        ? "#38b2ac"
                        : "#c4a3e5"
                  }
                  stroke={isHit ? "#ffffff" : "none"}
                  strokeWidth={isHit ? 1.3 : 0}
                />
              );
            })}
          </svg>
        </div>

        <div className="e558-inspector">
          <h4>{preset.formula}</h4>
          <p>{preset.summary}</p>

          <div className="e558-stat-grid">
            <div className="e558-stat">
              <span>Live Longest Monotone AP</span>
              <strong style={{ color: witness.length <= 4 ? "#38b2ac" : "#e86a58" }}>
                k = {witness.length} ({witness.direction})
              </strong>
            </div>
            <div className="e558-stat">
              <span>Proven Theorem Bound</span>
              <strong>{preset.provenBound}</strong>
            </div>
            <div className="e558-stat">
              <span>Witness Step &amp; Start</span>
              <strong>
                j₀ = {witness.startIndex}, Δj = {witness.step}
              </strong>
            </div>
            <div className="e558-stat">
              <span>Domain</span>
              <strong>{preset.domainLabel}</strong>
            </div>
          </div>

          <div style={{ marginTop: 8 }}>
            <p style={{ marginBottom: 6 }}>
              <strong>Detected Witness Values g(x₀ + i·d):</strong>
            </p>
            <div className="e195-chip-row">
              {witness.indices.slice(0, 6).map((idx, pos) => (
                <span key={idx} className="e195-chip">
                  #{pos + 1}: {ys[idx].toFixed(preset.id === "staggered" ? 2 : 3)}
                </span>
              ))}
              {witness.indices.length > 6 ? (
                <span className="e195-chip">+{witness.indices.length - 6} more</span>
              ) : null}
            </div>
          </div>

          {preset.id === "staggered" ? (
            <div style={{ marginTop: 10 }}>
              <p style={{ marginBottom: 6 }}>
                <strong>Magic Staggered (R = 4, s = 2) Polarity Shells:</strong>
              </p>
              <div className="e195-chip-row">
                {STAGGERED_SHELLS_PREVIEW.slice(1, 6).map((sh) => (
                  <span key={sh.label} className="e195-chip">
                    {sh.label} ({sh.polarity})
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <figcaption>
        <strong>Continuous Erdős #195 &amp; Mixed-Radix Laboratory.</strong> Switch between{" "}
        <code className="paper-inline-code">h(x) = x ⊕ ⅓</code> (base-4{" "}
        <code className="paper-inline-code">(1, 0, 3, 2)</code>), our staggered{" "}
        <code className="paper-inline-code">(R = 4, s = 2)</code> polarity shells on{" "}
        <code className="paper-inline-code">ℝ → [0, ∞)</code>, and arbitrary mixed-radix
        permutations. Scrub <code className="paper-inline-code">N</code> and{" "}
        <code className="paper-inline-code">θ</code> to see live exact monotone AP detection: both{" "}
        <code className="paper-inline-code">h</code> and staggered shells cap strictly at{" "}
        <code className="paper-inline-code">k = 4</code> (zero 5-APs!), while every mixed-radix map
        produces length <code className="paper-inline-code">≥ 4</code> witnesses.
      </figcaption>
    </figure>
  );
}
