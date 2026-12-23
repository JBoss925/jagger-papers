import type { PaperDocument } from "@jagger-ui/types/content";
import erdos273Preview from "../../assets/erdos-273-preview.svg";

export const erdos273Paper: PaperDocument = {
  slug: "erdos-273",
  title:
    "Erdős Problem #273 in Lean 4: Compact System O Record, Formalized BBMST Distortion, and World-Record Obstructions",
  subtitle:
    "An undergraduate-friendly guide and 8-module, 16,632-line zero-sorry Lean 4 formalization of Erdős #273: covering all odd integers in 252 shifted primes (max p = 604,801), formalizing BBMST (2022) to prove p_max > 947, and mapping the exact parity conservation barrier.",
  authors: ["Jagger Brulato"],
  date: "2026",
  abstract:
    "Can you cover every integer on the number line using finitely many repeating arithmetic progressions whose step sizes are all distinct numbers of the form $p - 1$, where $p \\ge 5$ is prime? That deceptively simple number-theory puzzle is Erdős Problem #273 (Erdős–Graham 1980), and it remains open to this day. Because every prime $p \\ge 5$ is odd, every step size $p - 1 = 2q$ is even—which splits the problem cleanly into two disjoint covering problems: System E (for even integers, which gets the lone prime $p = 5$ and a $2\\times$ density boost) and System O (the harder half for odd integers, using only distinct $q \\ge 3$ with $2q + 1$ prime). Written from the ground up for an undergraduate with calculus, linear algebra, and introductory number theory, this paper explains every construction and proof in our self-contained, zero-`sorry`, zero-`native_decide` Lean 4.35.0 library (`8` modules, `16,632` lines, `362` public / `477` total theorems, `1,641` Lake build jobs, strictly standard axioms). On the constructive side, we solve the entire harder half System O in just 252 congruences with largest prime $\\max p = 604{,}801$ (`SystemOCompact.lean`, a $200.2\\times$ prime reduction over our original 432-congruence `SystemO.lean` proof), compressed into a 1,013-node decision tree (`CoverTree`) with pure-kernel Lucas–Pratt primality proofs—yielding an immediate 253-congruence covering system strictly avoiding $p = 5$. On the obstruction side, we present the first Lean 4 formalization of the BBMST (2022) probability-distortion method (`BBMST.lean` + `BBMSTData.lean`), machine-checking three landmark theorems: a new world-record lower bound $p_{\\max} > 947$ ($p_{\\max} \\ge 953$), infinite 7-smooth impossibility, and $\\omega(\\operatorname{lcm}_i(p_i - 1)) \\ge 5$, alongside eight elementary structural laws in `Obstructions.lean`.",
  description:
    "An undergraduate-friendly research paper and interactive laboratory covering our 8-module, 16,632-line zero-sorry Lean 4 formalization of Erdős Problem #273: Compact 252-congruence System O (max p = 604,801), the first Lean 4 BBMST (2022) proof (p_max > 947, 7-smooth impossibility, omega(lcm) >= 5), and Wild Math Lab discoveries.",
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
      title: "Repeating Alarms on an Infinite Calendar: What Erdős Problem #273 Asks",
      blocks: [
        {
          kind: "paragraph",
          text: "Imagine you want to set a finite collection of repeating alarms on an infinite calendar (numbered by all integers $\\dots, -2, -1, 0, 1, 2, \\dots$) so that EVERY single day from eternity past to eternity future triggers at least one alarm. In modular arithmetic, an alarm that starts on day $r$ and repeats every $m$ days covers the congruence class $x \\equiv r \\pmod m$, meaning every integer of the form $r + k m$ ($k \\in \\mathbb{Z}$).",
        },
        {
          kind: "paragraph",
          text: "If you were allowed to reuse the same repeat period $m$ twice, the puzzle would be trivial: set one alarm for even days ($0 \\bmod 2$) and another for odd days ($1 \\bmod 2$). So Paul Erdős added one delicious rule in 1950: every alarm must have a STRICTLY DIFFERENT repeat period $m > 1$! A finite set of congruences $r_i \\pmod{m_i}$ with distinct moduli $m_1 < m_2 < \\dots < m_N$ that covers all of $\\mathbb{Z}$ is called a covering system.",
        },
        {
          kind: "paragraph",
          text: "Wait—can you even cover every day without repeating any period? Let us check Erdős's famous 5-alarm example using periods `{2, 3, 4, 6, 12}`! Because $12$ is a multiple of every period in that list, the whole pattern repeats every $12$ days, so we only need to check Days `0` through `11`:",
        },
        {
          kind: "bullets",
          items: [
            "Alarm 1 ($0 \\bmod 2$) rings every 2 days: catches `0, 2, 4, 6, 8, 10` (all even days!).",
            "Alarm 2 ($0 \\bmod 3$) rings every 3 days: catches `0, 3, 6, 9` (newly covering `3` and `9`).",
            "Alarm 3 ($1 \\bmod 4$) rings every 4 days: catches `1, 5, 9` (newly covering `1` and `5`).",
            "Alarm 4 ($5 \\bmod 6$) rings every 6 days: catches `5, 11` (newly covering `11`).",
            "Alarm 5 ($7 \\bmod 12$) rings every 12 days: catches the last survivor `7`!",
          ],
        },
        {
          kind: "paragraph",
          text: "Every single integer mod 12 was caught! Notice something basic about fractions too: an alarm with period $m$ covers exactly $1/m$ of all integers. Therefore, for ANY covering system to cover $100\\%$ of the number line, the sum of reciprocals $\\sum 1/m_i$ MUST be at least $1$. In our 5-alarm example, $\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{6} + \\frac{1}{12} = \\frac{16}{12} = 1.333 \\ge 1$.",
        },
        {
          kind: "flow",
          label: "Erdős #273 8-module research and formalization pipeline",
          stages: [
            "DeepMind #273 Spec",
            "Even / Odd Split",
            "Compact System O (252)",
            "CoverTree + Pratt",
            "8 Elementary Laws",
            "Lean 4 BBMST (p > 947)",
          ],
          caption:
            "Starting from DeepMind's exact `FormalConjectures/ErdosProblems/273.lean` predicate, our 8-module Lean 4.35.0 library (`16,632` LOC, `477` theorems) solves the harder half (System O) in 252 congruences ($\\max p = 604{,}801$), formalizes BBMST (2022) to prove world-record $p_{\\max} > 947$, and maps the exact parity-conservation barrier for full #273.",
        },
        {
          kind: "paragraph",
          text: "Now here is Erdős Problem #273 (Erdős–Graham 1980): can you still build a finite covering system if EVERY period is forced to be $p - 1$ for a distinct prime $p \\ge 5$? Look at what that rule deletes from your toolbox! Period $2$ (from $p = 3$) is BANNED. Period $3$ is banned ($4$ is not prime). Period $8$ is banned ($9 = 3^2$). The only legal periods are $4, 6, 10, 12, 16, 18, 22, 28, 30, 36, 40, \\dots$!",
        },
        {
          kind: "equation",
          label: "Erdős Problem #273 (Erdős–Graham 1980, p. 24)",
          tex: "\\exists\\, \\{(r_i, p_i - 1)\\}_{i=1}^{N},\\quad p_i \\ge 5 \\text{ distinct primes},\\quad \\bigcup_{i=1}^{N} \\bigl(r_i + (p_i - 1)\\mathbb{Z}\\bigr) = \\mathbb{Z}",
          caption:
            "Why does banning just ONE tiny prime—$p = 3$ ($m = 2$)—turn an easy puzzle into a 46-year open problem? John Selfridge built a 12-alarm covering for $p \\ge 3$ on divisors of $360$ (`m ∈ {2,4,6,10,12,18,30,36,40,60,72,180}`), whose reciprocal sum is $\\frac{23}{18} \\approx 1.278$. Delete $m = 2$ (which alone did half the work!), and the remaining fractions drop to $\\frac{7}{9} \\approx 0.778 < 1$—far too small to cover $\\mathbb{Z}$!",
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
            "Pinned to `leanprover/lean4:v4.35.0` and `mathlib` `v4.35.0`, matching Google DeepMind's `FormalConjectures/ErdosProblems/273.lean` verbatim (in Mathlib, `Ideal.span {m}` simply means multiples of $m$).",
        },
        {
          kind: "paragraph",
          text: "Before diving into the math, play with our live covering-system playground below. Type any integer $n$—from `0` to `273` to negative numbers or 12-digit integers—to watch our Compact System O World Record (252 congruences, $\\max p = 604{,}801$) catch it immediately, switch to our 253-congruence covering avoiding $p = 5$, or toggle individual alarms in Erdős's `{2, 3, 4, 6, 12}` sandbox!",
        },
      ],
    },
    {
      id: "even-odd-split",
      eyebrow: "II",
      title: "The Even/Odd Split: Why Every Prime p ≥ 5 Cuts the Puzzle in Half",
      blocks: [
        {
          kind: "paragraph",
          text: "A single elementary observation cleaves Erdős #273 cleanly in two. Every prime $p \\ge 5$ is odd, so every legal period $p - 1 = 2q$ is EVEN! Here the half-period $q = (p - 1)/2$ belongs to the shifted-prime pool $Q = \\{q \\ge 2 : 2q + 1 \\text{ is prime}\\} = \\{2, 3, 5, 6, 8, 9, 11, 14, 15, 18, 20, \\dots\\}$.",
        },
        {
          kind: "paragraph",
          text: "Now picture an alarm that rings every $2q$ days. Because $2q$ is even, jumping forward or backward by $2q$ NEVER changes whether a day is even or odd! If the alarm starts on an even day ($2r$), it ONLY ever hits even days ($2k$, where $k \\equiv r \\pmod q$). If it starts on an odd day ($2r + 1$), it ONLY ever hits odd days ($2k + 1$, where $k \\equiv r \\pmod q$).",
        },
        {
          kind: "paragraph",
          text: "That means even alarms and odd alarms live in completely separate universes! Dividing out the factor of $2$ proves an exact equivalence (`exists_erdos273_of_even_odd_split` in `Erdos273/Basic.lean`): solving Erdős #273 is 100% equivalent to splitting our pool $Q$ into TWO disjoint piles $Q_E$ and $Q_O$ so that $Q_E$ covers all of $\\mathbb{Z}$ (System E, for even integers) AND $Q_O$ separately covers all of $\\mathbb{Z}$ (System O, for odd integers)!",
        },
        {
          kind: "equation",
          label: "Exact Even/Odd Split Equivalence (exists_erdos273_of_even_odd_split)",
          tex: "\\text{Erdős \\#273} \\;\\Longleftrightarrow\\; \\exists\\, Q_E \\sqcup Q_O \\subseteq Q,\\quad \\text{System E covers } \\mathbb{Z} \\text{ via } Q_E \\;\\land\\; \\text{System O covers } \\mathbb{Z} \\text{ via } Q_O",
          caption:
            "Every half-period $q \\in Q$ can be spent at most once—either inside System E (covering even days via $2r \\bmod 2q$) or inside System O (covering odd days via $2r + 1 \\bmod 2q$).",
        },
        {
          kind: "paragraph",
          text: "Here is the twist that makes the two halves wildly asymmetric. There is only ONE prime $p = 5$ ($q = 2$). By symmetry, hand $q = 2$ to System E. Look at the instant gap between the two halves:",
        },
        {
          kind: "bullets",
          items: [
            "System E's 2x Density Superpower: Once System E spends $q = 2$ on `0 mod 2`, half of its integers are already covered! All that remains is the odd integers $y = 2z + 1$. Now take any EVEN half-period $q = 2k$ in System E (meaning $p = 4k + 1$ is prime) and start it on an odd residue $2s + 1 \\pmod{2k}$: rewriting $2z + 1 \\equiv 2s + 1 \\pmod{2k}$ cancels the $2$ and becomes $z \\equiv s \\pmod k$! Every even modulus $q = 2k$ effectively shrinks to $k$—DOUBLING its coverage fraction from $1/(2k)$ to $1/k$! Better still, when $2k + 1$ and $4k + 1$ are BOTH prime (like $k = 3$ from $p = 7, 13$), System E can even get two separate copies of effective period $k$.",
            "System O (The Harder 2-Free Half): System O gets NO modulus $2$ at all! Worse, because $2q + 1$ must be prime, it is also missing $q = 4$ ($9 = 3^2$), $q = 7$ ($15 = 3 \\cdot 5$), $q = 10$ ($21 = 3 \\cdot 7$), $q = 12$ ($25 = 5^2$), $q = 13$ ($27 = 3^3$), $q = 16$ ($33$), and infinitely many other handy small periods. Its very smallest alarm is $q = 3$ ($p = 7$).",
            "Why you cannot just give all even $q$ to System E: If you handed every even $q$ to System E and left only odd $q$ for System O, then System O would be a covering system made purely of distinct odd moduli $> 1$—violating the famous Erdős–Selfridge Odd Covering Conjecture (and failing the probability-distortion sieve in Section V). Both halves have to share the pool of even $q \\in Q$.",
          ],
        },
      ],
    },
    {
      id: "verified-system-o-breakthrough",
      eyebrow: "III",
      title: "Solving the Harder Half: Compact System O (252 Congruences) and No-p=5 (253 Congruences)",
      blocks: [
        {
          kind: "paragraph",
          text: "Even building System O by itself—covering all of $\\mathbb{Z}$ using distinct $q \\ge 3$ with $2q + 1$ prime—proved stubbornly difficult for flat computer searches. Through September 2026, published greedy and local-search attempts on System O still left $0.5\\text{--}2\\%$ of integers uncovered, because flat searches get trapped below $\\operatorname{lcm} \\le 10^6$ where the available fraction sum $\\sum 1/q$ barely creeps above $1$.",
        },
        {
          kind: "paragraph",
          text: "How do you get many shifted primes $2q + 1$ to cooperate without letting the least common multiple $\\operatorname{lcm}(q_i)$ explode into an unmanageable monster? The secret is smooth numbers! A number is called $P$-smooth if all of its prime factors are at most $P$. For example, 17-smooth numbers are built strictly out of the seven tiny primes `{2, 3, 5, 7, 11, 13, 17}`. Whenever you build your periods $q_i$ from a small set of prime building blocks, their least common multiple stays compact while generating hundreds of cooperating congruences!",
        },
        {
          kind: "paragraph",
          text: "Using 17-smooth hierarchical residue trees, we completely solved and machine-verified System O inside Lean 4.35.0—twice! First, in `Erdos273/SystemO.lean`, we proved an explicit 432-congruence, 17-smooth strict covering system of $\\mathbb{Z}$ ($\\operatorname{lcm} = 15{,}437{,}822{,}400$, $\\max p = 121{,}080{,}961$, 1,880-node decision tree). Then, using multi-depth fiber collapse and Moser–Tardos pruning from our Wild Math Lab (`273/data/wild_copy_kill/system_O_compact_verified.json`), we compressed the proof dramatically in `Erdos273/SystemOCompact.lean`: cutting congruence count by $41.7\\%$ down to 252 congruences, shrinking the decision tree to 1,013 nodes, and slashing the largest prime by $200.2\\times$—all the way down to $\\max p = 604{,}801$!",
        },
        {
          kind: "bullets",
          items: [
            "Compact System O World Record (`Erdos273.exists_system_O_covering_252`): Proves there exists an explicit 252-congruence, 17-smooth `StrictCoveringSystem ℤ` with distinct moduli $q_i \\ge 3$, $2q_i + 1 \\le 604{,}801$, and every $2q_i + 1$ proved prime inside Lean's kernel (187 even + 65 odd half-moduli, $\\sum 1/q_i \\approx 1.967956$).",
            "Compact No-$p=5$ Covering Theorem (`Erdos273.exists_erdos273_avoiding_five_253`): Lift those 252 congruences onto the odd integers via $(2q_i, 2r_i + 1)$ ($7 \\le p_i \\le 604{,}801$), and cover all even integers with the single congruence $0 \\pmod 2$ ($p = 3$). You immediately get a 253-congruence covering system of $\\mathbb{Z}$ using distinct primes $p \\ge 3$ up to $604{,}801$ that strictly AVOIDS $p = 5$ ($m = 4$)!",
            "Original 432/433 Witness Preserved (`Erdos273/SystemO.lean`): Both `exists_system_O_covering_432` and `exists_erdos273_avoiding_five_433` remain verified in full for direct side-by-side comparison.",
            "Honest Scope Statement: Full joint Erdős Problem #273 (covering BOTH even and odd integers simultaneously using disjoint primes $p \\ge 5$) remains open—and Sections V–VII establish both a new world-record lower bound and the exact conservation law explaining why.",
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
            "Verified completely inside Lean's pure kernel (`v4.35.0`) in ~56 seconds with 0 `sorry`, 0 `native_decide`, 0 `set_option` overrides, and strictly standard axioms.",
        },
      ],
    },
    {
      id: "covertree-and-pratt-kernel",
      eyebrow: "IV",
      title: "20 Questions for 15 Billion Days: CoverTree and Lucas–Pratt Primality Proofs",
      blocks: [
        {
          kind: "paragraph",
          text: "Wait a second! The least common multiple of our 252 half-moduli is $15{,}437{,}822{,}400$—over 15.4 billion days! How on Earth can a proof checker verify that EVERY ONE of those 15.4 billion remainders is covered, AND verify that all 252 shifted numbers $p_i = 2q_i + 1$ (up to $604{,}801$, or $121{,}080{,}961$ in the original witness) are genuinely prime, in under one minute inside Lean's pure kernel?",
        },
        {
          kind: "paragraph",
          text: "Think of the game of 20 Questions! Instead of checking Days `0, 1, 2, ..., 15,437,822,399` one by one, you ask a short tree of remainder questions. Start with all integers (`0 mod 1`). First ask: what is $x \\bmod 3$? If $x \\equiv 0 \\pmod 3$, STOP—our alarm `(3, 0)` catches ALL one-third of integers in a single step! If $x \\equiv 1 \\pmod 3$, next ask what $x \\bmod 2$ is (splitting `1 mod 3` into `1 mod 6` and `4 mod 6`). Every time a branch lands inside one of our 252 alarms ($q \\mid M$ and $\\mathrm{rem} \\equiv r \\pmod q$), that branch terminates as a leaf!",
        },
        {
          kind: "paragraph",
          text: "That recursive decision tree is our `CoverTree` data structure in `Erdos273/Basic.lean` (`1,335` lines). For Compact System O, the ENTIRE 15.4-billion-day check collapses into just 1,013 nodes (799 leaves, maximum depth 14)—a 15.24-million-fold compression!",
        },
        {
          kind: "paragraph",
          text: "How do we also prove that large numbers like $p = 604{,}801$ or $p = 121{,}080{,}961$ are prime without slow trial division? Recall Fermat's Little Theorem from intro number theory: if $p$ is prime and $1 \\le a < p$, then $a^{p-1} \\equiv 1 \\pmod p$. On its own, Fermat's test has a few composite impostors (Carmichael numbers). Édouard Lucas (1876) and Vaughan Pratt (1975) fixed that in one extra check: find a base $a$ such that $a^{p-1} \\equiv 1 \\pmod p$, AND for every prime factor $r$ dividing $p - 1$, $a^{(p-1)/r} \\not\\equiv 1 \\pmod p$!",
        },
        {
          kind: "paragraph",
          text: "Let us test that on a tiny example, $p = 7$ ($p - 1 = 6 = 2 \\cdot 3$), using $a = 3$: we check $3^6 = 729 \\equiv 1 \\pmod 7$, while $3^{6/2} = 27 \\equiv 6 \\not\\equiv 1 \\pmod 7$ and $3^{6/3} = 9 \\equiv 2 \\not\\equiv 1 \\pmod 7$. That proves the multiplicative order of $3$ mod $7$ is at least $6$, so $7$ must have $6$ invertible elements—which ONLY happens when $7$ is prime! Best of all, because every $p_i - 1 = 2q_i$ in System O is 17-smooth, its prime factors ALL come from the tiny set `{2, 3, 5, 7, 11, 13, 17}`! We prove those 6 odd base primes ONCE into a tiny balanced lookup tree (`PrimeBST`), write a fast binary-squaring `powMod` that Lean executes at native GMP big-integer speed, and every single one of our 252 (or 432) primes verifies in milliseconds!",
        },
        {
          kind: "equation",
          label: "CoverTree leaf soundness and Lucas–Pratt primality criterion",
          tex: "q \\mid M \\;\\land\\; \\mathrm{rem} \\equiv r \\pmod q \\;\\implies\\; (\\mathrm{rem} + M\\mathbb{Z}) \\subseteq (r + q\\mathbb{Z}), \\qquad a^{p-1} \\equiv 1 \\;\\land\\; \\forall\\, r \\mid (p-1),\\; a^{(p-1)/r} \\not\\equiv 1 \\pmod p \\;\\implies\\; p \\text{ prime}",
          caption:
            "Combined with balanced binary search trees (`CongMap`) verifying that all 252 moduli are strictly distinct in $O(N)$ steps, every check runs inside Lean's pure kernel with zero `native_decide` and zero external trust.",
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
            "Notice that `checkWithMap` never even computes $\\operatorname{lcm}(q)$! Its runtime depends purely on the 1,013 tree nodes, making it immediately reusable for any future joint `(System E, System O)` witness.",
        },
        {
          kind: "paragraph",
          text: "Walk down the live 1,013-node Compact `CoverTree` (or toggle to the 1,880-node original) and run live `BigInt` Lucas–Pratt primality checks on every single prime—including $\\max p = 604{,}801$ and $121{,}080{,}961$—in the interactive proof inspector below.",
        },
      ],
    },
    {
      id: "lean-bbmst-world-records",
      eyebrow: "V",
      title: "First Lean 4 Formalization of BBMST (2022): Tilting Probability to Prove p_max > 947",
      blocks: [
        {
          kind: "paragraph",
          text: "Now flip to the opposite side of the battle: how do you PROVE that NO solution to Erdős #273 can exist using only primes $p \\le 947$, or using only 7-smooth moduli? Simple fraction counting ($\\sum 1/m_i < 1$) runs out of steam almost immediately: the shifted primes up to $p = 71$ already have $\\sum_{5 \\le p \\le 71} \\frac{1}{p - 1} > 1$, even though no covering exists anywhere near $p = 71$!",
        },
        {
          kind: "paragraph",
          text: "Why does the naive union bound $\\sum 1/m_i$ fail? Because it assumes you pick a random day $x$ UNIFORMLY from $\\{0, \\dots, M - 1\\}$, where small alarms like `0 mod 4` and `0 mod 6` cover big chunks and overlap sloppily. In 2022, Balister, Bollobás, Morris, Sahasrabudhe, and Tiba (BBMST, Inventiones Mathematicae) introduced a breathtakingly clever probabilistic upgrade called the Distortion Method.",
        },
        {
          kind: "paragraph",
          text: "Here is the core undergraduate intuition behind BBMST! Build a random integer $x \\pmod M$ one prime factor at a time using the Chinese Remainder Theorem—first pick $x \\bmod 2^{e_2}$, then independently pick $x \\bmod 3^{e_3}$, then $x \\bmod 5^{e_5}$, and so on. Suppose we have already processed primes up to $p_{i-1}$ and now turn on all congruences whose largest prime factor is $p_i$. Some residue classes mod $p_i^{e_i}$ get hit harder by the new alarms than others! Under a uniform coin flip, we just accept that unevenness. Under BBMST, we gently TILT ('distort') our probability weights on the surviving residue classes—boosting the probability of lightly hit residues and capping the loss at each step by a budget $\\delta_i \\in (0, 1)$!",
        },
        {
          kind: "paragraph",
          text: "How much can that gentle tilting cost? By Cauchy–Schwarz (elementary variance!), the probability that a random day hits an overcrowded residue class is controlled by the second moment $M_i^{(2)}$ divided by $4\\delta_i(1 - \\delta_i)$—while the first-moment union bound $M_i^{(1)}$ still applies whenever $M_i^{(1)}$ is smaller! Sum the better of the two across every prime stage, and add our 3-line Infinite-Tail Union-Bound Lemma to bound infinitely many huge smooth moduli at once. If the final exact rational upper bound $\\eta$ is strictly LESS than $1$, then under our tilted probability distribution the chance of being covered is $< 1$—which means at least one integer MUST survive uncovered, so NO covering system can exist!",
        },
        {
          kind: "equation",
          label: "Exact Finite-Rational BBMST Distortion Criterion + Infinite-Tail Union Bound",
          tex: "\\mathbb{P}_k\\!\\left(\\bigcup D\\right) \\;\\le\\; \\eta(D_{\\mathrm{fin}}, \\delta) + \\nu_{\\max} \\sum_{d \\in D_{\\mathrm{tail}}} \\frac{1}{d} \\;\\;\\text{where}\\;\\; \\eta(D_{\\mathrm{fin}}, \\delta) = \\sum_{i=1}^{n} \\min\\!\\left\\{ M_i^{(1)},\\; \\frac{M_i^{(2)}}{4\\delta_i(1 - \\delta_i)} \\right\\} < 1",
          caption:
            "Formalized for the first time in Lean 4 as `Erdos273.BBMST.bbmst_covering_lower_bound` (`BBMST.lean`, `6,783` lines + `BBMSTData.lean`, `1,355` lines). Because every stage lives on a finite prime-power product, the entire probability distribution runs in exact rational arithmetic (`ℚ`) with zero real-analysis rounding error!",
        },
        {
          kind: "paragraph",
          text: "Pairing this engine with Parity-Conserved Branch-and-Bound—branching on whether each small modulus goes to System E or System O to catch cross-term losses and single-half starvation—machine-checks THREE landmark obstruction theorems in Lean's pure kernel:",
        },
        {
          kind: "bullets",
          items: [
            "New World Record on Largest Prime (`Erdos273.erdos273_max_prime_gt_947` & `erdos273_max_prime_ge_953`): Every solution to Erdős #273 MUST include at least one prime $p > 947$ (so $p \\ge 953$, ruling out all 158 primes in $[5, 947]$). Certified via a 92-leaf exact-rational tree (worst leaf $= 0.999615 < 1$), beating `idealombrer`'s Jul 2026 record ($p > 877$) and checking every step in Lean 4!",
            "Infinite 7-Smooth Impossibility (`Erdos273.no_erdos273_seven_smooth`): NO solution to Erdős #273 can use only 7-smooth moduli $p_i - 1$ (built solely from `{2, 3, 5, 7}`), no matter how astronomically huge the primes get! Certified by a 53-leaf exact-rational tree plus a 774-witness infinite-tail bound (worst bound $= 0.999781 < 1$).",
            "Minimum Prime-Factor Support $\\omega(\\operatorname{lcm}) \\ge 5$ (`Erdos273.omega_lcm_ge_five`): The least common multiple of the moduli $p_i - 1$ in ANY solution to Erdős #273 must be divisible by at least 5 distinct primes! Proved by combining infinite 7-smooth impossibility, 5 fixed 4-prime `{2, 3, 5, r}` certificates, a universal `{2, 3, 5, r ≥ 29}` tail theorem, and our Dirichlet $\\chi_3$ 3-free obstruction.",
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
      title: "Eight Elementary Laws: Forbidden Remainders, No Mirror Symmetry, and Counting Mod 3",
      blocks: [
        {
          kind: "paragraph",
          text: "Before you even touch probability distortion, eight remarkably clean elementary laws—formalized in `Erdos273/Obstructions.lean` (`2,085` lines, `28` public / `57` total theorems)—govern every conceivable solution to Erdős #273 using nothing beyond intro number theory:",
        },
        {
          kind: "bullets",
          items: [
            "1. The Forbidden Remainder Law (`not_mod_three_eq_one`): Suppose $q \\equiv 1 \\pmod 3$, so $q = 3k + 1$. Then $2q + 1 = 6k + 3 = 3(2k + 1)$ is ALWAYS divisible by $3$! Since $q \\ge 2$ forces $2q + 1 \\ge 5 > 3$, $2q + 1$ can NEVER be prime! That one-line proof bans $q \\equiv 1 \\pmod 3$ completely from $Q$—wiping out every even power of $2$ ($4, 16, 64, \\dots$) and forcing System O to lean heavily on multiples of $3$ (which enjoy a $2.25\\times$ boost!).",
            "2. No Mirror Symmetry (`profinite_affine_rigidity`, `no_erdos273_reflection_symmetry`): Can a covering system for Erdős #273 be symmetric under a mirror flip $x \\mapsto b - x$? We prove in FIVE lines that the answer is NO! Suppose a flip $x \\mapsto b - x$ maps every congruence class $r_i \\pmod{m_i}$ to another congruence class in the same system. Because all moduli are strictly distinct, EVERY alarm must map to ITSELF: $b - r_i \\equiv r_i \\pmod{m_i}$, meaning $2r_i \\equiv b \\pmod{m_i}$. Even more generally, any affine map $x \\mapsto ux + b$ ($u \\ne 1$) preserving a strict covering system forces some modulus $m \\le |u - 1|$. Setting $u = -1$ forces $m \\le 2$, which is impossible whenever all moduli are $\\ge 3$!",
            "3. Exact Parity Conservation (`parity_conservation_ineq`): Counting fractions on even vs. odd integers proves $2 S_O + S_E \\le 2 S_{\\mathrm{all}}$ (explained in full in Section VII), forcing $\\sum_{p \\ge 7} \\frac{1}{p - 1} \\ge \\frac{3}{4}$ (or $\\ge 1$ if $p = 5$ is omitted).",
            "4. Elementary Prime & Size Floors (`erdos273_min_max_prime_71`, `erdos273_min_card_18`): Simple fraction summation alone already forces at least 18 congruences and $p_{\\max} \\ge 71$ (or 50 congruences and $p_{\\max} \\ge 241$ when $p = 5$ is skipped).",
            "5 & 6. Elementary 5-Smooth Impossibility (`no_erdos273_five_smooth`) and $\\omega(\\operatorname{lcm}) \\ge 4$ (`omega_lcm_ge_four`): Proved without BBMST using just 14–15 tiny arithmetic witnesses.",
            "7. The Mod-3 Character Obstruction (`three_free_omega_ge_eleven`): What if you tried to avoid multiples of $3$ altogether ($3 \\nmid p_i - 1$ for every alarm)? Assign every prime $r$ a simple $\\pm 1$ sign $\\chi_3(r)$ based on $r \\bmod 3$ ($+1$ if $r \\equiv 1 \\pmod 3$, $-1$ if $r \\equiv 2 \\pmod 3$). Because every legal $q$ avoids $q \\equiv 1 \\pmod 3$, a short finite Euler-product calculation shows the total reciprocal sum of any 3-free pool with fewer than 11 prime factors stays strictly below $3/2$ ($1.47524 < 1.5$), forcing $\\omega(\\operatorname{lcm}) \\ge 11$!",
            "8. Composite Leaf-Killing Disjointness (`composite_leaf_killing_disjoint`): When closing leftover tree branches at base modulus $M$ by multiplying by a fresh factor $K \\ge 2$, the ratio $K = q / \\gcd(q, M)$ uniquely recovers $K$—proving that pools for ALL factors $K \\ge 2$ (not just primes!) are 100% disjoint and doubling depth-1 leaf-killing power.",
          ],
        },
        {
          kind: "equation",
          label: "Affine Symmetry Rigidity and Dirichlet χ₃ 3-Free Obstruction",
          tex: "\\text{Aff}(u, b)\\text{-invariant } (u \\ne 1) \\;\\implies\\; m_{\\min} \\le |u - 1|, \\qquad 3 \\nmid \\operatorname{lcm}_i(p_i - 1) \\;\\implies\\; \\omega\\!\\left(\\operatorname{lcm}_i(p_i - 1)\\right) \\ge 11",
          caption:
            "Both theorems are machine-checked in `Erdos273/Obstructions.lean` using purely finite elementary algebra—no complex analysis or analytic number theory required.",
        },
      ],
    },
    {
      id: "starvation-and-conservation",
      eyebrow: "VII",
      title: "The Starvation Trap and the Exact Parity Conservation Law",
      blocks: [
        {
          kind: "paragraph",
          text: "If BBMST kills every candidate with $p_{\\max} \\le 947$ or $\\omega(\\operatorname{lcm}) \\le 4$, does BBMST also kill ALL of Erdős #273? Surprisingly, NO! Running our exact BBMST checker on larger smooth pools (`273/scripts/theory/bbmst_system_o.py`) shows that once you include enough primes, the distortion bound $\\eta$ sails cleanly past $1$—meaning NO known sieve obstruction blocks a full solution!",
        },
        {
          kind: "paragraph",
          text: "So why can we not just take our 252-congruence System O and hand all the leftover primes to System E? Try it, and you hit the System E Starvation Trap! Because greedy System O gobbles up the small even half-moduli like $q = 6$ and $q = 8$, the leftovers handed to System E collapse to $\\eta_E = 0.0202 < 1$ on 17-smooth (and still $0.1827 < 1$ up to $q \\le 10{,}000$)—provably impossible to close! On 23-smooth, simply reserving `{6, 8}` for System E rescues both halves ($\\eta_O = 1.5865, \\eta_E = 1.2826$).",
        },
        {
          kind: "paragraph",
          text: "Even more subtly, a naive 50/50 split of every prime bucket destroys BOTH halves at once! Why? Because BBMST's variance term is quadratic: splitting a sum $a + b$ into two equal halves replaces $(a + b)^2$ by $a^2 + b^2 = \\frac{1}{2}(a + b)^2$, cutting distortion capacity in half so BOTH $\\eta_O = 0.9658$ and $\\eta_E = 0.9113$ drop below $1$ on 31-smooth! To maximize $a^2 + b^2$, you want all-or-nothing splits: assign each entire prime bucket (grouped by largest prime factor $P^+(q) = p$) wholesale to either System O or System E. On 31-smooth, our Zero-Cross-Term Partition clears BBMST on BOTH sides simultaneously ($\\eta_O = 1.1175, \\eta_E = 1.2168$), and our parameter-free Mod-3 Chebotarev Split ($p \\equiv 2 \\pmod 3 \\to$ O, $p \\equiv 1 \\pmod 3 \\to$ even-only E) achieves $\\eta_O = 1.1964, \\eta_E = 1.1098$!",
        },
        {
          kind: "paragraph",
          text: "What, then, is the TRUE quantitative wall still separating us from full joint `(System O, System E)` closure? It is our Exact Parity Conservation Law (formalized in `Obstructions.lean`)! Remember from Section II that on System E's leftover odd class `1 mod 2`, an EVEN half-modulus $q = 2k$ contributes $1/k = 2/q$ to System E's effective budget $S_E$, whereas an ODD half-modulus $q$ contributes only $1/q$. Meanwhile, in System O every modulus contributes $1/q$ to $S_O$. Therefore, every modulus $q \\in Q \\setminus \\{2\\}$ contributes AT MOST $2/q$ to the combined weighted budget $2 S_O + S_E$:",
        },
        {
          kind: "equation",
          label: "Exact Parity Conservation Law and Balanced Budget Ceiling",
          tex: "S_O + \\tfrac{1}{2} S_E \\;\\le\\; S_{\\mathrm{all}}(P) := \\sum_{\\substack{q \\in Q_{\\mathrm{pool}} \\setminus \\{2\\}}} \\frac{1}{q} \\quad\\Longrightarrow\\quad \\min(S_O, S_E) \\;\\le\\; S^*(P) := \\frac{2}{3} S_{\\mathrm{all}}(P)",
          caption:
            "Equality happens ONLY when 100% of odd moduli go to System O and 100% of System E's moduli (besides $q = 2$) are even! Empirically, covering solvers need an effective budget of $S \\gtrsim 1.72$ to close cleanly—and $S^*(P)$ does not even cross $1.72$ until prime bound $P = 53$ ($S^* = 1.7347$), explaining why full joint closure lives at $P \\ge 53\\text{--}101+$!",
        },
        {
          kind: "paragraph",
          text: "Drag the smooth prime slider $P \\le 13 \\dots 199$ and switch between all six pool partition strategies (including the parameter-free Mod-3 Chebotarev Split!) in the interactive BBMST and conservation explorer below.",
        },
      ],
    },
    {
      id: "wild-math-lab",
      eyebrow: "VIII",
      title: "Wild Math Lab: Six Cross-Disciplinary Weapons Attacking Full #273",
      blocks: [
        {
          kind: "paragraph",
          text: "Standard greedy covering-system searches hit a brick wall once the least common multiple passes $10^7$ (where a flat bit-array no longer fits in RAM). To push far beyond conventional heuristics, we launched a three-track Wild Math Lab combining number theory, convex optimization, symbolic trees, and network-flow algorithms (`273/docs/wild_algebra.md`, `273/scripts/wild_copy_kill/`, `273/scripts/wild_lagrangian/`). Six surprising discoveries emerged:",
        },
        {
          kind: "bullets",
          items: [
            "Cunningham Mirror Pairs (100% Budget Efficiency): A Cunningham chain of length 2 is a pair $(q, 2q)$ where BOTH $2q + 1$ and $4q + 1$ are prime—such as $(3, 6), (9, 18), (15, 30), (39, 78)$. Across 29-smooth ($q \\le 10^5$), we found 177 exact mirror pairs, EVERY SINGLE ONE divisible by $3$! Giving $q$ to System O and $2q$ to System E hands BOTH halves the exact same effective modulus $q$ at 100.00% conservation efficiency (zero wasted odd budget).",
            "Coupled Dynamic Lagrangian Engine (−20.5% Uncovered Density): Think of running a live auction between System O and System E! Our compiled C engine tracks both uncovered sets simultaneously while adjusting 'shadow prices' $(\\lambda_O, \\lambda_E)$ via Multiplicative Weights Updates so whichever half is struggling bids higher to steal a modulus from the other. On 11-smooth ($M_O = 831{,}600$), this dynamic auction beat every static split, cutting minimax uncovered density from `0.17841` down to `0.14176` (−20.5%).",
            "Mod-3 Chebotarev Complementarity: Check $2p + 1 \\pmod 3$ versus $4p + 1 \\pmod 3$ for any prime $p > 3$! When $p \\equiv 1 \\pmod 3$, $2p + 1$ is divisible by $3$ (blocking $p$ from System O), while $4p + 1 \\equiv 2 \\pmod 3$ can be prime (feeding even-only System E). When $p \\equiv 2 \\pmod 3$, the exact opposite happens! Simply sorting primes by $p \\bmod 3$ creates a zero-parameter split ($\\eta_O = 1.1964, \\eta_E = 1.1098$) that beats hand-tuned partitions.",
            "Symbolic Box-Trees to $\\operatorname{lcm} = 10^{45.67}$ (152 Bits): Instead of storing an array of billions of days in RAM, store only the surviving uncovered arithmetic progressions as symbolic boxes `(M_b, r_b)` and split them only when needed! This broke the RAM wall completely—running cleanly to $\\operatorname{lcm} = 10^{45.67}$ in just 1,960 boxes ($5.35\\times$ compression, exporting 1-to-1 to Lean `CoverTree`s) and pinning down the core-distortion takeoff threshold at $B_0 \\gtrsim 90\\text{--}120$.",
            "Bipartite Max-Flow Leaf Killing & 621-Prime Covering of $2\\mathbb{Z}$: Assigning distinct large primes to wipe out the last few hundred uncovered boxes is literally a bipartite matching / max-flow problem from undergraduate algorithms! At $M = 3.37 \\times 10^{12}$, max-flow closed 250/250 surviving boxes to exact zero in 0.59s, and a two-phase mod-2 collapse proved that 621 distinct primes $p \\equiv 1 \\pmod 4$ ($p \\ge 13$) cover 100% of all even integers $2\\mathbb{Z}$!",
            "Multi-Depth Fiber Collapse: By collapsing redundant branches across multiple depths up to the exact linear-programming ceiling, we discovered the compression method that shrank System O from 432 down to our 252-congruence world record!",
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
          text: "Every theorem across all 8 modules in `JBoss925/erdos-problems/273` compiles cleanly from a fresh checkout via `lake exe cache get && lake build` on `leanprover/lean4:v4.35.0` and `mathlib` `v4.35.0` (`1,641` Lake build jobs, 0 errors, 0 compiler warnings). An exhaustive `#print axioms` audit across every public declaration confirms strict dependence on subsets of Lean's three standard axioms (`[propext, Classical.choice, Quot.sound]`), with 0 `sorry`, 0 `admit`, 0 custom axioms, 0 `native_decide`, and 0 `set_option` overrides. Independently, `python scripts/search/verify_273.py` verifies both the 252-congruence compact certificate and the 432-congruence original certificate (every Pratt proof, every `CoverTree` node, and 600,000 random integer checks) in pure Python.",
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
          text: "Where does full joint Erdős Problem #273 stand now? Our 8-module formalization squeezes the problem from both ends: constructively, the entire harder 2-free half (System O) closes cleanly in 252 congruences with $\\max p = 604{,}801$; analytically, we have machine-checked $p_{\\max} \\ge 953$, $\\omega(\\operatorname{lcm}) \\ge 5$, infinite 7-smooth impossibility, and no reflection symmetry. Closing full joint `(System O, System E)` now comes down to reaching the $S^*(P) \\ge 1.72$ budget regime at $P \\ge 53\\text{--}101+$ (where $\\operatorname{lcm} > 10^{20}$) by combining core base distortion $B_0 \\gtrsim 90$, symbolic box-trees, Mod-3 Chebotarev complementarity, and max-flow leaf killing—and the moment a joint witness is found, `EvenOddCert.erdos273_of_check` in `Erdos273/Basic.lean` is already waiting to certify full `Erdos273Statement` inside Lean's pure kernel!",
        },
      ],
    },
  ],
};
