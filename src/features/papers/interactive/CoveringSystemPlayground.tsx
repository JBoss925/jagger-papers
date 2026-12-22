import { useMemo, useState } from "react";
import {
  SYSTEM_O_CONGS,
  TOY_COVERING_SYSTEM,
  findAllCoveringSystemO,
  formatFactorization,
  modPos,
  traceCoverTree,
} from "./erdos273Data";

type PlaygroundMode = "system-o" | "no-five" | "toy";

const QUICK_PRESETS: Array<{ label: string; value: string }> = [
  { label: "0", value: "0" },
  { label: "42", value: "42" },
  { label: "273", value: "273" },
  { label: "-17", value: "-17" },
  { label: "15,437,822,399", value: "15437822399" },
];

export default function CoveringSystemPlayground() {
  const [mode, setMode] = useState<PlaygroundMode>("system-o");
  const [rawInput, setRawInput] = useState<string>("273");
  const [toyEnabled, setToyEnabled] = useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
  ]);
  const [toyResidues, setToyResidues] = useState<number[]>(
    TOY_COVERING_SYSTEM.map((c) => c.r),
  );

  const parsedN = useMemo(() => {
    const cleaned = rawInput.replace(/[,\s_]/g, "");
    if (!/^-?\d+$/.test(cleaned)) return null;
    try {
      return BigInt(cleaned);
    } catch {
      return null;
    }
  }, [rawInput]);

  const effectiveN = parsedN ?? 273n;

  const analysis = useMemo(() => {
    if (mode === "no-five") {
      const isEven = modPos(effectiveN, 2n) === 0n;
      if (isEven) {
        return {
          kind: "even-shortcut" as const,
          n: effectiveN,
          modulus: 2,
          residue: 0,
          prime: 3,
          k: effectiveN / 2n,
        };
      }
      const k = (effectiveN - 1n) / 2n;
      const trace = traceCoverTree(k);
      const allHits = findAllCoveringSystemO(k);
      return {
        kind: "odd-mapped" as const,
        n: effectiveN,
        k,
        trace,
        allHits,
      };
    }

    const trace = traceCoverTree(effectiveN);
    const allHits = findAllCoveringSystemO(effectiveN);
    return {
      kind: "system-o" as const,
      n: effectiveN,
      trace,
      allHits,
    };
  }, [mode, effectiveN]);

  // 24-integer calendar strip starting at 0 (or around small n)
  const calendarDays = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const day = BigInt(i);
      if (mode === "no-five") {
        if (i % 2 === 0) {
          return { day: i, modLabel: "mod 2", primeLabel: "p=3", isEven: true };
        }
        const t = traceCoverTree(BigInt((i - 1) / 2));
        return {
          day: i,
          modLabel: `mod ${2 * t.q}`,
          primeLabel: `p=${t.p}`,
          isEven: false,
        };
      }
      const t = traceCoverTree(day);
      return {
        day: i,
        modLabel: `mod ${t.q}`,
        primeLabel: `p=${t.p}`,
        isEven: false,
      };
    });
  }, [mode]);

  // Mini {2,3,4,6,12} sandbox coverage on 0..11
  const toyCoverage = useMemo(() => {
    const days = Array.from({ length: 12 }, (_, d) => {
      const hits: number[] = [];
      TOY_COVERING_SYSTEM.forEach((c, idx) => {
        if (toyEnabled[idx] && d % c.m === toyResidues[idx] % c.m) {
          hits.push(idx);
        }
      });
      return { day: d, hits };
    });
    const coveredCount = days.filter((d) => d.hits.length > 0).length;
    return { days, coveredCount };
  }, [toyEnabled, toyResidues]);

  const stepN = (delta: bigint) => {
    setRawInput((effectiveN + delta).toString());
  };

  const pickRandom = () => {
    const hi = BigInt(Math.floor(Math.random() * 1_000_000));
    const lo = BigInt(Math.floor(Math.random() * 1_000_000));
    const val = hi * 1_000_000n + lo;
    setRawInput(val.toString());
  };

  const winningCong =
    analysis.kind === "even-shortcut"
      ? null
      : SYSTEM_O_CONGS[analysis.trace.leafIdx];

  return (
    <figure
      className="e558-lab"
      aria-label="Interactive Covering System and Even/Odd Split Playground"
    >
      <div className="e558-lab__header">
        <div>
          <p className="e558-lab__eyebrow">
            Interactive Explorer 01 · Live Covering System &amp; Even/Odd Split Playground
          </p>
          <h3 className="e558-lab__title">
            {mode === "system-o"
              ? "Test Any Integer Against All 432 Verified System O Congruences"
              : mode === "no-five"
                ? "Test Any Integer Against the 433-Congruence No-p=5 Covering System"
                : "Interactive {2, 3, 4, 6, 12} Repeating-Alarm Sandbox"}
          </h3>
        </div>
        <div className="e558-lab__tabs" role="tablist" aria-label="Covering system mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "system-o"}
            className={`e558-btn${mode === "system-o" ? " is-active" : ""}`}
            onClick={() => setMode("system-o")}
          >
            System O (432, p ≥ 7)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "no-five"}
            className={`e558-btn${mode === "no-five" ? " is-active" : ""}`}
            onClick={() => setMode("no-five")}
          >
            No-p=5 Full ℤ (433)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "toy"}
            className={`e558-btn${mode === "toy" ? " is-active" : ""}`}
            onClick={() => setMode("toy")}
          >
            {"{2,3,4,6,12}"} Sandbox
          </button>
        </div>
      </div>

      {mode === "toy" ? (
        <div className="e558-split">
          <div className="e558-stage">
            <div className="e558-toolbar" style={{ marginBottom: 12 }}>
              <span
                className={`e558-badge ${
                  toyCoverage.coveredCount === 12
                    ? "e558-badge--ok"
                    : "e558-badge--record"
                }`}
              >
                {toyCoverage.coveredCount === 12
                  ? "12/12 DAYS COVERED FOREVER (VALID COVERING SYSTEM)"
                  : `${12 - toyCoverage.coveredCount} UNCOVERED RESIDUE CLASS${
                      12 - toyCoverage.coveredCount === 1 ? "" : "ES"
                    } MOD 12`}
              </span>
              <button
                type="button"
                className="e558-btn"
                onClick={() => {
                  setToyEnabled([true, true, true, true, true]);
                  setToyResidues(TOY_COVERING_SYSTEM.map((c) => c.r));
                }}
              >
                Reset Erdős Solution
              </button>
            </div>

            <div className="e273-calendar-grid">
              {toyCoverage.days.map(({ day, hits }) => {
                const first = hits.length > 0 ? TOY_COVERING_SYSTEM[hits[0]] : null;
                return (
                  <div
                    key={day}
                    className={`e273-calendar-cell${hits.length === 0 ? " is-uncovered" : ""}`}
                    style={
                      first
                        ? { borderTop: `3px solid ${first.color}` }
                        : undefined
                    }
                  >
                    <span className="e273-calendar-cell__day">Day {day}</span>
                    <span className="e273-calendar-cell__tag">
                      {hits.length === 0
                        ? "UNCOVERED"
                        : hits
                            .map((i) => `mod ${TOY_COVERING_SYSTEM[i].m}`)
                            .join(", ")}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="e558-inspector">
            <h4>Toggle or Shift Repeating Alarms</h4>
            <p>
              Every alarm uses a strictly different period from{" "}
              <code className="paper-inline-code">{"{2, 3, 4, 6, 12}"}</code>. Because{" "}
              <code className="paper-inline-code">lcm = 12</code>, covering days{" "}
              <code className="paper-inline-code">0..11</code> guarantees every integer from{" "}
              <code className="paper-inline-code">-∞</code> to{" "}
              <code className="paper-inline-code">+∞</code> is caught. Turn off even{" "}
              <code className="paper-inline-code">mod 12</code> to see Day 7 leak through!
            </p>
            <div style={{ display: "grid", gap: 6 }}>
              {TOY_COVERING_SYSTEM.map((c, idx) => (
                <div
                  key={c.m}
                  className={`e273-toy-row${toyEnabled[idx] ? "" : " is-disabled"}`}
                >
                  <button
                    type="button"
                    className={`e558-btn${toyEnabled[idx] ? " is-active" : ""}`}
                    onClick={() =>
                      setToyEnabled((prev) =>
                        prev.map((v, i) => (i === idx ? !v : v)),
                      )
                    }
                  >
                    <span className="e558-dot" style={{ background: c.color }} />
                    {toyEnabled[idx] ? "ON" : "OFF"}
                  </button>
                  <span>
                    x ≡ <strong>{toyResidues[idx]}</strong> (mod {c.m})
                  </span>
                  <button
                    type="button"
                    className="e558-btn"
                    onClick={() =>
                      setToyResidues((prev) =>
                        prev.map((r, i) => (i === idx ? (r + 1) % c.m : r)),
                      )
                    }
                  >
                    Shift r +1
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="e558-toolbar">
            <div className="e273-input-row" style={{ flex: "1 1 320px" }}>
              <label
                htmlFor="e273-integer-input"
                style={{
                  fontFamily: "'IBM Plex Mono', Consolas, monospace",
                  fontSize: "0.78rem",
                  color: "var(--paper-text)",
                }}
              >
                Integer n =
              </label>
              <input
                id="e273-integer-input"
                type="text"
                inputMode="numeric"
                className="e273-input"
                value={rawInput}
                onChange={(e) => setRawInput(e.target.value)}
                aria-label="Test integer n"
              />
              <button
                type="button"
                className="e558-btn"
                onClick={() => stepN(-1n)}
              >
                −1
              </button>
              <button
                type="button"
                className="e558-btn"
                onClick={() => stepN(1n)}
              >
                +1
              </button>
              <button
                type="button"
                className="e558-btn"
                onClick={pickRandom}
              >
                Random ≤ 10¹²
              </button>
            </div>
            <div className="e558-lab__tabs">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  className={`e558-btn${rawInput === preset.value ? " is-active" : ""}`}
                  onClick={() => setRawInput(preset.value)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="e558-split">
            <div className="e558-stage">
              <div className="e558-toolbar" style={{ marginBottom: 10 }}>
                <span
                  style={{
                    fontFamily: "'IBM Plex Mono', Consolas, monospace",
                    fontSize: "0.72rem",
                    color: "var(--paper-muted)",
                  }}
                >
                  Click any day 0..23 to inspect its covering prime:
                </span>
                <span className="e558-badge e558-badge--ok">
                  100% of ℤ covered · 0 gaps
                </span>
              </div>
              <div className="e273-calendar-grid">
                {calendarDays.map((cell) => {
                  const isSel = effectiveN === BigInt(cell.day);
                  return (
                    <button
                      key={cell.day}
                      type="button"
                      className={`e273-calendar-cell${isSel ? " is-selected" : ""}`}
                      style={{
                        borderTop: `3px solid ${
                          cell.isEven ? "#e6b44c" : "#38b2ac"
                        }`,
                      }}
                      onClick={() => setRawInput(String(cell.day))}
                    >
                      <span className="e273-calendar-cell__day">
                        {cell.day}
                      </span>
                      <span className="e273-calendar-cell__tag">
                        {cell.primeLabel}
                      </span>
                      <span className="e273-calendar-cell__tag">
                        {cell.modLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="e558-inspector">
              {parsedN === null ? (
                <p>Enter any whole integer (positive, zero, or negative) to verify coverage.</p>
              ) : analysis.kind === "even-shortcut" ? (
                <>
                  <span className="e558-badge e558-badge--ok">
                    COVERED BY EVEN BRANCH (p = 3)
                  </span>
                  <h4>
                    n = {analysis.n.toString()} ≡ 0 (mod 2)
                  </h4>
                  <p>
                    In our 433-congruence No-<em>p</em>=5 system, every even integer{" "}
                    <code className="paper-inline-code">n = 2k</code> is caught instantly by{" "}
                    <code className="paper-inline-code">x ≡ 0 (mod 2)</code> (from prime{" "}
                    <code className="paper-inline-code">p = 3</code>, since{" "}
                    <code className="paper-inline-code">p − 1 = 2</code>), while all odd integers
                    route through our 432-congruence System O with primes{" "}
                    <code className="paper-inline-code">p ≥ 7</code> — strictly avoiding{" "}
                    <code className="paper-inline-code">p = 5 (m = 4)</code>!
                  </p>
                  <div className="e558-stat-grid">
                    <div className="e558-stat">
                      <span>Covering Modulus</span>
                      <strong>m = 2 (p − 1)</strong>
                    </div>
                    <div className="e558-stat">
                      <span>Prime p</span>
                      <strong>p = 3</strong>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <span className="e558-badge e558-badge--ok">
                    COVERED · DEPTH {analysis.trace.steps.length} IN COVERTREE
                  </span>
                  <h4>
                    {analysis.kind === "odd-mapped"
                      ? `n = ${analysis.n.toString()} = 2·(${analysis.k.toString()}) + 1 ≡ ${(2 * analysis.trace.r + 1).toLocaleString()} (mod ${(2 * analysis.trace.q).toLocaleString()})`
                      : `n = ${analysis.n.toString()} ≡ ${analysis.trace.r.toLocaleString()} (mod ${analysis.trace.q.toLocaleString()})`}
                  </h4>
                  <div className="e558-stat-grid">
                    <div className="e558-stat">
                      <span>Winning Prime p = 2q + 1</span>
                      <strong>p = {analysis.trace.p.toLocaleString()}</strong>
                    </div>
                    <div className="e558-stat">
                      <span>Half-Modulus q</span>
                      <strong>
                        q = {analysis.trace.q.toLocaleString()} (#{analysis.trace.leafIdx + 1}/432)
                      </strong>
                    </div>
                    <div className="e558-stat">
                      <span>17-Smooth 2q = p − 1</span>
                      <strong>
                        {winningCong ? formatFactorization(winningCong[3]) : "—"}
                      </strong>
                    </div>
                    <div className="e558-stat">
                      <span>Overlapping Hits</span>
                      <strong>{analysis.allHits.length} of 432</strong>
                    </div>
                  </div>
                  <p>
                    <strong>CoverTree certificate class:</strong>{" "}
                    <code className="paper-inline-code">
                      {analysis.kind === "odd-mapped" ? "k" : "n"} ≡{" "}
                      {analysis.trace.leafRem.toString()} (mod{" "}
                      {analysis.trace.leafM.toString()})
                    </code>{" "}
                    descended {analysis.trace.steps.length} branching step
                    {analysis.trace.steps.length === 1 ? "" : "s"} (
                    {analysis.trace.steps.map((s) => `÷${s.splitFactor}`).join(" → ")}).
                  </p>
                  {analysis.allHits.length > 1 ? (
                    <p>
                      <strong>Also covered by:</strong>{" "}
                      {analysis.allHits
                        .filter((h) => h.idx !== analysis.trace.leafIdx)
                        .slice(0, 4)
                        .map((h) => `q=${h.q.toLocaleString()} (p=${h.p.toLocaleString()})`)
                        .join(", ")}
                      {analysis.allHits.length > 5
                        ? `, +${analysis.allHits.length - 5} more`
                        : ""}
                      .
                    </p>
                  ) : null}
                </>
              )}
            </div>
          </div>
        </>
      )}

      <figcaption>
        <strong>Live Covering System &amp; Even/Odd Split Playground.</strong> Backed by all{" "}
        <code className="paper-inline-code">432</code> real System O congruences from{" "}
        <code className="paper-inline-code">273/data/system_O_verified.json</code>. Every integer
        you type — even negative or 12-digit numbers — is traced live through our Lean-verified{" "}
        <code className="paper-inline-code">CoverTree</code> to an exact covering congruence and its
        17-smooth prime <code className="paper-inline-code">p = 2q + 1 ≥ 7</code>.
      </figcaption>
    </figure>
  );
}
