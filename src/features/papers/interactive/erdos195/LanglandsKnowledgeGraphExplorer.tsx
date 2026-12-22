import { useState } from "react";
import {
  FIVE_WAY_UNIFICATION,
  KG_195_DOMAINS,
  KG_195_SUMMARY,
  LANGLANDS_CORRIDORS,
} from "./erdos195Data";

export default function LanglandsKnowledgeGraphExplorer() {
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>("ALL");
  const [selectedDomainId, setSelectedDomainId] = useState<string>("additive-combinatorics");
  const [viewMode, setViewMode] = useState<"corridors" | "unification">("corridors");

  const activeCorridor =
    selectedCorridorId === "ALL"
      ? null
      : LANGLANDS_CORRIDORS.find((c) => c.id === selectedCorridorId) ?? null;

  const activeDomain =
    KG_195_DOMAINS.find((d) => d.id === selectedDomainId) ?? KG_195_DOMAINS[0];

  const maxDomainNodes = 20;

  return (
    <figure
      className="e558-lab"
      aria-label="Interactive 102-Node Living Knowledge Graph and 6-Corridor Langlands Explorer"
    >
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 03 · 102-Node Living Knowledge Graph &amp; 6 Langlands Corridors
          </p>
          <h3 className="e558-lab__title">
            {KG_195_SUMMARY.totalNodes} Nodes · {KG_195_SUMMARY.totalEdges} Resolved Edges ·{" "}
            {KG_195_SUMMARY.bridgeRatioPct}% Cross-Domain Bridges ({KG_195_SUMMARY.crossDomainEdges}
            /{KG_195_SUMMARY.totalEdges})
          </h3>
        </div>
        <span className="e558-badge e558-badge--ok">
          0 dangling · 0 orphans · 0 zero-edge holes · 10/10 tests
        </span>
      </div>

      <div
        className="e558-lab__tabs"
        role="tablist"
        aria-label="Filter by Langlands corridor or view 5-way unification"
        style={{ marginBottom: 12 }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === "corridors" && selectedCorridorId === "ALL"}
          className={`e558-btn${
            viewMode === "corridors" && selectedCorridorId === "ALL" ? " is-active" : ""
          }`}
          onClick={() => {
            setViewMode("corridors");
            setSelectedCorridorId("ALL");
          }}
        >
          All 12 Domains (102)
        </button>
        {LANGLANDS_CORRIDORS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={viewMode === "corridors" && selectedCorridorId === c.id}
            className={`e558-btn${
              viewMode === "corridors" && selectedCorridorId === c.id ? " is-active" : ""
            }`}
            onClick={() => {
              setViewMode("corridors");
              setSelectedCorridorId(c.id);
            }}
          >
            {c.code}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === "unification"}
          className={`e558-btn${viewMode === "unification" ? " is-active" : ""}`}
          onClick={() => setViewMode("unification")}
        >
          5-Way (1,0,3,2) Unification
        </button>
      </div>

      {viewMode === "corridors" ? (
        <div className="e558-split">
          <div className="e558-stage">
            <div className="e195-domain-grid">
              {KG_195_DOMAINS.map((dom) => {
                const inCorridor =
                  activeCorridor === null || activeCorridor.domains.includes(dom.id);
                const isSelected = dom.id === activeDomain.id;
                return (
                  <button
                    key={dom.id}
                    type="button"
                    className={`e195-domain-card${isSelected ? " is-selected" : ""}${
                      !inCorridor ? " is-dimmed" : ""
                    }`}
                    onClick={() => setSelectedDomainId(dom.id)}
                  >
                    <div className="e195-domain-card__head">
                      <span>{dom.label}</span>
                      <span style={{ color: dom.color }}>{dom.nodes}</span>
                    </div>
                    <div className="e195-domain-card__bar">
                      <div
                        className="e195-domain-card__fill"
                        style={{
                          width: `${(dom.nodes / maxDomainNodes) * 100}%`,
                          background: dom.color,
                        }}
                      />
                    </div>
                    <span style={{ fontSize: "0.66rem", color: "var(--paper-muted)" }}>
                      {dom.corridorIds.join(" · ")}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="e558-stat-grid" style={{ marginTop: 12 }}>
              <div className="e558-stat">
                <span>Cross-Domain Bridge Ratio</span>
                <strong>
                  {KG_195_SUMMARY.crossDomainEdges}/{KG_195_SUMMARY.totalEdges} (
                  {KG_195_SUMMARY.bridgeRatioPct}%)
                </strong>
              </div>
              <div className="e558-stat">
                <span>Graph Integrity</span>
                <strong>
                  {KG_195_SUMMARY.domains} domains · 0 holes · 0 schema errors
                </strong>
              </div>
            </div>
          </div>

          <div className="e558-inspector">
            {activeCorridor ? (
              <>
                <div className="e558-badge" style={{ borderColor: "#38b2ac" }}>
                  {activeCorridor.code.toUpperCase()} · {activeCorridor.labPath}
                </div>
                <h4>{activeCorridor.title}</h4>
                <p>{activeCorridor.headline}</p>
                <div className="e195-unification-list" style={{ marginTop: 8 }}>
                  {activeCorridor.keyBreakthroughs.map((b) => (
                    <div key={b} className="e195-unification-item">
                      {b}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 10 }}>
                  <p style={{ marginBottom: 6 }}>
                    <strong>Verified Lean 4 Modules:</strong>
                  </p>
                  <div className="paper-tag-row">
                    {activeCorridor.leanModules.map((m) => (
                      <span key={m}>Erdos195/{m}.lean</span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="e558-badge" style={{ borderColor: activeDomain.color }}>
                  DOMAIN · {activeDomain.nodes} / {KG_195_SUMMARY.totalNodes} NODES
                </div>
                <h4>{activeDomain.label}</h4>
                <p>{activeDomain.role}</p>
                <div style={{ marginTop: 10 }}>
                  <p style={{ marginBottom: 6 }}>
                    <strong>Connected Langlands Corridors:</strong>
                  </p>
                  <div className="e195-chip-row">
                    {activeDomain.corridorIds.map((cid) => {
                      const cor = LANGLANDS_CORRIDORS.find((c) => c.id === cid);
                      return (
                        <button
                          key={cid}
                          type="button"
                          className="e558-btn"
                          onClick={() => setSelectedCorridorId(cid)}
                        >
                          {cor ? `${cor.code}: ${cor.title.split(" ")[0]}` : cid}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="e195-unification-list">
          <p style={{ margin: "0 0 6px" }}>
            <strong>
              Five completely independent mathematical objects across Corridors I, III, IV, and VI
              converge on the exact same base-4 permutation{" "}
              <code className="paper-inline-code">(1, 0, 3, 2)</code>:
            </strong>
          </p>
          {FIVE_WAY_UNIFICATION.map((item, idx) => (
            <div key={item.source} className="e195-unification-item">
              <strong>
                0{idx + 1}. {item.source} ({item.corridor})
              </strong>
              <div>{item.manifestation}</div>
            </div>
          ))}
        </div>
      )}

      <figcaption>
        <strong>102-Node Living Knowledge Graph &amp; 6-Corridor Explorer.</strong> Filter across
        all 12 mathematical domains (<code className="paper-inline-code">102</code> nodes,{" "}
        <code className="paper-inline-code">491</code> resolved edges,{" "}
        <code className="paper-inline-code">76.78%</code> cross-domain bridges, zero structural
        holes) or switch to the 5-way spectral unification view showing how SAT, CEGAR, Twin Rays,{" "}
        <code className="paper-inline-code">h(x) = x ⊕ ⅓</code>, and the unique{" "}
        <code className="paper-inline-code">m = 4</code> torus partition lock onto{" "}
        <code className="paper-inline-code">(1, 0, 3, 2)</code>.
      </figcaption>
    </figure>
  );
}
