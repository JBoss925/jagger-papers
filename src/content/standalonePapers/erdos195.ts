import type { PaperDocument } from "@jagger-ui/types/content";
import erdos195Preview from "../../assets/erdos-195-preview.svg";

export const erdos195Paper: PaperDocument = {
  slug: "erdos-195",
  title:
    "Erdős Problem #195 in Lean 4: Continuous Bit-Flip Resolution, Mixed-Radix Dichotomy, Ambient-Halo CEGAR, and a 102-Node Langlands Campaign",
  subtitle:
    "An undergraduate-friendly guide, 102-node Living Knowledge Graph, and 14-module (14,309-line) zero-sorry Lean 4 formalization resolving Continuous Erdős #195 (3 ≤ k_cont ≤ 4) and all mixed-radix digit maps (k = 4), proving C < 15/7 impossibility in 7 lines, and certifying limsup T_f(r)/r ≥ 3.4708 in exact ℚ.",
  authors: ["Jagger Brulato"],
  date: "2026",
  abstract:
    "Imagine trying to write down EVERY integer—positive, zero, and negative—in one infinite sequence $f(0), f(1), f(2), \\dots$ without ever repeating or skipping a single number. No matter how cleverly you scramble them, what is the largest length $k$ of an evenly spaced arithmetic progression (like `3, 7, 11, 15` or `20, 14, 8, 2`) that MUST appear in strictly increasing or decreasing order from left to right? That puzzle is Erdős Problem #195. It is known that $k$ is either $3$ or $4$, yet settling $3$ versus $4$ remains genuinely open—even after Ho's September 2026 proof that on the non-negative integers $\\mathbb{N}$ alone you CAN avoid length $4$. Written from the ground up for an undergraduate with calculus, linear algebra, and introductory number theory, this paper presents our 102-node, 491-edge Living Knowledge Graph (`76.78%` cross-domain bridges across `12` fields of math) and our `14`-submodule (+ root), `14,309`-line, zero-`sorry`, zero-`native_decide` Lean 4.35.0 library (`351` public / `416` total theorems, `451/451` public declarations strictly on standard axioms, `2,874` Lake jobs). Highlights include: (1) resolving the continuous real-line twin down to the exact bracket $3 \\le k_{\\mathrm{cont}}^{\\mathrm{a.e.}}([0, \\infty) \\to \\mathbb{R}) \\le 4$ via the binary bit-flip involution $h(x) = x \\oplus \\frac{1}{3}$ on staggered polarity shells $(R, s) = (4, 2)$, together with a 10-line theorem proving $k_{\\mathrm{cont}}^{\\mathrm{mixed\\text{-}radix}}([0, 1)) = 4$ for every mixed-radix digit map; (2) uncovering a 5-way spectral unification onto `(1, 0, 3, 2)` and proving sharp thresholds on smooth circles ($m_0^{\\mathrm{single}}(\\mathbb{T}) = 5$, $M_{\\mathrm{line}} = 29$, aspect ratio $\\rho^* = 2$); (3) a zero-branching 7-line proof ruling out every bounded-ratio ordering with $C < 15/7$ on $\\mathbb{Z}$; (4) our Forced-Precedence Digraph $D^{(\\infty)}(P_n)$ and Sound Ambient-Halo CEGAR solver slashing extinction radii by up to `29.2%` (DRAT-certified through $c = 3.75$; solver-verified UNSAT through $c = 4.25$); and (5) a zero-float exact rational ($\\mathbb{Q}$) prefix flag-algebra certificate proving $\\limsup T_f(r)/r \\ge 3.4708023376$.",
  description:
    "An undergraduate-friendly research paper and four interactive laboratories presenting our 14-module, 14,309-line Lean 4 formalization and 102-node Living Knowledge Graph for Erdős Problem #195: Continuous bit-flip resolution ($3 \\le k_{\\mathrm{cont}}^{\\mathrm{a.e.}} \\le 4$), Universal Mixed-Radix $k = 4$, 7-line $C < 15/7$ impossibility, Sound Ambient-Halo CEGAR $D^{(\\infty)}$, and exact $\\mathbb{Q}$ flag certificate `3.4708`.",
  categories: ["Formal Verification", "Research Notes", "Systems"],
  tags: [
    "Lean 4",
    "Mathlib",
    "Additive Combinatorics",
    "Arithmetic Progressions",
    "Erdős Problems",
    "Continuous Dynamics",
    "Flag Algebras",
    "Formal Verification",
  ],
  repoUrl: "https://github.com/JBoss925/erdos-problems/tree/main/195",
  hasDocs: false,
  previewImage: erdos195Preview,
  previewAlt:
    "Overview plate of the 14-module Lean 4 formalization and 102-node Living Knowledge Graph for Erdős Problem #195 showing h(x) = x XOR 1/3, Staggered (4,2) Polarity Shells, the P_16 ambient-halo 4-cycle, CEGAR extinction cascade, and exact rational 3.4708 flag certificate",
  previewCaption:
    "Summary plate of `JBoss925/erdos-problems/195` (`14` submodules + root `Erdos195.lean`, `14,309` LOC, `351` public / `416` total theorems, `102`-node Living Knowledge Graph): exact continuous counterpart of Adenwalla ($3 \\le k_{\\mathrm{cont}}^{\\mathrm{a.e.}} \\le 4$), Universal Mixed-Radix $k = 4$, Ambient-Halo CEGAR $D^{(\\infty)}$, and zero-float exact $\\mathbb{Q}$ flag certificate `3.4708023376`.",
  actionLinks: [
    {
      label: "Browse Lean 4 & KG Repository",
      href: "https://github.com/JBoss925/erdos-problems/tree/main/195",
      description:
        "Inspect all 14 Lean 4.35.0 submodules (`14,309` LOC), 102-node Obsidian Living Knowledge Graph, and 6-Corridor lab engines",
    },
    {
      label: "DeepMind Formal Conjectures #195",
      href: "https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/195.lean",
      description:
        "Compare our verbatim `Erdos195Answer` predicate directly against Google DeepMind's benchmark (`rfl` match)",
    },
    {
      label: "erdosproblems.com/195",
      href: "https://www.erdosproblems.com/195",
      description:
        "Canonical problem page, Adenwalla (2022) upper bound, and 2026 community breakthroughs",
    },
  ],
  audioSamples: [],
  sections: [
    {
      id: "the-infinite-line-puzzle",
      eyebrow: "I",
      title: "Shuffling All Integers Without Four in a Row: What Erdős Problem #195 Asks",
      blocks: [
        {
          kind: "paragraph",
          text: "Grab an infinitely long sheet of paper and try to write down EVERY integer—positive, zero, and negative—in one single line: $f(0), f(1), f(2), f(3), \\dots$ so that every integer appears once and only once (a bijection $f : \\mathbb{N} \\simeq \\mathbb{Z}$). For example, the most obvious listing goes `0, 1, -1, 2, -2, 3, -3, 4, -4, ...`.",
        },
        {
          kind: "paragraph",
          text: "Now look inside that list for a monotone $k$-term arithmetic progression ($k$-AP): $k$ equally spaced numbers $a, a + d, a + 2d, \\dots, a + (k - 1)d$ (with step $d \\ne 0$) that appear from left to right in your list—they do NOT need to be adjacent, just in order! In our naive list `0, 1, -1, 2, -2, 3, -3, ...`, you immediately spot `0, 1, 2, 3, 4, ...` of arbitrary length! What if you scramble the integers as wildly as you can? Erdős Problem #195 asks: what is the LARGEST $k$ such that EVERY bijection $f : \\mathbb{N} \\simeq \\mathbb{Z}$ is forced to contain a monotone $k$-AP?",
        },
        {
          kind: "paragraph",
          text: "You can prove $k \\ge 3$ in literally three sentences (`unavoidable_three` in `Erdos195/Basic.lean`)! Look at the very first number you print, $a = f(0)$, and the second number you print, $b = f(1)$. Since $f$ is a bijection, $b \\ne a$, so the third arithmetic-progression partner $c = 2b - a$ is distinct from both $a$ and $b$. Because $c$ has NOT appeared at index $0$ or $1$, it MUST appear at some later index $j > 1$—giving $0 < 1 < j$ with values $(a, b, 2b - a)$, an unavoidable monotone 3-AP!",
        },
        {
          kind: "paragraph",
          text: "Can you avoid monotone 5-APs? YES! In 2022, Adenwalla built an explicit 5-AP-free bijection of $\\mathbb{Z}$, proving $k \\le 4$! How does it work? Slice $\\mathbb{Z}$ into exponentially growing rings ('annuli') bounded by powers of $8$, and inside consecutive rings alternate the order of remainders modulo $8$ between `(0, 4, 2, 6, 1, 5, 3, 7)` and its reverse `(7, 3, 5, 1, 6, 2, 4, 0)`. That parity-interleaved ordering kills every internal 3-AP and every 2+2 cross-ring 4-AP, making a 5-AP impossible! We formalized Adenwalla's entire construction from scratch in `Erdos195/UpperBound.lean` (`1,107` lines, `49` theorems), machine-checking the exact bracket $k \\in \\{3, 4\\}$.",
        },
        {
          kind: "flow",
          label: "Erdős #195 6-Corridor Langlands and Lean 4 formalization campaign",
          stages: [
            "DeepMind #195 Spec",
            "102-Node Living KG",
            "Continuous h(x) = x ⊕ 1/3",
            "C < 15/7 & (2,3) Rigidity",
            "Ambient-Halo CEGAR D^(∞)",
            "Exact Q 3.4708 Flag Cert",
          ],
          caption:
            "Six parallel cross-domain research corridors unified through a 102-node, 491-edge Living Knowledge Graph (`76.78%` cross-domain bridges) and machine-checked across 14 Lean 4.35.0 submodules (`14,309` LOC, `351` public / `416` total theorems, `0` sorry).",
        },
        {
          kind: "paragraph",
          text: "In September 2026, Boon Suan Ho astonished the math community by solving the non-negative twin (Erdős Problem #196): he built an explicit 4-AP-free bijection of $\\mathbb{N} = \\{0, 1, 2, \\dots\\}$, proving $k(\\mathbb{N}) = 3$. Why did his proof not automatically solve $\\mathbb{Z}$? Because on $\\mathbb{N}$, zero acts as a one-way cliff! If you print $a$ before $b$ with $b < a$, walking backwards $a, b, 2b - a, 3b - 2a$ quickly plunges below $0$ and falls off the universe—so those progressions simply do not exist! On $\\mathbb{Z}$, negative numbers stretch forever, allowing balanced `(-, -, +, +)` progressions to bridge across zero and wreck every static lift of Ho's method.",
        },
        {
          kind: "equation",
          label: "Erdős Problem #195 and Verified Bracket (Erdos195/Statement.lean & UpperBound.lean)",
          tex: "\\operatorname{Erdos195Answer}(k) \\;:\\Longleftrightarrow\\; k = \\sup\\bigl\\{m \\in \\mathbb{N} \\mid \\forall f : \\mathbb{N} \\simeq \\mathbb{Z},\\; \\operatorname{HasMonotoneAP}(f, m)\\bigr\\} \\;\\implies\\; k \\in \\{3, 4\\}",
          caption:
            "Honest status: full discrete Erdős Problem #195 remains genuinely OPEN at $k \\in \\{3, 4\\}$. Rather than pushing one narrow heuristic, we built a Living Knowledge Graph and attacked the problem simultaneously from six distant areas of mathematics—solving major continuous and structural subproblems completely in Lean 4.",
        },
        {
          kind: "example",
          label: "Verbatim DeepMind specification and verified bracket (Erdos195/Statement.lean)",
          language: "lean",
          code: `def List.IsAPOfLengthWith (s : List α) (l : ℕ) (a d : α) : Prop :=
  s = (List.range l).map (fun n ↦ a + n • d) ∨
  s = (List.range l).reverse.map (fun n ↦ a + n • d)

def HasMonotoneAP {β : Type*} [Preorder β] (f : β → α) (k : ℕ) : Prop :=
  ∃ l : List β, (l.map f).IsAPOfLength k ∧ l.Pairwise (· < ·)

def Erdos195Answer (k : ℕ) : Prop :=
  k = sSup {k : ℕ | ∀ f : ℕ ≃ ℤ, HasMonotoneAP f k}

theorem erdos_195_three_or_four :
    Erdos195Answer 3 ∨ Erdos195Answer 4`,
          caption:
            "Pinned to `leanprover/lean4:v4.35.0` and `mathlib` `v4.35.0`, matching Google DeepMind's `FormalConjectures/ErdosProblems/195.lean` definitionally via `erdos195Answer_rfl`.",
        },
      ],
    },
    {
      id: "continuous-bitflip-and-mixed-radix",
      eyebrow: "II",
      title: "The Continuous Twin: Flipping Every Other Bit Solves Continuous #195 Down to {3, 4}",
      blocks: [
        {
          kind: "paragraph",
          text: "A great Langlands-style move when stuck on an integer problem is to ask its continuous calculus version! Replace the discrete half-line $\\mathbb{N}$ by the continuous half-line $[0, \\infty)$, and replace the integers $\\mathbb{Z}$ by the entire real line $\\mathbb{R}$. Instead of a bijection counting individual integers, take a length-preserving (Lebesgue-measure-preserving) bijection $g : \\mathbb{R} \\to [0, \\infty)$—a way of cutting up and rearranging the real line so every piece keeps its exact total length. What is the largest $k_{\\mathrm{cont}}$ such that every such rearrangement contains a monotone $k$-term arithmetic progression $x_0, x_0 + d, \\dots, x_0 + (k - 1)d$ ($d > 0$)?",
        },
        {
          kind: "paragraph",
          text: "Using 1D calculus alone, it is easy to prove $k_{\\mathrm{cont}} \\ge 3$: let $A$ be the set of points arriving in time $[0, 1)$ (total length $1$) and $B$ be the set of points arriving in time $[1, 3)$ (total length $2$). Passing to compact subsets of Lebesgue density points, the 1D Brunn–Minkowski inequality says that the sumset $X + Y$ has length at least $\\mathrm{len}(X) + \\mathrm{len}(Y)$. Applying this to $2B - A = 2B + (-A)$ gives length at least $\\mathrm{len}(2B) + \\mathrm{len}(-A) = 2(2) + 1 = 5 > 3 = \\mathrm{len}(A \\cup B)$! Therefore, some point $2b - a$ MUST land outside $A \\cup B$ and arrive after time $3$, forming a monotone 3-AP $(a, b, 2b - a)$. Many people guessed $k_{\\mathrm{cont}} = \\infty$, because real numbers have no parity or prime factors to hide behind.",
        },
        {
          kind: "paragraph",
          text: "We COMPLETELY REFUTED $k_{\\mathrm{cont}} = \\infty$—and built the exact continuous counterpart of Adenwalla's theorem ($3 \\le k_{\\mathrm{cont}}^{\\mathrm{a.e.}} \\le 4$) inside `Erdos195/Continuous.lean` (`4,394` lines, `97` public / `117` total theorems)! Here is the entire construction from the ground up.",
        },
        {
          kind: "paragraph",
          text: "Start on the unit interval $[0, 1)$. Write any number $x \\in [0, 1)$ in binary, like $x = 0.b_1 b_2 b_3 b_4 \\dots_2$. Now define $h(x)$ by a dead-simple rule: leave the 1st, 3rd, 5th, ... binary digits alone, and FLIP every 2nd, 4th, 6th, ... binary digit ($0 \\leftrightarrow 1$)! For example, $x = 0.0110\\dots_2$ flips its 2nd and 4th bits to become $h(x) = 0.0011\\dots_2$. Because $\\frac{1}{3} = 0.010101\\dots_2$, this map is literally bitwise XOR with $\\frac{1}{3}$: $h(x) = x \\oplus \\frac{1}{3}$. Equivalently, if you read binary digits two at a time (base 4!), each base-4 digit `(0, 1, 2, 3)` is swapped to `(1, 0, 3, 2)` at EVERY scale simultaneously!",
        },
        {
          kind: "paragraph",
          text: "Why is $h(x) = x \\oplus \\frac{1}{3}$ so magical? First, flipping the same bits twice brings you right back, so $h(h(x)) = x$ and $h$ preserves length everywhere outside a countable measure-0 set $Q_4$. Second, look at its two halves: $h$ maps the left half $[0, \\frac{1}{2})$ to $[0, \\frac{1}{2})$ and the right half $[\\frac{1}{2}, 1)$ to $[\\frac{1}{2}, 1)$, obeying the exact self-similar equations $h(x) = \\frac{1}{2}(1 - h(2x))$ on $[0, \\frac{1}{2})$ and $h(x) = 1 - \\frac{1}{2}h(2x - 1)$ on $[\\frac{1}{2}, 1)$. In `Continuous.lean`, we prove by scaling induction that $h$ has ZERO monotone 5-APs on $[0, 1) \\setminus Q_4$ (`continuous_bitflip_five_ap_free`)!",
        },
        {
          kind: "paragraph",
          text: "Even better, look at the mirror image $1 - h(x)$: it swaps the two halves, sending $[0, \\frac{1}{2})$ ABOVE $[\\frac{1}{2}, 1)$! That means NO increasing pair $x < y$ can cross the midpoint $\\frac{1}{2}$ under $1 - h$ (and NO decreasing pair can cross $\\frac{1}{2}$ under $h$). So if an arithmetic progression has step $d$ at least half the width of a shell $[a, b)$, it can place AT MOST ONE point inside that shell (`sharp_half_length_wall`)! Now slice the entire real line $\\mathbb{R}$ into our Magic Staggered Polarity Shells $(R, s) = (4, 2)$: place $h$ on $I_0 = [-1, 2)$ (length $3$) and every negative shell $N_n = [-4^n, -4^{n-1})$ (length $3 \\cdot 4^{n-1}$), and place $1 - h$ on every staggered positive shell $P_n = [2 \\cdot 4^{n-1}, 2 \\cdot 4^n)$ (length $6 \\cdot 4^{n-1}$), in arrival order $I_0 \\prec N_1 \\prec P_1 \\prec N_2 \\prec P_2 \\prec \\dots$. Every single cross-shell progression is capped at length $4$—proving `continuous_staggered_shells_five_ap_free` (ZERO monotone 5-APs on almost all of $\\mathbb{R}$, and $k_{\\mathrm{cont}}^{\\mathrm{everywhere}} \\le 14$ everywhere)!",
        },
        {
          kind: "equation",
          label: "Exact Continuous Adenwalla Counterpart & Full Mixed-Radix Resolution",
          tex: "3 \\;\\le\\; k_{\\mathrm{cont}}^{\\mathrm{a.e.}}([0, \\infty) \\to \\mathbb{R}) \\;\\le\\; 4, \\qquad k_{\\mathrm{cont}}^{\\mathrm{mixed\\text{-}radix}}([0, 1)) \\;=\\; k_{\\mathrm{cont}}^{\\mathrm{Aut}(T_{(B_k)})}([0, 1)) \\;=\\; 4",
          caption:
            "Left (`Continuous.lean`): staggered $(4, 2)$ shells prove $k_{\\mathrm{cont}}^{\\mathrm{a.e.}} \\le 4$. Right (`MixedRadix.lean`): our 10-line Universal Mixed-Radix 4-AP Theorem proves NO digit-scrambling bijection can ever avoid monotone 4-APs, solving the entire mixed-radix family at $k = 4$!",
        },
        {
          kind: "paragraph",
          text: "Could a cleverer digit-scrambling map on $[0, 1)$ beat $h(x) = x \\oplus \\frac{1}{3}$ and avoid monotone 4-APs too? In `Erdos195/MixedRadix.lean` (`1,178` lines), we proved a 10-line theorem saying NO! Take ANY sequence of bases $(B_0, B_1, B_2, \\dots)$ (all $\\ge 2$, even changing at every digit!) and ANY permutation $\\pi_k$ of the digits $\\{0, \\dots, B_k - 1\\}$ at each place value. Suppose at some level $k$, $\\pi_k$ is neither pure increasing nor pure decreasing; then it must contain an adjacent step going UP ($\\pi_k(u) < \\pi_k(u + 1)$) AND an adjacent step going DOWN ($\\pi_k(v) > \\pi_k(v + 1)$). Look one digit deeper at base $B = B_{k+1}$ and pick $r = \\lceil B/2 \\rceil$: the four equally spaced sub-intervals `(u, 0), (u, r), (u+1, 0), (u+1, r)` (if $\\pi_{k+1}(0) < \\pi_{k+1}(r)$) or `(v, 0), (v, r), (v+1, 0), (v+1, r)` (if $\\pi_{k+1}(0) > \\pi_{k+1}(r)$) form a strictly monotone 4-AP on a set of positive length! And if every level is purely increasing or purely reversed, a 3-line check at levels 2 and 3 forces a 4-AP anyway. Together with $h(x) = x \\oplus \\frac{1}{3}$, that pins down $k_{\\mathrm{cont}}^{\\mathrm{mixed\\text{-}radix}}([0, 1)) = 4$—and across all $2^{\\aleph_0}$ non-uniform tree automorphisms $\\mathrm{Aut}(T_{(B_k)})$ too!",
        },
        {
          kind: "paragraph",
          text: "Test both theorems live in the interactive continuous laboratory below: compare $h(x) = x \\oplus \\frac{1}{3}$ and our staggered $(4, 2)$ polarity shells (both capping strictly at max monotone AP length `4`, zero 5-APs!) against mixed-radix permutations like Base-3 `(1, 0, 2)` and Base-5 `(2, 4, 1, 3, 0)`.",
        },
      ],
    },
    {
      id: "archimedean-dichotomy-and-unification",
      eyebrow: "III",
      title: "Smooth Curves Fail, Fractals Survive: Fourier Frequencies, Mod-3 Condensation, and the (1,0,3,2) Unification",
      blocks: [
        {
          kind: "paragraph",
          text: "Why did a jagged, fractal bit-flipping map $h(x) = x \\oplus \\frac{1}{3}$ avoid monotone 5-APs, whereas smooth calculus functions fail? Our Fourier and geometric track (`195/lab/fourier_coset/`, formalized in `Erdos195/WaveTheorems.lean`, `1,604` lines, `40` theorems) uncovered a sharp wall splitting mathematics in two: smooth connected shapes (the 'Archimedean' world of calculus) CANNOT avoid monotone progressions, while totally disconnected digit trees (the 'non-Archimedean' world) can!",
        },
        {
          kind: "paragraph",
          text: "Picture slicing the unit circle $\\mathbb{T} = [0, 1)$ (with wrap-around) into two measurable pieces $A$ and $B$ of positive length, and decreeing that every point in $A$ arrives before every point in $B$. Can you avoid having $k - 1$ equally spaced points in $A$ followed by a $k$-th point in $B$? Our 6-line Connected-Torus 2-Slice Crossover Theorem (`connected_torus_crossover` in `WaveTheorems.lean`) proves you NEVER can! If no such progression existed for small step $\\beta$, then the set $S_\\beta = A \\cap (A - \\beta) \\cap \\dots \\cap (A - (k-2)\\beta)$ would be invariant under shifting by $\\beta$. By $L^1$-continuity from calculus, $S_\\beta$ has positive length for tiny $\\beta$; pick an irrational tiny $\\beta$, and irrational rotations mix the circle ergodically, forcing $S_\\beta$ to have full length $1$—contradicting that $B$ has positive length!",
        },
        {
          kind: "paragraph",
          text: "The exact same barrier shows up when you slice an interval $[0, 1)$ or a circle $\\mathbb{T}$ into $m$ equal sub-intervals and permute their arrival order. On $[0, 1)$, if you slice into $k = 5$ intervals whose lengths have aspect ratio $\\max L_i / \\min L_i < 2$, then 8 of the 10 triples of intervals automatically contain a continuous 3-AP; a 5-line Erdős–Szekeres case check (`sharp_aspect_ratio_rho2` in `WaveTheorems.lean`) proves EVERY ordering has a positive-measure monotone 3-AP (sharp at ratio $\\rho^* = 2$!). For continuous 4-APs, equal-interval permutations on the line survive up to $m = 28$ and DIE AT EXACTLY $M_{\\mathrm{line}} = 29$ (`864` DRAT lines), which also proves the Universal Single-Arc Circle Theorem: $m_0^{\\mathrm{single}}(\\mathbb{T}) = 5$ for ALL $m \\ge 5$ (the unique $m = 4$ survivor is `(0, 1, 3, 2)`!).",
        },
        {
          kind: "paragraph",
          text: "Now bring Fourier analysis back to the discrete integers $\\mathbb{Z}$! For any finite prefix $P$ of integers, its Fourier coefficient at frequency $a/q$ is $\\hat{\\alpha}(a/q) = \\frac{1}{|P|}\\sum_{x \\in P} e^{2\\pi i a x / q}$, which measures how unevenly $P$ is distributed among the $q$ remainders modulo $q$. In `Phase2Discoveries.lean`, we prove a 4-line Zero-Loss Fourier–Coset Contraction Theorem: $q \\mu_{\\min} \\le 1 - |\\hat{\\alpha}(a/q)|$, where $\\mu_{\\min}$ is the fraction of $P$ in the least-populated remainder mod $q$. If a bijection has linear cover rank (never delaying small numbers too long), this forces every covering prefix to stay nearly balanced mod $q$ for ALL small $q$!",
        },
        {
          kind: "equation",
          label: "Zero-Loss Fourier–Coset Contraction and Sharp Continuous Thresholds",
          tex: "q\\,\\mu_{\\min} \\;\\le\\; 1 - |\\hat{\\alpha}(a/q)|, \\qquad m_0^{\\mathrm{single}}(\\mathbb{T}) = 5, \\qquad M_{\\mathrm{line}} = 29, \\qquad \\rho^* = 2",
          caption:
            "Every connected smooth geometry hits a hard finite threshold, forcing all surviving 4-AP-free structures into fractal digit permutations or local phase-flipping waves.",
        },
        {
          kind: "bullets",
          items: [
            "Spontaneous Mod-3 Condensation: When we let unconstrained computer search (simulated annealing) hunt for 4-AP-free permutations on $[-R, R]$ from purely random starting points, something astonishing happened: 100% of runs at $R = 30$ (and through $R = 80$) spontaneously locked onto REMAINDERS MOD 3—never mod 2! Why? Because every 4-AP whose step $d$ is not a multiple of $3$ MUST hit all three remainders `0, 1, 2 mod 3` (returning to its starting remainder on the 4th term). So isolating just ONE remainder mod 3 kills 100% of $3 \\nmid d$ 4-APs while leaving the other two remainders free to form harmless 3-APs (`three_adic_ball_convex_no_4AP` in `LanglandsBridges.lean`)!",
            "Antiferromagnetic Parity Domain-Wall Solitons: What happens when we FORBID global mod-2 and mod-3 imbalance during search? The permutation pulls off a physics-style trick! It puts evens-before-odds on the positive half $x \\ge 0$ and flips to odds-before-evens on the negative half $x < 0$! Globally, the two halves cancel out so the average mod-2 bias is literally ZERO ($\\hat{\\alpha}(1/2) = 0$), while locally a single parity domain wall at $x = 0$ still kills 100% of odd-step 4-APs! Our 4-line Gabor Sideband Lifting Lemma and Domain-Wall Collision Dichotomy (`WaveTheorems.lean`) catch this disguise by measuring local windowed Fourier frequencies $\\frac{1}{2} \\pm \\frac{1}{2N}$.",
          ],
        },
        {
          kind: "paragraph",
          text: "Most remarkably of all, FIVE completely independent discoveries across four different tracks converged on the EXACT SAME 4-block pattern `(1, 0, 3, 2)`: (1) our continuous bit-flip map $h(x) = x \\oplus \\frac{1}{3}$; (2) the unique 4-arc circle partition `(0, 1, 3, 2)` just below the $m_0^{\\mathrm{single}}(\\mathbb{T}) = 5$ wall; (3) the spatial arrival wave of linear-rank SAT survivors at $c = 4.00$; (4) our first truly ambient-$D^{(\\infty)}$-consistent CEGAR survivors; and (5) the opening `[1, 0, 6, 7, 4, 5, 2, 3, ...]` of superlinear Twin-Ray survivors!",
        },
      ],
    },
    {
      id: "bounded-ratio-and-joint-scale",
      eyebrow: "IV",
      title: "A 7-Line Proof Beating λ = 2, Finite Automata, and Base-3 Traps",
      blocks: [
        {
          kind: "paragraph",
          text: "Could a simple computer rule—like a finite-state machine reading digits of $x$ and $y$ in base $-2$ or balanced ternary—produce a 4-AP-free bijection of $\\mathbb{Z}$? Let us define a super intuitive class of orderings called bounded-ratio orderings: for some fixed multiplier $C > 1$, whenever $|y| > C|x|$, the smaller number $x$ MUST be printed before $y$ ($x \\prec y$). In other words, huge numbers are never allowed to sneak arbitrarily far ahead of tiny numbers!",
        },
        {
          kind: "paragraph",
          text: "Why do bounded-ratio orderings matter so much? Because our Automatic Pumping Bound (`SyncDFA2` in `Erdos195/Obstructions.lean`) proves by a clean pigeonhole argument on automaton states that EVERY $Q$-state finite-automaton ordering of $\\mathbb{Z}$ automatically obeys a bounded-ratio law with $C = |b|^{Q+1}$! Earlier, Roma-Shem proved that $C = 2$ is impossible using a heavy case split. In `Erdos195/Joint23AndSharpRatio.lean`, we discovered a zero-branching, 7-LINE proof that refutes EVERY $C < 15/7 \\approx 2.1429$ (even with an arbitrary additive cushion $|y| > C|x| + K$) on just TEN integers `{-1, 0, 1, 3, 4, 5, 7, 10, 11, 15}`! Follow every single line in your head—remember any two numbers with ratio $\\ge 15/7$ satisfy $x \\prec y$:",
        },
        {
          kind: "bullets",
          items: [
            "1. Look at the 4-AP `(-1, 3, 7, 11)`. Since $3/1, 7/3, 11/3 \\ge 15/7$, we have $-1 \\prec 3$, $3 \\prec 7$, and $3 \\prec 11$. To avoid a monotone 4-AP, $11$ MUST arrive before $7$: $11 \\prec 7$.",
            "2. Since $11/4 > 15/7$, we have $4 \\prec 11 \\prec 7$, so by transitivity $4 \\prec 7$.",
            "3. Look at `(1, 4, 7, 10)`. We already have $1 \\prec 4 \\prec 7$ (as $4/1 > 15/7$), so avoiding a 4-AP forces $10 \\prec 7$.",
            "4. Since $15/7 \\ge 15/7$, we have $7 \\prec 15$, hence $10 \\prec 7 \\prec 15$, giving $10 \\prec 15$.",
            "5. Look at `(0, 5, 10, 15)`. We have $0 \\prec 5$ and $10 \\prec 15$; avoiding `(0, 5, 10, 15)` forces $10 \\prec 5$!",
            "6. Since $10/3 > 15/7$, we get $3 \\prec 10 \\prec 5$, so $3 \\prec 5$. And since $11/5 > 15/7$, we get $5 \\prec 11 \\prec 7$, so $5 \\prec 7$!",
            "7. Put the pieces together: $1 \\prec 3 \\prec 5 \\prec 7$—a forbidden monotone 4-AP! Contradiction!",
          ],
        },
        {
          kind: "equation",
          label: "Zero-Branching Bounded-Ratio Impossibility & Joint (2,3)-Scale Rigidity",
          tex: "\\forall\\, C < \\frac{15}{7},\\; \\forall\\, K \\in \\mathbb{R},\\; \\neg\\bigl(\\operatorname{BoundedRatio}(f, C, K) \\land \\text{4-AP-free}(f)\\bigr), \\qquad (2,3)\\text{-scale-inv} \\implies x \\prec -4x",
          caption:
            "Formalized as `boundedRatio_lt_fifteen_sevenths_with_slack` in `Joint23AndSharpRatio.lean` (plus a 6-element proof of $C < 2$ on $\\mathbb{N}$, SAT world-record $C = 3$ on $\\mathbb{N}$, and the quadratic extinction law $N^*(C) \\approx 10(C - 1)^2$ on $\\mathbb{Z}$ through $C = 4$).",
        },
        {
          kind: "paragraph",
          text: "What about self-similar orderings that look identical when you multiply every integer by $2$ ($x \\prec y \\iff 2x \\prec 2y$)? In `LanglandsBridges.lean` and `BoundedRatioAndBase3.lean`, we prove that any $2$-scale-invariant 4-AP-free ordering MUST satisfy $0 \\prec x \\prec 2x$ AND $3x \\prec 2x$ for every $x \\ne 0$ (otherwise $0, x, 2x, 3x$ is a 4-AP!). Iterating $3x \\prec 2x$ forces $3^n \\prec 2^n$ for all $n$—meaning arbitrarily huge numbers $3^n$ sneak ahead of $2^n$, which violates the Automatic Pumping Bound and proves NO $2$-scale-invariant 4-AP-free ordering can ever be $b$-automatic! Requiring BOTH $2$-scale and $3$-scale invariance triggers the even sharper 3-line law $x \\prec -4x$ (from the unique primitive 4-AP `(-9x, -4x, x, 6x)`!) and forces $\\Theta(R^{\\log_2 3})$ halo reach.",
        },
        {
          kind: "paragraph",
          text: "Finally, remember how unconstrained search loved remainders mod 3? Could we build a 4-AP-free ordering by using a 3-adic digit tree (sorting integers by their rightmost base-3 digits)? In `BoundedRatioAndBase3.lean`, we prove two crisp obstructions that block naive base-3 designs: our 5-line Base-3 Cantor Trap (`base3_cantor_trap`) proves that any finite prefix safely extendable by a 3-adic tree order can NEVER touch the largest base-3 digit at any level (trapping it inside a zero-density Cantor set!), and our 8-line Universal Base-3 Coset-Barrier No-Go Theorem (`base3_coset_barrier_nogo`) rules out EVERY bijection that expands the three mod-3 classes monotonically in radius, no matter how fast the radii grow!",
        },
      ],
    },
    {
      id: "forced-digraph-and-cegar",
      eyebrow: "V",
      title: "The Forced-Precedence Digraph: Seeing Invisible Loops Before You Even Print Them",
      blocks: [
        {
          kind: "paragraph",
          text: "Suppose you are trying to build a 4-AP-free listing of $\\mathbb{Z}$ one integer at a time, and you have written down a finite prefix $P_n = (f(0), \\dots, f(n - 1))$ with ZERO 4-APs so far. How can you tell RIGHT NOW that your prefix is already secretly doomed, with no valid continuation anywhere in the infinite future?",
        },
        {
          kind: "paragraph",
          text: "Watch this tiny logical deduction! Suppose you have ALREADY printed $a$ before $b$ inside your prefix $P_n$, and neither $2b - a$ nor $3b - 2a$ has been printed yet (both sit in the unplaced pool $U_n = \\mathbb{Z} \\setminus P_n$). Ask yourself: which of $2b - a$ or $3b - 2a$ MUST be printed first in the future? If you ever printed $2b - a$ before $3b - 2a$, then $(a, b, 2b - a, 3b - 2a)$ would appear in exact order—a forbidden monotone 4-AP! Therefore, $3b - 2a$ MUST arrive before $2b - a$! Draw a directed arrow $(3b - 2a) \\to (2b - a)$ on the unplaced integers $U_n$. Collecting all such forced arrows gives the Forced-Precedence Digraph $D^{(1)}(P_n)$!",
        },
        {
          kind: "paragraph",
          text: "Every arrow $u \\to v$ means '$u$ must be printed before $v$.' Therefore, if those arrows EVER form a closed loop (a directed cycle, like $u \\to v \\to u$), you have reached an inescapable logical contradiction—your prefix $P_n$ is DEAD (`forced_digraph_acyclic` in `Erdos195/ForcedDigraph.lean`)! For example, the tiny 6-term Pincer ($a \\prec a + d$ and $a + 5d \\prec a + 4d$ placed before $\\{a + 2d, a + 3d\\}$) immediately fires both arrows $(a + 3d) \\to (a + 2d)$ and $(a + 2d) \\to (a + 3d)$, creating a fatal 2-cycle (`pincer_two_cycle_obstruction`)!",
        },
        {
          kind: "bullets",
          items: [
            "Convex-Hull Localization & the $\\sqrt{R}$ Percolation Wall: In `Phase2Discoveries.lean`, we prove that EVERY directed cycle in $D^{(1)}(P_n)$ is trapped strictly inside the open interval $(\\min P_n, \\max P_n)$. On $[-R, R]$, a random prefix of size $n$ creates roughly $n^2 / (3R)$ incoming forced arrows per unplaced vertex—so the instant $n$ crosses $n_{\\mathrm{crit}}(R) = 2\\sqrt{3}\\sqrt{R}$ (verified to `1%`!), random prefixes percolate giant directed cycles and die!",
            "Closing the Full Chain ($D^{(1)} \\subsetneq D^{(2)} \\subsetneq D^{(\\infty)}$) & Invisible Halo Cycles: You do not have to stop at one step! Whenever three vertices satisfy $x_0 \\prec^+ x_1 \\prec^+ x_2$ along chains of already-forced arrows, the 4th AP partner $x_3$ is forced before $x_2$ (`ForcedInf` in `WaveTheorems.lean`). Astonishingly, Level-3 chaining BREAKS convex-hull localization! Our explicit 16-element prefix $P_{16} = (9, -5, -10, 3, -6, 8, 2, -11, -4, 5, 4, -8, -13, 0, -14, -2)$ (living inside `[-14, 9]`) has zero 4-APs, zero open 3-APs, and acyclic $D^{(1)}$ and $D^{(2)}$—yet dies in $D^{(\\infty)}$ via the 4-cycle $-22 \\to -18 \\to -21 \\to -17 \\to -22$ living 100% OUTSIDE `[-14, 9]`!",
            "Sound Ambient-Halo CEGAR (Crushing Finite-Window SAT by up to 29.2%): A SAT solver is an automated logical search engine that tests whether a finite list of constraints has a solution (and when no solution exists, it can output a step-by-step DRAT proof certificate). Earlier finite-window SAT runs on $[-R, R]$ missed hidden halo cycles outside $[-R, R]$—in fact, ALL THREE tested survivors (`c = 4.00`, `c = 4.50`, and `2r log2(r+2)`) harbored secret Level-3 halo cycles! So we built a 100% sound CEGAR loop ('Counterexample-Guided Abstraction Refinement'): ask the SAT solver for a candidate on $[-R, R]$, run our $D^{(\\infty)}$ engine on the larger halo $[-2R, 2R]$, extract the exact minimal set of prefix pairs causing any halo cycle, feed that forbidden clause back to the solver, and repeat! Combining CEGAR with sound Ghost-Halo 3-AP variables slashed extinction radii across the board: `c = 3.50: 18 → 13`, `c = 3.75: 23 → 17`, `c = 4.00: 32 → 27`, `c = 4.25: 40 → 32`, and superlinear `1.5r log2(r+2): 24 → 17`! (DRAT certificates are committed in `195/lab/sat_tworay/` through $c = 3.75$; $c = 4.00, 4.25$ and `1.5r log2(r+2)` are solver-verified UNSAT via CaDiCaL 1.9.5.)",
          ],
        },
        {
          kind: "equation",
          label: "Unified 3-Clause 4-AP Horn Closure D^(∞)(P_n) (WaveTheorems.lean: ForcedInf)",
          tex: "\\begin{aligned} &(\\text{Fwd})\\; x_0 \\prec^+ x_1 \\land x_1 \\prec^+ x_2 \\implies x_3 \\to x_2, \\quad (\\text{Bwd})\\; x_1 \\prec^+ x_2 \\land x_2 \\prec^+ x_3 \\implies x_1 \\to x_0, \\\\ &(\\text{Mid})\\; x_0 \\prec^+ x_1 \\land x_2 \\prec^+ x_3 \\implies x_2 \\to x_1 \\quad \\forall\\, 4\\text{-AP } (x_0, x_1, x_2, x_3) \\subset \\mathbb{Z} \\end{aligned}",
          caption:
            "Every single arrow derived by these three simple if-then rules MUST be respected by any valid 4-AP-free continuation (`forcedInf_acyclic` in `WaveTheorems.lean`).",
        },
        {
          kind: "example",
          label: "Forced-Precedence Digraph acyclicity & Pincer obstruction (Erdos195/ForcedDigraph.lean)",
          language: "lean",
          code: `theorem forced_digraph_acyclic (f : ℕ ≃ ℤ) (hf : ¬ HasMonotoneAP f 4) (n : ℕ) :
    ∀ x : ℤ, ¬ Relation.TransGen (ForcedEdge f n) x x

theorem pincer_two_cycle_obstruction (f : ℕ ≃ ℤ) (hf : ¬ HasMonotoneAP f 4)
    (n : ℕ) (a d : ℤ) (hd : d ≠ 0)
    (h1 : f.symm a < f.symm (a + d)) (h2 : f.symm (a + d) < n)
    (h3 : f.symm (a + 5 * d) < f.symm (a + 4 * d)) (h4 : f.symm (a + 4 * d) < n)
    (hu2 : n ≤ f.symm (a + 2 * d)) (hu3 : n ≤ f.symm (a + 3 * d)) : False`,
          caption:
            "Both $D^{(1)}$ acyclicity and full Level-3 Horn closure `ForcedInf` are machine-checked in Lean 4 with zero `sorry`.",
        },
        {
          kind: "paragraph",
          text: "Step through every single edge derivation of the `P_16` ambient-halo 4-cycle (`-22 → -18 → -21 → -17 → -22`) and compare the full Base SAT vs. Ghost-Halo vs. CEGAR $D^{(\\infty)}$ extinction cascade in the interactive laboratory below.",
        },
      ],
    },
    {
      id: "two-ray-ho-and-wsw",
      eyebrow: "VI",
      title: "Two Rays, Twin Rays, and Why Static Lifts of Ho's Construction Deadlock",
      blocks: [
        {
          kind: "paragraph",
          text: "Once Ho proved that the non-negative integers $\\mathbb{N}$ admit a 4-AP-free listing, everyone's very first instinct was: split $\\mathbb{Z}$ into two separate half-lines—the non-negative ray $A(x) = f^{-1}(x)$ and the negative ray $B(y) = f^{-1}(-1 - y)$—make each ray 4-AP-free on its own (`Clean`), and weave them together! In December 2026, Ledesma Márquez proved that Erdős #195 has answer $k = 3$ if and only if there exist two `Clean` rays $A, B : \\mathbb{N} \\to \\mathbb{N}$ with no forbidden crossing rectangle (`NoCross A B`). In `Erdos195/TwoRay.lean` (`551` lines, `25` theorems), we formalized the full biconditional equivalence `erdos195Answer_three_iff_noCross`, plus the symmetric Twin-Ray case ($A = B$) and Gap-Collapse (showing any injective rank function $p : \\mathbb{Z} \\hookrightarrow \\mathbb{N}$ avoiding 4-APs can be compressed with zero loss to a bijection!).",
        },
        {
          kind: "paragraph",
          text: "Using this two-ray microscope, we systematically tested—and formally refuted—every static way to glue copies of Ho's $\\mathbb{N}$-bijection together, plus every regular banded Twin-Ray template:",
        },
        {
          kind: "bullets",
          items: [
            "Why Finite Windows Alone Cannot Refute Twin Rays (`Phase2Discoveries.lean`): Both 2-adic reverse-lexicographic order (`lt2Colex`) and its dual (`lt2Dual`) satisfy global `Clean A ∧ NoCross A A` on ALL of $\\mathbb{N}$—but they are NOT well-orderings of order type $\\omega$ (some numbers have infinitely many predecessors)! That explains why any finite SAT refutation MUST enforce multi-scale arrival-time bounds.",
            "6-Element Refutation of 4-Stream Ho Interleaving (`ho_six_element_deadlock`): Splitting $\\mathbb{Z}$ into four streams (even/odd $\\times$ positive/negative) each ordered by Ho's bijection hits an instant 6-integer deadlock! In Ho's listing, $0$ precedes $1$ precedes $2$, so $0 \\prec 2 \\prec 4$ in the positive-even stream and $-2 \\prec -4 \\prec -6$ in the negative-even stream. Now look at $0$ vs. $-2$: if $0 \\prec -2$ you get `(0, -2, -4, -6)`, and if $-2 \\prec 0$ you get `(-2, 0, 2, 4)`! Game over on 6 integers!",
            "4-Line Purely Balanced `(2+2)` Twin-Ho Deadlock (`ho_twin_ray_pure_22_deadlock`): Even taking just two mirror-image Ho rays on $\\mathbb{Z}_+$ and $\\mathbb{Z}_-$ is killed in four lines using ONLY balanced `(-, -, +, +)` progressions `(-16, -5, 6, 17)` and `(15, 5, -5, -15)`!",
            "5-Line 3-Band Twin-Ray No-Go (`FlagBarriersAndTwinNoGo.lean`): No Twin Ray $A$ satisfying `NoCross A A` can even obey the simple 3-band order $\\{0, 1, 2\\} \\prec \\{3, 5, 6\\} \\prec \\{8, 10\\}$ (a 4-step proof needing zero SAT and zero injectivity assumptions!), ruling out monolithic skip-1, channel-split, and adjacent-overlap Twin-Ray grammars.",
            "Doubly-Infinite $\\omega^* + \\omega$ & Unconditional MaxSAT $\\limsup$: What if you are allowed to write integers in a doubly-infinite line $\\dots, f(-2), f(-1), f(0), f(1), f(2), \\dots$ (order type $\\omega^* + \\omega$)? We lifted Roma-Shem's $\\lambda = 2$ impossibility to $\\omega^* + \\omega$ ($N_{\\mathrm{crit}} = 51$, `6,905`-line DRAT certificate in `195/lab/geom_order/`), and used weighted MaxSAT (`RC2`) with zero-overhang coset averaging (`Phase2Discoveries.lean`) to certify the unconditional lower bound $\\limsup_{r \\to \\infty} T_f(r)/r \\ge 2.96552$ on a tiny 32-element box!",
          ],
        },
        {
          kind: "equation",
          label: "Márquez Full Equivalence & Zero-Overhang Coset-Averaged Rank Bound",
          tex: "\\operatorname{Erdos195Answer}(3) \\;\\Longleftrightarrow\\; \\exists\\, A, B : \\mathbb{N} \\simeq \\mathbb{N},\\; \\operatorname{Clean}(A) \\land \\operatorname{Clean}(B) \\land \\operatorname{NoCross}(A, B), \\qquad \\limsup_{r \\to \\infty} \\frac{T_f(r)}{r} \\;\\ge\\; 2.96552 \\;(\\text{RC2 MaxSAT})",
          caption:
            "Every static Ho lift and contiguous 3-band Twin-Ray grammar is dead in Lean 4; meanwhile, superlinear Twin-Ray regimes ($1.5r\\log_2(r+2)$, $2r\\log_2(r+2)$, $r^2$) still survive full ambient CEGAR through $N = 35$, marking superlinear non-monolithic interleaving as a live open frontier.",
        },
      ],
    },
    {
      id: "prefix-flag-algebras-and-rational-cert",
      eyebrow: "VII",
      title: "Linear Programming Over Order Statistics: The Single-Cut 2.0 Wall and Exact ℚ Certificate (3.4708)",
      blocks: [
        {
          kind: "paragraph",
          text: "Define the cover time $T_f(r) = \\max_{|x| \\le r} f^{-1}(x) + 1$: how far down your infinite list you must read before EVERY integer in $[-r, r]$ has finally shown up. Since $[-r, r]$ contains $2r + 1$ integers, obviously $T_f(r) \\ge 2r + 1$, so the ratio $T_f(r)/r$ is always at least $2$. How big MUST $\\limsup_{r \\to \\infty} T_f(r)/r$ be for any hypothetical 4-AP-free bijection of $\\mathbb{Z}$?",
        },
        {
          kind: "paragraph",
          text: "Think of this as an undergraduate linear-programming optimization problem (in combinatorics, this averaging framework is called a prefix flag algebra)! Average the normalized arrival-time ratios $f^{-1}(x)/T_f(r)$ across all scales $r$ to get a probability distribution $\\nu$ on $(0, 1]$. Every forbidden 4-AP or 6-AP configuration creates a linear inequality restricting $\\nu$—for instance, 'too many integers cannot all arrive in the same narrow time band.' Solving the dual linear program produces an exact finite list of positive weights whose sum proves a lower bound on $\\limsup T_f(r)/r$! In December 2026, Martini pioneered this method to prove `3.4515` (v1.0.0), later climbing to `3.6563` (Lean 4) and `3.7386` (LP).",
        },
        {
          kind: "paragraph",
          text: "In `Erdos195/FlagBarriersAndTwinNoGo.lean` (`381` lines) and `195/lab/flag_sdp/`, we proved two sharp structural laws about this optimization landscape AND constructed a zero-float exact rational ($\\mathbb{Q}$) dual certificate:",
        },
        {
          kind: "bullets",
          items: [
            "The Single-Cut 2.0 Escape Barrier (`single_cut_two_adic_escape_fourFree`): What happens if your linear program only looks at ONE prefix radius $R$ at a time? We proved its exact theoretical ceiling is just `2.0`—it can NEVER beat the trivial bound! Why? Define a 4-line total order `precEscape R` on $\\mathbb{Z}$ that puts ALL of $[-R, R]$ first (ordered by $\\triangleleft_2$) and ALL of $\\mathbb{Z} \\setminus [-R, R]$ afterward (ordered by $\\triangleright_2$). It has ZERO monotone 4-APs on all of $\\mathbb{Z}$ while achieving $T(R)/R = (2R + 1)/R \\to 2.0$! Thus any bound $> 2$ MUST couple multiple scales together!",
            "Finitary Szemerédi Atom-Annihilation (`finitary_atom_annihilation_4AP_free`): Could a hypothetical optimal bijection pile a positive fraction of integers onto one exact arrival-time ratio $c$ (an 'atom' $\\nu(\\{c\\}) > 0$)? NO! If $(K - 1)u < K\\ell$ and all integers in a set $S$ arrive inside the narrow band $(\\ell |z|, u |z|]$, then on any block $\\{t, 2t, \\dots, Kt\\}$, larger multiples arrive strictly later—so $S$ must be 4-AP-free! By Szemerédi's theorem, 4-AP-free sets have density $0$, forcing $\\nu(\\{c\\}) = 0$ and proving that discrete atomic LP ceilings (like Martini's `~3.81`) are non-realizable artifacts!",
            "Two New Families & Zero-Float Exact $\\mathbb{Q}$ Dual Certificate (`3.4708023376`): On any 6-AP $(-3a-2b, -2a-b, -a, b, a+2b, 2a+3b)t + j$, either $-at + j$ precedes $bt + j$ or vice versa—forbidding BOTH outer 3-chains at once (`outward_sign_pincer_6ap`, exact density bound $\\le 3/2$). Combining our Outward Sign-Pincer 6-AP (`7` active rows) and Union-Tail Fork-3 (`4` active rows) produced a 40-row exact rational certificate (`195/lab/flag_sdp/exact_rational_cert.json`, `473` bins, zero floating-point rounding) proving $\\limsup T_f(r)/r \\ge 3.4708023376$—beating $2 + \\sqrt{2} \\approx 3.4142$ and Martini's v1.0.0 `3.4515` (while honestly remaining below Martini's later `3.6563`/`3.7386` 2D-multiscale records).",
            "Coupled SDP Diagnosis (`+0.0432` Lift & `v_2(z) mod 3` Escape): Adding semidefinite-programming (PSD) matrix constraints over coupled pairs gave a strict `+0.0432` lift and pinpointed the exact mathematical escape mode (`v_2(z) mod 3` valuation parity) that higher-order $(d, 2d, 3d)$ couplings must kill to push past `3.7386` toward `4.0+`.",
          ],
        },
        {
          kind: "equation",
          label: "Single-Cut 2-Adic Escape Barrier, Outward Sign-Pincer 6-AP, and Exact ℚ Dual Certificate",
          tex: "\\sup_{\\text{single-cut}} \\frac{T(R)}{R} = 2.0, \\qquad \\text{Outward Sign-Pincer 6-AP} \\le \\frac{3}{2}, \\qquad \\limsup_{r \\to \\infty} \\frac{T_f(r)}{r} \\;\\ge\\; \\frac{25408\\cdots 7523}{73206\\cdots 2000} \\approx 3.4708023376",
          caption:
            "Every single barrier lemma is machine-checked in `FlagBarriersAndTwinNoGo.lean`, and the 40-row exact rational dual certificate checks in 0.68 seconds using pure Python `fractions.Fraction`.",
        },
      ],
    },
    {
      id: "langlands-knowledge-graph",
      eyebrow: "VIII",
      title: "How a 102-Node Living Knowledge Graph Connected Six Fields of Math",
      blocks: [
        {
          kind: "paragraph",
          text: "How did one research campaign simultaneously produce theorems in Lebesgue measure theory, $p$-adic automata, digraph percolation, Fourier solitons, SAT/CEGAR, and exact rational flag algebras? Instead of running isolated scripts in silos, we first built a Living Knowledge Graph (`195/kg/`)—an Obsidian-compatible vault of structured Markdown notes paired with a fast, zero-dependency Python + SQLite FTS5 graph CLI (`kg.py`) that every parallel research track queried at startup and wrote new findings back into!",
        },
        {
          kind: "paragraph",
          text: "Across five parallel waves, the graph grew to `102` nodes spanning all `12` mathematical domains and `491` resolved typed edges—with `377/491` (`76.78%`) acting as genuine cross-domain bridges! Every strict validation check passes cleanly: `0` dangling links, `0` orphan nodes, `0` schema errors, `0` zero-edge structural holes across all 12 domains, and `10/10` unit tests in `195/kg/tests/test_kg.py`.",
        },
        {
          kind: "bullets",
          items: [
            "Real Cross-Domain Payoffs: Corridor I's ambient-halo 4-cycle (`P_16`) directly upgraded Corridor IV's SAT solver into Sound CEGAR (`-29.2%` extinction drop); Corridor III's Fourier–Coset Contraction predicted the exact mod-2/3/4 equidistribution measured inside Corridor IV's `c = 4.00` SAT survivors; and Corridor VI's continuous `(1, 0, 3, 2)` bit-flip map unified four other corridors' empirical survivors into one geometric signature!",
            "Anti-Trap Memory: Recording proven dead ends (`RigidTail`, Sikora no-measure theorem, naive LLL barrier, Single-Cut `2.0` ceiling, Base-3 Cantor Trap, and `25/25` Ho deadlocks) directly as typed `obstruction` nodes kept all six tracks from wasting time on already-dead approaches.",
          ],
        },
        {
          kind: "paragraph",
          text: "Filter across all 12 domains and 6 Langlands Corridors—or switch to the 5-Way `(1, 0, 3, 2)` Spectral Unification view—in the interactive Knowledge Graph explorer below.",
        },
      ],
    },
    {
      id: "verification-and-frontier",
      eyebrow: "IX",
      title: "14-Module Lean 4.35.0 Verification Architecture, Axiom Audit, and the Open Frontier",
      blocks: [
        {
          kind: "paragraph",
          text: "Every theorem claimed in this paper compiles cleanly from a fresh checkout of `JBoss925/erdos-problems/195` via `lake build` on `leanprover/lean4:v4.35.0` and `mathlib` `v4.35.0` (`2,874` Lake build jobs, `0` errors, `0` compiler warnings). An exhaustive `#print axioms` audit across all `451/451` public declarations confirms strict dependence on subsets of Lean's three standard axioms (`[propext, Classical.choice, Quot.sound]`), with `0` `sorry`, `0` `admit`, `0` custom `axiom`, `0` `native_decide`, and `0` `set_option` overrides.",
        },
        {
          kind: "example",
          label: "Complete verified 14-module (+ root) Lean 4.35.0 inventory (JBoss925/erdos-problems/195)",
          language: "text",
          code: `Module                                | Lines  | Pub | All | Primary Machine-Verified Theorems
--------------------------------------+--------+-----+-----+-------------------------------------------------------------
Erdos195/Statement.lean               |    113 |   2 |   2 | Verbatim DeepMind 195.lean definitions & Erdos195Answer (rfl)
Erdos195/Basic.lean                   |    701 |  29 |  29 | Symmetries, k >= 3 (unavoidable_three), Clean/NoCross, rank
Erdos195/UpperBound.lean              |  1,107 |  47 |  49 | Full Adenwalla (2022) 5-AP-free Z, exact k in {3, 4} bracket
Erdos195/TwoRay.lean                  |    551 |  25 |  25 | Full iff Marquez equivalence, Twin-Ray, Gap-Collapse Pi01
Erdos195/ForcedDigraph.lean           |    254 |  16 |  16 | Closed-3-AP law, D(P_n) acyclicity, 6-term Pincer 2-Cycle
Erdos195/LanglandsBridges.lean        |  1,044 |  34 |  37 | Coset-Bias Contraction, Mirsky layers, 3-adic selective kill
Erdos195/Obstructions.lean            |  1,341 |  19 |  24 | Sikora no-measure, Rosales 1 & 3, VdW, Automatic Pumping
Erdos195/Phase2Discoveries.lean       |    877 |  16 |  17 | Convex-Hull Localization, ForcedClosure, Ho deadlocks, Fourier
Erdos195/BoundedRatioAndBase3.lean    |    444 |   8 |   8 | C < 5/3 (Z) & C < 2 (N), 2-scale non-auto, Base-3 Cantor Trap
Erdos195/Joint23AndSharpRatio.lean    |    244 |   6 |   6 | 7-line branch-free C < 15/7 on Z, Joint (2,3) x < -4x rigidity
Erdos195/FlagBarriersAndTwinNoGo.lean |    381 |  11 |  12 | Single-Cut 2.0 Barrier, Sign-Pincer 3/2, Szemeredi, 3-Band
Erdos195/Continuous.lean              |  4,394 |  97 | 117 | h(x)=x XOR 1/3, Sharp Half-Length Wall, Staggered (4,2) <= 4
Erdos195/MixedRadix.lean              |  1,178 |   7 |  34 | Universal Mixed-Radix 4-AP Theorem: k_cont^{mixed-radix} = 4
Erdos195/WaveTheorems.lean            |  1,604 |  34 |  40 | Gabor lifting, ForcedInf, rho* = 2, Connected-Torus crossover
Erdos195.lean                         |     76 |   0 |   0 | Root umbrella barrel re-exporting all 14 verified submodules
--------------------------------------+--------+-----+-----+-------------------------------------------------------------
Total (0 sorry, 0 warnings)           | 14,309 | 351 | 416 | 451/451 public decls on [propext, Classical.choice, Quot]`,
          caption:
            "Exact per-module LOC and theorem counts verified directly on `195/Erdos195/*.lean` + `195/Erdos195.lean` (`2,874` Lake jobs).",
        },
        {
          kind: "paragraph",
          text: "Click any of the 15 Lean files (`14` submodules plus root `Erdos195.lean`) in the interactive dependency DAG below to inspect imports, theorem counts, key declarations, and jump straight to the verified source on GitHub.",
        },
        {
          kind: "paragraph",
          text: "Where does full discrete Erdős Problem #195 stand now? Honestly and clearly: $k \\in \\{3, 4\\}$ remains open, and our 14-module formalization draws the sharpest boundary map yet around that remaining gap. If $k = 4$, any proof must harness 100% bijectivity, unbounded anchors, balanced `(-, -, +, +)` progressions, and multi-scale coupling strong enough to break past linear cover rank (`c > 4.25` and `1.5r log2(r+2)`) and defeat the `v_2(z) mod 3` escape mode. Conversely, if $k = 3$, any monotone-4-AP-free bijection of $\\mathbb{Z}$ must evade every bounded-ratio / $b$-automatic order ($C < 15/7$), every static Ho lift, every contiguous 3-band Twin-Ray grammar, every smooth Archimedean manifold slice, and every single-class radius-monotone mod-3 expansion—leaving superlinear, non-monolithic, `(1, 0, 3, 2)`-structured interleaved bijections (or non-mixed-radix continuous fractals on $[0, \\infty) \\to \\mathbb{R}$) as the narrow surviving corridor!",
        },
      ],
    },
  ],
};
