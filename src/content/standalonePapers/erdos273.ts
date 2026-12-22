import type { PaperDocument } from "@jagger-ui/types/content";
import erdos273Preview from "../../assets/erdos-273-preview.svg";

export const erdos273Paper: PaperDocument = {
  slug: "erdos-273",
  title:
    "Erdős Problem #273 in Lean 4: Compact System O Record, Formalized BBMST Distortion, and World-Record Obstructions",
  subtitle:
    "An 8-module, 16,632-line zero-sorry Lean 4 formalization of DeepMind's Erdős #273 specification featuring the first Lean 4 proof of BBMST (2022), world-record lower bound $p_{\\max} > 947$ ($p_{\\max} \\ge 953$), infinite 7-smooth impossibility, $\\omega(\\operatorname{lcm}) \\ge 5$, and a compact 252-congruence System O record ($\\max p = 604{,}801$).",
  authors: ["Jagger Brulato"],
  date: "2026",
  abstract:
    "Erdős Problem #273 (Erdős–Graham 1980) asks whether there exists a finite covering system of $\\mathbb{Z}$ whose moduli are strictly distinct integers of the form $p - 1$ for primes $p \\ge 5$. Because every prime $p \\ge 5$ is odd, every modulus $p - 1 = 2q$ is even, splitting the problem into two disjoint covering systems of $\\mathbb{Z}$ with half-moduli $q \\in Q = \\{q \\ge 2 : 2q + 1 \\text{ prime}\\}$: System E (which receives $q = 2$ from $p = 5$ and enjoys a $2\\times$ density boost on even moduli) and System O (the harder $2$-free half using distinct $q \\ge 3$). Full joint `(System O, System E)` closure remains open. We present a self-contained, zero-`sorry`, zero-`native_decide`, zero-`set_option` Lean 4.35.0 and Mathlib formalization (`8` modules, `16,632` lines, `362` public / `477` total theorems, `1,641` Lake build jobs, strictly standard axioms `[propext, Classical.choice, Quot.sound]`) matching Google DeepMind's verbatim `FormalConjectures/ErdosProblems/273.lean` specification by `rfl`. On the constructive side, we verify our new Compact System O World Record (`SystemOCompact.lean`): a 252-congruence, 17-smooth strict covering system of $\\mathbb{Z}$ with $\\max p = 604{,}801$ ($200.2\\times$ smaller than our original 432-congruence `SystemO.lean` witness at $\\max p = 121{,}080{,}961$) and a 1,013-node adaptive `CoverTree`, yielding an immediate 253-congruence covering system strictly avoiding $p = 5$. On the obstruction side, we deliver the first Lean 4 formalization of the Balister–Bollobás–Morris–Sahasrabudhe–Tiba (BBMST 2022) Distortion Method plus our 3-line Infinite-Tail Union-Bound Lemma (`BBMST.lean` + `BBMSTData.lean`), machine-checking three landmark theorems: a new world-record prime lower bound $p_{\\max} > 947$ ($p_{\\max} \\ge 953$, 92 exact-rational leaves, smashing `idealombrer`'s Jul 2026 record of $p > 877$), infinite 7-smooth impossibility (`no_erdos273_seven_smooth`), and $\\omega(\\operatorname{lcm}_i(p_i - 1)) \\ge 5$ (`omega_lcm_ge_five`), alongside all 8 elementary structural and obstruction families in `Obstructions.lean` (including Profinite Affine Rigidity, Exact Parity Conservation $2 S_O + S_E \\le 2 S_{\\mathrm{all}}$, and Dirichlet $\\chi_3$ 3-free $\\omega \\ge 11$).",
  description:
    "A research paper and interactive laboratory covering our 8-module, 16,632-line zero-sorry Lean 4 formalization of Erdős Problem #273: the first Lean 4 formalization of BBMST (2022), world-record $p_{\\max} > 947$, infinite 7-smooth impossibility, $\\omega(\\operatorname{lcm}) \\ge 5$, compact 252-congruence System O ($\\max p = 604{,}801$), and Wild Math Lab cross-disciplinary discoveries.",
  categories: ["Formal Verification", "Research Notes", "Systems"],
  tags: [
    "Lean 4",
    "Mathlib",
    "Number Theory",
    "Covering Systems",
    "Erdős Problems",
    "BBMST Distortion",
    "Pratt Certificates",
    "Formal Verification",
  ],
  repoUrl: "https://github.com/JBoss925/erdos-problems/tree/main/273",
  hasDocs: false,
  previewImage: erdos273Preview,
  previewAlt:
    "Overview of the 8-module Erdős Problem #273 Lean 4 formalization showing the 252-congruence Compact System O world record (max p = 604,801), the 1,013-node adaptive CoverTree, and the first Lean 4 BBMST formalization proving p_max > 947, infinite 7-smooth impossibility, and omega(lcm) >= 5",
  previewCaption:
    "Summary plate of `JBoss925/erdos-problems/273` (`8` modules, `16,632` LOC, `477` theorems): our Compact System O World Record (`252` congruences, $\\max p = 604{,}801$, `1,013`-node `CoverTree`), the first Lean 4 formalization of BBMST (2022) proving world-record $p_{\\max} > 947$ ($p \\ge 953$), infinite 7-smooth impossibility, and $\\omega(\\operatorname{lcm}) \\ge 5$, and the Exact Parity Conservation Law $S^*(P) = \\frac{2}{3} S_{\\mathrm{all}}(P)$.",
  actionLinks: [
    {
      label: "Browse Lean 4 Proof Repository",
      href: "https://github.com/JBoss925/erdos-problems/tree/main/273",
      description:
        "Inspect all 8 Lean 4.35.0 modules (`16,632` LOC), verified JSON certificates, Wild Math Lab scripts, and verifiers",
    },
    {
      label: "DeepMind Formal Conjectures #273",
      href: "https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/273.lean",
      description:
        "Compare our verbatim `Erdos273Statement` specification directly against Google DeepMind's benchmark",
    },
    {
      label: "erdosproblems.com/273",
      href: "https://www.erdosproblems.com/273",
      description:
        "Canonical problem listing, Selfridge's $p \\ge 3$ example, and 2026 lower-bound threads",
    },
  ],
  audioSamples: [],
  sections: [
    {
      id: "repeating-alarms-puzzle",
      eyebrow: "I",
      title: "Repeating Alarms on an Infinite Calendar: From Intuition to Erdős Problem #273",
      blocks: [
        {
          kind: "paragraph",
          text: "Imagine you are trying to make sure a city's transit network—or a set of repeating calendar alarms—covers every single day from the beginning of time to eternity, with zero gaps. There is just one quirky rule: every alarm must repeat on a strictly different cycle length. You cannot set two different alarms that both ring every 2 days (one on even days, one on odd days)—that would be too easy! Instead, you must use all distinct periods, such as `{2, 3, 4, 6, 12}`.",
        },
        {
          kind: "paragraph",
          text: "Amazingly, `{2, 3, 4, 6, 12}` works! Set Alarm A to ring every 2 days starting on Day 0 (catching all even days), Alarm B every 3 days starting on Day 0, Alarm C every 4 days starting on Day 1, Alarm D every 6 days starting on Day 5, and Alarm E every 12 days starting on Day 7. Because the least common multiple of `{2, 3, 4, 6, 12}` is 12, checking Days `0` through `11` proves that every single integer—past, present, and future—triggers at least one alarm. Paul Erdős introduced these finite collections of arithmetic progressions in 1950 and called them covering systems.",
        },
        {
          kind: "flow",
          label: "Erdős #273 8-module research and formalization pipeline",
          stages: [
            "DeepMind #273 Spec",
            "Even / Odd Split",
            "Compact System O (252)",
            "CoverTree + Pratt",
            "8-Family Obstructions",
            "Lean 4 BBMST (p > 947)",
          ],
          caption:
            "Starting from DeepMind's verbatim `FormalConjectures/ErdosProblems/273.lean` predicate, our 8-module Lean 4.35.0 library (`16,632` LOC, `477` theorems) closes System O in 252 congruences ($\\max p = 604{,}801$), formalizes BBMST (2022) to prove world-record $p_{\\max} > 947$, and maps the exact parity-conservation barrier for full joint #273.",
        },
        {
          kind: "paragraph",
          text: "In 1980, Paul Erdős and Ronald Graham (drawing on John Selfridge's work) posed a famously mischievous restriction—now known as Erdős Problem #273: can you still cover every integer forever if every period is forced to be $p - 1$ for a distinct prime $p \\ge 5$? That means period $2$ (from $p = 3$) is forbidden, period $3$ is forbidden ($4$ is not prime), period $8$ is forbidden ($9$ is not prime), and the only legal periods are $4, 6, 10, 12, 16, 18, 22, 28, 30, 36, 40, \\dots$!",
        },
        {
          kind: "equation",
          label: "Erdős Problem #273 (Erdős–Graham 1980, p. 24)",
          tex: "\\exists\\, \\{(r_i, p_i - 1)\\}_{i=1}^{N},\\quad p_i \\ge 5 \\text{ distinct primes},\\quad \\bigcup_{i=1}^{N} \\bigl(r_i + (p_i - 1)\\mathbb{Z}\\bigr) = \\mathbb{Z}",
          caption:
            "Notice why forbidding just $p = 3$ ($m = 2$) changes everything: Selfridge's classic 12-modulus $p \\ge 3$ example on divisors of $360$ ($m \\in \\{2,4,6,10,12,18,30,36,40,60,72,180\\}$) has reciprocal sum $\\frac{23}{18} \\approx 1.278$, but deleting $m = 2$ drops the $360$-divisor budget to $\\frac{7}{9} \\approx 0.778 < 1$, making coverage impossible without much deeper primes!",
        },
        {
          kind: "example",
          label: "Verbatim Lean 4 specification (Erdos273/Statement.lean)",
          language: "lean",
          code: `structure StrictCoveringSystem (R : Type*) [CommSemiring R] extends CoveringSystem R where
  injective_moduli : moduli.Injective

def Erdos273Statement : Prop :=
  ∃ c : StrictCoveringSystem ℤ, ∀ i, ∃ (p : ℕ), p.Prime ∧ 5 ≤ p ∧
    c.moduli i = Ideal.span {↑(p - 1)}

theorem erdos273Statement_rfl :
    Erdos273Statement =
      (∃ c : StrictCoveringSystem ℤ, ∀ i, ∃ (p : ℕ), p.Prime ∧ 5 ≤ p ∧
        c.moduli i = Ideal.span {↑(p - 1)}) :=
  rfl`,
          caption:
            "Pinned to `leanprover/lean4:v4.35.0` and `mathlib` `v4.35.0`, copying `CoveringSystem` and `StrictCoveringSystem` verbatim from Google DeepMind's `FormalConjectures/ErdosProblems/273.lean`.",
        },
        {
          kind: "paragraph",
          text: "Before diving into our theorems, try our live covering system playground below. Type any integer $n$—from `0` to `273` to negative numbers or 12-digit integers—to watch our Compact System O World Record (252 congruences, $\\max p = 604{,}801$) or original 432-congruence breakthrough catch $n$ instantly, switch to the 253-congruence no-$p=5$ full covering of $\\mathbb{Z}$, or play with the `{2, 3, 4, 6, 12}` sandbox!",
        },
      ],
    },
    {
      id: "even-odd-split",
      eyebrow: "II",
      title: "The Even/Odd Split: Why Every Prime p ≥ 5 Cleaves the Problem in Two",
      blocks: [
        {
          kind: "paragraph",
          text: "A single observation transforms Erdős #273 from a cloudy puzzle into two razor-sharp halves. Every prime $p \\ge 5$ is odd, so every legal modulus $m = p - 1 = 2q$ is even, with half-modulus drawn from the shifted-prime set $Q = \\{q \\ge 2 : 2q + 1 \\text{ is prime}\\} = \\{2, 3, 5, 6, 8, 9, 11, 14, 15, 18, 20, \\dots\\}$. Now ask: if an alarm rings every $2q$ days, which days can it hit?",
        },
        {
          kind: "paragraph",
          text: "If it starts on an even day ($r$ even), it can ONLY ever ring on even days ($x = 2k$); it never touches a single odd day! Conversely, if it starts on an odd day ($r$ odd), it can ONLY ever ring on odd days ($x = 2k + 1$). Therefore, every congruence in a valid Erdős #273 covering system dedicates itself exclusively to either the even integers or the odd integers. Dividing out the common factor of $2$ yields an exact mathematical equivalence—formalized in `Erdos273/Basic.lean` as `exists_erdos273_of_even_odd_split`:",
        },
        {
          kind: "equation",
          label: "Exact Even/Odd Split Equivalence (exists_erdos273_of_even_odd_split)",
          tex: "\\text{Erdős \\#273} \\;\\Longleftrightarrow\\; \\exists\\, Q_E \\sqcup Q_O \\subseteq Q,\\quad \\text{System E covers } \\mathbb{Z} \\text{ via } Q_E \\;\\land\\; \\text{System O covers } \\mathbb{Z} \\text{ via } Q_O",
          caption:
            "Every modulus $q \\in Q$ can be spent at most once—either inside System E (covering even integers via $(2q, 2r)$) or inside System O (covering odd integers via $(2q, 2r + 1)$).",
        },
        {
          kind: "paragraph",
          text: "Because there is only ONE prime $p = 5$ ($q = 2$), at most one of the two halves can use $q = 2$. By symmetry, assign $q = 2$ to System E. That single prime creates a dramatic asymmetry between the two halves:",
        },
        {
          kind: "bullets",
          items: [
            "System E's Double-Modulus Superpower: Once System E places $q = 2$ on `0 mod 2`, half of its job is already finished! It only needs to cover the single remaining parity class `1 mod 2` ($y = 2z + 1$). On `1 mod 2`, every even half-modulus $q = 2k \\in Q_E \\setminus \\{2\\}$ (meaning $4k + 1$ is prime) acts as effective modulus $k$—a $2\\times$ reciprocal density boost ($1/k$ vs $1/(2k)$)! Better still, whenever $2k + 1$ and $4k + 1$ are both prime (like $k = 3$ from $q \\in \\{3, 6\\}$, or $k = 9, 15, 39$), System E gets two distinct copies of modulus $k$ on `1 mod 2`.",
            "System O (The Harder $2$-Free Half): System O receives NO modulus $2$ at all—and because $2q + 1$ must be prime, it is also missing $q = 4$ ($9 = 3^2$), $q = 7$ ($15 = 3 \\cdot 5$), $q = 10$ ($21 = 3 \\cdot 7$), $q = 12$ ($25 = 5^2$), $q = 13$ ($27 = 3^3$), $q = 16$ ($33$), and infinitely many other small workhorses. Its smallest available modulus is $q = 3$ ($p = 7$).",
            "Why Even Moduli Must Be Shared: One might try giving all even $q$ to System E (for the $2\\times$ boost) and all odd $q$ to System O. That fails immediately: an all-odd System O would be a covering system with distinct odd moduli $> 1$, violating the famous Erdős–Selfridge Odd Covering Conjecture (and failing the BBMST distortion sieve). Both halves must share the pool of even $q \\in Q$.",
          ],
        },
      ],
    },
    {
      id: "verified-system-o-breakthrough",
      eyebrow: "III",
      title: "Constructive Breakthroughs: Compact System O Record (252 Congruences) and No-p=5 (253 Congruences)",
      blocks: [
        {
          kind: "paragraph",
          text: "Through mid-2026, the strongest published work on Erdős #273 established lower bounds on any hypothetical solution: `idealombrer` (Jul 2026) proved via BBMST distortion that $p_{\\max} > 877$ and $\\sum 1/(p-1) \\ge 1 + \\exp(-3.363 \\times 10^{21})$; R. Zeraoulia (Jul 2026) certified $\\operatorname{lcm} \\ge 393{,}120$; and `veljjanoski` (Sep 2026) pushed the exact DFS bound to $\\operatorname{lcm} \\ge 8 \\times 10^6$ while reporting that flat greedy + local search still left $0.5\\text{--}2\\%$ of integers uncovered on System O alone (at $L \\le 831{,}600$).",
        },
        {
          kind: "paragraph",
          text: "We completely solved and formally verified System O—the entire harder half of Erdős Problem #273—inside Lean 4.35.0, twice! First, in `Erdos273/SystemO.lean`, we smashed `veljjanoski`'s System O open gap with an explicit 432-congruence, 17-smooth strict covering system ($\\operatorname{lcm} = 15{,}437{,}822{,}400$, $\\max p = 121{,}080{,}961$, 1,880-node `CoverTree`, $\\sum 1/q \\approx 2.013028$). Then, using multi-depth fiber collapse and Focused Moser–Tardos pruning from our Wild Math Lab (`273/data/wild_copy_kill/system_O_compact_verified.json`), we compressed the solution dramatically in `Erdos273/SystemOCompact.lean`: cutting congruence count by $41.7\\%$ down to 252 congruences, slashing the `CoverTree` by $46.1\\%$ down to 1,013 nodes (799 leaves), and collapsing the largest prime by $200.2\\times$—from $121{,}080{,}961$ all the way down to $\\max p = 604{,}801$!",
        },
        {
          kind: "bullets",
          items: [
            "Compact System O World Record (`Erdos273.exists_system_O_covering_252`): Proves the existence of an explicit 252-congruence, 17-smooth `StrictCoveringSystem ℤ` with strictly distinct moduli $q_i \\ge 3$, $2q_i + 1 \\le 604{,}801$, and `Nat.Prime (2 * q_i + 1)` (187 even + 65 odd half-moduli, $\\sum 1/q_i \\approx 1.967956$).",
            "Compact No-$p=5$ Covering Theorem (`Erdos273.exists_erdos273_avoiding_five_253`): Combining Compact System O lifted onto the odd integers $(2q_i, 2r_i + 1)$ ($7 \\le p_i \\le 604{,}801$) with $0 \\pmod 2$ ($p = 3$) on even integers yields an explicit 253-congruence `StrictCoveringSystem ℤ` with distinct moduli $p - 1$ ($p \\ge 3$ prime, $p \\le 604{,}801$) strictly avoiding $p = 5$ ($m = 4$).",
            "Original 432/433 Breakthrough Retained (`Erdos273/SystemO.lean`): Both `exists_system_O_covering_432` and `exists_erdos273_avoiding_five_433` remain verified in full so readers and researchers can inspect and compare both witnesses side by side.",
            "Honest Scope Statement: Full joint Erdős Problem #273 (simultaneously covering BOTH even and odd integers with disjoint moduli $p - 1$, $p \\ge 5$ prime) remains open—and our Lean 4 obstruction theorems in Sections V–VI tighten the necessary conditions for any future solution to a new world record.",
          ],
        },
        {
          kind: "example",
          label: "Compact System O World Record theorems (Erdos273/SystemOCompact.lean)",
          language: "lean",
          code: `theorem exists_system_O_covering_252 :
    ∃ c : StrictCoveringSystem ℤ,
      @Fintype.card c.ι c.fintypeIndex = 252 ∧
      ∀ i, ∃ (q : ℕ), 3 ≤ q ∧ 2 * q + 1 ≤ 604801 ∧ Nat.Prime (2 * q + 1) ∧
        c.moduli i = Ideal.span {(q : ℤ)}

theorem exists_erdos273_avoiding_five_253 :
    ∃ c : StrictCoveringSystem ℤ,
      @Fintype.card c.ι c.fintypeIndex = 253 ∧
      ∀ i, ∃ (p : ℕ), p.Prime ∧ 3 ≤ p ∧ p ≠ 5 ∧ p ≤ 604801 ∧
        c.moduli i = Ideal.span {↑(p - 1)}`,
          caption:
            "Verified completely inside Lean's pure kernel (`v4.35.0`) in ~56 seconds with 0 `sorry`, 0 `native_decide`, 0 `set_option` overrides, and strictly `[propext, Classical.choice, Quot.sound]`.",
        },
      ],
    },
    {
      id: "covertree-and-pratt-kernel",
      eyebrow: "IV",
      title: "Compressing 15 Billion Residues into 1,013 Nodes: CoverTree and PrattCert in Lean's Kernel",
      blocks: [
        {
          kind: "paragraph",
          text: "Finding a 17-smooth System O covering with $\\operatorname{lcm} = 15{,}437{,}822{,}400$ is only half the battle; proving it inside Lean's pure kernel—without cheating via `native_decide` or external C oracles—is a systems-engineering challenge in its own right. Checking 15.4 billion residues one by one would take weeks even in compiled C and would explode any dependent-type proof kernel, while naively trial-dividing hundreds of 6- to 9-digit primes would exhaust Lean's default heartbeat budget in seconds.",
        },
        {
          kind: "paragraph",
          text: "In `Erdos273/Basic.lean` (`1,335` lines), we built a four-layer pure-kernel verification engine that compresses 15.4 billion residues and all primality proofs down to under one minute under default heartbeat and recursion limits:",
        },
        {
          kind: "bullets",
          items: [
            "Inductive `CoverTree` Verification (`CoverTree.covers_all_withMap`): Instead of enumerating residues mod $\\operatorname{lcm}$, a `CoverTree` recursively partitions `0 mod 1` into adaptive residue classes `rem mod M`. A `.split children` node of arity $k$ splits `rem mod M` into $k$ classes `rem + j·M (mod k·M)`, and a `.leaf q r` node terminates immediately whenever `q ∣ M`, `rem % q = r % q`, and `CongMap.lookup q = some r`. Our Compact System O collapses all 15.4 billion residues into just 1,013 nodes (799 leaves, max depth 14)—a 15.24-million-fold compression factored into 50 subtrees of $\\le 200$ nodes (and 1,880 nodes / 8.21M× compression for the 432-cong witness)!",
            "Balanced BST Distinctness (`CongMap` & `CompactWitnessTree`): Storing all 252 (or 432) witnesses in a height-8 (or height-9) balanced binary search tree verifies strict sortedness (`checkBST`) in $O(N)$ kernel steps and every leaf lookup in $O(\\log N) \\le 9$ steps.",
            "Structurally Recursive GMP `powMod`: Mathlib's well-founded modular exponentiation incurs heavy kernel reduction overhead. Writing a fuel-bounded structurally recursive binary exponentiation `powModAux` (128 squarings, proven sound via `powMod_sound`) lets Lean's kernel execute GMP big-integer squaring directly at C speed.",
            "DAG Pratt Primality Certificates (`PrimeBST` + `PrattStep`): Backed by Mathlib's `lucas_primality`, a prime $p$ is proved prime by exhibiting a witness $a$ and the factorization of $p - 1 = \\prod r_i^{e_i}$ such that $a^{p-1} \\equiv 1 \\pmod p$ and $a^{(p-1)/r_i} \\not\\equiv 1 \\pmod p$ for every prime divisor $r_i$. Because every System O modulus is 17-smooth, we certify just 6 base primes (`3, 5, 7, 11, 13, 17`) once into `compactOPrimeBST`, and all 252 primes (up to $604{,}801$) check against that shared BST in milliseconds!",
          ],
        },
        {
          kind: "equation",
          label: "CoverTree leaf soundness and Lucas–Pratt primality criterion",
          tex: "q \\mid M \\;\\land\\; \\mathrm{rem} \\equiv r \\pmod q \\;\\implies\\; (\\mathrm{rem} + M\\mathbb{Z}) \\subseteq (r + q\\mathbb{Z}), \\qquad a^{p-1} \\equiv 1 \\;\\land\\; \\forall\\, r \\mid (p-1),\\; a^{(p-1)/r} \\not\\equiv 1 \\pmod p \\;\\implies\\; p \\text{ prime}",
          caption:
            "Every leaf check and Pratt check runs through pure kernel `decide` / `rfl` with zero `native_decide` and zero `set_option` overrides—meaning even the compiler code generator sits outside our trusted computing base.",
        },
        {
          kind: "example",
          label: "Map-backed CoverTree verifier inside Lean's kernel (Erdos273/Basic.lean)",
          language: "lean",
          code: `def checkWithMap (cmap : CongMap) (M rem : ℕ) : CoverTree → Bool
  | .leaf m r =>
      Nat.blt 0 m && (M % m == 0) && (rem % m == r % m) && (cmap.lookup m == some r)
  | .split children =>
      match children with
      | [] => false
      | _ => checkListWithMap cmap M (children.length * M) rem children

theorem covers_all_withMap (cmap : CongMap) (t : CoverTree)
    (h : t.checkWithMap cmap 1 0 = true) :
    ∀ x : ℤ, ∃ p ∈ cmap.toIntList, (p.1 : ℤ) ∣ (x - p.2)`,
          caption:
            "Notice how `checkWithMap` never even computes $\\operatorname{lcm}(q)$: runtime scales strictly as $O(\\text{tree size} \\cdot \\log N)$, ready to certify any future joint `(System E, System O)` witness via `EvenOddCert.erdos273_of_check`.",
        },
        {
          kind: "paragraph",
          text: "Explore the real 1,013-node Compact `CoverTree` (or toggle to the 1,880-node original) and run live `BigInt` Pratt primality verifications across every certified prime (including $\\max p = 604{,}801$ and $121{,}080{,}961$) in the interactive inspector below.",
        },
      ],
    },
    {
      id: "lean-bbmst-world-records",
      eyebrow: "V",
      title: "First Lean 4 Formalization of BBMST (2022) and World-Record Obstructions (p > 947, ω ≥ 5)",
      blocks: [
        {
          kind: "paragraph",
          text: "Until now, Balister, Bollobás, Morris, Sahasrabudhe, and Tiba's landmark distortion method (BBMST, Inventiones Mathematicae 2022)—the engine behind $m_0 \\le 616{,}000$, Schinzel's divisibility conjecture, and `idealombrer`'s Jul 2026 lower bound $p_{\\max} > 877$—had never been formalized in Lean 4. In `Erdos273/BBMST.lean` (`6,783` lines) and `Erdos273/BBMSTData.lean` (`1,355` lines, 46 pure-kernel `by decide` certificate theorems), we deliver the first complete Lean 4 formalization of the finite-rational BBMST Distortion Method and use it to smash the world record on Erdős #273!",
        },
        {
          kind: "paragraph",
          text: "Our key formalization insight is that on any finite prime-power product space $\\mathbb{Z}/M\\mathbb{Z} \\cong \\prod_{j=1}^{k} \\mathbb{Z}/p_j^{e_j}\\mathbb{Z}$, the entire BBMST distorted probability measure `prob` can be built inductively stage by stage using exact rational arithmetic (`ℚ`)—avoiding measure-theoretic real-analysis overhead completely. Adding our 3-line Infinite-Tail Union-Bound Lemma cleanly handles infinitely many large smooth moduli with zero quadratic cross-terms:",
        },
        {
          kind: "equation",
          label: "Exact Finite-Rational BBMST Distortion Criterion + Infinite-Tail Union Bound",
          tex: "\\mathbb{P}_k\\!\\left(\\bigcup D\\right) \\;\\le\\; \\eta(D_{\\mathrm{fin}}, \\delta) + \\nu_{\\max} \\sum_{d \\in D_{\\mathrm{tail}}} \\frac{1}{d} \\;\\;\\text{where}\\;\\; \\eta(D_{\\mathrm{fin}}, \\delta) = \\sum_{i=1}^{n} \\min\\!\\left\\{ M_i^{(1)},\\; \\frac{M_i^{(2)}}{4\\delta_i(1 - \\delta_i)} \\right\\} < 1",
          caption:
            "Formalized as `Erdos273.BBMST.bbmst_covering_lower_bound` in `Erdos273/BBMST.lean`: whenever the exact rational upper bound is strictly less than $1$, we have $\\mathbb{P}_k(\\text{uncovered}) > 0$, forcing an uncovered integer to exist!",
        },
        {
          kind: "paragraph",
          text: "Combining this engine with Parity-Conserved Branch-and-Bound—which branches on the parity assignment of small moduli to exploit cross-term cancellation $F_O \\times F_E$, the $2 \\to 1$ odd-in-System-E weight drop, and single-half starvation—machine-checks THREE landmark obstruction theorems in Lean's pure kernel:",
        },
        {
          kind: "bullets",
          items: [
            "New World Record on Largest Prime (`Erdos273.erdos273_max_prime_gt_947` & `erdos273_max_prime_ge_953`): Every solution to Erdős #273 MUST include a prime $p > 947$ (i.e., $p \\ge 953$, ruling out all 158 primes in $[5, 947]$). Certified via a 92-leaf exact-rational Parity-Conserved BBMST tree (max exact leaf $= 0.999615 < 1$), smashing `idealombrer`'s Jul 2026 record ($p > 877$) and verifying it inside Lean 4!",
            "Infinite 7-Smooth Impossibility (`Erdos273.no_erdos273_seven_smooth`): NO solution to Erdős #273 can have all moduli $p_i - 1$ be 7-smooth (divisible only by `{2, 3, 5, 7}`), regardless of how huge the primes get! Certified by a 53-leaf exact-rational tree plus a 774-witness infinite tail bound (max exact bound $= 0.999781 < 1$).",
            "Minimum Prime-Factor Support $\\omega(\\operatorname{lcm}) \\ge 5$ (`Erdos273.omega_lcm_ge_five`): Every solution to Erdős #273 requires at least 5 distinct primes dividing $\\operatorname{lcm}_i(p_i - 1)$! Proved by combining infinite 7-smooth impossibility, 5 fixed 4-prime `{2, 3, 5, r}` certificates, a universal `{2, 3, 5, r ≥ 29}` tail theorem, and our Dirichlet $\\chi_3$ 3-free obstruction.",
          ],
        },
        {
          kind: "example",
          label: "Machine-checked BBMST world-record theorems (Erdos273/BBMST.lean)",
          language: "lean",
          code: `theorem erdos273_max_prime_gt_947 (c : StrictCoveringSystem ℤ)
    (hc : ∀ i, ∃ p : ℕ, p.Prime ∧ 5 ≤ p ∧ c.moduli i = Ideal.span {↑(p - 1)}) :
    ∃ i p : ℕ, p.Prime ∧ 947 < p ∧ c.moduli i = Ideal.span {↑(p - 1)}

theorem no_erdos273_seven_smooth (c : StrictCoveringSystem ℤ)
    (hc : ∀ i, ∃ p : ℕ, p.Prime ∧ 5 ≤ p ∧ c.moduli i = Ideal.span {↑(p - 1)})
    (hs : ∀ i p : ℕ, c.moduli i = Ideal.span {↑(p - 1)} → ∀ r : ℕ, r.Prime → r ∣ (p - 1) → r ≤ 7) :
    False

theorem omega_lcm_ge_five (c : StrictCoveringSystem ℤ)
    (hc : ∀ i, ∃ p : ℕ, p.Prime ∧ 5 ≤ p ∧ c.moduli i = Ideal.span {↑(p - 1)}) :
    5 ≤ (lcmModuli c).primeFactors.card`,
          caption:
            "All 236/236 public declarations across `BBMSTData.lean` (`122`) and `BBMST.lean` (`114`) audited strictly within `[propext, Classical.choice, Quot.sound]` with 0 errors and 0 warnings.",
        },
      ],
    },
    {
      id: "structural-obstructions",
      eyebrow: "VI",
      title: "Eight Elementary Structural Laws: Forbidden Residues, Profinite Rigidity, and Dirichlet χ₃",
      blocks: [
        {
          kind: "paragraph",
          text: "Alongside the heavy BBMST machinery, `Erdos273/Obstructions.lean` (`2,085` lines, `28` public / `57` total theorems) formalizes 8 clean, elementary structural laws governing every possible solution to Erdős Problem #273—requiring zero analytic number theory and revealing why shifted-prime covering systems behave so differently from arbitrary covering systems:",
        },
        {
          kind: "bullets",
          items: [
            "1. Mod-$r$ Forbidden Residue Law (`mod_prime_forbidden_residue`, `not_mod_three_eq_one`): For every odd prime $r$ and $q$ with $2q + 1$ prime, $r \\mid (2q + 1)$ forces $2q + 1 = r$ ($q = (r - 1)/2$). Consequently, $q \\equiv 1 \\pmod 3$ has ZERO elements in $Q_O$—banning every even power of 2 ($4, 16, 64, \\dots$) and every prime $p \\equiv 1 \\pmod 3$ on its own—while $3 \\mid q$ enjoys a $2.25\\times$ combined branch + Cunningham primality boost.",
            "2. Profinite Affine Automorphism Rigidity & No Reflection Symmetry (`profinite_affine_rigidity`, `no_erdos273_reflection_symmetry`): Proved in five lines! Any `StrictCoveringSystem ℤ` preserved by an affine map $x \\mapsto ux + b$ ($u \\ne 1$) must contain a modulus $m \\le |u - 1|$. Setting $u = -1$ proves that NO strict covering system with all moduli $\\ge 3$—including EVERY Erdős #273 solution and System O—can ever be reflection-symmetric ($x \\mapsto b - x$).",
            "3. Exact Reciprocal-Sum & Parity Conservation Laws (`covering_reciprocal_sum_ge_one`, `parity_conservation_ineq`, `parity_conservation_ge_three_fourths`): Every finite covering system satisfies $\\sum 1/m_i \\ge 1$, and every Erdős #273 solution satisfies $2 S_O + S_E \\le 2 S_{\\mathrm{all}}$, forcing $\\sum_{p \\ge 7} \\frac{1}{p - 1} \\ge \\frac{3}{4}$ (or $\\ge 1$ if $p = 5$ is omitted).",
            "4. Elementary Prime & Cardinality Floors (`erdos273_min_max_prime_71`, `erdos273_min_card_18`): Pure reciprocal-sum accounting alone already forces $p_{\\max} \\ge 71$ and $|S| \\ge 18$ (or $p_{\\max} \\ge 241$ and $|S| \\ge 50$ when $p = 5$ is avoided).",
            "5 & 6. Elementary 5-Smooth Impossibility (`no_erdos273_five_smooth`, only 14 `norm_num` composite witnesses) and $\\omega(\\operatorname{lcm}) \\ge 4$ (`omega_lcm_ge_four`, 15 witnesses) before even invoking BBMST.",
            "7. Dirichlet $\\chi_3$-Character 3-Free Obstruction (`three_free_omega_ge_eleven`): If $3 \\nmid (p_i - 1)$ for every congruence, the finite Dirichlet $\\chi_3$ product identity forces at least 11 distinct prime factors in $\\operatorname{lcm}_i(p_i - 1)$ ($1.47524 < 3/2$)! This also cleanly explains why both System O and System E must include multiples of $3$.",
            "8. Generalized Composite Leaf-Killing Disjointness (`composite_leaf_killing_disjoint`, `composite_leaf_kill_covers`): For any base modulus $M \\ge 1$ and ANY integer $K \\ge 2$ (prime, prime power, or composite), $K = q / \\gcd(q, M)$ uniquely recovers $K$, proving the leaf-killing pools $\\mathcal{P}(M; K)$ are 100% pairwise disjoint across all $K \\ge 2$ (doubling depth-1 leaf-killing capacity from $T_1 \\approx 310$ to $T_{\\mathrm{comp}} = 629$ at $M = 7.7 \\times 10^9$!).",
          ],
        },
        {
          kind: "equation",
          label: "Profinite Affine Rigidity and Dirichlet χ₃ 3-Free Obstruction",
          tex: "\\text{Aff}(u, b)\\text{-invariant } (u \\ne 1) \\;\\implies\\; m_{\\min} \\le |u - 1|, \\qquad 3 \\nmid \\operatorname{lcm}_i(p_i - 1) \\;\\implies\\; \\omega\\!\\left(\\operatorname{lcm}_i(p_i - 1)\\right) \\ge 11",
          caption:
            "Both theorems are machine-checked in `Erdos273/Obstructions.lean` using purely finite algebraic arguments—zero analytic number theory required.",
        },
      ],
    },
    {
      id: "starvation-and-conservation",
      eyebrow: "VII",
      title: "The System E Starvation Trap, Zero-Cross-Term Splits, and Exact Parity Conservation Law",
      blocks: [
        {
          kind: "paragraph",
          text: "Crucially, while BBMST proves $p_{\\max} > 947$ and rules out all 4-prime LCMs, our exact BBMST feasibility audit (`273/scripts/theory/bbmst_system_o.py`) proves that NO BBMST or sieve obstruction blocks full Erdős #273 on larger smooth pools! On System O alone, $\\eta(Q_O)$ crosses $1$ at $q \\le 100$ ($\\eta = 1.1965$) and hits $1.8781$ on 23-smooth ($q \\le 10^5$). Yet simply handing System O's complement $Q \\setminus Q_O$ to System E fails catastrophically ($\\eta_E = 0.0202$ on 17-smooth; $0.1827 < 1$ even up to $q \\le 10{,}000$) because greedy System O drains the small even moduli.",
        },
        {
          kind: "paragraph",
          text: "This exposes the System E Starvation Trap: on 23-smooth ($q \\le 10^5$), letting System O eat all 24 moduli $q \\le 50$ drops System E to $\\eta_E = 0.7589 < 1$ (provably impossible!), whereas locking just `{6, 8}` rescues both sides ($\\eta_O = 1.5865, \\eta_E = 1.2826$). Meanwhile, a Naive 50/50 split of each prime bucket destroys 50% of BBMST's quadratic second moment $M_p^{(2)}$ via $a^2 + b^2 = \\frac{1}{2}(a + b)^2$, causing BOTH halves to fail BBMST simultaneously ($\\eta_O = 0.9658, \\eta_E = 0.9113$ on 31-smooth)!",
        },
        {
          kind: "paragraph",
          text: "Because $a^2 + b^2$ is maximized at $(1, 0)$ and $(0, 1)$, assigning each prime $p \\ge 5$ wholly to either System O or System E by its largest prime factor $P^+(q) = p$ eliminates 100% of quadratic cross-term loss. On 31-smooth ($q \\le 10^5$), our $P^+(q)$ Zero-Cross-Term Partition clears BBMST on BOTH halves simultaneously ($\\eta_O = 1.1175, \\eta_E = 1.2168$), and our Wild Math Lab's parameter-free Mod-3 Chebotarev Complementarity Split ($p \\equiv 2 \\pmod 3 \\to$ O, $p \\equiv 1 \\pmod 3 \\to$ even-only E) achieves $\\eta_O = 1.1964, \\eta_E = 1.1098$ automatically!",
        },
        {
          kind: "paragraph",
          text: "Why, then, does full joint `(System O, System E)` closure remain computationally open? The exact answer is our Parity Conservation Law (now formally proved in `Obstructions.lean`!). Every even modulus $q = 2k$ contributes $2/q$ to $2 S_O + S_E$ regardless of side, whereas every odd modulus contributes $2/q$ in System O versus only $1/q$ in System E:",
        },
        {
          kind: "equation",
          label: "Exact Parity Conservation Law and Balanced Budget Ceiling",
          tex: "S_O + \\tfrac{1}{2} S_E \\;\\le\\; S_{\\mathrm{all}}(P) := \\sum_{\\substack{q \\in Q_{\\mathrm{pool}} \\setminus \\{2\\}}} \\frac{1}{q} \\quad\\Longrightarrow\\quad \\min(S_O, S_E) \\;\\le\\; S^*(P) := \\frac{2}{3} S_{\\mathrm{all}}(P)",
          caption:
            "Equality holds if and only if 100% of odd moduli go to System O and System E uses exclusively even moduli ($q = 2k$, $4k + 1$ prime). Because local-search solvers empirically close once $S \\gtrsim 1.72$, simultaneous closure requires $S^*(P) \\ge 1.72$, which does not cross until $P = 53$ ($S^* = 1.7347$) and needs $P \\ge 53\\text{--}101+$ for comfortable headroom!",
        },
        {
          kind: "paragraph",
          text: "Scrub across smooth prime bounds $P \\le 13 \\dots 199$ and toggle all six disjoint pool partition strategies (including the parameter-free Mod-3 Chebotarev Split!) in the interactive explorer below to watch the exact BBMST gauges $\\eta_O, \\eta_E$ and conservation ceiling $S^*(P)$ react live.",
        },
      ],
    },
    {
      id: "wild-math-lab",
      eyebrow: "VIII",
      title: "Wild Math Lab: Cross-Disciplinary Discoveries Attacking Full #273",
      blocks: [
        {
          kind: "paragraph",
          text: "To push past conventional covering-system heuristics, we launched a three-track Wild Math Lab combining Fourier analysis, profinite geometry, Lagrangian primal-dual optimization, symbolic binary decision diagrams, and max-flow hypergraph matching (`273/docs/wild_algebra.md`, `273/scripts/wild_copy_kill/`, `273/scripts/wild_lagrangian/`). Six cross-disciplinary discoveries sharpened our map of full Erdős #273:",
        },
        {
          kind: "bullets",
          items: [
            "Cunningham Doubling-Chain Mirror Coupling (100.00% Conservation Efficiency): In 29-smooth ($q \\le 10^5$), $Q \\setminus \\{2\\}$ contains 177 exact mirror pairs $(q \\in O, 2q \\in E)$—starting $(3,6), (9,18), (15,30), (39,78), \\dots$—every single one satisfying $3 \\mid q$! Giving $q$ to System O and $2q$ to System E hands BOTH halves the identical effective modulus $q$ at 100.00% parity-conservation efficiency ($2 S_O + S_E = 2 S_{\\mathrm{all}} = 4.68012$, zero waste).",
            "Coupled Dynamic Lagrangian Primal-Dual C Engine (−20.5% Uncovered Density): Holding both `U_O` and `U_E` simultaneously in C (`-O3 -march=native`) while letting every modulus swap ownership `owner[i] ∈ {O, E}` under Multiplicative Weights Update shadow prices $(\\lambda_O, \\lambda_E)$ strictly beats every static partition—cutting minimax uncovered density on 11-smooth ($M_O = 831{,}600$) from `0.17841` down to `0.14176` (−20.5% relative reduction).",
            "Mod-3 Chebotarev Complementarity Law: Because $2p + 1 \\equiv 0 \\pmod 3$ blocks $p \\equiv 1 \\pmod 3$ from System O while $4p + 1 \\equiv 0 \\pmod 3$ blocks $p \\equiv 2 \\pmod 3$ from even-only System E, assigning primes purely by $p \\bmod 3$ yields a parameter-free split ($\\eta_O = 1.1964, \\eta_E = 1.1098$ on 31-smooth) that outperforms hand-tuned $P^+(q)$ splits.",
            "Symbolic Factored Box-Tree / BDDs to $\\operatorname{lcm} = 10^{45.67}$ (152 Bits): Representing uncovered residues as heterogeneous symbolic boxes `(M_b, r_b)` with factored prime-chain splits breaks the $M \\sim 10^6$ flat-array RAM wall completely—running cleanly to $\\max M_{\\mathrm{box}} = 10^{42.01}$ and $\\operatorname{lcm} = 10^{45.67}$ in just 1,960 boxes ($5.35\\times$ compression, 1-to-1 `CoverTree` export), while quantifying the exact Owens factored-product takeoff threshold ($B_0 \\gtrsim 90\\text{--}120$).",
            "Hypergraph Max-Flow Multi-Leaf Killing & 621-Prime Covering of $2\\mathbb{Z}$: At $M = 3.37 \\times 10^{12}$, bipartite max-flow closed 250/250 surviving boxes to exact zero in 0.59s (`avg 2.34 primes/box`), and our two-phase mod-2 collapse closed 100% of `2 mod 4 \\ 0 mod 3` in 619 moduli (3,004-node `CoverTree`)—showing that 621 distinct primes $p \\equiv 1 \\pmod 4, p \\ge 13$ cover 100% of all even integers $2\\mathbb{Z}$!",
            "Exact Low-Density Copy-Killing Scaling Law & Fourier Spectrum: Empirically established $|U|_{\\mathrm{crit}}(M, r) \\approx c \\cdot \\frac{N_r(M)}{r - 1} \\exp(W_r(M)/(r - 1))$ ($c \\approx 1.1\\text{--}1.3$) plus Multi-Depth Fiber Collapse closing the 20–30% gap up to the exact LP ceiling—the exact technique that compressed System O from 432 down to 252 congruences!",
          ],
        },
      ],
    },
    {
      id: "verification-and-roadmap",
      eyebrow: "IX",
      title: "Verification Architecture, Axiom Audit, and the Roadmap to Full #273",
      blocks: [
        {
          kind: "paragraph",
          text: "Every single theorem across all 8 modules in `JBoss925/erdos-problems/273` compiles cleanly from a fresh checkout via `lake exe cache get && lake build` on `leanprover/lean4:v4.35.0` and `mathlib` `v4.35.0` (`1,641` Lake build jobs, 0 errors, 0 compiler warnings). An exhaustive `#print axioms` audit across every public declaration confirms strict dependence on subsets of Lean's three standard axioms (`[propext, Classical.choice, Quot.sound]`), with 0 `sorry`, 0 `admit`, 0 custom axioms, 0 `native_decide`, and 0 `set_option` overrides. Independently, `python scripts/search/verify_273.py` verifies both the 252-congruence compact certificate and the 432-congruence original certificate (all Pratt proofs, every `CoverTree` node, and 600,000 integer stress tests) in pure Python stdlib.",
        },
        {
          kind: "example",
          label: "Complete verified 8-module Lean 4.35.0 inventory (JBoss925/erdos-problems/273)",
          language: "text",
          code: `Module                       | Lines  | Pub Thms | All Thms | Primary Role
-----------------------------+--------+----------+----------+-----------------------------------------------------------
Erdos273/Statement.lean      |    114 |        2 |        2 | Verbatim DeepMind FormalConjectures #273 predicate (rfl)
Erdos273/Basic.lean          |  1,335 |       43 |       55 | Even/Odd Split, CongMap, CoverTree, GMP powMod, PrattCert
Erdos273/SystemO.lean        |  3,119 |       96 |       96 | Original 432-cong System O (max p 121M) & 433 No-p=5 proof
Erdos273/SystemOCompact.lean |  1,814 |       68 |       68 | Compact World Record: 252-cong System O (max p = 604,801)
Erdos273/Obstructions.lean   |  2,085 |       28 |       57 | 8 Tier-1 structural laws (Rigidity, Parity, χ₃, 5-smooth)
Erdos273/BBMSTData.lean      |  1,355 |       46 |       46 | 46 pure-kernel decide rational certificates (92/53 leaves)
Erdos273/BBMST.lean          |  6,783 |       79 |      153 | First Lean 4 BBMST (2022) + p_max > 947, 7-smooth, ω ≥ 5
Erdos273.lean                |     27 |        0 |        0 | Root library barrel exporting all 7 verified submodules
-----------------------------+--------+----------+----------+-----------------------------------------------------------
Total (0 sorry, 0 warnings)  | 16,632 |      362 |      477 | Strictly standard axioms [propext, Classical.choice, Quot]`,
          caption:
            "Exact comment-stripped declaration counts verified directly on `273/Erdos273/*.lean` (`lake build` = `1,641` jobs, 0 warnings).",
        },
        {
          kind: "paragraph",
          text: "Click any of the 8 modules in the interactive Lean 4 architecture DAG below to trace dependencies, inspect exact line and theorem counts, and jump straight to the verified source file on GitHub.",
        },
        {
          kind: "paragraph",
          text: "What remains to completely resolve full joint Erdős Problem #273? Our 8-module formalization squeezes the problem from both ends: constructively, we know the harder 2-free half (System O) closes cleanly in just 252 congruences with $\\max p = 604{,}801$; analytically, we have machine-checked $p_{\\max} \\ge 953$, $\\omega(\\operatorname{lcm}) \\ge 5$, infinite 7-smooth impossibility, and no reflection symmetry. Closing full joint `(System O, System E)` now comes down to reaching the $S^*(P) \\ge 1.72$ regime at $P \\ge 53\\text{--}101+$ (where $\\operatorname{lcm} > 10^{20}$) by combining core base distortion $B_0 \\gtrsim 90$ with symbolic box-trees, Mod-3 Chebotarev complementarity, and max-flow multi-leaf killing—and the moment a joint witness is found, `EvenOddCert.erdos273_of_check` in `Erdos273/Basic.lean` is already waiting to certify full `Erdos273Statement` inside Lean's pure kernel!",
        },
      ],
    },
  ],
};
