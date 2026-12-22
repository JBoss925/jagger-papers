import { useState } from "react";
import PaperInlineText from "@jagger-ui/components/editorial/PaperInlineText";
import { FRONTIER_INTERVALS } from "./erdos558Data";

function burrRobertsVal(k: number, t: number): number {
  return k % 2 === 0 && t % 2 === 0 ? k * (t - 1) + 1 : k * (t - 1) + 2;
}

const PRIME_POWERS = new Set([2, 3, 4, 5, 7, 8, 9, 11, 13]);

export default function FrontierAsymptoticsExplorer() {
  const [tab, setTab] = useState<"frontier" | "scaling">("frontier");
  const [selectedId, setSelectedId] = useState<string>("r3-k25");
  const [kVal, setKVal] = useState<number>(6);
  const [logScale, setLogScale] = useState<boolean>(false);

  const selected =
    FRONTIER_INTERVALS.find((item) => item.id === selectedId) ??
    FRONTIER_INTERVALS[0];

  const maxAxis = 74;

  // Scaling view data for k = 2..12
  const ks = Array.from({ length: 11 }, (_, idx) => idx + 2);
  const maxY = logScale ? Math.log10(2 * 12 ** 3 + 4 * 12 + 1) : 2 * 12 ** 3 + 4 * 12 + 1;

  const mapX = (k: number) => 56 + ((k - 2) / 10) * 510;
  const mapY = (val: number) => {
    const scaled = logScale ? Math.log10(Math.max(1, val)) : val;
    return 244 - (scaled / maxY) * 208;
  };

  const buildPath = (fn: (k: number) => number) =>
    ks
      .map((k, idx) => `${idx === 0 ? "M" : "L"}${mapX(k).toFixed(1)} ${mapY(fn(k)).toFixed(1)}`)
      .join(" ");

  const starY = burrRobertsVal(kVal, 3);
  const c4Low = PRIME_POWERS.has(kVal) ? kVal * kVal + 2 : Math.floor((kVal * kVal) / 4) + 2;
  const c4High = kVal * kVal + kVal + 1;
  const k24Asymp = 3 * kVal * kVal;
  const k24Upper = 3 * kVal * kVal + kVal + 2;
  const k33Upper = 2 * kVal * kVal * kVal + 4 * kVal + 1;
  const k33Lower = Math.floor(kVal / 4) ** 3 + 1;

  return (
    <figure className="e558-lab" aria-label="Interactive frontier bounds and asymptotic growth explorer">
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 02 · Frontier Intervals &amp; Growth Regimes
          </p>
          <h3 className="e558-lab__title">
            {tab === "frontier"
              ? "All 7 Spectral Frontier Intervals (Gaps of 2–5 Vertices)"
              : "Linear vs. Quadratic vs. Cubic Ramsey Growth Across k Colors"}
          </h3>
        </div>
        <div className="e558-lab__tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "frontier"}
            className={`e558-btn${tab === "frontier" ? " is-active" : ""}`}
            onClick={() => setTab("frontier")}
          >
            7 Frontier Intervals
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "scaling"}
            className={`e558-btn${tab === "scaling" ? " is-active" : ""}`}
            onClick={() => setTab("scaling")}
          >
            k-Scaling Regimes
          </button>
        </div>
      </div>

      {tab === "frontier" ? (
        <div className="e558-split">
          <div className="e558-frontier-list">
            {FRONTIER_INTERVALS.map((item) => {
              const leftPct = (item.lower / maxAxis) * 100;
              const widthPct = Math.max(2.2, ((item.upper - item.lower) / maxAxis) * 100);
              const kstPct = (item.kstUpper / maxAxis) * 100;
              const priorPct = item.priorLower
                ? (item.priorLower / maxAxis) * 100
                : undefined;

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`e558-frontier-row${
                    item.id === selected.id ? " is-selected" : ""
                  }${item.isNewRecord ? " is-new" : ""}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span>
                    <PaperInlineText text={`$${item.label}$`} />
                    {item.isNewRecord ? " ★" : ""}
                  </span>
                  <div className="e558-frontier-bar" aria-hidden="true">
                    {priorPct !== undefined ? (
                      <div
                        className="e558-frontier-bar__tick"
                        style={{
                          left: `${priorPct}%`,
                          background: "#e6b44c",
                        }}
                        title={`Prior baseline ${item.priorLower}`}
                      />
                    ) : null}
                    <div
                      className="e558-frontier-bar__span"
                      style={{
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        background: item.isNewRecord ? "#e86a58" : "#9f7aea",
                      }}
                    />
                    <div
                      className="e558-frontier-bar__tick"
                      style={{ left: `${kstPct}%` }}
                      title={`Chung–Graham KST upper bound ${item.kstUpper}`}
                    />
                  </div>
                  <span>
                    [{item.lower}, {item.upper}]
                  </span>
                </button>
              );
            })}
          </div>

          <div className="e558-inspector">
            <div
              className={`e558-badge ${
                selected.isNewRecord ? "e558-badge--record" : "e558-badge--ok"
              }`}
            >
              {selected.isNewRecord
                ? "NEW Coprime Symmetric GH Record"
                : "Lean-Certified Frontier Interval"}
            </div>
            <h4>
              <PaperInlineText
                text={`$${selected.label} \\in [${selected.lower}, ${selected.upper}]$ (gap ${selected.upper - selected.lower})`}
              />
            </h4>
            <div className="e558-stat-grid">
              <div className="e558-stat">
                <span>KST Upper Bound</span>
                <strong>{selected.kstUpper}</strong>
              </div>
              <div className="e558-stat">
                <span>Spectral Upper (-1)</span>
                <strong>{selected.upper}</strong>
              </div>
            </div>
            <p>
              <strong>Lower bound ({selected.lower}):</strong> {selected.lowerMethod}.
            </p>
            <p>
              <strong>Spectral obstruction ({selected.upper}):</strong>{" "}
              {selected.spectralDetail}.
            </p>
            {selected.priorLabel ? (
              <p>
                <strong>Prior baseline:</strong> {selected.priorLabel}.
              </p>
            ) : null}
            {selected.exactExternal ? (
              <p>
                <strong>External settlement:</strong> {selected.exactExternal}.
              </p>
            ) : null}
            <p>
              <strong>Master Lean theorem:</strong>{" "}
              <code className="paper-inline-code">{selected.leanTheorem}</code>
            </p>
          </div>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 14 }}>
          <div className="e558-slider-row">
            <label htmlFor="e558-k-slider">
              Color count <strong>k = {kVal}</strong>
            </label>
            <input
              id="e558-k-slider"
              type="range"
              min={2}
              max={12}
              step={1}
              value={kVal}
              onChange={(e) => setKVal(Number(e.target.value))}
            />
            <button
              type="button"
              className={`e558-btn${logScale ? " is-active" : ""}`}
              onClick={() => setLogScale((prev) => !prev)}
            >
              {logScale ? "Scale: Log10" : "Scale: Linear"}
            </button>
          </div>

          <div className="e558-split">
            <div className="e558-stage">
              <svg
                viewBox="0 0 600 280"
                role="img"
                aria-label="Asymptotic growth comparison across linear stars, quadratic C_4 and K_{2,4}, and cubic K_{3,3}"
              >
                {/* Grid & axes */}
                <line x1={56} y1={244} x2={576} y2={244} stroke="var(--paper-line)" strokeWidth={1.5} />
                <line x1={56} y1={26} x2={56} y2={244} stroke="var(--paper-line)" strokeWidth={1.5} />
                {ks.map((k) => (
                  <g key={`xt-${k}`}>
                    <line
                      x1={mapX(k)}
                      y1={244}
                      x2={mapX(k)}
                      y2={250}
                      stroke="var(--paper-muted)"
                    />
                    <text
                      x={mapX(k)}
                      y={264}
                      textAnchor="middle"
                      fill="var(--paper-muted)"
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={10.5}
                    >
                      {k}
                    </text>
                  </g>
                ))}
                {/* Vertical cursor at kVal */}
                <line
                  x1={mapX(kVal)}
                  y1={26}
                  x2={mapX(kVal)}
                  y2={244}
                  stroke="var(--paper-accent-strong)"
                  strokeDasharray="4 4"
                  strokeWidth={1.4}
                />
                {/* Curves */}
                <path
                  d={buildPath((k) => 2 * k * k * k + 4 * k + 1)}
                  fill="none"
                  stroke="#e86a58"
                  strokeWidth={2.6}
                />
                <path
                  d={buildPath((k) => 3 * k * k + k + 2)}
                  fill="none"
                  stroke="#e6b44c"
                  strokeWidth={2.4}
                />
                <path
                  d={buildPath((k) => k * k + k + 1)}
                  fill="none"
                  stroke="#9f7aea"
                  strokeWidth={2.4}
                />
                <path
                  d={buildPath((k) => burrRobertsVal(k, 3))}
                  fill="none"
                  stroke="#38b2ac"
                  strokeWidth={2.4}
                />
                {/* Dots at kVal */}
                <circle cx={mapX(kVal)} cy={mapY(k33Upper)} r={5} fill="#e86a58" />
                <circle cx={mapX(kVal)} cy={mapY(k24Upper)} r={5} fill="#e6b44c" />
                <circle cx={mapX(kVal)} cy={mapY(c4High)} r={5} fill="#9f7aea" />
                <circle cx={mapX(kVal)} cy={mapY(starY)} r={5} fill="#38b2ac" />
                <text
                  x={576}
                  y={20}
                  textAnchor="end"
                  fill="var(--paper-muted)"
                  fontFamily="'IBM Plex Mono', Consolas, monospace"
                  fontSize={10.5}
                >
                  {logScale ? "log10(vertices)" : "vertices m"} · cursor at k = {kVal}
                </text>
              </svg>
            </div>

            <div className="e558-inspector">
              <h4>Proved Bounds at k = {kVal} Colors</h4>
              <div className="e558-meter-list">
                <div className="e558-stat" style={{ borderLeft: "3px solid #38b2ac" }}>
                  <span>Linear · Stars R_k(K_{"{1,3}"})</span>
                  <strong>Exact = {starY}</strong>
                </div>
                <div className="e558-stat" style={{ borderLeft: "3px solid #9f7aea" }}>
                  <span>Quadratic · R_k(C_4)</span>
                  <strong>
                    [{c4Low}, {c4High}]{" "}
                    {PRIME_POWERS.has(kVal) ? "(prime power)" : "(Bertrand)"}
                  </strong>
                </div>
                <div className="e558-stat" style={{ borderLeft: "3px solid #e6b44c" }}>
                  <span>Quadratic · R_k(K_{"{2,4}"})</span>
                  <strong>
                    ~{k24Asymp} (KST ≤ {k24Upper})
                  </strong>
                </div>
                <div className="e558-stat" style={{ borderLeft: "3px solid #e86a58" }}>
                  <span>Cubic · R_k(K_{"{3,3}"})</span>
                  <strong>
                    [{k33Lower}, {k33Upper}] (Θ(k³))
                  </strong>
                </div>
              </div>
              <p>
                Notice how the exponent in <PaperInlineText text="$k$" /> matches the smaller
                bipartite part <PaperInlineText text="$s$" />: linear for{" "}
                <PaperInlineText text="$K_{1,t}$" />, quadratic with exact leading constant{" "}
                <PaperInlineText text="$(t-1)$" /> for <PaperInlineText text="$K_{2,t}$" />, and
                cubic for <PaperInlineText text="$K_{3,3}$" />.
              </p>
            </div>
          </div>
        </div>
      )}

      <figcaption>
        <strong>Frontier Bounds &amp; Asymptotic Growth Explorer.</strong> In the Frontier tab,
        click any of the 7 boxed intervals to inspect its lower-bound construction and spectral
        obstruction (vertical gray ticks show the Chung–Graham KST bound one vertex higher; the
        gold tick on <PaperInlineText text="$R_3(K_{2,5})$" /> marks the prior{" "}
        <PaperInlineText text="$\mathbb{Z}_{31}$" /> baseline of 32). Switch to{" "}
        <code className="paper-inline-code">k-Scaling Regimes</code> to compare exact linear,
        quadratic, and cubic growth as <PaperInlineText text="$k$" /> increases.
      </figcaption>
    </figure>
  );
}
