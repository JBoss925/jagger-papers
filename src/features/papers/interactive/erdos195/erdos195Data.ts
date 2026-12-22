/**
 * Verified ground-truth data & live mathematical simulation engines for the
 * Erdős Problem #195 interactive research paper (`JBoss925/erdos-problems/195`).
 *
 * Every single count, certificate, and witness matches the verified Lean 4.35.0
 * library (`195/Erdos195/`), Living Knowledge Graph (`195/kg/graph.json`), and
 * 6-Corridor Langlands Lab (`195/lab/`).
 */

export const REPO_195_BASE_URL = "https://github.com/JBoss925/erdos-problems";

// ---------------------------------------------------------------------------
// 1. Continuous Erdős #195 & Mixed-Radix Engine (Explorer 01)
// ---------------------------------------------------------------------------

/**
 * Exact alternating-bit-flip involution `h(x) = x ⊕ 1/3` on `[0, 1)`.
 * Flips every odd-indexed binary bit (`2⁻², 2⁻⁴, ...`), equivalent to applying
 * the base-4 digit permutation `(1, 0, 3, 2)` at every base-4 scale.
 */
export function bitFlip(u: number): number {
  let x = u - Math.floor(u);
  if (x < 0) x += 1;
  let result = 0;
  let weight = 0.5;
  for (let n = 0; n < 52; n++) {
    x *= 2;
    const bit = x >= 1 ? 1 : 0;
    if (bit === 1) x -= 1;
    const flipped = n % 2 === 0 ? bit : 1 - bit;
    result += flipped * weight;
    weight *= 0.5;
  }
  return result;
}

export type StaggeredShellInfo = {
  index: number;
  label: string;
  domA: number;
  domB: number;
  imgA: number;
  imgB: number;
  len: number;
  flip: boolean;
  polarity: "h" | "1 - h";
};

/**
 * Magic staggered `(R = 4, s = 2)` polarity shell lookup matching
 * `Erdos195.staggeredShell` in `Erdos195/Continuous.lean`.
 */
export function staggeredShellFor(x: number): StaggeredShellInfo {
  if (x >= -1 && x < 2) {
    return {
      index: 0,
      label: "I₀ = [-1, 2)",
      domA: -1,
      domB: 2,
      imgA: 0,
      imgB: 3,
      len: 3,
      flip: false,
      polarity: "h",
    };
  }
  for (let n = 0; n < 24; n++) {
    const p = 4 ** n;
    if (x >= -4 * p && x < -p) {
      return {
        index: 2 * n + 1,
        label: `N_${n + 1} = [${-4 * p}, ${-p})`,
        domA: -4 * p,
        domB: -p,
        imgA: 3 * p,
        imgB: 6 * p,
        len: 3 * p,
        flip: false,
        polarity: "h",
      };
    }
    if (x >= 2 * p && x < 8 * p) {
      return {
        index: 2 * n + 2,
        label: `P_${n + 1} = [${2 * p}, ${8 * p})`,
        domA: 2 * p,
        domB: 8 * p,
        imgA: 6 * p,
        imgB: 12 * p,
        len: 6 * p,
        flip: true,
        polarity: "1 - h",
      };
    }
  }
  return {
    index: 0,
    label: "I₀ = [-1, 2)",
    domA: -1,
    domB: 2,
    imgA: 0,
    imgB: 3,
    len: 3,
    flip: false,
    polarity: "h",
  };
}

export function staggeredShellApply(x: number): number {
  const s = staggeredShellFor(x);
  const u = (x - s.domA) / s.len;
  const h = bitFlip(u);
  return s.imgA + s.len * (s.flip ? 1 - h : h);
}

/** First 7 staggered `(R = 4, s = 2)` shells covering `[-64, 128) → [0, 192)`. */
export const STAGGERED_SHELLS_PREVIEW: StaggeredShellInfo[] = [
  staggeredShellFor(-20),
  staggeredShellFor(-5),
  staggeredShellFor(-2),
  staggeredShellFor(0),
  staggeredShellFor(3),
  staggeredShellFor(10),
  staggeredShellFor(40),
];

/**
 * Evaluates a periodic mixed-radix digit-permutation map on `[0, 1)`.
 */
export function mixedRadixApply(
  u: number,
  radix: number,
  perm: readonly number[],
  depth = 24,
): number {
  let x = u - Math.floor(u);
  if (x < 0) x += 1;
  let result = 0;
  let weight = 1;
  for (let k = 0; k < depth; k++) {
    x *= radix;
    const digit = Math.min(radix - 1, Math.floor(x));
    x -= digit;
    weight /= radix;
    result += perm[digit] * weight;
  }
  return result;
}

export type MonotoneAPWitness = {
  length: number;
  startIndex: number;
  step: number;
  direction: "increasing" | "decreasing";
  indices: number[];
};

/**
 * Exact O(N^2) detector for the longest strictly monotone arithmetic progression
 * inside a uniformly sampled array of real values.
 */
export function findLongestMonotoneAP(values: readonly number[]): MonotoneAPWitness {
  const n = values.length;
  let bestLen = 1;
  let bestStart = 0;
  let bestStep = 1;
  let bestDir: "increasing" | "decreasing" = "increasing";

  for (let step = 1; step < n; step++) {
    for (let r = 0; r < step; r++) {
      let inc = 1;
      let dec = 1;
      for (let j = r + step; j < n; j += step) {
        const prev = values[j - step];
        const curr = values[j];
        if (curr > prev + 1e-12) {
          inc += 1;
          dec = 1;
        } else if (curr < prev - 1e-12) {
          dec += 1;
          inc = 1;
        } else {
          inc = 1;
          dec = 1;
        }
        if (inc > bestLen) {
          bestLen = inc;
          bestStart = j - (inc - 1) * step;
          bestStep = step;
          bestDir = "increasing";
        }
        if (dec > bestLen) {
          bestLen = dec;
          bestStart = j - (dec - 1) * step;
          bestStep = step;
          bestDir = "decreasing";
        }
      }
    }
  }

  const indices: number[] = [];
  for (let t = 0; t < bestLen; t++) {
    indices.push(bestStart + t * bestStep);
  }
  return {
    length: bestLen,
    startIndex: bestStart,
    step: bestStep,
    direction: bestDir,
    indices,
  };
}

export type ContinuousMapPresetId =
  | "bitflip"
  | "staggered"
  | "mixed-base3"
  | "mixed-base5"
  | "identity";

export type ContinuousMapPreset = {
  id: ContinuousMapPresetId;
  label: string;
  formula: string;
  domainLabel: string;
  domainMin: number;
  domainMax: number;
  provenBound: string;
  verdictBadge: string;
  isFiveApFree: boolean;
  summary: string;
  evaluate: (x: number) => number;
};

export const CONTINUOUS_MAP_PRESETS: ContinuousMapPreset[] = [
  {
    id: "bitflip",
    label: "h(x) = x ⊕ ⅓",
    formula: "Base-4 (1, 0, 3, 2) involution on [0, 1)",
    domainLabel: "[0, 1) \\ ⅓ℤ[½]",
    domainMin: 0,
    domainMax: 1,
    provenBound: "Max monotone AP = 4 (0 monotone 5-APs)",
    verdictBadge: "PROVED 5-AP-FREE",
    isFiveApFree: true,
    summary:
      "Flipping every odd binary bit turns the unit interval into a Lebesgue-measure-preserving involution with ZERO monotone 5-APs (Erdos195/Continuous.lean: continuous_bitflip_five_ap_free), while achieving the universal mixed-radix floor of 4.",
    evaluate: (x) => bitFlip(x),
  },
  {
    id: "staggered",
    label: "Staggered (4, 2) Shells",
    formula: "I₀=[-1,2), N_{n+1}=[-4^{n+1},-4^n), P_{n+1}=[2·4^n,2·4^{n+1})",
    domainLabel: "[-16, 32) ⊂ ℝ → [0, 48)",
    domainMin: -16,
    domainMax: 32,
    provenBound: "3 ≤ k_cont^{a.e.}([0, ∞) → ℝ) ≤ 4",
    verdictBadge: "ADENWALLA COUNTERPART",
    isFiveApFree: true,
    summary:
      "Gluing h on negative shells and 1 − h on staggered positive shells (offset factor s = 2, ratio R = 4) proves the exact continuous counterpart of Adenwalla (2022): zero monotone 5-APs on ℝ \\ ℤ[½] → [0, ∞) \\ ℤ[½]!",
    evaluate: (x) => staggeredShellApply(x),
  },
  {
    id: "mixed-base3",
    label: "Base-3 (1, 0, 2)",
    formula: "Mixed-radix digit permutation π = (1, 0, 2) on [0, 1)",
    domainLabel: "[0, 1)",
    domainMin: 0,
    domainMax: 1,
    provenBound: "Always ≥ 4-AP (k_cont^{mixed-radix} = 4)",
    verdictBadge: "UNIVERSAL 4-AP THEOREM",
    isFiveApFree: false,
    summary:
      "By our 10-line Universal Mixed-Radix 4-AP Theorem (Erdos195/MixedRadix.lean), EVERY mixed-radix digit map and EVERY rooted tree automorphism Aut(T_{(B_k)}) contains positive-measure monotone 4-APs—here even 6-APs!",
    evaluate: (x) => mixedRadixApply(x, 3, [1, 0, 2]),
  },
  {
    id: "mixed-base5",
    label: "Base-5 (2, 4, 1, 3, 0)",
    formula: "Mixed-radix digit permutation π = (2, 4, 1, 3, 0) on [0, 1)",
    domainLabel: "[0, 1)",
    domainMin: 0,
    domainMax: 1,
    provenBound: "Always ≥ 4-AP (positive measure witness)",
    verdictBadge: "UNIVERSAL 4-AP THEOREM",
    isFiveApFree: false,
    summary:
      "Even strongly scrambled odd-base digit maps cannot beat h(x) = x ⊕ ⅓: adjacent ascents/descents in π create forced 4-cell monotone progressions of positive Lebesgue measure.",
    evaluate: (x) => mixedRadixApply(x, 5, [2, 4, 1, 3, 0]),
  },
  {
    id: "identity",
    label: "Identity f(x) = x",
    formula: "Trivial monotone bijection on [0, 1)",
    domainLabel: "[0, 1)",
    domainMin: 0,
    domainMax: 1,
    provenBound: "Arbitrarily long monotone APs (k = ∞)",
    verdictBadge: "MONOTONE BASELINE",
    isFiveApFree: false,
    summary:
      "Without alternating-bit disruption or polarity shells, an order-preserving map contains monotone arithmetic progressions of every length.",
    evaluate: (x) => x,
  },
];

// ---------------------------------------------------------------------------
// 2. Forced-Precedence Digraph D^(∞) & CEGAR Cascade (Explorer 02)
// ---------------------------------------------------------------------------

/** Exact 16-element witness proving D^(1) ⊊ D^(2) ⊊ D^(∞) & Ambient-Halo Delocalization. */
export const P16_PREFIX: readonly number[] = [
  9, -5, -10, 3, -6, 8, 2, -11, -4, 5, 4, -8, -13, 0, -14, -2,
];

export const P16_HULL = { min: -14, max: 9, minHaloRadius: 42 } as const;

export type P16CycleStep = {
  id: string;
  from: number;
  to: number;
  level: "L1" | "L2" | "L3";
  rule: string;
  apTerms: [number, number, number, number];
  explanation: string;
};

/** Exact verified 4-cycle {-22, -18, -21, -17} strictly outside conv(P_16) = [-14, 9]. */
export const P16_AMBIENT_CYCLE: P16CycleStep[] = [
  {
    id: "step-1",
    from: -22,
    to: -18,
    level: "L1",
    rule: "D^(1) (-10 ≺ -14 in P₁₆)",
    apTerms: [-10, -14, -18, -22],
    explanation:
      "Because -10 precedes -14 inside P₁₆ and both -18, -22 lie in the unplaced halo, placing -18 before -22 would complete the decreasing 4-AP (-10, -14, -18, -22). Hence -22 → -18.",
  },
  {
    id: "step-2",
    from: -18,
    to: -21,
    level: "L3",
    rule: "D^(3)_BWD (-18 ≺⁺ -15 ≺⁺ -12)",
    apTerms: [-21, -18, -15, -12],
    explanation:
      "Pure tail propagation across 4 unplaced halo vertices (requiring ambient witness radius up to 42 = 3.00 × 14): the transitive chain -18 ≺⁺ -15 ≺⁺ -12 forbids -21 ≺ -18, forcing -18 → -21.",
  },
  {
    id: "step-3",
    from: -21,
    to: -17,
    level: "L2",
    rule: "D^(2)_R2 (a = -13 ∈ P₁₆, -21 ≺⁺ -25)",
    apTerms: [-13, -17, -21, -25],
    explanation:
      "Level-2 hyperedge combining one placed anchor (-13 ∈ P₁₆) with the halo chain -21 ≺⁺ -25: placing -17 before -21 completes (-13, -17, -21, -25). Hence -21 → -17.",
  },
  {
    id: "step-4",
    from: -17,
    to: -22,
    level: "L3",
    rule: "D^(3)_BWD (-17 ≺⁺ -12 ≺⁺ -7)",
    apTerms: [-22, -17, -12, -7],
    explanation:
      "Second Level-3 backward Horn closure on the halo 4-AP (-22, -17, -12, -7): -17 ≺⁺ -12 ≺⁺ -7 forces -17 → -22, closing the directed 4-cycle 100% outside [-14, 9]!",
  },
];

export type ExtinctionRegimeRow = {
  id: string;
  label: string;
  regime: string;
  baseR: number;
  ghostR: number;
  cegarR: number;
  dropPct: number;
  certStatus: "DRAT certified" | "Solver UNSAT";
  notes: string;
};

/** Exact verified 3-stage extinction cascade across Base SAT → Ghost-Halo → CEGAR D^(∞). */
export const EXTINCTION_CASCADE: ExtinctionRegimeRow[] = [
  {
    id: "c300",
    label: "3.00 r",
    regime: "T_f(r) ≤ 3.00 r",
    baseR: 12,
    ghostR: 11,
    cegarR: 11,
    dropPct: 8.3,
    certStatus: "DRAT certified",
    notes: "Immediate linear-rank collapse; DRAT certificate committed in 195/lab/sat_tworay/.",
  },
  {
    id: "c325",
    label: "3.25 r",
    regime: "T_f(r) ≤ 3.25 r",
    baseR: 14,
    ghostR: 12,
    cegarR: 12,
    dropPct: 14.3,
    certStatus: "DRAT certified",
    notes: "Ghost-Halo Closed-3-AP variables cut 2 radii immediately; DRAT certified.",
  },
  {
    id: "c350",
    label: "3.50 r",
    regime: "T_f(r) ≤ 3.50 r",
    baseR: 18,
    ghostR: 14,
    cegarR: 13,
    dropPct: 27.8,
    certStatus: "DRAT certified",
    notes: "CEGAR learns 2 cut-conditioned D^(∞) ambient-halo cycles to shatter R* from 18 → 13 in 0.18s.",
  },
  {
    id: "c375",
    label: "3.75 r",
    regime: "T_f(r) ≤ 3.75 r",
    baseR: 23,
    ghostR: 18,
    cegarR: 17,
    dropPct: 26.1,
    certStatus: "DRAT certified",
    notes: "Exceeds Martini's 3.7386 LP bound; DRAT certified at R=23, compressed to R*=17 via 1 unconditional halo cycle.",
  },
  {
    id: "c400",
    label: "4.00 r",
    regime: "T_f(r) ≤ 4.00 r",
    baseR: 32,
    ghostR: 27,
    cegarR: 27,
    dropPct: 15.6,
    certStatus: "Solver UNSAT",
    notes: "CaDiCaL 1.9.5 UNSAT: Base R*=32 (34.4s) compressed to R*=27 via Ghost-Halo & CEGAR (52 learned clauses at R=24).",
  },
  {
    id: "c425",
    label: "4.25 r",
    regime: "T_f(r) ≤ 4.25 r",
    baseR: 40,
    ghostR: 32,
    cegarR: 32,
    dropPct: 20.0,
    certStatus: "Solver UNSAT",
    notes: "Shatters linear rank past 4.25r: Base R*=40 compressed to R*=32 under Ghost-Halo-3x encoding.",
  },
  {
    id: "log15",
    label: "1.5 r log₂",
    regime: "T_f(r) ≤ 1.5 r log₂(r+2)",
    baseR: 24,
    ghostR: 18,
    cegarR: 17,
    dropPct: 29.2,
    certStatus: "Solver UNSAT",
    notes: "Largest relative drop (−29.2%): 4 unconditional ambient-halo cycles kill 1.5 r log₂(r+2) at R*=17 (0.17s), while 1.75 r log₂(r+2) survives through R=26!",
  },
];

// ---------------------------------------------------------------------------
// 3. 102-Node Living Knowledge Graph & 6 Langlands Corridors (Explorer 03)
// ---------------------------------------------------------------------------

export const KG_195_SUMMARY = {
  totalNodes: 102,
  totalEdges: 491,
  crossDomainEdges: 377,
  bridgeRatioPct: 76.78,
  domains: 12,
  danglingEdges: 0,
  orphans: 0,
  schemaErrors: 0,
  zeroEdgeHoles: 0,
  unitTestsPassed: 10,
} as const;

export type KgDomainStat = {
  id: string;
  label: string;
  nodes: number;
  color: string;
  corridorIds: string[];
  role: string;
};

/** Exact verified node counts across all 12 domains in `195/kg/graph.json` (sum = 102). */
export const KG_195_DOMAINS: KgDomainStat[] = [
  {
    id: "additive-combinatorics",
    label: "Additive Combinatorics",
    nodes: 20,
    color: "#38b2ac",
    corridorIds: ["C1", "C2", "C3", "C4", "C5", "C6"],
    role: "Core problem specification, Adenwalla (2022), Ho (2026), Márquez Two-Ray, Roma-Shem, Martini, Rosales, López Sanz, Thompson.",
  },
  {
    id: "computation",
    label: "Computation & SAT",
    nodes: 13,
    color: "#e86a58",
    corridorIds: ["C1", "C4", "C5"],
    role: "Π⁰₁ multi-scale cut SAT/DRAT, Ghost-Halo & CEGAR D^(∞) engines, RC2 MaxSAT 2.96552, Twin-Ray extinction cascades.",
  },
  {
    id: "dynamics",
    label: "Continuous Dynamics",
    nodes: 13,
    color: "#c4a3e5",
    corridorIds: ["C2", "C3", "C6"],
    role: "h(x) = x ⊕ ⅓, Staggered Polarity Shells (k_cont ≤ 4), Universal Mixed-Radix 4-AP Theorem, Büchi orders, Grigorchuk & V₃ rays.",
  },
  {
    id: "lean",
    label: "Lean 4 Formalization",
    nodes: 11,
    color: "#4fd1c5",
    corridorIds: ["C1", "C2", "C3", "C4", "C5", "C6"],
    role: "14 verified submodules (14,309 LOC, 351 pub / 416 total theorems, 451/451 standard-axiom declarations).",
  },
  {
    id: "spectral-fourier",
    label: "Spectral & Flag Algebras",
    nodes: 10,
    color: "#e6b44c",
    corridorIds: ["C3", "C5"],
    role: "Zero-Loss Fourier–Coset Contraction, Gowers U³, Antiferromagnetic Parity Solitons, Exact ℚ 3.4708 Flag Certificate & SDP.",
  },
  {
    id: "order-theory",
    label: "Order Theory",
    nodes: 7,
    color: "#63b3ed",
    corridorIds: ["C1", "C6"],
    role: "2D poset Mirsky layers, ω* + ω doubly-infinite λ=2 (N_crit=51), Hirose–Saito order-type ladder & compactness gap.",
  },
  {
    id: "p-adic",
    label: "p-adic & Ultrametrics",
    nodes: 7,
    color: "#f6ad55",
    corridorIds: ["C2", "C3", "C4"],
    role: "2-adic zig-zag vs 3-adic selective kill, C < 15/7 bounded-ratio theorem, Joint (2,3)-scale rigidity (x ≺ −4x), Base-3 Cantor Trap.",
  },
  {
    id: "automata-logic",
    label: "Automata & Logic",
    nodes: 6,
    color: "#b794f4",
    corridorIds: ["C2", "C5"],
    role: "Automatic Pumping Bound (SyncDFA2), negabinary/balanced-ternary transducers, Skolemized Π⁰₁ inverse-coordinate trees.",
  },
  {
    id: "game-theory",
    label: "Game Theory & Digraphs",
    nodes: 5,
    color: "#fc8181",
    corridorIds: ["C1"],
    role: "Forced-Precedence Digraph D^(∞)(P_n), Closed-3-AP Prefix Law, 6-term Pincer 2-Cycle, Gale–Stewart Π⁰₂ game.",
  },
  {
    id: "probability",
    label: "Probability & Percolation",
    nodes: 5,
    color: "#68d391",
    corridorIds: ["C1", "C3", "C6"],
    role: "Exact 2√3 √R cycle percolation wall, 4-bucket discharging accounting, RSK Young-diagram bounds, permutons, LLL barrier.",
  },
  {
    id: "geometry",
    label: "Geometry & Shear",
    nodes: 4,
    color: "#f687b3",
    corridorIds: ["C6"],
    role: "Crossing-ray circle graphs, 4-line balanced (2+2) Twin-Ho deadlock, connected-torus 2-slice crossover & ρ* = 2.",
  },
  {
    id: "topology",
    label: "Stone-Space Topology",
    nodes: 1,
    color: "#90cdf4",
    corridorIds: ["C3"],
    role: "Sikora Stone space of linear orders: no ℤ-invariant Borel probability measure on L_ω(ℤ) & meagerness of Ω_4^ω.",
  },
];

export type LanglandsCorridor = {
  id: string;
  code: string;
  title: string;
  labPath: string;
  domains: string[];
  headline: string;
  keyBreakthroughs: string[];
  leanModules: string[];
};

export const LANGLANDS_CORRIDORS: LanglandsCorridor[] = [
  {
    id: "C1",
    code: "Corridor I",
    title: "Forced-Precedence Digraph D^(∞) & √R Percolation",
    labPath: "195/lab/digraph_percol/",
    domains: ["game-theory", "probability", "computation", "order-theory", "lean"],
    headline: "Strict 3-level hierarchy D^(1) ⊊ D^(2) ⊊ D^(∞), 2√3 √R wall, and Sound Ambient-Halo CEGAR.",
    keyBreakthroughs: [
      "Edge-witness bijection & Convex-Hull Cycle Localization for D^(1)",
      "Exact zero-parameter percolation wall n_crit(R) = 2√3 √R verified to 1%",
      "P_16 ambient-halo 4-cycle {-22, -18, -21, -17} strictly outside [-14, 9] (R_W* = 42)",
      "Sound CEGAR slashes extinction radii 15.6%–29.2% across c=3.50..4.25 & 1.5r log₂(r+2)",
    ],
    leanModules: ["ForcedDigraph", "Phase2Discoveries", "WaveTheorems"],
  },
  {
    id: "C2",
    code: "Corridor II",
    title: "p-adic Ultrametrics, Bounded-Ratio & Automatic Pumping",
    labPath: "195/lab/padic_automata/",
    domains: ["p-adic", "automata-logic", "dynamics", "additive-combinatorics", "lean"],
    headline: "Zero-branching 7-line C < 15/7 impossibility, Automatic Pumping Bound, and Joint (2,3)-scale rigidity.",
    keyBreakthroughs: [
      "7-line branch-free proof refuting BoundedRatio f C K for ALL C < 15/7 on ℤ (beating Roma-Shem λ = 2)",
      "Automatic Pumping Bound (SyncDFA2) & non-automaticity of 2-scale ω-orders",
      "Joint (2,3)-scale rigidity: x ≺ −4x, 2/3-contraction, Θ(R^{log₂ 3}) halo reach",
      "6-element C < 2 proof on ℕ, world-record λ = 3 on ℕ (N* = 165), quadratic law N*(C) ≈ 10(C−1)²",
    ],
    leanModules: ["Obstructions", "BoundedRatioAndBase3", "Joint23AndSharpRatio", "LanglandsBridges"],
  },
  {
    id: "C3",
    code: "Corridor III",
    title: "Higher-Order Fourier, Parity Solitons & Torus Thresholds",
    labPath: "195/lab/fourier_coset/",
    domains: ["spectral-fourier", "topology", "dynamics", "p-adic", "lean"],
    headline: "Archimedean vs. Non-Archimedean Dichotomy, Antiferromagnetic Solitons, and 5-Way (1,0,3,2) Unification.",
    keyBreakthroughs: [
      "Zero-Loss Fourier–Coset Contraction q μ_min ≤ 1 − |α̂(a/q)| & Gabor sideband lifting",
      "Spontaneous mod-3 condensation (100% at R=30) vs. Base-3 Cantor Trap & Coset-Barrier No-Go",
      "Antiferromagnetic parity domain-wall solitons (0.487× random) cancelling α̂(1/2) = 0",
      "Connected-Torus 2-Slice Crossover Obstruction, M_line = 29, m₀^{single}(𝕋) = 5, sharp ρ* = 2",
    ],
    leanModules: ["LanglandsBridges", "Obstructions", "Phase2Discoveries", "BoundedRatioAndBase3", "WaveTheorems"],
  },
  {
    id: "C4",
    code: "Corridor IV",
    title: "Márquez Two-Ray, Twin-Ray No-Go & Ho Refutations",
    labPath: "195/lab/sat_tworay/",
    domains: ["additive-combinatorics", "computation", "p-adic", "lean"],
    headline: "Full iff Two-Ray equivalence, static Ho deadlocks, 3-band Twin-Ray No-Go, and RC2 MaxSAT ≥ 2.96552.",
    keyBreakthroughs: [
      "Full iff Márquez equivalence (erdos195Answer_three_iff_noCross) & global non-ω 2-adic Twin Rays",
      "Zero-SAT 6-element 4-Stream Ho deadlock (25/25 mirror offsets) & 5-line 3-Band Twin-Ray No-Go",
      "Multi-scale Π⁰₁ SAT: DRAT-certified through c = 3.75, solver UNSAT through c = 4.25 (Ghost-Halo-3x R*=32)",
      "Unconditional coset-averaged RC2 MaxSAT lower bound limsup T_f(r)/r ≥ 2.96552",
    ],
    leanModules: ["TwoRay", "Phase2Discoveries", "FlagBarriersAndTwinNoGo"],
  },
  {
    id: "C5",
    code: "Corridor V",
    title: "Prefix Flag Algebras & Exact Rational ℚ Dual Certificate",
    labPath: "195/lab/flag_sdp/",
    domains: ["spectral-fourier", "computation", "automata-logic", "additive-combinatorics", "lean"],
    headline: "Single-Cut 2.0 Barrier, Szemerédi Atom-Annihilation, and zero-float ℚ dual certificate 3.4708023376.",
    keyBreakthroughs: [
      "4-line Single-Cut 2-Adic Escape Barrier (precEscape R): exact ceiling 2.0 for single-cut flag algebras",
      "Finitary Szemerédi Atom-Annihilation Lemma (ν({c}) = 0)",
      "Zero-float 40-row exact ℚ certificate (473 bins) proving limsup T_f(r)/r ≥ 3.4708023376 (beating Martini v1.0.0 3.4515)",
      "Outward Sign-Pincer 6-AP (≤ 3/2) + Union-Tail Fork-3 + coupled SDP diagnosis (v₂(z) mod 3 escape)",
    ],
    leanModules: ["FlagBarriersAndTwinNoGo"],
  },
  {
    id: "C6",
    code: "Corridor VI",
    title: "Continuous Erdős #195, Mixed-Radix & Doubly-Infinite ω* + ω",
    labPath: "195/lab/geom_order/",
    domains: ["dynamics", "geometry", "order-theory", "probability", "lean"],
    headline: "Exact Continuous Adenwalla Counterpart (3 ≤ k_cont^{a.e.} ≤ 4) & k_cont^{mixed-radix}([0,1)) = 4.",
    keyBreakthroughs: [
      "h(x) = x ⊕ ⅓ on staggered (R=4, s=2) polarity shells refutes k_cont = ∞ and proves 3 ≤ k_cont^{a.e.} ≤ 4",
      "10-line Universal Mixed-Radix & Aut(T_{(B_k)}) 4-AP Theorem: k_cont^{mixed-radix}([0,1)) = 4 exactly",
      "Doubly-infinite ω* + ω lag-2 refutation (N_crit = 51, 6,905 DRAT lines) & tail-escape no-go",
      "4-line purely balanced (2+2) Twin-Ho deadlock: (-16, -5, 6, 17) vs (15, 5, -5, -15)",
    ],
    leanModules: ["Continuous", "MixedRadix", "Phase2Discoveries"],
  },
];

export const FIVE_WAY_UNIFICATION = [
  {
    source: "Multi-Scale SAT (c = 4.00)",
    corridor: "Corridor IV",
    manifestation: "Spatial quartile arrival code locks onto (1, 0, 3, 2) / (2, 1, 0, 3) macro-wave with parity-soliton seams.",
  },
  {
    source: "Ambient-D^(∞) CEGAR Survivors",
    corridor: "Corridor I",
    manifestation: "First ambient-consistent prefixes (open3 = 0) spontaneously crystallize the exact same (1, 0, 3, 2) quartile rhythm.",
  },
  {
    source: "Superlinear Twin Rays",
    corridor: "Corridor IV",
    manifestation: "1.5 r log₂(r+2) Twin-Ray survivor prefix [1, 0, 6, 7, 4, 5, 2, 3, ...] opens with the exact pairwise-flipped (1, 0, 3, 2) motif.",
  },
  {
    source: "Continuous h(x) = x ⊕ ⅓",
    corridor: "Corridor VI",
    manifestation: "Base-4 digit permutation (1, 0, 3, 2) at every dyadic scale achieves zero monotone 5-APs on [0, 1) and on ℝ via (4, 2) shells.",
  },
  {
    source: "Unique m = 4 Torus Partition",
    corridor: "Corridor III",
    manifestation: "The unique equal-measure 4-slice ordering of 𝕋 avoiding monotone 4-APs (below the m₀^{single}(𝕋) = 5 wall) is (1, 0, 3, 2)!",
  },
] as const;

// ---------------------------------------------------------------------------
// 4. Verified 14-Module (+ Root) Lean 4.35.0 Library (Explorer 04)
// ---------------------------------------------------------------------------

export type Lean195Category =
  | "spec"
  | "core"
  | "digraph"
  | "bridges"
  | "barriers"
  | "continuous"
  | "barrel";

export type Lean195ModuleNode = {
  id: string;
  file: string;
  githubPath: string;
  category: Lean195Category;
  lines: number;
  pubTheorems: number;
  totalTheorems: number;
  imports: string[];
  role: string;
  highlights: string[];
};

/** Exact verified LOC & theorem counts across all 14 submodules + root Erdos195.lean (15 files). */
export const LEAN_195_MODULES: Lean195ModuleNode[] = [
  {
    id: "Statement",
    file: "Statement.lean",
    githubPath: "Erdos195/Statement.lean",
    category: "spec",
    lines: 113,
    pubTheorems: 2,
    totalTheorems: 2,
    imports: [],
    role: "Verbatim DeepMind FormalConjectures/ErdosProblems/195.lean definitions (List.IsAPOfLengthWith, HasMonotoneAP, Erdos195Set, Erdos195Answer) with rfl equivalence.",
    highlights: ["List.IsAPOfLengthWith", "HasMonotoneAP", "Erdos195Answer", "erdos195Answer_rfl"],
  },
  {
    id: "Basic",
    file: "Basic.lean",
    githubPath: "Erdos195/Basic.lean",
    category: "core",
    lines: 701,
    pubTheorems: 29,
    totalTheorems: 29,
    imports: ["Statement"],
    role: "Index/rank equivalences, affine & scaling symmetries, Nat.nth compression, coset invariance, elementary k ≥ 3 (unavoidable_three), Márquez Clean/Ahead/NoCross necessity, Martini rankGrowth.",
    highlights: ["unavoidable_three", "rankGrowth", "Clean", "NoCross"],
  },
  {
    id: "UpperBound",
    file: "UpperBound.lean",
    githubPath: "Erdos195/UpperBound.lean",
    category: "core",
    lines: 1107,
    pubTheorems: 47,
    totalTheorems: 49,
    imports: ["Basic"],
    role: "Full formalization of Adenwalla's (2022) 5-AP-free bijection of ℤ matching DeepMind's leq_4_bound and leq_5_bound, bracketing Erdős #195 to k ∈ {3, 4}.",
    highlights: ["erdos_195_leq_4_bound", "erdos_195_leq_5_bound", "erdos_195_three_or_four"],
  },
  {
    id: "TwoRay",
    file: "TwoRay.lean",
    githubPath: "Erdos195/TwoRay.lean",
    category: "core",
    lines: 551,
    pubTheorems: 25,
    totalTheorems: 25,
    imports: ["Basic", "UpperBound"],
    role: "Full iff Márquez equivalence (erdos195Answer_three_iff_noCross), Twin-Ray sufficiency (twinRay_sufficiency), and Inverse-Coordinate Gap-Collapse (gap_collapse_rankGrowth).",
    highlights: ["erdos195Answer_three_iff_noCross", "twinRay_sufficiency", "gap_collapse_rankGrowth"],
  },
  {
    id: "ForcedDigraph",
    file: "ForcedDigraph.lean",
    githubPath: "Erdos195/ForcedDigraph.lean",
    category: "digraph",
    lines: 254,
    pubTheorems: 16,
    totalTheorems: 16,
    imports: ["Basic"],
    role: "Closed-3-AP Prefix Law, Forced-Precedence Digraph D(P_n), strict acyclicity (forced_digraph_acyclic), 6-term Pincer 2-Cycle obstruction, Source-Peeling, and finite ancestorCone rank bound.",
    highlights: ["forced_digraph_acyclic", "pincer_two_cycle_obstruction", "source_peeling_law", "ancestor_cone_rank_bound"],
  },
  {
    id: "LanglandsBridges",
    file: "LanglandsBridges.lean",
    githubPath: "Erdos195/LanglandsBridges.lean",
    category: "bridges",
    lines: 1044,
    pubTheorems: 34,
    totalTheorems: 37,
    imports: ["Basic", "UpperBound"],
    role: "Coset-Bias Contraction & 3-way equidistribution/blowup dichotomy, Mirsky 2D poset 4-AP-free layers, 2-adic zig-zag & 3-adic selective kill, scale-invariant 3x ≺ 2x rigidity.",
    highlights: ["three_adic_ball_convex_no_4AP", "coset_bias_contraction", "mirsky_layer_no_4AP"],
  },
  {
    id: "Obstructions",
    file: "Obstructions.lean",
    githubPath: "Erdos195/Obstructions.lean",
    category: "barriers",
    lines: 1341,
    pubTheorems: 19,
    totalTheorems: 24,
    imports: ["Basic", "ForcedDigraph"],
    role: "Sikora Stone-space translation-invariant measure no-go, Rosales Thms 1 & 3, 3-AP-free parity separation, self-contained Van der Waerden + finite monotone-cover obstruction, Automatic Pumping Bound.",
    highlights: ["no_translation_invariant_measure", "SyncDFA2", "automatic_pumping_bound"],
  },
  {
    id: "Phase2Discoveries",
    file: "Phase2Discoveries.lean",
    githubPath: "Erdos195/Phase2Discoveries.lean",
    category: "digraph",
    lines: 877,
    pubTheorems: 16,
    totalTheorems: 17,
    imports: ["Basic", "ForcedDigraph", "LanglandsBridges"],
    role: "Edge-witness bijection, Convex-Hull Cycle Localization, inductive ForcedClosure (D^(∞)), non-ω 2-adic Twin Rays, 4-stream & balanced (2+2) Ho deadlocks, zero-loss Fourier–Coset Contraction.",
    highlights: ["convex_hull_cycle_localization", "ForcedClosure", "ho_four_stream_deadlock", "ho_twin_ray_pure_22_deadlock"],
  },
  {
    id: "BoundedRatioAndBase3",
    file: "BoundedRatioAndBase3.lean",
    githubPath: "Erdos195/BoundedRatioAndBase3.lean",
    category: "barriers",
    lines: 444,
    pubTheorems: 8,
    totalTheorems: 8,
    imports: ["Basic", "LanglandsBridges", "Obstructions"],
    role: "Rational K-elimination, 6-element zero-SAT proofs for C < 5/3 (ℤ) & C < 2 (ℕ), 2-scale non-automaticity, Base-3 Cantor Trap, and Universal Base-3 Coset-Barrier No-Go.",
    highlights: ["base3_cantor_trap", "universal_base3_coset_barrier_nogo", "two_scale_non_automatic"],
  },
  {
    id: "Joint23AndSharpRatio",
    file: "Joint23AndSharpRatio.lean",
    githubPath: "Erdos195/Joint23AndSharpRatio.lean",
    category: "barriers",
    lines: 244,
    pubTheorems: 6,
    totalTheorems: 6,
    imports: ["Basic", "ForcedDigraph", "LanglandsBridges", "BoundedRatioAndBase3"],
    role: "Zero-branching 7-line refutation of BoundedRatio f C K for ALL C < 15/7 on ℤ, Joint (2,3)-scale rigidity (x ≺ −4x), 2/3-contraction, and Θ(R^{log₂ 3}) halo reach.",
    highlights: ["bounded_ratio_lt_fifteen_sevenths_impossible", "joint23_x_lt_neg4x"],
  },
  {
    id: "FlagBarriersAndTwinNoGo",
    file: "FlagBarriersAndTwinNoGo.lean",
    githubPath: "Erdos195/FlagBarriersAndTwinNoGo.lean",
    category: "barriers",
    lines: 381,
    pubTheorems: 11,
    totalTheorems: 12,
    imports: ["Basic", "TwoRay", "LanglandsBridges"],
    role: "Single-Cut 2-Adic Escape Barrier (precEscape R, exact ceiling 2.0), Outward Sign-Pincer 6-AP (≤ 3/2), Finitary Szemerédi Atom-Annihilation, and 5-line 3-Band Twin-Ray Obstruction.",
    highlights: ["precEscape", "outward_sign_pincer_density", "szemeredi_atom_annihilation", "three_band_twin_ray_nogo"],
  },
  {
    id: "Continuous",
    file: "Continuous.lean",
    githubPath: "Erdos195/Continuous.lean",
    category: "continuous",
    lines: 4394,
    pubTheorems: 97,
    totalTheorems: 117,
    imports: [],
    role: "Alternating-bit-flip involution h(x) = x ⊕ ⅓, measure preservation, zero monotone 5-APs, Sharp Half-Length Wall, symmetric R=4 shells (≤ 5), and Staggered (R=4, s=2) Polarity Shells proving k_cont^{a.e.} ≤ 4!",
    highlights: ["bitFlip_measurePreserving", "continuous_bitflip_five_ap_free", "sharp_half_length_wall", "continuous_staggered_shells_five_ap_free"],
  },
  {
    id: "MixedRadix",
    file: "MixedRadix.lean",
    githubPath: "Erdos195/MixedRadix.lean",
    category: "continuous",
    lines: 1178,
    pubTheorems: 7,
    totalTheorems: 34,
    imports: ["Continuous"],
    role: "Universal Mixed-Radix Digit-Permutation 4-AP Theorem (positive-measure witness), establishing k_cont^{mixed-radix}([0, 1)) = 4 exactly.",
    highlights: ["mixedRadixMap", "universal_mixedRadix_four_ap_pos_measure", "universal_mixedRadix_four_ap"],
  },
  {
    id: "WaveTheorems",
    file: "WaveTheorems.lean",
    githubPath: "Erdos195/WaveTheorems.lean",
    category: "bridges",
    lines: 1604,
    pubTheorems: 34,
    totalTheorems: 40,
    imports: ["ForcedDigraph"],
    role: "Gabor Sideband-to-Local-Coset Lifting, Domain-Wall Collision Dichotomy, 2-Adic Reverse-Monotonicity, ForcedInf, Sharp Aspect-Ratio ρ* = 2 Continuous 3-AP Theorem, and Connected-Torus 2-Slice Crossover.",
    highlights: ["ForcedInf", "gabor_sideband_lifting", "sharp_aspect_ratio_rho2", "connected_torus_crossover"],
  },
  {
    id: "Erdos195",
    file: "Erdos195.lean",
    githubPath: "Erdos195.lean",
    category: "barrel",
    lines: 76,
    pubTheorems: 0,
    totalTheorems: 0,
    imports: [
      "Statement",
      "Basic",
      "UpperBound",
      "TwoRay",
      "ForcedDigraph",
      "LanglandsBridges",
      "Obstructions",
      "Phase2Discoveries",
      "BoundedRatioAndBase3",
      "Joint23AndSharpRatio",
      "FlagBarriersAndTwinNoGo",
      "Continuous",
      "MixedRadix",
      "WaveTheorems",
    ],
    role: "Root umbrella library module re-exporting all 14 verified Lean 4.35.0 submodules (`2,874` Lake build jobs, 0 errors, 0 warnings, strictly standard axioms).",
    highlights: ["public import Erdos195.Continuous", "public import Erdos195.MixedRadix", "public import Erdos195.WaveTheorems"],
  },
];

export const LEAN_195_TOTALS = {
  submodules: 14,
  files: 15,
  lines: 14309,
  pubTheorems: 351,
  totalTheorems: 416,
  publicDeclsAudited: 451,
  lakeJobs: 2874,
} as const;

/** Exact verified metadata from `195/lab/flag_sdp/exact_rational_cert.json`. */
export const EXACT_RATIONAL_FLAG_CERT = {
  boundFloat: 3.4708023375885344,
  boundDisplay: "3.4708023376",
  martiniV1: 3.4515,
  martiniLean: 3.6563,
  martiniLp: 3.7386,
  singleCutBarrier: 2.0,
  rc2MaxsatBound: 2.96552,
  nBins: 473,
  nActiveRows: 40,
  familyCounts: {
    orig_123: 1,
    ap4_3term: 28,
    fork3_46914: 3,
    fork3_gen: 1,
    sign_pincer_6ap: 7,
  },
} as const;
