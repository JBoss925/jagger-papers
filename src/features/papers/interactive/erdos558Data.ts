/**
 * Verified mathematical datasets transcribed directly from `erdos-problems/558/data/`
 * and `erdos-problems/558/Erdos558/*.lean` (Lean 4.35.0 + Mathlib, 0 sorry, 0 native_decide).
 */

export const REPO_BASE_URL = "https://github.com/JBoss925/erdos-problems";

export const RAMSEY_COLOR_PALETTE = [
  { name: "Color 0", hex: "#e86a58", soft: "rgba(232, 106, 88, 0.22)" },
  { name: "Color 1", hex: "#38b2ac", soft: "rgba(56, 178, 172, 0.22)" },
  { name: "Color 2", hex: "#e6b44c", soft: "rgba(230, 180, 76, 0.24)" },
  { name: "Color 3", hex: "#9f7aea", soft: "rgba(159, 122, 234, 0.24)" },
  { name: "Color 4", hex: "#63b3ed", soft: "rgba(99, 179, 237, 0.24)" },
] as const;

export type ColoringDataset = {
  id: string;
  shortLabel: string;
  title: string;
  proves: string;
  exactStatus: string;
  leanTheorem: string;
  sourceFile: string;
  n: number;
  k: number;
  s: number;
  t: number;
  maxCodegree: number;
  edgeCounts: number[];
  vertexLabels?: string[];
  defaultPair: [number, number];
  matrix: number[][];
};

export const COLORING_DATASETS: ColoringDataset[] = [
  {
    id: "k5-c4",
    shortLabel: "K_5 · R_2(C_4)",
    title: "$C_5$ Self-Complementary 2-Coloring of $K_5$",
    proves: "R_2(C_4) ≥ 6",
    exactStatus: "Exact: R_2(C_4) = 6 (paired with ex(6, C_4) ≤ 7)",
    leanTheorem: "hasAvoidingColoring_2_2_2_5",
    sourceFile: "data/cert_R2_C4_K5.json",
    n: 5,
    k: 2,
    s: 2,
    t: 2,
    maxCodegree: 1,
    edgeCounts: [5, 5],
    defaultPair: [0, 2],
    matrix: [
      [0, 0, 1, 1, 0],
      [0, 0, 0, 1, 1],
      [1, 0, 0, 0, 1],
      [1, 1, 0, 0, 0],
      [0, 1, 1, 0, 0],
    ],
  },
  {
    id: "k9-k23",
    shortLabel: "K_9 · R_2(K_{2,3})",
    title: "Rook's Graph $K_3 \\square K_3$ (Paley(9)) on $K_9$",
    proves: "R_2(K_{2,3}) ≥ 10",
    exactStatus: "Exact: R_2(K_{2,3}) = 10 (paired with ex(10, K_{2,3}) ≤ 22)",
    leanTheorem: "hasAvoidingColoring_2_2_3_9",
    sourceFile: "data/cert_R2_K23_K9.json",
    n: 9,
    k: 2,
    s: 2,
    t: 3,
    maxCodegree: 2,
    edgeCounts: [18, 18],
    vertexLabels: ["00", "01", "02", "10", "11", "12", "20", "21", "22"],
    defaultPair: [0, 4],
    matrix: [
      [0, 0, 0, 0, 1, 1, 0, 1, 1],
      [0, 0, 0, 1, 0, 1, 1, 0, 1],
      [0, 0, 0, 1, 1, 0, 1, 1, 0],
      [0, 1, 1, 0, 0, 0, 0, 1, 1],
      [1, 0, 1, 0, 0, 0, 1, 0, 1],
      [1, 1, 0, 0, 0, 0, 1, 1, 0],
      [0, 1, 1, 0, 1, 1, 0, 0, 0],
      [1, 0, 1, 1, 0, 1, 0, 0, 0],
      [1, 1, 0, 1, 1, 0, 0, 0, 0],
    ],
  },
  {
    id: "k10-c4",
    shortLabel: "K_{10} · R_3(C_4)",
    title: "Lazebnik–Woldar $\\mathbb{F}_3^2 \\cup \\{\\infty\\}$ 3-Coloring of $K_{10}$",
    proves: "R_3(C_4) ≥ 11",
    exactStatus: "Exact: R_3(C_4) = 11 (paired with ex(11, C_4) ≤ 18)",
    leanTheorem: "hasAvoidingColoring_c4_3",
    sourceFile: "data/cert_R3_C4_K10.json",
    n: 10,
    k: 3,
    s: 2,
    t: 2,
    maxCodegree: 1,
    edgeCounts: [15, 15, 15],
    vertexLabels: ["00", "01", "02", "10", "11", "12", "20", "21", "22", "∞"],
    defaultPair: [0, 3],
    matrix: [
      [0, 1, 2, 0, 1, 2, 0, 1, 2, 0],
      [1, 0, 0, 1, 2, 0, 1, 2, 0, 0],
      [2, 0, 0, 2, 0, 1, 2, 0, 1, 0],
      [0, 1, 2, 0, 2, 0, 2, 0, 1, 1],
      [1, 2, 0, 2, 0, 1, 0, 1, 2, 1],
      [2, 0, 1, 0, 1, 0, 1, 2, 0, 1],
      [0, 1, 2, 2, 0, 1, 0, 2, 0, 2],
      [1, 2, 0, 0, 1, 2, 2, 0, 1, 2],
      [2, 0, 1, 1, 2, 0, 0, 1, 0, 2],
      [0, 0, 0, 1, 1, 1, 2, 2, 2, 0],
    ],
  },
  {
    id: "k19-k23",
    shortLabel: "K_{19} · R_3(K_{2,3})",
    title: "$\\mathbb{Z}_{19}$ Cubic-Residue 3-Coloring of $K_{19}$ (Wave 6b)",
    proves: "R_3(K_{2,3}) ≥ 20",
    exactStatus: "Lean-certified [20, 22]; exact = 20 via Kawane (Dec 2026)",
    leanTheorem: "hasAvoidingColoring_3_2_3_19",
    sourceFile: "data/cert_R3_K23_K19.json",
    n: 19,
    k: 3,
    s: 2,
    t: 3,
    maxCodegree: 2,
    edgeCounts: [57, 57, 57],
    defaultPair: [0, 1],
    matrix: [
      [0, 0, 1, 1, 2, 1, 2, 0, 0, 2, 2, 0, 0, 2, 1, 2, 1, 1, 0],
      [0, 0, 0, 1, 1, 2, 1, 2, 0, 0, 2, 2, 0, 0, 2, 1, 2, 1, 1],
      [1, 0, 0, 0, 1, 1, 2, 1, 2, 0, 0, 2, 2, 0, 0, 2, 1, 2, 1],
      [1, 1, 0, 0, 0, 1, 1, 2, 1, 2, 0, 0, 2, 2, 0, 0, 2, 1, 2],
      [2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 2, 0, 0, 2, 2, 0, 0, 2, 1],
      [1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 2, 0, 0, 2, 2, 0, 0, 2],
      [2, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 2, 0, 0, 2, 2, 0, 0],
      [0, 2, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 2, 0, 0, 2, 2, 0],
      [0, 0, 2, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 2, 0, 0, 2, 2],
      [2, 0, 0, 2, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 2, 0, 0, 2],
      [2, 2, 0, 0, 2, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 2, 0, 0],
      [0, 2, 2, 0, 0, 2, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 2, 0],
      [0, 0, 2, 2, 0, 0, 2, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1, 2],
      [2, 0, 0, 2, 2, 0, 0, 2, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2, 1],
      [1, 2, 0, 0, 2, 2, 0, 0, 2, 1, 2, 1, 1, 0, 0, 0, 1, 1, 2],
      [2, 1, 2, 0, 0, 2, 2, 0, 0, 2, 1, 2, 1, 1, 0, 0, 0, 1, 1],
      [1, 2, 1, 2, 0, 0, 2, 2, 0, 0, 2, 1, 2, 1, 1, 0, 0, 0, 1],
      [1, 1, 2, 1, 2, 0, 0, 2, 2, 0, 0, 2, 1, 2, 1, 1, 0, 0, 0],
      [0, 1, 1, 2, 1, 2, 0, 0, 2, 2, 0, 0, 2, 1, 2, 1, 1, 0, 0],
    ],
  },
];

export type FrontierIntervalRecord = {
  id: string;
  label: string;
  k: number;
  s: number;
  t: number;
  lower: number;
  upper: number;
  kstUpper: number;
  priorLower?: number;
  priorLabel?: string;
  isNewRecord: boolean;
  exactExternal?: string;
  lowerMethod: string;
  spectralDetail: string;
  leanTheorem: string;
};

export const FRONTIER_INTERVALS: FrontierIntervalRecord[] = [
  {
    id: "r3-k23",
    label: "R_3(K_{2,3})",
    k: 3,
    s: 2,
    t: 3,
    lower: 20,
    upper: 22,
    kstUpper: 23,
    isNewRecord: false,
    exactExternal: "Exact = 20 via Kawane (Dec 2026 SAT/LP)",
    lowerMethod: "Z_19 cubic-residue 3-coloring (Wave 6b)",
    spectralDetail: "n = 22, d = 7, λ = 2 → m = d - λ = 5 (not a square)",
    leanTheorem: "erdos558_3_2_3_bounds",
  },
  {
    id: "r3-k24",
    label: "R_3(K_{2,4})",
    k: 3,
    s: 2,
    t: 4,
    lower: 28,
    upper: 31,
    kstUpper: 32,
    isNewRecord: false,
    lowerMethod: "Lazebnik–Mubayi (F_9 × F_3, p = 3)",
    spectralDetail: "n = 31, d = 10, λ = 3 → m = 7 (not a square)",
    leanTheorem: "erdos558_3_2_4_bounds",
  },
  {
    id: "r4-k23",
    label: "R_4(K_{2,3})",
    k: 4,
    s: 2,
    t: 3,
    lower: 33,
    upper: 37,
    kstUpper: 38,
    isNewRecord: false,
    lowerMethod: "Lazebnik–Mubayi (F_8 × F_4, p = 2)",
    spectralDetail: "n = 37, d = 9, λ = 2 → m = 7 (not a square)",
    leanTheorem: "erdos558_4_2_3_bounds",
  },
  {
    id: "r3-k25",
    label: "R_3(K_{2,5})",
    k: 3,
    s: 2,
    t: 5,
    lower: 37,
    upper: 40,
    kstUpper: 41,
    priorLower: 32,
    priorLabel: "Z_31 cubic-residue baseline (32); no DS1.18 lower",
    isNewRecord: true,
    lowerMethod: "NEW 12 × 12 Symmetric GH(Z_3, 4) → K_36",
    spectralDetail: "n = 40, d = 13, λ = 4 → m = 9 = 3², but 3 ∤ 13",
    leanTheorem: "erdos558_3_2_5_bounds",
  },
  {
    id: "r4-k24",
    label: "R_4(K_{2,4})",
    k: 4,
    s: 2,
    t: 4,
    lower: 49,
    upper: 53,
    kstUpper: 54,
    priorLabel: "No quadratic DS1.18 lower bound (gcd(4, 3) = 1)",
    isNewRecord: true,
    lowerMethod: "NEW 12 × 12 Symmetric GH(Z_2 × Z_2, 3) → K_48",
    spectralDetail: "n = 53, d = 13, λ = 3 → m = 10 (not a square)",
    leanTheorem: "erdos558_4_2_4_bounds",
  },
  {
    id: "r5-k23",
    label: "R_5(K_{2,3})",
    k: 5,
    s: 2,
    t: 3,
    lower: 51,
    upper: 56,
    kstUpper: 57,
    priorLabel: "No quadratic DS1.18 lower bound (gcd(5, 2) = 1)",
    isNewRecord: true,
    lowerMethod: "NEW 10 × 10 Symmetric GH(Z_5, 2) → K_50",
    spectralDetail: "n = 56, d = 11, λ = 2 → m = 9 = 3², but 3 ∤ 11",
    leanTheorem: "erdos558_5_2_3_bounds",
  },
  {
    id: "r4-k25",
    label: "R_4(K_{2,5})",
    k: 4,
    s: 2,
    t: 5,
    lower: 65,
    upper: 69,
    kstUpper: 70,
    isNewRecord: false,
    lowerMethod: "Lazebnik–Mubayi (F_{16} × F_4, p = 2)",
    spectralDetail: "n = 69, d = 17, λ = 4 → m = 13 (not a square)",
    leanTheorem: "erdos558_4_2_5_bounds",
  },
];

export type SymmetricGHDataset = {
  id: string;
  shortLabel: string;
  title: string;
  groupName: string;
  groupOp: "mod" | "xor";
  elementLabels: string[];
  m: number;
  k: number;
  L: number;
  ramseyTarget: string;
  provesBound: string;
  fullInterval: string;
  edgesPerColor: number;
  leanTheorem: string;
  dataFile: string;
  matrix: number[][];
};

export const SYMMETRIC_GH_DATASETS: SymmetricGHDataset[] = [
  {
    id: "gh-z3-4",
    shortLabel: "GH(Z_3, 4) · 12×12",
    title: "12 × 12 Symmetric GH(Z_3, 4) → K_36",
    groupName: "Z_3 (mod 3)",
    groupOp: "mod",
    elementLabels: ["0", "1", "2"],
    m: 12,
    k: 3,
    L: 4,
    ramseyTarget: "R_3(K_{2,5})",
    provesBound: "R_3(K_{2,5}) ≥ 37",
    fullInterval: "[37, 40] (gap 3)",
    edgesPerColor: 210,
    leanTheorem: "hasAvoidingColoring_3_2_5_36",
    dataFile: "data/GH_3_4_order12.txt",
    matrix: [
      [0, 1, 0, 2, 1, 0, 1, 1, 2, 0, 1, 2],
      [1, 2, 2, 1, 2, 0, 1, 0, 2, 1, 0, 2],
      [0, 2, 1, 2, 1, 1, 1, 0, 1, 2, 0, 0],
      [2, 1, 2, 2, 2, 1, 1, 2, 2, 2, 2, 1],
      [1, 2, 1, 2, 0, 2, 0, 1, 2, 2, 2, 2],
      [0, 0, 1, 1, 2, 2, 1, 2, 0, 2, 1, 2],
      [1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1],
      [1, 0, 0, 2, 1, 2, 1, 0, 0, 1, 2, 1],
      [2, 2, 1, 2, 2, 0, 0, 0, 0, 0, 1, 1],
      [0, 1, 2, 2, 2, 2, 0, 1, 0, 1, 0, 0],
      [1, 0, 0, 2, 2, 1, 0, 2, 1, 0, 0, 2],
      [2, 2, 0, 1, 2, 2, 1, 1, 1, 0, 2, 0],
    ],
  },
  {
    id: "gh-z2x2-3",
    shortLabel: "GH(Z_2×Z_2, 3) · 12×12",
    title: "12 × 12 Symmetric GH(Z_2 × Z_2, 3) → K_48",
    groupName: "Z_2 × Z_2 (bitwise XOR)",
    groupOp: "xor",
    elementLabels: ["00", "01", "10", "11"],
    m: 12,
    k: 4,
    L: 3,
    ramseyTarget: "R_4(K_{2,4})",
    provesBound: "R_4(K_{2,4}) ≥ 49",
    fullInterval: "[49, 53] (gap 4)",
    edgesPerColor: 282,
    leanTheorem: "hasAvoidingColoring_4_2_4_48",
    dataFile: "data/FOUND_R4_K24_K48_GH_Z2xZ2_matrix.txt",
    matrix: [
      [3, 0, 0, 3, 0, 0, 0, 3, 2, 0, 1, 3],
      [0, 1, 3, 0, 2, 2, 0, 1, 3, 0, 1, 2],
      [0, 3, 0, 2, 3, 2, 1, 2, 0, 2, 1, 3],
      [3, 0, 2, 0, 0, 2, 3, 2, 1, 2, 0, 2],
      [0, 2, 3, 0, 0, 0, 1, 3, 0, 1, 0, 1],
      [0, 2, 2, 2, 0, 1, 2, 0, 2, 3, 1, 2],
      [0, 0, 1, 3, 1, 2, 2, 0, 0, 0, 0, 0],
      [3, 1, 2, 2, 3, 0, 0, 1, 0, 3, 0, 0],
      [2, 3, 0, 1, 0, 2, 0, 0, 3, 3, 0, 1],
      [0, 0, 2, 2, 1, 3, 0, 3, 3, 2, 2, 1],
      [1, 1, 1, 0, 0, 1, 0, 0, 0, 2, 2, 3],
      [3, 2, 3, 2, 1, 2, 0, 0, 1, 1, 3, 3],
    ],
  },
  {
    id: "gh-z5-2",
    shortLabel: "GH(Z_5, 2) · 10×10",
    title: "10 × 10 Symmetric GH(Z_5, 2) → K_50",
    groupName: "Z_5 (mod 5)",
    groupOp: "mod",
    elementLabels: ["0", "1", "2", "3", "4"],
    m: 10,
    k: 5,
    L: 2,
    ramseyTarget: "R_5(K_{2,3})",
    provesBound: "R_5(K_{2,3}) ≥ 51",
    fullInterval: "[51, 56] (gap 5)",
    edgesPerColor: 245,
    leanTheorem: "hasAvoidingColoring_5_2_3_50",
    dataFile: "data/FOUND_R5_K23_K50_GH_Z5_matrix.txt",
    matrix: [
      [4, 1, 1, 1, 1, 3, 0, 2, 4, 3],
      [1, 2, 1, 1, 4, 1, 2, 1, 3, 4],
      [1, 1, 4, 2, 3, 1, 4, 2, 0, 2],
      [1, 1, 2, 4, 0, 0, 0, 3, 3, 1],
      [1, 4, 3, 0, 2, 2, 0, 2, 2, 4],
      [3, 1, 1, 0, 2, 1, 3, 3, 1, 0],
      [0, 2, 4, 0, 0, 3, 2, 2, 1, 1],
      [2, 1, 2, 3, 2, 3, 2, 1, 2, 2],
      [4, 3, 0, 3, 2, 1, 1, 2, 3, 1],
      [3, 4, 2, 1, 4, 0, 1, 2, 1, 2],
    ],
  },
];

export function ghGroupSub(
  a: number,
  b: number,
  k: number,
  op: "mod" | "xor",
): number {
  if (op === "xor") return a ^ b;
  return (a + k - b) % k;
}

export type LeanModuleNode = {
  id: string;
  file: string;
  githubPath: string;
  layer: number;
  lines: number;
  pubTheorems: number;
  totalTheorems: number;
  imports: string[];
  category: "foundation" | "exact" | "upper" | "lower" | "frontier" | "summary";
  role: string;
  highlights: string[];
};

export const LEAN_MODULES: LeanModuleNode[] = [
  {
    id: "Statement",
    file: "Statement.lean",
    githubPath: "Erdos558/Statement.lean",
    layer: 0,
    lines: 98,
    pubTheorems: 2,
    totalTheorems: 2,
    imports: [],
    category: "foundation",
    role: "Verbatim DeepMind FormalConjectures/ErdosProblems/558.lean specification (`Erdos558Statement`, `IsBipartiteRamsey`, `RamseyProp`).",
    highlights: ["Erdos558Statement", "IsBipartiteRamsey", "RamseyProp"],
  },
  {
    id: "Basic",
    file: "Basic.lean",
    githubPath: "Erdos558/Basic.lean",
    layer: 1,
    lines: 510,
    pubTheorems: 36,
    totalTheorems: 36,
    imports: ["Statement"],
    category: "foundation",
    role: "Core Finset common-neighbor bridge (`copy_completeBipartiteGraph_iff`), equivalence transport, symmetry, monotonicity, and Turán decoupling.",
    highlights: [
      "copy_completeBipartiteGraph_iff",
      "hasAvoidingColoring_of_symm_fn",
      "ramseyProp_of_turan",
    ],
  },
  {
    id: "ExactFamilies",
    file: "ExactFamilies.lean",
    githubPath: "Erdos558/ExactFamilies.lean",
    layer: 2,
    lines: 88,
    pubTheorems: 6,
    totalTheorems: 6,
    imports: ["Basic"],
    category: "exact",
    role: "Exact closed forms for one color (`R_1(K_{s,t}) = s + t`) and single edge (`R_k(K_{1,1}) = 2`).",
    highlights: ["isBipartiteRamsey_one_color", "isBipartiteRamsey_one_one"],
  },
  {
    id: "BurrRoberts",
    file: "BurrRoberts.lean",
    githubPath: "Erdos558/BurrRoberts.lean",
    layer: 2,
    lines: 441,
    pubTheorems: 5,
    totalTheorems: 14,
    imports: ["Basic"],
    category: "exact",
    role: "Complete Burr–Roberts (1973) multicolor star theorem via handshaking parity, cyclic distance colorings, and canonical 1-factorizations of K_{2N}.",
    highlights: ["burrRoberts", "isBipartiteRamsey_star", "isBipartiteRamsey_star_right"],
  },
  {
    id: "UpperBounds",
    file: "UpperBounds.lean",
    githubPath: "Erdos558/UpperBounds.lean",
    layer: 2,
    lines: 703,
    pubTheorems: 13,
    totalTheorems: 16,
    imports: ["Basic"],
    category: "upper",
    role: "Pure-ℕ Kővári–Sós–Turán double counting, discrete Jensen convexity, Chung–Graham bound, Ramsey existence, and extremal regularity rigidity.",
    highlights: [
      "sum_choose_degree_le",
      "ramsey_le_kst_general",
      "exists_isBipartiteRamsey",
      "k2t_avoiding_extremal_regular",
    ],
  },
  {
    id: "LowerBoundsC4",
    file: "LowerBoundsC4.lean",
    githubPath: "Erdos558/LowerBoundsC4.lean",
    layer: 2,
    lines: 292,
    pubTheorems: 17,
    totalTheorems: 17,
    imports: ["Basic"],
    category: "lower",
    role: "Lazebnik–Woldar / Ling construction on `Option (F × F)` giving `R_q(C_4) ≥ q² + 2` for all prime powers plus Bertrand Θ(k²) lower bound.",
    highlights: [
      "c4Coloring",
      "hasAvoidingColoring_c4_prime_power",
      "ramsey_c4_lower_quadratic",
    ],
  },
  {
    id: "LowerBoundsK33",
    file: "LowerBoundsK33.lean",
    githubPath: "Erdos558/LowerBoundsK33.lean",
    layer: 2,
    lines: 863,
    pubTheorems: 62,
    totalTheorems: 62,
    imports: ["Basic"],
    category: "lower",
    role: "Self-contained quadratic extension `QuadExt` and Alon–Rónyai–Szabó projective norm graphs proving `R_k(K_{3,3}) = Θ(k³)` and `R_3(K_{3,3}) ≥ 19`.",
    highlights: [
      "QuadExt",
      "normGraph_not_contains_K33",
      "hasAvoidingColoring_k33_cubic",
      "ramsey_3_K33_ge_19",
    ],
  },
  {
    id: "SmallValues",
    file: "SmallValues.lean",
    githubPath: "Erdos558/SmallValues.lean",
    layer: 2,
    lines: 1264,
    pubTheorems: 15,
    totalTheorems: 33,
    imports: ["Basic"],
    category: "exact",
    role: "Exact Turán decoupling proofs for `R_2(C_4) = 6`, `R_3(C_4) = 11`, and `R_2(K_{2,3}) = 10`, plus Z_19 and Z_31 cubic-residue certificates.",
    highlights: [
      "isBipartiteRamsey_2_2_2",
      "isBipartiteRamsey_3_2_2",
      "isBipartiteRamsey_2_2_3",
      "hasAvoidingColoring_3_2_3_19",
    ],
  },
  {
    id: "Frontier",
    file: "Frontier.lean",
    githubPath: "Erdos558/Frontier.lean",
    layer: 2,
    lines: 390,
    pubTheorems: 23,
    totalTheorems: 23,
    imports: ["Basic"],
    category: "frontier",
    role: "Symmetric Generalized Hadamard lemma (`hasAvoidingColoring_of_symmGH`) and kernel `decide` certificates for `R_3(K_{2,5}) ≥ 37`, `R_4(K_{2,4}) ≥ 49`, `R_5(K_{2,3}) ≥ 51`.",
    highlights: [
      "hasAvoidingColoring_of_symmGH",
      "ramsey_3_K25_ge_37",
      "ramsey_4_K24_ge_49",
      "ramsey_5_K23_ge_51",
    ],
  },
  {
    id: "SpectralUpperBounds",
    file: "SpectralUpperBounds.lean",
    githubPath: "Erdos558/SpectralUpperBounds.lean",
    layer: 3,
    lines: 444,
    pubTheorems: 11,
    totalTheorems: 11,
    imports: ["UpperBounds"],
    category: "upper",
    role: "Real-symmetric spectral trace obstruction on `B = A - (d/n)J`, proving `R_k(C_4) ≤ k² + k + 1` for all `k ≥ 2` and all 7 frontier upper bounds.",
    highlights: [
      "exists_sqrt_of_regular_uniform_codegree",
      "ramseyProp_k2t_spectral",
      "ramseyProp_c4_upper",
    ],
  },
  {
    id: "LowerBoundsK2t",
    file: "LowerBoundsK2t.lean",
    githubPath: "Erdos558/LowerBoundsK2t.lean",
    layer: 3,
    lines: 1267,
    pubTheorems: 24,
    totalTheorems: 28,
    imports: ["Basic", "LowerBoundsC4"],
    category: "lower",
    role: "Lazebnik–Mubayi same-prime constructions (`R_3(K_{2,4}) ≥ 28`, `R_4(K_{2,3}) ≥ 33`, `R_4(K_{2,5}) ≥ 65`) plus Füredi-type quotient achieving exact leading constant `t - 1` for all `t ≥ 2`.",
    highlights: [
      "hasAvoidingColoring_lazebnik_mubayi",
      "exists_hasAvoidingColoring_k2t_leading_const",
      "exists_hasAvoidingColoring_k2t_quadratic",
    ],
  },
  {
    id: "Summary",
    file: "Summary.lean",
    githubPath: "Erdos558/Summary.lean",
    layer: 4,
    lines: 212,
    pubTheorems: 23,
    totalTheorems: 23,
    imports: [
      "Statement",
      "Basic",
      "ExactFamilies",
      "BurrRoberts",
      "UpperBounds",
      "SpectralUpperBounds",
      "LowerBoundsC4",
      "LowerBoundsK2t",
      "LowerBoundsK33",
      "SmallValues",
      "Frontier",
    ],
    category: "summary",
    role: "Master theorem catalog parameterized by any `R` satisfying DeepMind's exact `Erdos558Statement R` predicate.",
    highlights: [
      "exists_erdos558Statement",
      "erdos558_star_left",
      "erdos558_3_2_5_bounds",
      "erdos558_4_2_4_bounds",
      "erdos558_5_2_3_bounds",
    ],
  },
  {
    id: "Erdos558",
    file: "Erdos558.lean",
    githubPath: "Erdos558.lean",
    layer: 5,
    lines: 21,
    pubTheorems: 0,
    totalTheorems: 0,
    imports: ["Summary"],
    category: "summary",
    role: "Root library barrel exporting all 12 submodules under a clean zero-warning `lake build`.",
    highlights: ["Root barrel import"],
  },
];

export const LEAN_TOTALS = {
  files: LEAN_MODULES.length,
  lines: LEAN_MODULES.reduce((acc, m) => acc + m.lines, 0),
  pubTheorems: LEAN_MODULES.reduce((acc, m) => acc + m.pubTheorems, 0),
  totalTheorems: LEAN_MODULES.reduce((acc, m) => acc + m.totalTheorems, 0),
};
