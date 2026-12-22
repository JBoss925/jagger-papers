import type { PaperDocument } from "@jagger-ui/types/content";
import erdos558Preview from "../../assets/erdos-558-preview.svg";

export const erdos558Paper: PaperDocument = {
  slug: "erdos-558",
  title:
    "Erdős Problem #558 in Lean 4: Multicolor Bipartite Ramsey Numbers and Symmetric Generalized Hadamard Records",
  subtitle:
    "A zero-sorry Lean 4 formalization of DeepMind's Erdős #558 specification, unified spectral trace obstructions, tight algebraic asymptotics, and three new coprime-regime Symmetric Generalized Hadamard frontier records.",
  authors: ["Jagger Brulato"],
  date: "2026",
  abstract:
    "Erdős Problem #558 asks for the multicolor bipartite Ramsey number $R_k(K_{s,t})$: the smallest integer $m$ such that every $k$-coloring of the edges of the complete graph $K_m$ contains a monochromatic copy of the complete bipartite graph $K_{s,t}$. Determining $R_k(K_{s,t})$ in full generality remains an open problem tied to the Zarankiewicz problem $\\operatorname{ex}(n, K_{s,t})$ and conference-graph existence already at $R_2(K_{2,17})$. Rather than hiding behind a vacuous `Nat.find` existence stub, we present a complete, zero-`sorry`, zero-`native_decide` Lean 4.35.0 and Mathlib formalization (`13` modules, `6,593` lines, `271` theorems and lemmas, strictly standard axioms `[propext, Classical.choice, Quot.sound]`) targeting Google DeepMind's verbatim `FormalConjectures/ErdosProblems/558.lean` specification. The library establishes exact infinite families—including the full Burr–Roberts (1973) multicolor star theorem—alongside exact Turán decoupling proofs for $R_2(C_4) = 6$, $R_3(C_4) = 11$, and $R_2(K_{2,3}) = 10$, a pure-$\\mathbb{N}$ Kővári–Sós–Turán / Chung–Graham bound, a unified real-symmetric spectral trace obstruction proving $R_k(C_4) \\le k^2 + k + 1$ for all $k \\ge 2$ and seven frontier upper bounds simultaneously, and sharp algebraic lower bounds across $C_4$, $K_{2,t}$ (achieving the exact leading constant $t - 1$ for every $t \\ge 2$), and $K_{3,3}$ ($\\Theta(k^3)$ via Alon–Rónyai–Szabó projective norm graphs). Finally, we introduce a general Symmetric Generalized Hadamard (GH) coloring lemma that breaks the same-prime-power restriction of Lazebnik–Mubayi (2002) and yields three new kernel-verified coprime-regime frontier records uncataloged in Radziszowski's Dynamic Survey (DS1.18): $R_3(K_{2,5}) \\in [37, 40]$, $R_4(K_{2,4}) \\in [49, 53]$, and $R_5(K_{2,3}) \\in [51, 56]$.",
  description:
    "A research paper and interactive laboratory covering our zero-sorry Lean 4 formalization of Erdős Problem #558, exact infinite families (Burr–Roberts), unified spectral trace obstructions, algebraic asymptotics for $C_4$, $K_{2,t}$, and $K_{3,3}$, and three newly discovered Symmetric Generalized Hadamard frontier records.",
  categories: ["Formal Verification", "Research Notes", "Systems"],
  tags: [
    "Lean 4",
    "Mathlib",
    "Ramsey Theory",
    "Erdős Problems",
    "Extremal Graph Theory",
    "Spectral Graph Theory",
    "Generalized Hadamard",
    "Formal Verification",
  ],
  repoUrl: "https://github.com/JBoss925/erdos-problems/tree/main/558",
  hasDocs: false,
  previewImage: erdos558Preview,
  previewAlt:
    "Overview of the Erdős Problem #558 Lean 4 formalization showing the Z_19 cubic-residue avoiding coloring of K_19, the 12x12 Symmetric GH(Z_3, 4) matrix for R_3(K_{2,5}) >= 37, and all seven tightly boxed spectral frontier intervals",
  previewCaption:
    "Summary plate of `JBoss925/erdos-problems/558`: the $\\mathbb{Z}_{19}$ cubic-residue witness ($R_3(K_{2,3}) \\ge 20$), our new $12 \\times 12$ Symmetric $\\mathrm{GH}(\\mathbb{Z}_3, 4)$ matrix ($R_3(K_{2,5}) \\ge 37$), and all seven spectral frontier intervals boxed within 2–5 vertices across 13 zero-`sorry` Lean 4.35.0 modules.",
  actionLinks: [
    {
      label: "Browse Lean 4 Proof Repository",
      href: "https://github.com/JBoss925/erdos-problems/tree/main/558",
      description:
        "Inspect all 13 Lean 4.35.0 modules, raw computational certificates, and the Python brute-force verifier",
    },
    {
      label: "DeepMind Formal Conjectures #558",
      href: "https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/558.lean",
      description:
        "Compare our verbatim `Erdos558Statement` specification directly against Google DeepMind's benchmark",
    },
    {
      label: "erdosproblems.com/558",
      href: "https://www.erdosproblems.com/558",
      description:
        "Canonical problem listing and historical references from Erdős (1981)",
    },
  ],
  audioSamples: [],
  sections: [
    {
      id: "party-coloring-puzzle",
      eyebrow: "I",
      title: "The Party Coloring Puzzle: From Intuition to Erdős Problem #558",
      blocks: [
        {
          kind: "paragraph",
          text: "Imagine $m$ guests standing in a room, and between every single pair of guests you stretch a colored string chosen from a palette of $k$ colors—say red, teal, and gold. This all-pairs network is the complete graph $K_m$. Now ask a deceptively simple question: how large must the room be before a neat, single-color pattern is mathematically unavoidable, no matter how cleverly an adversary assigns the colors?",
        },
        {
          kind: "paragraph",
          text: "In Erdős Problem #558, the forbidden pattern is a complete bipartite graph $K_{s,t}$: a team of $s$ guests on the left and a disjoint team of $t$ guests on the right such that every single left-to-right pair is linked by the exact same color. Small shapes immediately become familiar. A $K_{1,t}$ is a monochromatic star: one guest radiating $t$ same-colored spokes. A $K_{2,2}$ is a four-cycle $C_4$: two guests on the left who share two common neighbors on the right in the same color. In general, a $K_{2,t}$ appears in color $c$ if and only if some pair of guests $(u, v)$ shares at least $t$ common neighbors in color $c$.",
        },
        {
          kind: "flow",
          label: "Research and formalization pipeline",
          stages: [
            "DeepMind #558 Spec",
            "Exact Families",
            "KST & Spectral Bounds",
            "Algebraic Families",
            "Symmetric GH Records",
            "Lean 4 Kernel Audit",
          ],
          caption:
            "Every result starts from the exact `IsLeast` predicate of `FormalConjectures/ErdosProblems/558.lean` and ends in a zero-`sorry`, zero-`native_decide` Lean 4.35.0 build checked strictly against standard axioms.",
        },
        {
          kind: "equation",
          label: "Definition of the multicolor bipartite Ramsey number R_k(K_{s,t})",
          tex: "R_k(K_{s,t}) := \\min \\Bigl\\{ m \\in \\mathbb{N} \\;\\Big|\\; \\forall\\, c : E(K_m) \\to \\{1,\\dots,k\\},\\; \\exists\\, i,\\; K_{s,t} \\subseteq c^{-1}(i) \\Bigr\\}",
          caption:
            "Poseidon's coin has two sides: proving an upper bound $R_k(K_{s,t}) \\le n$ requires ruling out all $k^{\\binom{n}{2}}$ colorings of $K_n$, while proving a lower bound $R_k(K_{s,t}) \\ge n + 1$ requires exhibiting just one explicit $k$-coloring of $K_n$ with zero monochromatic copies of $K_{s,t}$.",
        },
        {
          kind: "paragraph",
          text: "Paul Erdős posed the problem of determining $R_k(K_{s,t})$ for all positive integers $k, s, t$ in his 1981 Calcutta survey (problem [Er81c]). Notice two important literature conventions so no reader gets tripped up by off-by-one discrepancies. First, Problem #558 colors the complete host graph $K_m$, not the bipartite host $K_{m,m}$ (which defines the separate bipartite Ramsey number $BR_k(K_{s,t})$). Second, we follow Erdős and Google DeepMind's convention where $R_k(K_{s,t})$ is the minimum $m$ forcing a monochromatic copy, rather than the maximum avoiding size (off by 1 in Alon–Rónyai–Szabó 1999).",
        },
        {
          kind: "example",
          label: "Verbatim Lean 4 specification (Erdos558/Statement.lean)",
          language: "lean",
          code: `def RamseyProp (k s t m : ℕ) : Prop :=
  ∀ C : TopEdgeLabeling (Fin m) (Fin k),
    ∃ i, completeBipartiteGraph (Fin s) (Fin t) ⊑ C.labelGraph i

def IsBipartiteRamsey (k s t n : ℕ) : Prop :=
  IsLeast {m : ℕ | ∀ C : TopEdgeLabeling (Fin m) (Fin k),
    ∃ i, completeBipartiteGraph (Fin s) (Fin t) ⊑ C.labelGraph i} n

def Erdos558Statement (R : ℕ → ℕ → ℕ → ℕ) : Prop :=
  ∀ k ≥ 1, ∀ s ≥ 1, ∀ t ≥ 1,
    IsLeast {m : ℕ | ∀ C : TopEdgeLabeling (Fin m) (Fin k),
      ∃ i, completeBipartiteGraph (Fin s) (Fin t) ⊑ C.labelGraph i} (R k s t)`,
          caption:
            "Pinned to `leanprover/lean4:v4.35.0` and `mathlib` `v4.35.0`, matching Google DeepMind's `FormalConjectures/ErdosProblems/558.lean` definitionally (`Iff.rfl`).",
        },
        {
          kind: "paragraph",
          text: "Before diving into theorems, explore four genuine, kernel-verified avoiding colorings below—from the 5-cycle proving $R_2(C_4) \\ge 6$ all the way to the 19-vertex $\\mathbb{Z}_{19}$ cubic-residue graph proving $R_3(K_{2,3}) \\ge 20$. Click any pair of vertices $(u, v)$ to watch their monochromatic common neighbors light up as solid wedges and stay strictly below the forbidden threshold $t$.",
        },
      ],
    },
    {
      id: "mathematical-integrity",
      eyebrow: "II",
      title: "Why Erdős #558 Is Still Open—And Why We Refused a Vacuous Proof",
      blocks: [
        {
          kind: "paragraph",
          text: "Why has a 45-year-old question about coloring strings between guests resisted a closed-form formula? Three deep structural walls block any uniform answer across all $(k, s, t)$:",
        },
        {
          kind: "bullets",
          items: [
            "The Zarankiewicz bottleneck: Any $K_{s,t}$-free $k$-coloring of $K_n$ decomposes the $\\binom{n}{2}$ edges into $k$ graphs each with at most $\\operatorname{ex}(n, K_{s,t})$ edges. Even for $K_{4,4}$, the true asymptotic exponent of the Turán number $\\operatorname{ex}(n, K_{4,4})$ is a famous open problem (conjectured $\\Theta(n^{7/4})$, best lower bound only $\\Omega(n^{8/5})$), leaving even the exponent of $k$ in $R_k(K_{4,4})$ wide open between $\\Omega(k^{5/2})$ and $O(k^4)$.",
            "The edge-tiling obstruction: Knowing $\\operatorname{ex}(n, K_{s,t})$ only gives a necessary condition $k \\cdot \\operatorname{ex}(n, K_{s,t}) \\ge \\binom{n}{2}$. Proving a matching lower bound requires packing $k$ edge-disjoint $K_{s,t}$-free graphs into $K_n$ without a single leftover edge—something algebraic constructions achieve cleanly only along special prime-power or norm-graph families.",
            "Hard combinatorial designs already at two colors: Exoo, Harborth, and Mengersen (1989) proved $R_2(K_{2,t}) \\le 4t - 2$ with equality if and only if a strongly regular conference graph $\\operatorname{srg}(4t - 3, 2t - 2, t - 2, t - 1)$ exists. At $t = 17$, $4t - 3 = 65$ is the first unresolved conference-graph order, leaving $R_2(K_{2,17}) \\in \\{65, 66\\}$ open to this day.",
          ],
        },
        {
          kind: "paragraph",
          text: "This exposes a subtle trap in formalizing open `question value` benchmarks like DeepMind's `FormalConjectures/ErdosProblems/558.lean`. In DeepMind's file, the placeholder `def erdos_558.answer : ℕ → ℕ → ℕ → ℕ := by sorry` asks for the function $R(k, s, t)$. Because Lean includes classical choice (`Nat.find` / `Classical.choose`), a dishonest formalizer could trivially define `R` as the least $m$ guaranteed to exist by a crude upper bound, discharge `theorem erdos_558` in ten lines, and declare an open Erdős problem solved—without ever computing a single Ramsey number!",
        },
        {
          kind: "paragraph",
          text: "We explicitly reject that shortcut. In `Erdos558/Summary.lean`, our existence theorem `exists_erdos558Statement` is clearly documented as proving well-definedness only (derived constructively from our pure-$\\mathbb{N}$ Kővári–Sós–Turán upper bound). Every substantive theorem in the library instead takes an arbitrary function `R` satisfying `Erdos558Statement R` and proves genuine mathematical content: exact closed forms for infinite families, exact small values, sharp spectral upper bounds, two-sided asymptotic sandwiches, and three brand-new Symmetric Generalized Hadamard frontier lower bounds—all verified under strictly standard axioms `[propext, Classical.choice, Quot.sound]` with zero `sorry`, zero `admit`, and zero `native_decide`.",
        },
      ],
    },
    {
      id: "exact-infinite-families",
      eyebrow: "III",
      title: "Exact Infinite Families and the Burr–Roberts Parity Flip",
      blocks: [
        {
          kind: "paragraph",
          text: "We begin with the boundary cases where $R_k(K_{s,t})$ admits an exact closed form for infinitely many parameters. In `Erdos558/ExactFamilies.lean`, two baseline theorems establish $R_1(K_{s,t}) = s + t$ (`erdos558_one_color`, since with one color the entire host $K_{s+t}$ is monochromatic and splits cleanly into parts of sizes $s$ and $t$, while $K_{s+t-1}$ lacks vertices) and $R_k(K_{1,1}) = 2$ (`erdos558_one_one`, since $K_2$ has one edge of some color while $K_1$ has none).",
        },
        {
          kind: "paragraph",
          text: "The first genuinely rich infinite family is multicolor stars ($s = 1$ or $t = 1$), settled completely by Burr and Roberts (1973) and formalized in `Erdos558/BurrRoberts.lean`. A monochromatic $K_{1,t}$ is simply a vertex of degree at least $t$ in some color class (`completeBipartiteGraph_one_isContained_iff`). By the pigeonhole principle, if every vertex has degree at most $t - 1$ in each of the $k$ colors, then a vertex can have at most $k(t - 1)$ total neighbors, forcing $m - 1 \\le k(t - 1)$—hence $R_k(K_{1,t}) \\le k(t - 1) + 2$.",
        },
        {
          kind: "equation",
          label: "Burr–Roberts multicolor star Ramsey theorem (1973)",
          tex: "R_k(K_{1,t}) = R_k(K_{t,1}) = k(t - 1) + \\begin{cases} 1 & \\text{if } 2 \\mid k \\text{ and } 2 \\mid t, \\\\ 2 & \\text{otherwise.} \\end{cases}",
          caption:
            "Formalized for all $k, t \\ge 1$ as `erdos558_star_left` and `erdos558_star_right` in `Erdos558/Summary.lean` (via `Erdos558/BurrRoberts.lean` and bipartite symmetry `isBipartiteRamsey_symm`).",
        },
        {
          kind: "paragraph",
          text: "Why does the answer drop by 1 precisely when both $k$ and $t$ are even? At $m = k(t - 1) + 1$, avoiding $K_{1,t}$ leaves zero slack at every vertex: every vertex must have exact degree $t - 1$ in every color. When $k$ and $t$ are both even, $m = k(t - 1) + 1$ is odd and $t - 1$ is also odd. Summing degrees in color $0$ yields $m(t - 1)$—an odd number—contradicting the Handshaking Lemma (`SimpleGraph.sum_degrees_eq_twice_card_edges`), which states that the sum of degrees in any graph equals twice its edge count!",
        },
        {
          kind: "paragraph",
          text: "Matching this upper bound constructively across all four parity combinations splits into two clean algebraic colorings in `Erdos558/BurrRoberts.lean`. When $t = 2r + 1$ is odd, we color `Fin (2 * k * r + 1)` by grouping cyclic distances $\\delta(u, v) \\in \\{1, \\dots, kr\\}$ into $k$ contiguous blocks of size $r$, making every color $2r$-regular. When $t$ is even, $m_{\\text{avoid}} = R_k(K_{1,t}) - 1$ is always even (say $p + 1$ with $p$ odd); we build a canonical 1-factorization `matchColor` of $K_{p+1}$ on `Option (Fin p)` via $(x, y) \\mapsto (x + y) \\bmod p$ and $(\\text{none}, x) \\mapsto 2x \\bmod p$, then bundle at most $t - 1$ disjoint matchings into each of the $k$ colors.",
        },
      ],
    },
    {
      id: "exact-small-values",
      eyebrow: "IV",
      title: "Exact Small Values via Turán Decoupling",
      blocks: [
        {
          kind: "paragraph",
          text: "Once both parts satisfy $s, t \\ge 2$, vertices no longer act independently: we must control pairs of vertices and their common neighbors. A remarkably effective upper-bound weapon for small parameters is Turán decoupling (`ramseyProp_of_turan` in `Erdos558/Basic.lean`): instead of analyzing $k$ coupled color classes simultaneously, bound the maximum number of edges $\\operatorname{ex}(n, K_{s,t})$ in a single $K_{s,t}$-free graph on $n$ vertices. Whenever $k \\cdot \\operatorname{ex}(n, K_{s,t}) < \\binom{n}{2}$, the pigeonhole principle guarantees that at least one of the $k$ color classes exceeds the Turán threshold and must contain $K_{s,t}$.",
        },
        {
          kind: "equation",
          label: "Turán decoupling criterion (ramseyProp_of_turan)",
          tex: "k \\cdot \\operatorname{ex}(n, K_{s,t}) < \\binom{n}{2} \\;\\implies\\; R_k(K_{s,t}) \\le n",
          caption:
            "Decoupling reduces a $k$-color Ramsey upper bound to a single-color extremal graph theory inequality, powering both our exact Lean 4 proofs in `SmallValues.lean` and Reid Ryo Kawane's December 2026 resolution of $R_3(K_{2,3}) = 20$.",
        },
        {
          kind: "paragraph",
          text: "In `Erdos558/SmallValues.lean` (`1,264` lines), we formalize three classic exact bipartite Ramsey numbers end to end by pairing kernel-verified avoiding witnesses with pure combinatorial Turán proofs:",
        },
        {
          kind: "bullets",
          items: [
            "$R_2(C_4) = 6$ (`erdos558_2_2_2`): The self-complementary 5-cycle $C_5$ on $K_5$ gives $R_2(C_4) \\ge 6$, while a clean case split proves $\\operatorname{ex}(6, C_4) \\le 7$, giving $2 \\cdot 7 = 14 < 15 = \\binom{6}{2}$.",
            "$R_2(K_{2,3}) = R_2(K_{3,2}) = 10$ (`erdos558_2_2_3`, `erdos558_2_3_2`): The self-complementary Rook's graph $K_3 \\square K_3$ (isomorphic to Paley(9)) gives $R_2(K_{2,3}) \\ge 10$, paired with a degree-sequence and neighborhood analysis proving $\\operatorname{ex}(10, K_{2,3}) \\le 22$ ($2 \\cdot 22 = 44 < 45 = \\binom{10}{2}$).",
            "$R_3(C_4) = 11$ (`erdos558_3_2_2`): The Lazebnik–Woldar coloring of $K_{10}$ on $\\mathbb{F}_3^2 \\cup \\{\\infty\\}$ gives $R_3(C_4) \\ge 11$, paired with an exhaustive structural proof of $\\operatorname{ex}(11, C_4) \\le 18$ ($3 \\cdot 18 = 54 < 55 = \\binom{11}{2}$).",
          ],
        },
        {
          kind: "paragraph",
          text: "The same module also provides the first Lean 4 formalization of the July 2026 Wave 6b theorem $20 \\le R_3(K_{2,3}) \\le 22$ (`erdos558_3_2_3_bounds`): our circulant verification lemma `hasAvoidingColoring_of_circulant` kernel-checks the $\\mathbb{Z}_{19}$ cubic-residue partition $S_0 = \\{1,7,8,11,12,18\\}$, $S_1 = \\{2,3,5,14,16,17\\}$, $S_2 = \\{4,6,9,10,13,15\\}$ (where every color class is 6-regular with 57 edges and codegrees in $\\{1, 2\\}$), while the upper bound $22$ drops out in one line from our spectral trace obstruction below. Remarkably, in December 2026 Reid Ryo Kawane settled the exact value $R_3(K_{2,3}) = 20$ via Turán decoupling—proving $\\operatorname{ex}(20, K_{2,3}) = 63$ ($3 \\cdot 63 = 189 < 190 = \\binom{20}{2}$) using 1,015 exact integer Farkas LP duals and 495 `drat-trim` / `cake_lpr` SAT proofs across 10,354 candidate degree sequences.",
        },
      ],
    },
    {
      id: "spectral-upper-bounds",
      eyebrow: "V",
      title: "General Upper Bounds and the Unified Spectral Trace Obstruction",
      blocks: [
        {
          kind: "paragraph",
          text: "To bound $R_k(K_{s,t})$ for arbitrary $k, s, t \\ge 1$ without invoking real analysis or the general clique Ramsey theorem, `Erdos558/UpperBounds.lean` develops pure-$\\mathbb{N}$ Kővári–Sós–Turán double counting. In any $K_{s,t}$-free graph $G$ on $m$ vertices, counting pairs $(w, A)$ where $A$ is an $s$-subset of $N_G(w)$ two ways gives $\\sum_{w} \\binom{\\deg_G(w)}{s} \\le (t - 1)\\binom{m}{s}$. Summing across all $k$ colors and applying discrete Jensen convexity for $d \\mapsto \\binom{d}{s}$ (`discrete_jensen_choose`, proved via an integer tangent-line / subgradient inequality `choose_tangent_ineq`) yields our explicit non-asymptotic Chung–Graham bound:",
        },
        {
          kind: "equation",
          label: "Pure-N Chung–Graham bound and sharp s = 2 specialization",
          tex: "R_k(K_{s,t}) \\le (t - 1)k^s + \\left(\\frac{s(s-1)}{2} + 1\\right)k + 1, \\qquad R_k(K_{2,t}) \\le (t - 1)k^2 + k + 2",
          caption:
            "Formalized as `ramsey_le_kst_general` and `ramsey_le_k2t_kst` in `Erdos558/UpperBounds.lean`. Well-ordering of $\\mathbb{N}$ immediately yields `exists_isBipartiteRamsey` for all $k, s, t \\ge 1$.",
        },
        {
          kind: "paragraph",
          text: "Now zoom in on the boundary vertex count $n = (t - 1)k^2 + k + 1$ for $K_{2,t}$—just one vertex below Chung–Graham's bound. At this exact $n$, we have $n - 1 = k d$ with $d = (t - 1)k + 1$, and both sides of the double-counting inequality match to the last integer! Because discrete Jensen for $\\binom{d}{2}$ is strictly convex, `k2t_avoiding_extremal_regular` proves that any $K_{2,t}$-free $k$-coloring of $K_n$ forces every color class $G$ to be extraordinarily rigid: $G$ must be $d$-regular, and every pair of distinct vertices must have exact uniform codegree $\\lambda = t - 1$.",
        },
        {
          kind: "paragraph",
          text: "Such extremal regularity triggers a devastating spectral obstruction (`Erdos558/SpectralUpperBounds.lean`). Let $A$ be the real symmetric $n \\times n$ adjacency matrix of color $0$, let $J$ be the all-ones matrix, and set $m := d - \\lambda = (t - 1)(k - 1) + 1$. Regularity and uniform codegree translate directly into the matrix identities $AJ = dJ$ and $A^2 = mI + \\lambda J$. Subtracting the rank-1 trivial eigenspace via the shifted symmetric matrix $B := A - \\frac{d}{n}J$ annihilates $J$ ($JB = 0$) and produces:",
        },
        {
          kind: "equation",
          label: "Shifted adjacency polynomial and spectral trace integrality",
          tex: "B^3 = m B, \\quad \\operatorname{tr}(B) = -d, \\quad \\operatorname{tr}(B^2) = m(n - 1) \\;\\implies\\; \\exists\\, s \\in \\mathbb{N},\\; s^2 = m \\;\\land\\; s \\mid d \\;\\land\\; 2 \\mid \\left(n - 1 + \\frac{d}{s}\\right)",
          caption:
            "Proved via Mathlib's `Matrix.IsHermitian.spectral_theorem` in `exists_sqrt_of_regular_uniform_codegree`. Since every eigenvalue $\\mu_j$ of $B$ satisfies $\\mu_j^3 = m\\mu_j$, we have $\\mu_j \\in \\{0, +\\sqrt{m}, -\\sqrt{m}\\}$; letting $P, N$ count the $+\\sqrt{m}$ and $-\\sqrt{m}$ multiplicities forces $(N - P)\\sqrt{m} = d$ and $P + N = n - 1$, locking $m$ to a square $s^2$ dividing $d^2$ with matching parity.",
        },
        {
          kind: "example",
          label: "Unified spectral upper bound and 6-line Irving–Chung C_4 corollary (SpectralUpperBounds.lean)",
          language: "lean",
          code: `theorem ramseyProp_k2t_spectral {k t : ℕ} (hk : 2 ≤ k) (ht : 2 ≤ t)
    (hobs : ¬ ∃ s : ℕ, s ^ 2 = (t - 1) * (k - 1) + 1 ∧
      s ∣ (t - 1) * k + 1 ∧
      Even ((t - 1) * k ^ 2 + k + ((t - 1) * k + 1) / s)) :
    RamseyProp k 2 t ((t - 1) * k ^ 2 + k + 1)

theorem ramseyProp_c4_upper {k : ℕ} (hk : 2 ≤ k) :
    RamseyProp k 2 2 (k ^ 2 + k + 1) := by
  have h := ramseyProp_k2t_spectral (k := k) (t := 2) hk (by omega) ?_
  · simpa using h
  · rintro ⟨s, hs_sq, hs_dvd, _⟩
    have hs_sq' : s ^ 2 = k := by omega
    have hs_dvd_1 : s ∣ 1 := (Nat.dvd_add_right ⟨s, by nlinarith⟩).mp (by simpa using hs_dvd)
    have hs1 : s = 1 := Nat.eq_one_of_dvd_one hs_dvd_1
    rw [hs1] at hs_sq'; omega`,
          caption:
            "For $C_4$ ($t = 2$), $m = k$ and $d = k + 1$ are coprime, so $s^2 = k$ and $s \\mid k + 1$ immediately forces $s = 1$—impossible for $k \\ge 2$! The exact same theorem knocks 1 vertex off Chung–Graham across all seven frontier instances: $R_3(K_{2,3}) \\le 22$, $R_3(K_{2,4}) \\le 31$, $R_4(K_{2,3}) \\le 37$, $R_3(K_{2,5}) \\le 40$, $R_4(K_{2,4}) \\le 53$, $R_5(K_{2,3}) \\le 56$, and $R_4(K_{2,5}) \\le 69$.",
        },
      ],
    },
    {
      id: "algebraic-lower-bounds",
      eyebrow: "VI",
      title: "Algebraic Lower Bounds Across Regimes: 4-Cycles, Complete Grids, and Norm Graphs",
      blocks: [
        {
          kind: "paragraph",
          text: "Random $k$-colorings (even with the Lovász Local Lemma) fall strictly short of the true polynomial exponents of $R_k(K_{s,t})$—giving only $k^{3/2}$ instead of $k^2$ for $C_4$, and $k^2$ instead of $k^3$ for $K_{3,3}$. To match the Kővári–Sós–Turán exponents and leading constants, our library formalizes three pillars of algebraic combinatorics across `LowerBoundsC4.lean`, `LowerBoundsK2t.lean`, and `LowerBoundsK33.lean`.",
        },
        {
          kind: "paragraph",
          text: "First, for 4-cycles $C_4 = K_{2,2}$, `Erdos558/LowerBoundsC4.lean` formalizes the Lazebnik–Woldar (2000) and Ling (2003) construction over an arbitrary finite field $F$ of prime-power order $q = p^r$ (both odd and even characteristic!). Place $q^2 + 1$ vertices on `Option (F × F)` and color edges into $F$ by $c((x_1, y_1), (x_2, y_2)) = x_1 x_2 + y_1 + y_2$ and $c(\\infty, (x, y)) = x$. Subtracting the two color equations for any distinct pair yields $(x_1 - x_2)w_1 = y_2 - y_1$, which has at most one solution $(w_1, w_2)$. Combining this with our spectral upper bound and Bertrand's postulate (`Nat.exists_prime_lt_and_le_two_mul`) proves $q^2 + 2 \\le R_q(C_4) \\le q^2 + q + 1$ for every prime power $q$ and $\\lfloor k^2 / 4 \\rfloor + 2 \\le R_k(C_4) \\le k^2 + k + 1$ for every $k \\ge 2$.",
        },
        {
          kind: "paragraph",
          text: "Second, for general $K_{2,t}$ (`Erdos558/LowerBoundsK2t.lean`, `1,267` lines), we formalize two complementary constructions. For same-prime powers $k = p^a$ and $L = p^b$, Lazebnik–Mubayi (2002) colors $V = \\mathbb{F}_{p^{a+b}} \\times \\mathbb{F}_p^a$ via $c((x, y), (x', y')) = \\pi(xx') + y + y'$, where $\\pi : \\mathbb{F}_{p^{a+b}} \\to \\mathbb{F}_p^a$ is an $\\mathbb{F}_p$-linear surjection with kernel size $L = p^b$. That immediately gives $R_k(K_{2, L+1}) \\ge L k^2 + 1$, certifying $R_3(K_{2,4}) \\ge 28$, $R_4(K_{2,3}) \\ge 33$, and $R_4(K_{2,5}) \\ge 65$. To break free of prime-power $L$ and cover every integer $t \\ge 2$, we also formalize a Füredi-type quotient coloring on $(F^2 \\setminus \\{0\\}) / H$ (with subgroup $H$ of order $t - 1$ inside $F^\\times$ and bilinear form $B(u, v) = u_1 v_2 + u_2 v_1$ valid in all characteristics), recoloring zero-form orbits via `LowerBoundsC4` and generating infinitely many moduli via Euler's totient theorem (`Nat.ModEq.pow_totient`) without needing Dirichlet's theorem—proving $R_k(K_{2,t}) = \\Theta_t(k^2)$ with the exact asymptotic leading constant $t - 1$ for every $t \\ge 2$ (`exists_hasAvoidingColoring_k2t_leading_const`).",
        },
        {
          kind: "paragraph",
          text: "Third, for $K_{3,3}$ (`Erdos558/LowerBoundsK33.lean`, `863` lines), we formalize the Alon–Rónyai–Szabó (1999) projective norm-graph coloring using a self-contained explicit quadratic field extension `QuadExt (ZMod p) d` over any odd prime $p$ (finding a non-square $d$ in 3 lines from non-injectivity of $x \\mapsto x^2$ at $\\pm 1$). On $V = E \\times \\mathbb{F}_p^\\times$ ($p^3 - p^2$ vertices), edges with $X + Y \\ne 0$ receive color $N(X + Y) / (ab) \\in \\mathbb{F}_p^\\times$, where $N(a, b) = a^2 - d b^2$. Any three distinct vertices sharing a common neighbor reduce via $Z = (X_1 + Y)^{-1}$ to a non-degenerate quadratic over the field $E$, which admits at most 2 solutions—ruling out $K_{3,3}$. Recoloring $X + Y = 0$ orbits establishes the unconditional cubic sandwich $\\lfloor k / 4 \\rfloor^3 + 1 \\le R_k(K_{3,3}) \\le 2k^3 + 4k + 1$ (`erdos558_k33_theta`), plus $R_3(K_{3,3}) \\in [19, 67]$ at $p = 3$.",
        },
        {
          kind: "equation",
          label: "Two-sided asymptotic sandwiches proved in Erdos558.Summary",
          tex: "q^2 + 2 \\le R_q(C_4) \\le q^2 + q + 1, \\qquad R_k(K_{2,t}) = \\Theta_t(k^2)\\text{ (const. }t-1\\text{)}, \\qquad \\left\\lfloor \\frac{k}{4} \\right\\rfloor^3 + 1 \\le R_k(K_{3,3}) \\le 2k^3 + 4k + 1",
          caption:
            "Every exponent matches the smaller bipartite part $s \\in \\{1, 2, 3\\}$: linear for $K_{1,t}$, quadratic with exact leading constant $t - 1$ for $K_{2,t}$, and cubic for $K_{3,3}$.",
        },
      ],
    },
    {
      id: "symmetric-gh-breakthrough",
      eyebrow: "VII",
      title: "New Research Frontier: Breaking the Same-Prime Barrier via Symmetric Generalized Hadamard Matrices",
      blocks: [
        {
          kind: "paragraph",
          text: "Comparing our seven spectral upper bounds against Lazebnik–Mubayi (2002) revealed a striking blind spot. Whenever $k = p^a$ and $L = t - 1 = p^b$ share a prime base $p$, Lazebnik–Mubayi immediately gives $R_k(K_{2,L+1}) \\ge L k^2 + 1$—within 3–4 vertices of our spectral upper bound for $R_3(K_{2,4})$, $R_4(K_{2,3})$, and $R_4(K_{2,5})$. Yet in the coprime regimes $(k, L) \\in \\{(3, 4), (4, 3), (5, 2)\\}$, no common prime exists, leaving $R_3(K_{2,5})$, $R_4(K_{2,4})$, and $R_5(K_{2,3})$ without quadratic lower bounds in Radziszowski's Dynamic Survey (DS1.18, April 2026).",
        },
        {
          kind: "paragraph",
          text: "The key insight that unlocked all three coprime regimes simultaneously is to abstract away the finite-field multiplication $\\pi(xx')$ in Lazebnik–Mubayi and ask what exact combinatorial property makes $c((x, y), (x', y')) = F_{x,x'} + y + y'$ avoid $K_{2, L+1}$. The answer turns out to be a 15-line theorem about Symmetric Generalized Hadamard (GH) matrices over any finite abelian group $(G, +)$ of order $k$ (`hasAvoidingColoring_of_symmGH` in `Erdos558/Frontier.lean`):",
        },
        {
          kind: "equation",
          label: "Symmetric Generalized Hadamard Coloring Lemma (hasAvoidingColoring_of_symmGH)",
          tex: "F = F^\\top \\in G^{m \\times m},\\quad \\forall\\, i \\ne j,\\; \\forall\\, d \\in G,\\; \\bigl|\\{u : F_{i,u} - F_{j,u} = d\\}\\bigr| \\le L \\;\\implies\\; R_k(K_{2, L+1}) \\ge km + 1",
          caption:
            "Proof in three lines: define $c((x, y), (x', y')) = F_{x,x'} + y + y' \\in G$ on $V = \\operatorname{Fin} m \\times G$. If $(u, v)$ is a common neighbor of $(x_1, y_1) \\ne (x_2, y_2)$ in color $c$, subtracting the two edge equations yields $F_{x_1, u} - F_{x_2, u} = y_2 - y_1$ and uniquely fixes $v = c - y_1 - F_{x_1, u}$. If $x_1 = x_2$ then $y_1 \\ne y_2$ gives $0$ solutions; if $x_1 \\ne x_2$ the GH difference condition permits at most $L$ solutions $u$!",
        },
        {
          kind: "paragraph",
          text: "Notice how dramatically this collapses the search space! Instead of searching over $\\binom{48}{2} = 1,128$ arbitrary edge colors on $K_{48}$ or $\\binom{50}{2} = 1,225$ edges on $K_{50}$, finding a Symmetric $\\mathrm{GH}(G, L)$ matrix of order $m = kL$ requires optimizing only $\\binom{m+1}{2} \\le 78$ group entries! Using custom `-O3 -march=native` C search engines (`scripts/search_gh_all.py`) over $\\mathbb{Z}_3$, the Klein four-group $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$ (via bitwise XOR), and $\\mathbb{Z}_5$, we discovered explicit symmetric GH matrices hitting the full $m = kL$ Lazebnik–Mubayi density $L k^2$ in all three coprime regimes:",
        },
        {
          kind: "bullets",
          items: [
            "$R_3(K_{2,5}) \\in [37, 40]$ (gap 3, `erdos558_3_2_5_bounds`): A $12 \\times 12$ Symmetric $\\mathrm{GH}(\\mathbb{Z}_3, 4)$ matrix yields a 3-coloring of $K_{36}$ with 210 edges per color and maximum codegree $4$—jumping 5 vertices past our $\\mathbb{Z}_{31}$ cubic-residue baseline ($32$) and intermediate $K_{32}, K_{33}, K_{34}$ discoveries.",
            "$R_4(K_{2,4}) \\in [49, 53]$ (gap 4, `erdos558_4_2_4_bounds`): A $12 \\times 12$ Symmetric $\\mathrm{GH}(\\mathbb{Z}_2 \\times \\mathbb{Z}_2, 3)$ matrix yields a 4-coloring of $K_{48}$ with 282 edges per color and maximum codegree $3$ (note that the Klein four-group succeeds where cyclic $\\mathbb{Z}_4$ faces stronger parity obstructions).",
            "$R_5(K_{2,3}) \\in [51, 56]$ (gap 5, `erdos558_5_2_3_bounds`): A $10 \\times 10$ Symmetric $\\mathrm{GH}(\\mathbb{Z}_5, 2)$ matrix yields a 5-coloring of $K_{50}$ with 245 edges per color and maximum codegree $2$.",
          ],
        },
        {
          kind: "example",
          label: "Kernel-checked Lean 4 verification via pure decide (Erdos558/Frontier.lean)",
          language: "lean",
          code: `theorem gh34Mat_symm : ∀ i j : Fin 12, gh34Mat i j = gh34Mat j i := by decide

theorem gh34Mat_diff_le :
    ∀ i j : Fin 12, i ≠ j → ∀ d : Fin 3,
      (List.finRange 12).countP
        (fun u => decide (modSub (by decide : 0 < 3) (gh34Mat i u) (gh34Mat j u) = d)) ≤ 4 := by
  decide

theorem hasAvoidingColoring_3_2_5_36 : HasAvoidingColoring 3 2 5 36 :=
  hasAvoidingColoring_of_symmGH_fin (by decide : 0 < 3) gh34Mat gh34Mat_symm gh34Mat_diff_le

theorem erdos558_3_2_5_bounds {R : ℕ → ℕ → ℕ → ℕ} (h : Erdos558Statement R) :
    37 ≤ R 3 2 5 ∧ R 3 2 5 ≤ 40`,
          caption:
            "Because symmetry and row-difference counts only quantify over `Fin 12` or `Fin 10`, Lean's trusted kernel checks all three witnesses via pure `decide` in fractions of a second—with zero `native_decide` and zero external oracle trust.",
        },
        {
          kind: "paragraph",
          text: "Inspect all three discovered Symmetric GH matrices interactively below. Click any two row buttons to compute their group-difference vector live and watch every group element hit multiplicity exactly $L$—visually proving why no monochromatic $K_{2, L+1}$ can ever form.",
        },
      ],
    },
    {
      id: "verification-and-open-frontiers",
      eyebrow: "VIII",
      title: "Verification Architecture, Computational Audit, and Open Frontiers",
      blocks: [
        {
          kind: "paragraph",
          text: "Every theorem reported in this paper compiles cleanly in `leanprover/lean4:v4.35.0` with `mathlib` `v4.35.0` via `lake build` with 0 errors, 0 compiler warnings, 0 `sorry`, 0 `admit`, and 0 `native_decide`. An automated axiom audit confirms that all 23 master declarations in `Erdos558.Summary` depend exclusively on Lean's three standard logical axioms (`propext`, `Classical.choice`, `Quot.sound`). In addition, `scripts/verify_all_data.py` independently brute-force verifies every JSON and matrix witness in `data/` with zero violations.",
        },
        {
          kind: "example",
          label: "Complete verified Lean 4.35.0 module inventory (JBoss925/erdos-problems/558)",
          language: "text",
          code: `Module                      | Lines | Pub Thms | All Thms | Primary Role
----------------------------+-------+----------+----------+--------------------------------------------------------
Erdos558/Statement.lean     |    98 |        2 |        2 | Verbatim DeepMind FormalConjectures #558 predicate
Erdos558/Basic.lean         |   510 |       36 |       36 | Finset K_{s,t} bridge, symmetry, transport, Turán lemma
Erdos558/ExactFamilies.lean |    88 |        6 |        6 | R_1(K_{s,t}) = s + t and R_k(K_{1,1}) = 2
Erdos558/BurrRoberts.lean   |   441 |        5 |       14 | Full Burr–Roberts (1973) multicolor star theorem
Erdos558/UpperBounds.lean   |   703 |       13 |       16 | Pure-N KST, discrete Jensen, Chung–Graham, rigidity
Erdos558/SpectralUpper...   |   444 |       11 |       11 | Unified B = A - (d/n)J spectral obstruction (C_4 + 7)
Erdos558/LowerBoundsC4.lean |   292 |       17 |       17 | Lazebnik–Woldar/Ling on Option (F × F) + Bertrand Θ(k²)
Erdos558/LowerBoundsK2t...  | 1,267 |       24 |       28 | Lazebnik–Mubayi + Füredi quotient (exact const. t - 1)
Erdos558/LowerBoundsK33...  |   863 |       62 |       62 | Self-contained QuadExt + ARS norm graph Θ(k³)
Erdos558/SmallValues.lean   | 1,264 |       15 |       33 | Exact R_2(C_4)=6, R_3(C_4)=11, R_2(K_{2,3})=10 + Z_19
Erdos558/Frontier.lean      |   390 |       23 |       23 | Symmetric GH lemma + 3 new coprime records via decide
Erdos558/Summary.lean       |   212 |       23 |       23 | Unified master theorem catalog over Erdos558Statement R
Erdos558.lean               |    21 |        0 |        0 | Root barrel module
----------------------------+-------+----------+----------+--------------------------------------------------------
Total (0 sorry, 0 warnings) | 6,593 |      237 |      271 | Strictly standard axioms [propext, Classical.choice, Quot.sound]`,
          caption:
            "Reproducible from a clean checkout via `lake exe cache get && lake build` on Lean `v4.35.0` and `python scripts/verify_all_data.py`.",
        },
        {
          kind: "paragraph",
          text: "Click any module in the interactive dependency DAG below to trace its upstream imports, downstream dependents, key declarations, and jump directly to the live source file on GitHub.",
        },
        {
          kind: "paragraph",
          text: "What remains open—and where are the highest-leverage next attacks? On the lower-bound side, our 24-core `-O3 -march=native` C engines (`~140M moves/s`) exhaustively ruled out Cayley colorings on the remaining tight same-prime gaps and mapped sharp local minima: $E = 56$ violations on $K_{28}$ for $R_3(K_{2,4})$, a striking near-miss of only $E = 16$ violations out of $2,112$ pairs on $K_{33}$ for $R_4(K_{2,3})$, and a rigid $E = 10$ barrier on $K_{27}$ for $R_5(C_4)$.",
        },
        {
          kind: "paragraph",
          text: "On the upper-bound side, our exact degree-sequence analysis (`scripts/turan_upper_analysis.py`) identifies two prime Kawane-style Turán decoupling targets—and rules out a third:",
        },
        {
          kind: "bullets",
          items: [
            "Prime target #1 — $R_4(K_{2,3}) \\le 36$ via $\\operatorname{ex}(36, K_{2,3}) \\le 157$: Because $\\binom{36}{2} = 630$ and $4 \\cdot 157 = 628 < 630$, proving $\\operatorname{ex}(36, K_{2,3}) \\le 157$ immediately narrows $R_4(K_{2,3})$ to $[33, 36]$. Exact Erdős–Gallai + KST + Layer-1 neighborhood pruning leaves only 2,051 surviving degree sequences—five times fewer than the 10,354 sequences Kawane refuted to settle $R_3(K_{2,3}) = 20$!",
            "Prime target #2 — $R_3(K_{2,4}) \\le 30$ via $\\operatorname{ex}(30, K_{2,4}) \\le 144$: Because $\\binom{30}{2} = 435 = 3 \\cdot 145$, proving $\\operatorname{ex}(30, K_{2,4}) \\le 144$ immediately tightens $R_3(K_{2,4})$ to $[28, 30]$; exactly 15,681 degree sequences survive Layer-1 pruning.",
            "Decoupling ruled out for $R_5(C_4) \\le 28$: Our SA probe constructed a 76-edge $C_4$-free graph on 28 vertices, proving $\\operatorname{ex}(28, C_4) \\ge 76$ and $5 \\cdot 76 = 380 > 378 = \\binom{28}{2}$—meaning any proof of $R_5(C_4) \\le 28$ must exploit genuine multi-color coupling rather than single-color Turán bounds.",
            "Beyond $s \\le 3$: Determining the true asymptotic growth of $R_k(K_{4,4})$ remains bound to the grand Zarankiewicz conjecture for $\\operatorname{ex}(n, K_{4,4})$, while formalizing Kawane's 495 LRAT proofs and 1,015 integer Farkas duals in Lean 4 offers a clean next benchmark for machine-checked extremal combinatorics.",
          ],
        },
      ],
    },
  ],
};
