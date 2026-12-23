import type { PaperDocument } from "@jagger-ui/types/content";
import erdos558Preview from "../../assets/erdos-558-preview.svg";

export const erdos558Paper: PaperDocument = {
  slug: "erdos-558",
  title:
    "Erdős Problem #558 in Lean 4: Multicolor Bipartite Ramsey Numbers and Symmetric Generalized Hadamard Records",
  subtitle:
    "A ground-up guide and zero-sorry Lean 4 formalization of Erdős #558: from party-coloring intuition and eigenvalue proofs to finite-field constructions and three new Symmetric Generalized Hadamard frontier records.",
  authors: ["Jagger Brulato"],
  date: "2026",
  abstract:
    "Suppose you connect every pair of $m$ people in a room with a colored string chosen from $k$ colors. How large must $m$ be before you are guaranteed to find a team of $s$ people and a separate team of $t$ people where every single cross-team string has the same color? That threshold is the multicolor bipartite Ramsey number $R_k(K_{s,t})$, and determining it for all $(k, s, t)$ is Erdős Problem #558—an open problem since 1981. Rather than settling for a trivial existence stub, we present a complete, computer-checked Lean 4.35.0 formalization (`13` modules, `6,593` lines, `237` public / `271` total theorems, zero `sorry`, zero `native_decide`, strictly standard axioms) built from first principles against Google DeepMind's exact benchmark specification. Written for a reader with calculus, linear algebra, and introductory number theory, this paper walks through every proof and construction from scratch: the Burr–Roberts star theorem, exact small-case decoupling ($R_2(C_4) = 6$, $R_3(C_4) = 11$, $R_2(K_{2,3}) = 10$), double counting via discrete convexity, a clean symmetric-matrix eigenvalue obstruction proving $R_k(C_4) \\le k^2 + k + 1$ and seven frontier upper bounds at once, algebraic lower bounds over finite fields and norm graphs ($C_4$, $K_{2,t}$ with exact leading constant $t - 1$, and $K_{3,3}$), and a new Symmetric Generalized Hadamard coloring method yielding three uncataloged frontier records: $R_3(K_{2,5}) \\in [37, 40]$, $R_4(K_{2,4}) \\in [49, 53]$, and $R_5(K_{2,3}) \\in [51, 56]$.",
  description:
    "An undergraduate-friendly research paper and interactive laboratory covering our zero-sorry Lean 4 formalization of Erdős Problem #558, eigenvalue upper bounds, finite-field lower bounds, and three new Symmetric Generalized Hadamard frontier records.",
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
      title: "The Party Coloring Puzzle: What Erdős Problem #558 Actually Asks",
      blocks: [
        {
          kind: "paragraph",
          text: "Imagine $m$ guests standing in a room, and between every single pair of guests you stretch a colored string chosen from $k$ available colors—say red, teal, and gold. In graph theory, the $m$ guests are called vertices, the $\\binom{m}{2} = m(m - 1)/2$ strings are called edges, and this all-pairs network is the complete graph $K_m$.",
        },
        {
          kind: "paragraph",
          text: "Now ask a classic Ramsey-theory question: how large does the party have to be before a neat, single-color pattern becomes mathematically unavoidable, no matter how cleverly an adversary assigns the colors?",
        },
        {
          kind: "paragraph",
          text: "In Erdős Problem #558, the pattern we are hunting for is called a complete bipartite graph, written $K_{s,t}$. Picture splitting a group of guests into two separate teams: a left team of size $s$ and a disjoint right team of size $t$. We get a monochromatic $K_{s,t}$ whenever every single string connecting a left-team member to a right-team member has the exact same color. (We do not care what colors connect two people on the same team.)",
        },
        {
          kind: "paragraph",
          text: "Concrete small values of $s$ and $t$ make this picture immediate. A $K_{1,t}$ is a star: one person radiating $t$ strings of the same color. A $K_{2,2}$ is a 4-cycle $C_4$—a square loop of four people connected by four edges of the same color. More generally, a $K_{2,t}$ appears in color $c$ if and only if some pair of guests $(u, v)$ shares at least $t$ common neighbors linked to both $u$ and $v$ by color $c$. We call that count of shared same-color neighbors the codegree of $(u, v)$.",
        },
        {
          kind: "paragraph",
          text: "Let us try a tiny warm-up by hand: what is $R_2(C_4)$, using $k = 2$ colors (red and teal) and hunting for a single-color square $K_{2,2}$? Put $5$ guests in a pentagon. Color the $5$ outer edges of the pentagon red, and color the $5$ inner star diagonals teal. Every pair of guests shares at most $1$ red neighbor and at most $1$ teal neighbor—so there is NO red square and NO teal square! That single picture proves $R_2(C_4) \\ge 6$. Add a sixth guest, and as we will prove in Section IV, a single-color square becomes unavoidable, so $R_2(C_4) = 6$.",
        },
        {
          kind: "flow",
          label: "Research and formalization pipeline",
          stages: [
            "DeepMind #558 Spec",
            "Exact Star Families",
            "Double Counting & Eigenvalues",
            "Finite Fields & Norm Graphs",
            "Symmetric GH Records",
            "Lean 4 Kernel Audit",
          ],
          caption:
            "Every theorem starts from Google DeepMind's exact `IsLeast` predicate in `FormalConjectures/ErdosProblems/558.lean` and finishes in a zero-`sorry`, zero-`native_decide` Lean 4.35.0 build verified strictly under standard mathematical axioms.",
        },
        {
          kind: "equation",
          label: "Definition of the multicolor bipartite Ramsey number R_k(K_{s,t})",
          tex: "R_k(K_{s,t}) := \\min \\Bigl\\{ m \\in \\mathbb{N} \\;\\Big|\\; \\forall\\, c : E(K_m) \\to \\{1,\\dots,k\\},\\; \\exists\\, i,\\; K_{s,t} \\subseteq c^{-1}(i) \\Bigr\\}",
          caption:
            "Every Ramsey number is a two-sided battle. Proving an upper bound $R_k(K_{s,t}) \\le n$ means ruling out ALL $k^{\\binom{n}{2}}$ colorings of $K_n$ with a universal argument. Proving a lower bound $R_k(K_{s,t}) \\ge n + 1$ means building just ONE explicit coloring of $K_n$ with zero monochromatic copies of $K_{s,t}$.",
        },
        {
          kind: "paragraph",
          text: "Paul Erdős posed the challenge of determining $R_k(K_{s,t})$ for all $k, s, t \\ge 1$ in 1981. One quick notation heads-up: some papers color only the edges between two halves ($K_{m,m}$), and a few papers report the largest avoiding size $m - 1$ instead of the forcing threshold $m$. Here we follow Erdős and Google DeepMind: the host graph is the full complete graph $K_m$, and $R_k(K_{s,t})$ is the smallest $m$ that forces a monochromatic $K_{s,t}$.",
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
            "Lean 4 is a proof assistant: a strict computer referee that checks every logical step down to foundational axioms. Our `Erdos558Statement` matches Google DeepMind's `FormalConjectures/ErdosProblems/558.lean` definitionally (`Iff.rfl`).",
        },
        {
          kind: "paragraph",
          text: "Before we prove anything, try the four kernel-verified avoiding colorings in the interactive explorer below—from the 5-guest pentagon proving $R_2(C_4) \\ge 6$ up to the 19-guest modular-arithmetic coloring proving $R_3(K_{2,3}) \\ge 20$. Click any pair of guests $(u, v)$ to watch their monochromatic common neighbors light up as solid wedges and stay strictly below the forbidden threshold $t$.",
        },
      ],
    },
    {
      id: "mathematical-integrity",
      eyebrow: "II",
      title: "Why Erdős #558 Is Still Open—And Why We Refused a Fake Proof",
      blocks: [
        {
          kind: "paragraph",
          text: "At first glance, finding a formula for $R_k(K_{s,t})$ sounds like a counting exercise. Why has it stayed open for over 45 years? Because solving it for all $(k, s, t)$ runs straight into three of the deepest unsolved bottlenecks in combinatorics:",
        },
        {
          kind: "bullets",
          items: [
            "The single-color packing wall (the Zarankiewicz problem): Before you even think about $k$ colors, ask how many edges a SINGLE graph on $n$ vertices can have without containing $K_{s,t}$. That maximum is written $\\operatorname{ex}(n, K_{s,t})$. Already for $K_{4,4}$, nobody on Earth knows the exact growth exponent of $\\operatorname{ex}(n, K_{4,4})$! It is conjectured to grow like $n^{7/4}$, while the best known lower bound is only $n^{8/5}$. That single gap leaves $R_k(K_{4,4})$ floating somewhere between $k^{5/2}$ and $k^4$.",
            "The jigsaw-packing problem: Even if you know the maximum edge count $\\operatorname{ex}(n, K_{s,t})$ for one color, proving a lower bound for $R_k(K_{s,t})$ asks you to pack $k$ edge-disjoint $K_{s,t}$-free graphs together so they cover EVERY single edge of $K_n$ with zero leftovers. Doing that cleanly usually requires deep algebraic symmetry.",
            "Mystery designs even at two colors: Exoo, Harborth, and Mengersen (1989) proved $R_2(K_{2,t}) \\le 4t - 2$, with equality if and only if a highly symmetric object called a conference graph exists on $4t - 3$ vertices (a graph where every vertex has degree $2t - 2$, adjacent pairs share $t - 2$ neighbors, and non-adjacent pairs share $t - 1$). At $t = 17$, $4t - 3 = 65$ is the smallest order where nobody knows whether such a graph exists—so even $R_2(K_{2,17}) \\in \\{65, 66\\}$ is still open!",
          ],
        },
        {
          kind: "paragraph",
          text: "Understanding why the problem is genuinely open also explains an important honesty rule in Lean 4 formalization. DeepMind's benchmark asks for a function `R : ℕ → ℕ → ℕ → ℕ` satisfying `Erdos558Statement R`. Because classical logic includes the well-ordering principle (every nonempty set of natural numbers has a smallest element, called `Nat.find` in Lean), someone could trivially define `R(k, s, t)` as 'the smallest $m$ that works,' prove it exists using a crude bound, and claim Erdős #558 is 'solved'—without ever computing a single number or proving a single genuine theorem!",
        },
        {
          kind: "paragraph",
          text: "We explicitly refuse that loophole. While `Erdos558/Summary.lean` proves `exists_erdos558Statement` solely to show that the Ramsey function is well-defined, every substantive result in our library assumes an arbitrary function `R` satisfying `Erdos558Statement R` and pins down what `R` MUST equal or lie between: exact infinite families, exact small values, a unified linear-algebra upper bound, tight asymptotic growth laws, and three genuinely new lower-bound records—all verified with zero `sorry` (no skipped steps) and zero `native_decide` (no unverified external compiler shortcut).",
        },
      ],
    },
    {
      id: "exact-infinite-families",
      eyebrow: "III",
      title: "Warming Up with Exact Families: Stars and the Parity Flip",
      blocks: [
        {
          kind: "paragraph",
          text: "When learning a hard problem, the smartest move is to start with the boundary cases where we can find an exact formula. First, what if there is only $k = 1$ color? Then every string has the same color, so we simply need enough guests to form two disjoint teams of sizes $s$ and $t$. That takes exactly $s + t$ guests: $R_1(K_{s,t}) = s + t$ (`erdos558_one_color`). Similarly, what if $s = t = 1$? A $K_{1,1}$ is just a single edge, so $2$ guests always have one edge of some color while $1$ guest has none: $R_k(K_{1,1}) = 2$ (`erdos558_one_one`).",
        },
        {
          kind: "paragraph",
          text: "The first genuinely surprising infinite family is multicolor stars, where $s = 1$ and $t$ is arbitrary (`Erdos558/BurrRoberts.lean`). A monochromatic $K_{1,t}$ is just a single guest who has at least $t$ strings of the same color attached to them—in graph terms, a vertex of degree at least $t$ in some color.",
        },
        {
          kind: "paragraph",
          text: "Start with the pigeonhole principle. Suppose you have $m$ guests and you manage to avoid $K_{1,t}$ in all $k$ colors. Then every guest has at most $t - 1$ strings of color 1, at most $t - 1$ strings of color 2, and so on across all $k$ colors. In total, a guest can be connected to at most $k(t - 1)$ other guests. Since every guest is connected to all $m - 1$ other people in the room, we must have $m - 1 \\le k(t - 1)$, so $m \\le k(t - 1) + 1$. Therefore, $R_k(K_{1,t}) \\le k(t - 1) + 2$ always!",
        },
        {
          kind: "paragraph",
          text: "Now look closely at the exact threshold $m = k(t - 1) + 1$, where there is zero slack. To avoid a monochromatic $K_{1,t}$ on $m = k(t - 1) + 1$ guests, EVERY single guest must have degree EXACTLY $t - 1$ in EVERY single color. Try $k = 2$ colors and $t = 2$ spokes: $m = 2(1) + 1 = 3$ guests, and each guest must have degree exactly $1$ in red. Can you pair up $3$ guests into red couples so everyone has exactly $1$ red partner? Of course not—$3$ is odd!",
        },
        {
          kind: "paragraph",
          text: "That tiny observation generalizes via the Handshaking Lemma: in any graph, if you add up the degrees of all vertices, every edge gets counted twice (once at each endpoint), so the sum of degrees MUST be even. When both $k$ and $t$ are even, $m = k(t - 1) + 1$ is odd and $t - 1$ is also odd, so their product $m(t - 1)$ is odd—impossible! Thus the answer drops by 1 precisely when $k$ and $t$ are both even. That is the Burr–Roberts Theorem (1973):",
        },
        {
          kind: "equation",
          label: "Burr–Roberts multicolor star Ramsey theorem (1973)",
          tex: "R_k(K_{1,t}) = R_k(K_{t,1}) = k(t - 1) + \\begin{cases} 1 & \\text{if } 2 \\mid k \\text{ and } 2 \\mid t, \\\\ 2 & \\text{otherwise.} \\end{cases}",
          caption:
            "Formalized for all $k, t \\ge 1$ as `erdos558_star_left` and `erdos558_star_right` in `Erdos558/Summary.lean`.",
        },
        {
          kind: "paragraph",
          text: "To prove this formula is sharp, we also have to BUILD avoiding colorings on $m_{\\text{avoid}} = R_k(K_{1,t}) - 1$ guests for every pair $(k, t)$. Two simple constructions cover every case in `Erdos558/BurrRoberts.lean`. When $t = 2r + 1$ is odd, place the $2kr + 1$ guests around a clock face; the circular distance between any two guests is between $1$ and $kr$, so slice those $kr$ distances into $k$ groups of $r$ distances each—every guest has $r$ clockwise and $r$ counterclockwise neighbors in each color, giving exact degree $2r = t - 1$.",
        },
        {
          kind: "paragraph",
          text: "When $t$ is even, the parity flip guarantees that $m_{\\text{avoid}}$ is ALWAYS an even number, say $p + 1$ with $p$ odd. Label $p$ guests around a circle by $0, 1, \\dots, p - 1$ and put one extra guest at the center (like a round-robin sports tournament!). In round $c \\in \\{0, \\dots, p - 1\\}$, pair every outer player $x$ with $(c - x) \\bmod p$, and pair the leftover player (where $2x \\equiv c \\pmod p$) with the center guest. This slices $K_{p+1}$ into $p$ disjoint perfect matchings (degree-1 layers). Simply bundle $t - 1$ matchings into each color, and you have a completely explicit avoiding coloring!",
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
          text: "Once both teams have size at least $2$ (starting with squares $K_{2,2} = C_4$), counting single-vertex degrees is no longer enough—we have to track pairs of vertices and their common neighbors. How do you prove an exact upper bound like $R_2(C_4) \\le 6$ or $R_3(C_4) \\le 11$ without checking millions of colorings?",
        },
        {
          kind: "paragraph",
          text: "The cleanest trick is called Turán decoupling (`ramseyProp_of_turan` in `Erdos558/Basic.lean`). Forget about the $k$ colors interacting for a moment, and ask a single-color question: what is the maximum number of edges $\\operatorname{ex}(n, K_{s,t})$ that ONE graph on $n$ vertices can contain without forming $K_{s,t}$? If you have $k$ colors, together they hold at most $k \\cdot \\operatorname{ex}(n, K_{s,t})$ edges. So if that product is strictly smaller than the total number of edges $\\binom{n}{2}$ in $K_n$, at least one color MUST exceed the threshold and contain $K_{s,t}$!",
        },
        {
          kind: "equation",
          label: "Turán decoupling criterion (ramseyProp_of_turan)",
          tex: "k \\cdot \\operatorname{ex}(n, K_{s,t}) < \\binom{n}{2} \\;\\implies\\; R_k(K_{s,t}) \\le n",
          caption:
            "Pigeonhole on edge counts: if $k$ copies of the densest possible $K_{s,t}$-free graph cannot even supply enough edges to fill $K_n$, no avoiding $k$-coloring of $K_n$ can exist.",
        },
        {
          kind: "paragraph",
          text: "Let us see Turán decoupling prove $R_2(C_4) = 6$ in real time! A 6-vertex complete graph $K_6$ has $\\binom{6}{2} = 15$ edges. Can a single $C_4$-free graph on $6$ vertices have $8$ edges? If it did, the sum of its degrees would be $16$, forcing vertices of degree $3$ or $4$; a quick check of their neighborhoods shows two vertices must share $2$ common neighbors, creating a $C_4$. Thus $\\operatorname{ex}(6, C_4) \\le 7$. With $k = 2$ colors, $2 \\cdot 7 = 14 < 15$, so one color MUST contain a $C_4$! Paired with our 5-guest pentagon, $R_2(C_4) = 6$.",
        },
        {
          kind: "paragraph",
          text: "In `Erdos558/SmallValues.lean` (`1,264` lines), we use this exact blueprint—combining an explicit avoiding witness with a completely formalized single-color Turán proof—to nail down three classic exact Ramsey numbers:",
        },
        {
          kind: "bullets",
          items: [
            "$R_2(C_4) = 6$ (`erdos558_2_2_2`): The 5-cycle $C_5$ on $K_5$ avoids $C_4$ in both colors, while $\\operatorname{ex}(6, C_4) \\le 7$ gives $2 \\cdot 7 = 14 < 15 = \\binom{6}{2}$.",
            "$R_2(K_{2,3}) = R_2(K_{3,2}) = 10$ (`erdos558_2_2_3`, `erdos558_2_3_2`): Arrange $9$ guests in a $3 \\times 3$ chessboard grid. Color two guests red if they share a row or column (the Rook's graph $K_3 \\square K_3$), and teal otherwise. No pair shares $3$ common neighbors in either color, proving $R_2(K_{2,3}) \\ge 10$. On $10$ vertices, we prove $\\operatorname{ex}(10, K_{2,3}) \\le 22$, giving $2 \\cdot 22 = 44 < 45 = \\binom{10}{2}$.",
            "$R_3(C_4) = 11$ (`erdos558_3_2_2`): Our finite-field coloring of $K_{10}$ (explained in Section VI) avoids $C_4$ in all 3 colors, while an exhaustive degree-sequence analysis proves $\\operatorname{ex}(11, C_4) \\le 18$, giving $3 \\cdot 18 = 54 < 55 = \\binom{11}{2}$.",
          ],
        },
        {
          kind: "paragraph",
          text: "The same module also formalizes a celebrated recent milestone, $20 \\le R_3(K_{2,3}) \\le 22$ (`erdos558_3_2_3_bounds`). For the lower bound, label $19$ guests by remainders modulo $19$ ($\\mathbb{Z}_{19}$) and color each edge $(u, v)$ by which of three symmetric cubic-residue buckets $(u - v) \\bmod 19$ lands in: $S_0 = \\{1,7,8,11,12,18\\}$, $S_1 = \\{2,3,5,14,16,17\\}$, or $S_2 = \\{4,6,9,10,13,15\\}$. Every pair of guests shares only $1$ or $2$ common neighbors per color, never $3$! The upper bound $22$ drops out in one line from our linear-algebra eigenvalue theorem in Section V. (In December 2026, Reid Ryo Kawane closed the final gap $R_3(K_{2,3}) = 20$ via Turán decoupling, proving $\\operatorname{ex}(20, K_{2,3}) = 63$ with $3 \\cdot 63 = 189 < 190$ using 1,015 linear-programming duals and 495 computer-checked SAT proofs.)",
        },
      ],
    },
    {
      id: "spectral-upper-bounds",
      eyebrow: "V",
      title: "Double Counting and the Linear-Algebra Eigenvalue Obstruction",
      blocks: [
        {
          kind: "paragraph",
          text: "Case-by-case proofs work for $K_6$ or $K_{11}$, but how do we prove upper bounds for ALL $(k, s, t)$ at once? Here we use one of the cleanest arguments in combinatorics—the Kővári–Sós–Turán double-counting method—followed by a jaw-dropping piece of undergraduate linear algebra.",
        },
        {
          kind: "paragraph",
          text: "Take any single $K_{s,t}$-free graph $G$ on $m$ vertices, and count how many 'claws' $(w, A)$ it contains, where $w$ is a center vertex and $A$ is a set of $s$ distinct neighbors of $w$. Count these claws two ways:",
        },
        {
          kind: "bullets",
          items: [
            "By the center vertex $w$: A vertex $w$ with $\\deg_G(w)$ neighbors can choose $s$ of them in $\\binom{\\deg_G(w)}{s}$ ways. Summing over all $w$ gives $\\sum_w \\binom{\\deg_G(w)}{s}$ claws.",
            "By the $s$-element team $A$: There are $\\binom{m}{s}$ possible teams $A$ of size $s$. If ANY team $A$ were chosen by $t$ or more centers $w$, those $t$ centers plus $A$ would form a forbidden $K_{s,t}$! So each team $A$ appears at most $t - 1$ times, giving at most $(t - 1)\\binom{m}{s}$ claws in total.",
          ],
        },
        {
          kind: "paragraph",
          text: "Comparing the two counts yields $\\sum_w \\binom{\\deg_G(w)}{s} \\le (t - 1)\\binom{m}{s}$. Now add this inequality across all $k$ colors. Because the binomial function $d \\mapsto \\binom{d}{s}$ bends upward (it is convex—just like $x^2$ in calculus!), the sum $\\sum \\binom{d_i}{s}$ is minimized when every vertex splits its $m - 1$ edges as evenly as possible among the $k$ colors, giving degree $(m - 1)/k$ in each color. In `Erdos558/UpperBounds.lean`, we prove this discrete Jensen inequality using purely integer tangent lines (`choose_tangent_ineq`), deriving the Chung–Graham upper bound:",
        },
        {
          kind: "equation",
          label: "Pure-N Chung–Graham bound and sharp s = 2 specialization",
          tex: "R_k(K_{s,t}) \\le (t - 1)k^s + \\left(\\frac{s(s-1)}{2} + 1\\right)k + 1, \\qquad R_k(K_{2,t}) \\le (t - 1)k^2 + k + 2",
          caption:
            "Formalized as `ramsey_le_kst_general` and `ramsey_le_k2t_kst` in `Erdos558/UpperBounds.lean`. Notice the exponent of $k$ matches the smaller team size $s$: quadratic ($k^2$) for $K_{2,t}$ and cubic ($k^3$) for $K_{3,3}$.",
        },
        {
          kind: "paragraph",
          text: "Now zoom in on the boundary vertex count $n = (t - 1)k^2 + k + 1$ for $K_{2,t}$—just ONE guest below Chung–Graham's bound. Plugging $n$ into the double-counting formula reveals a miracle: $n - 1 = kd$ where $d = (t - 1)k + 1$, and BOTH sides of the claw inequality match to the exact integer! Because $d \\mapsto \\binom{d}{2}$ is strictly convex, there is zero wiggle room anywhere: if an avoiding $k$-coloring of $K_n$ existed, EVERY color class $G$ would have to be ultra-symmetric (`k2t_avoiding_extremal_regular`): every vertex must have exact degree $d = (t - 1)k + 1$, and every single pair of distinct vertices must share EXACTLY $\\lambda = t - 1$ common neighbors!",
        },
        {
          kind: "paragraph",
          text: "This is where undergraduate linear algebra delivers a knockout punch (`Erdos558/SpectralUpperBounds.lean`). Represent color $0$ by its $n \\times n$ adjacency matrix $A$: put $A_{u,v} = 1$ if edge $(u, v)$ has color $0$, and $0$ otherwise. Because edges are undirected, $A$ is real and symmetric—so by the Spectral Theorem from linear algebra, $A$ is diagonalizable with $n$ real eigenvalues!",
        },
        {
          kind: "paragraph",
          text: "Now compute the matrix square $A^2$. The $(u, v)$ entry of $A^2$ counts how many 2-step walks go from $u$ to $v$ in color $0$. For $u = v$, a 2-step walk just steps out to a neighbor and back, so $(A^2)_{u,u} = d$. For $u \\ne v$, a 2-step walk goes through a common neighbor of $u$ and $v$, so $(A^2)_{u,v} = \\lambda = t - 1$! Writing $I$ for the identity matrix, $J$ for the all-ones matrix, and $m := d - \\lambda = (t - 1)(k - 1) + 1$, we get two crisp matrix equations: $AJ = dJ$ and $A^2 = mI + \\lambda J$.",
        },
        {
          kind: "paragraph",
          text: "Watch how cleanly we peel off the trivial all-ones eigenvector. Define the shifted symmetric matrix $B := A - \\frac{d}{n}J$. Since $AJ = dJ$ and $J^2 = nJ$, you can check in one line that $BJ = 0$ and $B^2 = mI - \\frac{m}{n}J$, which immediately multiplies by $B$ to give $B^3 = mB$! That polynomial equation means EVERY eigenvalue $\\mu$ of $B$ satisfies $\\mu^3 = m\\mu$, so $\\mu$ can ONLY be $0$, $+\\sqrt{m}$, or $-\\sqrt{m}$!",
        },
        {
          kind: "equation",
          label: "Shifted adjacency polynomial and spectral trace integrality",
          tex: "B^3 = m B, \\quad \\operatorname{tr}(B) = -d, \\quad \\operatorname{tr}(B^2) = m(n - 1) \\;\\implies\\; \\exists\\, s \\in \\mathbb{N},\\; s^2 = m \\;\\land\\; s \\mid d \\;\\land\\; 2 \\mid \\left(n - 1 + \\frac{d}{s}\\right)",
          caption:
            "Follow the trace! Let $P$ be the number of eigenvalues equal to $+\\sqrt{m}$, and $N$ be the number equal to $-\\sqrt{m}$. Remember $\\operatorname{tr}(B)$ is the sum of diagonal entries (all $-d/n$, so $\\operatorname{tr}(B) = -d$) AND the sum of eigenvalues $(P - N)\\sqrt{m}$. Thus $(N - P)\\sqrt{m} = d$, forcing $\\sqrt{m}$ to be a positive integer $s$ dividing $d$! Meanwhile $\\operatorname{tr}(B^2) = (P + N)m = m(n - 1)$ gives $P + N = n - 1$, so $2N = (n - 1) + d/s$ MUST be even!",
        },
        {
          kind: "example",
          label: "Unified spectral upper bound and 6-line C_4 proof (SpectralUpperBounds.lean)",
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
            "Look how effortlessly this kills $C_4$ ($t = 2$) for ALL $k \\ge 2$: here $m = k$ and $d = k + 1$. If $s^2 = k$ and $s \\mid k + 1$, then $s$ divides both $k$ and $k + 1$, so $s$ divides $1$, forcing $k = 1$—contradiction! That proves $R_k(C_4) \\le k^2 + k + 1$ for every $k \\ge 2$ in six lines, and knocks 1 vertex off Chung–Graham across all seven frontier instances ($R_3(K_{2,3}) \\le 22$, $R_3(K_{2,4}) \\le 31$, $R_4(K_{2,3}) \\le 37$, $R_3(K_{2,5}) \\le 40$, $R_4(K_{2,4}) \\le 53$, $R_5(K_{2,3}) \\le 56$, $R_4(K_{2,5}) \\le 69$).",
        },
      ],
    },
    {
      id: "algebraic-lower-bounds",
      eyebrow: "VI",
      title: "Building Avoiding Colorings from Algebra: Finite Fields and Norm Graphs",
      blocks: [
        {
          kind: "paragraph",
          text: "Our upper bounds say $R_k(C_4) \\le k^2 + k + 1$ and $R_k(K_{3,3}) \\le 2k^3 + 4k + 1$. Are those exponents $k^2$ and $k^3$ actually sharp? If you simply color every edge of $K_m$ at random (each edge independently picking one of $k$ colors), you fall way short: random colorings only avoid $C_4$ up to roughly $k^{3/2}$ vertices instead of $k^2$, and $K_{3,3}$ up to $k^2$ instead of $k^3$. To reach the true optimal growth rates, we need structured algebraic rules where solving for common neighbors reduces to solving a tiny system of equations!",
        },
        {
          kind: "paragraph",
          text: "Let us build the first construction from scratch (`Erdos558/LowerBoundsC4.lean`, following Lazebnik–Woldar 2000 and Ling 2003). Take a finite field $F$ of size $q$—if you haven't met finite fields yet, just picture arithmetic modulo a prime $q = p$ (like $\\{0, 1, 2\\} \\bmod 3$), where you can add, subtract, multiply, and divide by any nonzero number! (Finite fields actually exist for every prime power $q = p^r$.) Place $q^2$ guests on the $q \\times q$ grid $F \\times F$, plus one extra guest called $\\infty$, giving $q^2 + 1$ guests in total.",
        },
        {
          kind: "paragraph",
          text: "Assign each edge a color in $F$ (so we use $q$ colors!) using the sleek algebraic formula $c((x_1, y_1), (x_2, y_2)) = x_1 x_2 + y_1 + y_2$, and give every edge from $\\infty$ to $(x, y)$ the color $x$. Why can NO pair of guests share $2$ common neighbors in the same color $c$? Suppose $(w_1, w_2)$ is a common neighbor of two distinct grid guests $(x_1, y_1)$ and $(x_2, y_2)$ in color $c$. Then:",
        },
        {
          kind: "bullets",
          items: [
            "Equation 1: $x_1 w_1 + y_1 + w_2 = c$, and Equation 2: $x_2 w_1 + y_2 + w_2 = c$.",
            "Subtract Equation 2 from Equation 1! Both $w_2$ and $c$ cancel out completely, leaving the linear equation $(x_1 - x_2) w_1 = y_2 - y_1$.",
            "If $x_1 = x_2$, then $y_1 \\ne y_2$, so $0 = y_2 - y_1$ has ZERO solutions (though $\\infty$ can contribute 1 common neighbor when $c = x_1$, still at most 1 total!). If $x_1 \\ne x_2$, we can divide by $x_1 - x_2$ in our field $F$, uniquely fixing $w_1$ and therefore uniquely fixing $w_2 = c - y_1 - x_1 w_1$—at most ONE common neighbor!",
          ],
        },
        {
          kind: "paragraph",
          text: "At $q = 3$, this gives a 3-coloring of $K_{10}$ avoiding $C_4$, proving $R_3(C_4) \\ge 11$! In general, for every prime power $q$, it proves $q^2 + 2 \\le R_q(C_4) \\le q^2 + q + 1$. And for any $k \\ge 2$ that is not a prime power, Bertrand's postulate (there is always a prime $q$ with $k/2 < q \\le k$) gives $\\lfloor k^2 / 4 \\rfloor + 2 \\le R_k(C_4) \\le k^2 + k + 1$!",
        },
        {
          kind: "paragraph",
          text: "What about $K_{2,t}$ when $t \\ge 3$? Now we are allowed up to $L = t - 1$ common neighbors per pair, so we want our subtracted equation to have $L$ solutions instead of $1$! In `Erdos558/LowerBoundsK2t.lean` (`1,267` lines), we formalize two ways to do that. First, when $k = p^a$ and $L = p^b$ share a prime base $p$, Lazebnik–Mubayi (2002) replaces $x_1 x_2$ by $\\pi(x_1 x_2)$ where $\\pi$ is a linear map from a bigger vector space $\\mathbb{F}_{p^{a+b}}$ down to $\\mathbb{F}_p^a$ whose kernel (the set of inputs sent to $0$) has exact size $L = p^b$. Subtracting the two color equations puts $(x_1 - x_2)w_1$ in a shifted copy of that kernel—allowing at most $L$ solutions and proving $R_k(K_{2, L+1}) \\ge L k^2 + 1$! That instantly certifies $R_3(K_{2,4}) \\ge 28$, $R_4(K_{2,3}) \\ge 33$, and $R_4(K_{2,5}) \\ge 65$.",
        },
        {
          kind: "paragraph",
          text: "Second, to handle EVERY integer $t \\ge 2$ (not just prime powers $L = p^b$), we also formalize a Füredi-style quotient coloring: take nonzero 2D vectors over a large finite field $F$, group together vectors that differ by multiplying by an element of a small subgroup $H$ of size $L = t - 1$, and color pairs using the symmetric dot-like product $u_1 v_2 + u_2 v_1$ (mod $H$). Because $H$ has size $L$, each equation has at most $L$ solutions; using Euler's totient theorem (`Nat.ModEq.pow_totient`) to produce arbitrarily large prime powers $q \\equiv 1 \\pmod L$, we prove that $R_k(K_{2,t})$ grows like $(t - 1)k^2$ with the EXACT leading constant $t - 1$ for every $t \\ge 2$!",
        },
        {
          kind: "paragraph",
          text: "Finally, how do we reach the cubic bound $k^3$ for $K_{3,3}$ (`Erdos558/LowerBoundsK33.lean`, `863` lines)? Remember how complex numbers $\\mathbb{C} = \\{a + bi\\}$ have a multiplicative norm $N(a + bi) = a^2 + b^2$? Over $\\mathbb{Z}_p$ for any odd prime $p$, pick a number $d$ that is not a perfect square mod $p$, and build the exact same 2D number system $E = \\{a + b\\sqrt{d}\\}$ (`QuadExt (ZMod p) d`) with multiplicative norm $N(a + b\\sqrt{d}) = a^2 - d b^2 \\in \\mathbb{Z}_p$! Place $p^3 - p^2$ guests on pairs $(X, a)$ with $X \\in E$ and $a \\in \\mathbb{Z}_p \\setminus \\{0\\}$, and color edges $(X, a) \\leftrightarrow (Y, b)$ by $N(X + Y) / (ab) \\in \\mathbb{Z}_p \\setminus \\{0\\}$ (using $p - 1$ colors). Alon, Rónyai, and Szabó (1999) showed that if three guests share a common neighbor $(Y, b)$, substituting $Z = (X_1 + Y)^{-1}$ turns the norm equations into a single quadratic equation over the field $E$—which has at most $2$ roots, making $K_{3,3}$ impossible! That gives our unconditional cubic sandwich $\\lfloor k/4 \\rfloor^3 + 1 \\le R_k(K_{3,3}) \\le 2k^3 + 4k + 1$.",
        },
        {
          kind: "equation",
          label: "Two-sided asymptotic sandwiches proved in Erdos558.Summary",
          tex: "q^2 + 2 \\le R_q(C_4) \\le q^2 + q + 1, \\qquad R_k(K_{2,t}) = \\Theta_t(k^2)\\text{ (const. }t-1\\text{)}, \\qquad \\left\\lfloor \\frac{k}{4} \\right\\rfloor^3 + 1 \\le R_k(K_{3,3}) \\le 2k^3 + 4k + 1",
          caption:
            "Across $s = 1, 2, 3$, our Lean 4 library pins down the exact polynomial growth rate: linear ($k$) for stars, quadratic with exact constant $(t - 1)k^2$ for $K_{2,t}$, and cubic ($k^3$) for $K_{3,3}$.",
        },
        {
          kind: "paragraph",
          text: "Explore all seven frontier intervals and compare our lower and upper bounds across $k$ colors in the interactive asymptotics explorer below.",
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
          text: "When we lined up our seven spectral upper bounds against Lazebnik–Mubayi's finite-field lower bounds, a glaring blind spot jumped out. Lazebnik–Mubayi ONLY works when the color count $k$ and the codegree cap $L = t - 1$ are powers of the EXACT SAME prime $p$—like $(k, L) = (3, 3)$ for $R_3(K_{2,4})$ or $(4, 2)$ for $R_4(K_{2,3})$. Whenever $k$ and $L$ are coprime—like $(k, L) = (3, 4)$, $(4, 3)$, or $(5, 2)$—there is no common prime $p$ to build a finite-field linear map! As a result, $R_3(K_{2,5})$, $R_4(K_{2,4})$, and $R_5(K_{2,3})$ had no matching quadratic lower bounds in Radziszowski's Dynamic Survey (DS1.18, April 2026).",
        },
        {
          kind: "paragraph",
          text: "To break through that barrier, we asked a stripped-down, first-principles question: forget finite fields completely! Suppose we simply want to color pairs of vertices $(x, y)$ and $(x', y')$ using the formula $c((x, y), (x', y')) = F_{x, x'} + y + y'$, where $y, y'$ live in ANY finite abelian group $(G, +)$ of size $k$ (for instance, $\\mathbb{Z}_3 = \\{0, 1, 2\\} \\bmod 3$, $\\mathbb{Z}_5$, or 2-bit strings $\\{00, 01, 10, 11\\}$ added by bitwise XOR), and $F$ is an $m \\times m$ table of entries from $G$. What EXACT rule must the table $F$ obey so that the coloring is symmetric and avoids $K_{2, L+1}$?",
        },
        {
          kind: "paragraph",
          text: "Do the exact same subtraction trick from Section VI! First, to make the color of edge $(u, v)$ equal the color of $(v, u)$, we just need $F$ to be symmetric: $F_{i,j} = F_{j,i}$. Second, suppose $(u, v)$ is a common neighbor of two distinct vertices $(x_1, y_1)$ and $(x_2, y_2)$ in color $c$. Subtracting the two edge equations $F_{x_1, u} + y_1 + v = c$ and $F_{x_2, u} + y_2 + v = c$ cancels both $v$ and $c$, leaving $F_{x_1, u} - F_{x_2, u} = y_2 - y_1$ (and once $u$ is found, $v = c - y_1 - F_{x_1, u}$ is uniquely locked in!).",
        },
        {
          kind: "paragraph",
          text: "Look at what that means: if $x_1 = x_2$, then $y_1 \\ne y_2$ gives $0 = y_2 - y_1$, which has ZERO solutions! And if $x_1 \\ne x_2$, the number of common neighbors is simply the number of columns $u$ where row $x_1$ minus row $x_2$ equals the target difference $d = y_2 - y_1$! So as long as EVERY pair of distinct rows in $F$ has difference $d$ in at most $L$ columns, the resulting coloring on $km$ vertices is GUARANTEED to avoid $K_{2, L+1}$! Matrices with this exact balanced-difference property are called Symmetric Generalized Hadamard (GH) matrices, and we formalized this 15-line theorem as `hasAvoidingColoring_of_symmGH` in `Erdos558/Frontier.lean`:",
        },
        {
          kind: "equation",
          label: "Symmetric Generalized Hadamard Coloring Lemma (hasAvoidingColoring_of_symmGH)",
          tex: "F = F^\\top \\in G^{m \\times m},\\quad \\forall\\, i \\ne j,\\; \\forall\\, d \\in G,\\; \\bigl|\\{u : F_{i,u} - F_{j,u} = d\\}\\bigr| \\le L \\;\\implies\\; R_k(K_{2, L+1}) \\ge km + 1",
          caption:
            "No finite-field multiplication needed! Any symmetric $m \\times m$ matrix over an abelian group $G$ of order $k$ whose row differences each hit every group element at most $L$ times automatically produces a $K_{2, L+1}$-free $k$-coloring of $K_{km}$.",
        },
        {
          kind: "paragraph",
          text: "Think about how drastically this compresses the search! Coloring $K_{48}$ directly means choosing $\\binom{48}{2} = 1,128$ edge colors; finding a $12 \\times 12$ symmetric GH matrix requires choosing only $\\binom{12+1}{2} = 78$ entries! Using a fast C search engine (`scripts/search_gh_all.py`) over $\\mathbb{Z}_3$, the 2-bit XOR Klein four-group $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$, and $\\mathbb{Z}_5$, we discovered explicit symmetric GH matrices hitting the full $m = kL$ quadratic density $Lk^2$ in ALL THREE coprime frontier regimes:",
        },
        {
          kind: "bullets",
          items: [
            "$R_3(K_{2,5}) \\in [37, 40]$ (gap 3, `erdos558_3_2_5_bounds`): A $12 \\times 12$ Symmetric $\\mathrm{GH}(\\mathbb{Z}_3, 4)$ matrix builds a 3-coloring of $K_{36}$ with 210 edges per color and maximum codegree $4$—jumping 5 vertices past our $\\mathbb{Z}_{31}$ baseline.",
            "$R_4(K_{2,4}) \\in [49, 53]$ (gap 4, `erdos558_4_2_4_bounds`): A $12 \\times 12$ Symmetric $\\mathrm{GH}(\\mathbb{Z}_2 \\times \\mathbb{Z}_2, 3)$ matrix builds a 4-coloring of $K_{48}$ with 282 edges per color and maximum codegree $3$. (Crucially, bitwise XOR $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$ succeeds where cyclic $\\mathbb{Z}_4$ hits parity walls!)",
            "$R_5(K_{2,3}) \\in [51, 56]$ (gap 5, `erdos558_5_2_3_bounds`): A $10 \\times 10$ Symmetric $\\mathrm{GH}(\\mathbb{Z}_5, 2)$ matrix builds a 5-coloring of $K_{50}$ with 245 edges per color and maximum codegree $2$.",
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
            "Because checking symmetry and row differences only inspects a $12 \\times 12$ or $10 \\times 10$ table, Lean's trusted kernel checks all three witnesses in fractions of a second via pure `decide`—zero external trust required.",
        },
        {
          kind: "paragraph",
          text: "Inspect all three discovered Symmetric GH matrices interactively below. Click any two row buttons to subtract them live in their group ($\\mathbb{Z}_3$, $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$ XOR, or $\\mathbb{Z}_5$) and watch every single group element appear with exact multiplicity $L$—visually proving why no monochromatic $K_{2, L+1}$ can ever form.",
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
          text: "Every single proof in this paper compiles cleanly from scratch in `leanprover/lean4:v4.35.0` with `mathlib` `v4.35.0` via `lake build`, producing 0 errors, 0 compiler warnings, 0 `sorry`, 0 `admit`, and 0 `native_decide`. An automated axiom audit confirms that all 23 master declarations in `Erdos558.Summary` depend exclusively on Lean's three standard mathematical axioms (`propext`, `Classical.choice`, `Quot.sound`), and our standalone Python script `scripts/verify_all_data.py` independently brute-force verifies every matrix in `data/` with zero violations.",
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
          text: "Click any module in the interactive dependency DAG below to trace its upstream imports, downstream dependents, and key theorems, and jump straight to the live source file on GitHub.",
        },
        {
          kind: "paragraph",
          text: "What remains open—and where are the sharpest next attacks? On the lower-bound side, our 24-core C local-search engines (`~140M moves/s`) ruled out Cayley-graph colorings across the remaining tight same-prime gaps and mapped tantalizing near-misses: $56$ violations on $K_{28}$ for $R_3(K_{2,4})$, just $16$ violations out of $2,112$ pairs on $K_{33}$ for $R_4(K_{2,3})$, and a rigid $10$-violation wall on $K_{27}$ for $R_5(C_4)$.",
        },
        {
          kind: "paragraph",
          text: "On the upper-bound side, our degree-sequence pruning script (`scripts/turan_upper_analysis.py`) flags two prime Kawane-style Turán decoupling targets—and proves a third cannot work by decoupling alone:",
        },
        {
          kind: "bullets",
          items: [
            "Prime target #1 — $R_4(K_{2,3}) \\le 36$ via $\\operatorname{ex}(36, K_{2,3}) \\le 157$: Since $\\binom{36}{2} = 630$ and $4 \\cdot 157 = 628 < 630$, proving $\\operatorname{ex}(36, K_{2,3}) \\le 157$ immediately narrows $R_4(K_{2,3})$ to $[33, 36]$. Exact degree-sequence pruning leaves only 2,051 surviving sequences—five times fewer than the 10,354 sequences Kawane refuted for $R_3(K_{2,3}) = 20$!",
            "Prime target #2 — $R_3(K_{2,4}) \\le 30$ via $\\operatorname{ex}(30, K_{2,4}) \\le 144$: Since $\\binom{30}{2} = 435 = 3 \\cdot 145$, proving $\\operatorname{ex}(30, K_{2,4}) \\le 144$ immediately tightens $R_3(K_{2,4})$ to $[28, 30]$; exactly 15,681 degree sequences survive Layer-1 pruning.",
            "Decoupling ruled out for $R_5(C_4) \\le 28$: Our search built a 76-edge $C_4$-free graph on 28 vertices, proving $\\operatorname{ex}(28, C_4) \\ge 76$ and $5 \\cdot 76 = 380 > 378 = \\binom{28}{2}$—so any proof of $R_5(C_4) \\le 28$ must analyze genuine multi-color interactions rather than single-color Turán bounds.",
            "Beyond $s \\le 3$: Pinning down the growth rate of $R_k(K_{4,4})$ remains tied to the famous Zarankiewicz conjecture for $\\operatorname{ex}(n, K_{4,4})$.",
          ],
        },
      ],
    },
  ],
};
