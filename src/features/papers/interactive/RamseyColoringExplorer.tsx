import { useMemo, useState } from "react";
import PaperInlineText from "@jagger-ui/components/editorial/PaperInlineText";
import {
  COLORING_DATASETS,
  RAMSEY_COLOR_PALETTE,
  type ColoringDataset,
} from "./erdos558Data";

function computeCommonNeighbors(
  ds: ColoringDataset,
  u: number,
  v: number,
): number[][] {
  const byColor: number[][] = Array.from({ length: ds.k }, () => []);
  if (u === v) return byColor;
  for (let w = 0; w < ds.n; w++) {
    if (w === u || w === v) continue;
    const cu = ds.matrix[u][w];
    const cv = ds.matrix[v][w];
    if (cu === cv) {
      byColor[cu].push(w);
    }
  }
  return byColor;
}

export default function RamseyColoringExplorer() {
  const [datasetId, setDatasetId] = useState<string>(COLORING_DATASETS[3].id);
  const dataset =
    COLORING_DATASETS.find((d) => d.id === datasetId) ?? COLORING_DATASETS[0];

  const [pair, setPair] = useState<[number, number]>(dataset.defaultPair);
  const [colorFilter, setColorFilter] = useState<number | "all">("all");
  const [nextSlot, setNextSlot] = useState<0 | 1>(1);

  function selectDataset(next: ColoringDataset) {
    setDatasetId(next.id);
    setPair(next.defaultPair);
    setColorFilter("all");
    setNextSlot(1);
  }

  function handleVertexClick(idx: number) {
    const [u, v] = pair;
    if (idx === u || idx === v) return;
    if (nextSlot === 0) {
      setPair([idx, v]);
      setNextSlot(1);
    } else {
      setPair([u, idx]);
      setNextSlot(0);
    }
  }

  const [u, v] = pair;
  const commonByColor = useMemo(
    () => computeCommonNeighbors(dataset, u, v),
    [dataset, u, v],
  );

  const edgeColorUV = u === v ? -1 : dataset.matrix[u][v];

  const positions = useMemo(() => {
    const cx = 210;
    const cy = 200;
    const r = dataset.n > 12 ? 162 : 148;
    return Array.from({ length: dataset.n }, (_, i) => {
      const angle = -Math.PI / 2 + (2 * Math.PI * i) / dataset.n;
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
        lx: cx + (r + 22) * Math.cos(angle),
        ly: cy + (r + 22) * Math.sin(angle),
      };
    });
  }, [dataset.n]);

  const highlightedWedges = useMemo(() => {
    const wedges: Array<{ w: number; color: number }> = [];
    for (let c = 0; c < dataset.k; c++) {
      if (colorFilter !== "all" && colorFilter !== c) continue;
      for (const w of commonByColor[c]) {
        wedges.push({ w, color: c });
      }
    }
    return wedges;
  }, [commonByColor, colorFilter, dataset.k]);

  const commonSet = useMemo(() => {
    const map = new Map<number, number>();
    for (const item of highlightedWedges) {
      map.set(item.w, item.color);
    }
    return map;
  }, [highlightedWedges]);

  const labelOf = (idx: number) =>
    dataset.vertexLabels ? dataset.vertexLabels[idx] : String(idx);

  return (
    <figure className="e558-lab" aria-label="Interactive Ramsey coloring explorer">
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">Interactive Explorer 01 · Verified Avoiding Colorings</p>
          <h3 className="e558-lab__title">
            <PaperInlineText text={dataset.title} />
          </h3>
        </div>
        <div className="e558-lab__tabs" role="tablist" aria-label="Choose verified coloring">
          {COLORING_DATASETS.map((d) => (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={d.id === dataset.id}
              className={`e558-btn${d.id === dataset.id ? " is-active" : ""}`}
              onClick={() => selectDataset(d)}
            >
              <PaperInlineText text={`$${d.shortLabel}$`} />
            </button>
          ))}
        </div>
      </div>

      <div className="e558-toolbar">
        <div className="e558-lab__tabs" aria-label="Filter edge colors">
          <button
            type="button"
            className={`e558-btn${colorFilter === "all" ? " is-active" : ""}`}
            onClick={() => setColorFilter("all")}
          >
            All {dataset.k} colors
          </button>
          {Array.from({ length: dataset.k }, (_, c) => (
            <button
              key={c}
              type="button"
              className={`e558-btn${colorFilter === c ? " is-active" : ""}`}
              onClick={() => setColorFilter(c)}
            >
              <span
                className="e558-dot"
                style={{ backgroundColor: RAMSEY_COLOR_PALETTE[c].hex }}
              />
              Color {c} ({dataset.edgeCounts[c]} edges)
            </button>
          ))}
        </div>

        <button
          type="button"
          className="e558-btn"
          onClick={() => {
            const nextV = (v + 1) % dataset.n;
            setPair([u, nextV === u ? (nextV + 1) % dataset.n : nextV]);
          }}
        >
          Cycle pair (u, v)
        </button>
      </div>

      <div className="e558-split">
        <div className="e558-stage">
          <svg
            viewBox="0 0 420 400"
            role="img"
            aria-label={`Edge-colored complete graph K_${dataset.n} with vertices ${labelOf(u)} and ${labelOf(v)} selected`}
          >
            {/* Background edges */}
            <g>
              {Array.from({ length: dataset.n }, (_, i) =>
                Array.from({ length: dataset.n - i - 1 }, (_, offset) => {
                  const j = i + 1 + offset;
                  const c = dataset.matrix[i][j];
                  if (colorFilter !== "all" && colorFilter !== c) return null;
                  const isUV = (i === u && j === v) || (i === v && j === u);
                  return (
                    <line
                      key={`e-${i}-${j}`}
                      x1={positions[i].x}
                      y1={positions[i].y}
                      x2={positions[j].x}
                      y2={positions[j].y}
                      stroke={RAMSEY_COLOR_PALETTE[c].hex}
                      strokeWidth={isUV ? 2.2 : dataset.n > 12 ? 0.9 : 1.4}
                      strokeOpacity={
                        isUV
                          ? 0.95
                          : colorFilter === "all"
                            ? dataset.n > 12
                              ? 0.22
                              : 0.34
                            : 0.55
                      }
                      strokeDasharray={isUV ? "5 4" : undefined}
                    />
                  );
                }),
              )}
            </g>

            {/* Highlighted monochromatic common-neighbor wedges */}
            <g>
              {highlightedWedges.map(({ w, color }) => (
                <g key={`wedge-${color}-${w}`}>
                  <line
                    x1={positions[u].x}
                    y1={positions[u].y}
                    x2={positions[w].x}
                    y2={positions[w].y}
                    stroke={RAMSEY_COLOR_PALETTE[color].hex}
                    strokeWidth={3.1}
                    strokeOpacity={0.96}
                  />
                  <line
                    x1={positions[v].x}
                    y1={positions[v].y}
                    x2={positions[w].x}
                    y2={positions[w].y}
                    stroke={RAMSEY_COLOR_PALETTE[color].hex}
                    strokeWidth={3.1}
                    strokeOpacity={0.96}
                  />
                </g>
              ))}
            </g>

            {/* Interactive vertices */}
            <g>
              {positions.map((pos, idx) => {
                const isSelected = idx === u || idx === v;
                const wedgeColor = commonSet.get(idx);
                const radius = isSelected ? 10 : wedgeColor !== undefined ? 8.5 : 6.5;
                const fill = isSelected
                  ? "var(--paper-accent-strong)"
                  : wedgeColor !== undefined
                    ? RAMSEY_COLOR_PALETTE[wedgeColor].hex
                    : "var(--paper-surface)";
                const stroke = isSelected
                  ? "#ffffff"
                  : wedgeColor !== undefined
                    ? "#ffffff"
                    : "var(--paper-muted)";
                return (
                  <g
                    key={`v-${idx}`}
                    style={{ cursor: "pointer" }}
                    onClick={() => handleVertexClick(idx)}
                  >
                    {isSelected ? (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={15}
                        fill="none"
                        stroke="var(--paper-accent-strong)"
                        strokeWidth={1.6}
                        strokeDasharray="3 3"
                      />
                    ) : null}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={radius}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={1.8}
                    />
                    <text
                      x={pos.lx}
                      y={pos.ly + 4}
                      textAnchor="middle"
                      fill={isSelected ? "var(--paper-text)" : "var(--paper-muted)"}
                      fontFamily="'IBM Plex Mono', Consolas, monospace"
                      fontSize={dataset.n > 12 ? 10.5 : 11.5}
                      fontWeight={isSelected ? 700 : 500}
                    >
                      {labelOf(idx)}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <div className="e558-inspector">
          <div className="e558-badge e558-badge--ok">
            0 violations · max codegree {dataset.maxCodegree} &lt; {dataset.t}
          </div>

          <h4>
            Selected Pair: ({labelOf(u)}, {labelOf(v)})
          </h4>
          <p>
            Click any vertex on the graph to update the pair. Direct edge{" "}
            <code className="paper-inline-code">
              ({labelOf(u)}, {labelOf(v)})
            </code>{" "}
            has{" "}
            <strong style={{ color: RAMSEY_COLOR_PALETTE[edgeColorUV]?.hex }}>
              Color {edgeColorUV}
            </strong>
            . A monochromatic{" "}
            <PaperInlineText text={`$K_{2,${dataset.t}}$`} /> would require{" "}
            {dataset.t} common neighbors in a single color.
          </p>

          <div className="e558-meter-list">
            {Array.from({ length: dataset.k }, (_, c) => {
              const count = commonByColor[c].length;
              const pct = Math.min(100, (count / dataset.t) * 100);
              return (
                <div key={`m-${c}`} className="e558-meter">
                  <div className="e558-meter__row">
                    <span>
                      <span
                        className="e558-dot"
                        style={{
                          backgroundColor: RAMSEY_COLOR_PALETTE[c].hex,
                          marginRight: 6,
                        }}
                      />
                      Color {c} common neighbors
                    </span>
                    <span>
                      {count} / {dataset.t} (
                      {count > 0
                        ? commonByColor[c].map(labelOf).join(", ")
                        : "none"}
                      )
                    </span>
                  </div>
                  <div className="e558-meter__track">
                    <div
                      className="e558-meter__fill"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: RAMSEY_COLOR_PALETTE[c].hex,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="e558-stat-grid">
            <div className="e558-stat">
              <span>Proves</span>
              <strong>{dataset.proves}</strong>
            </div>
            <div className="e558-stat">
              <span>Lean Theorem</span>
              <strong style={{ fontSize: "0.72rem", overflowWrap: "anywhere" }}>
                {dataset.leanTheorem}
              </strong>
            </div>
          </div>

          <p>
            <strong>Status:</strong> {dataset.exactStatus}. Certificate file:{" "}
            <code className="paper-inline-code">{dataset.sourceFile}</code>.
          </p>
        </div>
      </div>

      <figcaption>
        <strong>Interactive Ramsey Coloring &amp; Common-Neighbor Explorer.</strong>{" "}
        Every matrix above is loaded directly from our verified certificate files in{" "}
        <code className="paper-inline-code">erdos-problems/558/data/</code>. Highlighted solid wedges show
        monochromatic common neighbors of the selected pair <PaperInlineText text="$(u, v)$" />;
        no pair across any of the four graphs ever reaches the forbidden threshold{" "}
        <PaperInlineText text="$t$" />.
      </figcaption>
    </figure>
  );
}
