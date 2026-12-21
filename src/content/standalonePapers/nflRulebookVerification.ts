import { SITE_URLS } from "@jagger-ui/urls";
import type { PaperDocument } from "@jagger-ui/types/content";
import nflPreview from "../../assets/nfl-rulebook-verification-preview.jpg";
import nflContradictions from "../../assets/nfl-rulebook-verification-contradictions.jpg";
import nflKickoffLab from "../../assets/nfl-rulebook-verification-kickoff-lab.jpg";

export const nflRulebookVerificationPaper: PaperDocument = {
  slug: "nfl-rulebook-verification",
  title: "Formal Verification of the 2026 NFL Rulebook in Lean 4",
  subtitle:
    "How encoding all 19 Rules, 116 Sections, and 348 Articles in pure Lean 4 proves core game soundness while exposing 32 rulebook defects and 39 back-matter errors.",
  authors: ["Jagger Brulato"],
  date: "2026",
  abstract:
    "The Official Playing Rules of the National Football League are a 91-page, 63,414-word normative specification revised incrementally every offseason—most recently for the 2026 Dynamic Kickoff and expanded League-office video disqualifications. This paper presents a complete machine-checked formalization and adversarial audit of the 2026 NFL Rulebook in pure Lean 4.37.1 (`Init`/`Std`, `autoImplicit = false`), spanning 29 modules, 18,389 lines of code, 1,182 declarations, and 571 theorems across 59/59 green Lake build jobs with zero `sorry`, zero `axiom`, zero `admit`, and zero warnings. A machine-checked coverage proof verifies exact 100% alignment against all 19 Rules, 116 Sections, and 348 numbered Articles. Our verification yields a sharp split verdict: core game mechanics—including exact NFL score reachability, 3D solid-steel goalpost equivalence below 45 feet, safety-versus-touchback impetus duality, penalty safety, and Postseason Overtime fairness—are formally sound (`8` cross-rule invariants). Conversely, the published text is not formally consistent: after an adversarial Devil's Advocate trial that pruned every false positive and *lex specialis* candidate, 13 airtight direct operative contradictions, 12 real bugs and non-monotonicities (including a brand-new 2026 Rule `6-1-5` touchback jump on 50-yard-line kickoffs), 7 structural paradoxes proving formal non-determinism, 34 official Penalty Summary discrepancies, and 5 Appendix/Index defects—including the official 91-page PDF Index truncating completely at bare heading `U`—remain machine-verified.",
  description:
    "A technical paper covering the complete Lean 4 formalization of the 2026 NFL Rulebook, exact integer field and unit modeling, 8 positive cross-rule invariants, 13 direct contradictions, 2026 Dynamic Kickoff non-monotonicity bugs, structural non-determinism, and the Penalty Summary and PDF Index audit.",
  categories: ["Formal Verification", "Language Tooling", "Research Notes"],
  tags: [
    "Lean 4",
    "Formal Verification",
    "Dependent Types",
    "Theorem Proving",
    "Domain Modeling",
    "Invariant Proofs",
    "Adversarial Audit",
    "NFL Rulebook",
  ],
  repoUrl: "https://github.com/JBoss925/nfl-rulebook-verification",
  hasDocs: false,
  previewImage: nflPreview,
  previewAlt:
    "Interactive 6-page formal verification report for the 2026 NFL Rulebook showing 19/19 rules, 116/116 sections, 348/348 articles, 18,389 lines of Lean 4, 571 theorems, and 0 sorry or axiom escapes",
  previewCaption:
    "Executive overview of the 6-page interactive verification report deployed at `nfl-rulebook-verification.jaggerbrulato.com`: 100% structural coverage of the 2026 NFL Rulebook in Lean 4.37.1 with 571 machine-checked theorems and zero proof escape hatches.",
  actionLinks: [
    {
      label: "Open Interactive Report",
      href: `${SITE_URLS.nflRulebookVerification}/`,
      description:
        "Explore all 32 animated play diagrams, the In-Context 2026 Rule Reader, and the Kickoff and Score Labs",
    },
  ],
  audioSamples: [],
  sections: [
    {
      id: "thesis",
      eyebrow: "I",
      title: "Putting the Entire 2026 NFL Rulebook Through a Proof Kernel",
      blocks: [
        {
          kind: "paragraph",
          text: "Sports rulebooks behave like decades-old production software edited in natural language without a type checker. Every offseason, competition committees patch high-profile mechanics—introducing the Dynamic Kickoff, revising touchback spots, expanding Replay Assist, or authorizing League-office video disqualifications—while leaving older cross-references, definitions, notes, and back-matter summaries untouched. When two clauses disagree on a rare edge case, the inconsistency sits dormant in print until an official has to spot a ball live on television.",
        },
        {
          kind: "flow",
          label: "Verification pipeline at a glance",
          stages: [
            "Extract 2026 PDF",
            "Core Types & Units",
            "Encode Rules 1–19",
            "Prove Invariants",
            "Devil's Advocate",
            "Publish Labs",
          ],
          caption:
            "Every claim traces from the SHA-256 verified 91-page 2026 PDF (`63,414 / 63,414` words matched verbatim) through pure Lean 4.37.1 formalization, cross-rule theorem proving, adversarial pruning, and a 6-page interactive web report.",
        },
        {
          kind: "paragraph",
          text: "Rather than cherry-picking a handful of famous rules, this project formalizes the entire **2026 Official Playing Rules of the National Football League** (`ops-2026-NFL-Rulebook-FINAL.pdf`, 91 pages, 3,844,147 bytes) end to end in pure **Lean 4.37.1** using only `Init` and `Std` with `autoImplicit = false` and `relaxedAutoImplicit = false`. The resulting Lake project compiles 59/59 build jobs with zero warnings, zero `sorry`, zero `axiom`, zero `admit`, zero `unsafe`, zero `partial`, and zero `native_decide` across 29 `.lean` files totaling 18,389 lines, 1,182 definitions and types, and 571 theorems.",
        },
        {
          kind: "paragraph",
          text: "The central finding is a sharp separation between mechanical soundness and textual consistency. The underlying football state machine—field geometry, ball specifications, scoring algebra, impetus duality, half-distance and Three-and-One penalty enforcement, 10-second runoff rules, and Postseason Overtime fairness—checks out cleanly under formal proof. Yet the normative prose and printed back-matter fail consistency checks in dozens of concrete, reachable ways, including a brand-new 2026 Dynamic Kickoff non-monotonicity bug and an official PDF Index cut off cleanly at the letter `U`.",
        },
      ],
    },
    {
      id: "architecture",
      eyebrow: "II",
      title: "Formal Architecture: Exact Units, RuleRefs, and Coverage Proofs",
      blocks: [
        {
          kind: "paragraph",
          text: "Formalizing a natural-language specification requires resisting two opposite failure modes: abstracting away so much detail that real textual bugs disappear, or encoding floating-point approximations that obscure exact boundary conditions. The `NFLRulebook/Core` layer (`1,169` lines, `51` theorems) establishes a shared ontology used across all 19 rule modules: exact integer field coordinates `FieldPos` spanning $[-10, 110]$ from the offense's perspective (where `0` is own goal line, `100` is opponent goal line, `(0, 100)` is the field of play, and `flipPos y = 100 - y` is an involutive symmetry), exact sub-yard physical units (`Inches`, `TenthsPSI`, `TenthsOunce`), structured foul records (`Core/Fouls.lean`), game state transitions (`Core/GameState.lean`), and typed `RuleRef` citations pinning every definition back to its exact Rule, Section, Article, Item, and Note.",
        },
        {
          kind: "graph",
          graph: {
            kind: "nfl-verification-pipeline",
            title: "Lean 4 formalization and adversarial audit architecture",
            description:
              "All 19 rule modules import one shared coordinate, unit, and foul core, feed four independent verification suites under the pure Lean 4.37.1 kernel, and pass through an adversarial Devil's Advocate trial before entering the published report.",
          },
        },
        {
          kind: "example",
          label: "Exact integer coordinates and involutive field symmetry (NFLRulebook/Core/Types.lean)",
          language: "lean",
          code: `abbrev FieldPos := Int

@[reducible] def flipPos (y : Int) : Int := 100 - y
@[reducible] def inFieldOfPlay (y : Int) : Prop := 0 < y ∧ y < 100
@[reducible] def inOwnEndZone  (y : Int) : Prop := -10 ≤ y ∧ y < 0
@[reducible] def inOppEndZone  (y : Int) : Prop := 100 < y ∧ y ≤ 110

@[simp] theorem flipPos_flipPos (y : Int) : flipPos (flipPos y) = y := by
  unfold flipPos; omega

theorem inOwnEndZone_flipPos (y : Int) :
    inOwnEndZone (flipPos y) ↔ inOppEndZone y := by
  unfold inOwnEndZone inOppEndZone flipPos; omega`,
          caption:
            "Every yard-line computation, half-distance enforcement, touchback spot, and end-zone boundary proof operates over exact integers—eliminating rounding ambiguity and enabling `omega` and `decide` kernel proofs.",
        },
        {
          kind: "paragraph",
          text: "Completeness itself is machine-checked rather than asserted in prose. Each module `Rule01.lean` through `Rule19.lean` (`13,780` lines, `403` theorems) exports a `coveredArticles : List RuleRef` manifest. `CoverageAudit.lean` (`493` lines, `22` theorems) encodes the full structural table of contents extracted from `rulebook/INDEX.md` (`index2026Catalog`) and proves `all_19_rules_present`, `all_116_sections_covered`, `all_348_articles_covered`, and `perRule_exact_coverage_all_19` directly in the Lean kernel—verifying zero missing sections, zero phantom sections, and all 348 numbered Articles accounted for across 388 manifest entries.",
        },
      ],
    },
    {
      id: "positive-invariants",
      eyebrow: "III",
      title: "What Checks Out: Eight Machine-Checked Cross-Rule Invariants",
      blocks: [
        {
          kind: "paragraph",
          text: "Before hunting for defects, `CrossRuleInvariants.lean` (`629` lines, `17` theorems) verifies whether the foundational mechanics of NFL football compose coherently across rule boundaries. Eight major cross-rule theorems pass cleanly—demonstrating that the game's physical geometry, scoring algebra, enforcement arithmetic, clock protections, and postseason overtime structure are mathematically sound.",
        },
        {
          kind: "equation",
          label: "Complete exact NFL score reachability theorem (exact_nfl_score_reachability_iff)",
          tex: "\\operatorname{ScoreReachable}(h, a) \\iff \\bigl(h = 1 \\implies a = 6 \\lor a \\ge 8\\bigr) \\land \\bigl(a = 1 \\implies h = 6 \\lor h \\ge 8\\bigr)",
          caption:
            "Proved by induction over all legal 2026 scoring transitions (TD $= 6$, Try $\\in \\{0, 1, 2\\}$ plus the Rule `11-3-2(c)` defensive 1-point safety on the Try, FG $= 3$, Safety $= 2$, Fair Catch Kick $= 3$). Every individual score $n \\ge 2$ is reachable, `6–1` and `1–6` are legally reachable, and `0–1`, `1–1`, `2–1`, `3–1`, `4–1`, `5–1`, and `7–1` (and their mirrors) are mathematically impossible.",
        },
        {
          kind: "paragraph",
          text: "The proof of `7–1` impossibility is a crisp algebraic invariant: scoring exactly `1` point requires the opponent to have just scored a `6`-point touchdown and conceded a defensive 1-point safety on the ensuing Try (`6–1`). Because every subsequent standalone scoring play adds at least `2` points, the opponent's score jumps directly from `6` to $\\ge 8$, skipping `7` forever. Equally satisfying is `goalpost_3d_physical_equivalence_below_45ft`: while Rule `1-3-1` (*outer edges*) and Rules `3-10`, `3-11-5`, and `11-4-1(c)` (*between the uprights*) initially looked like a 6–8 inch contradiction as abstract 2D planes, our Devil's Advocate audit proved that `Rule 1-3-2`'s solid 3–4 inch steel uprights physically occupy that exact strip below 45 feet—making both predicates extensionally equivalent ($\\iff$) for every physically realizable kick!",
        },
        {
          kind: "bullets",
          items: [
            "**Field & Ball Geometry (`field_and_ball_geometric_consistency`):** Proves exact hash-mark and crossbar alignment ($160\\text{ ft} - 2 \\times 70\\text{ ft } 9\\text{ in} = 18\\text{ ft } 6\\text{ in} = 222\\text{ in}$), exact $120\\text{ yd} = 10 + 100 + 10$ decomposition, and strict prolate ball bounds `longAxis < shortCirc < longCirc`.",
            "**Safety vs. Touchback Impetus Duality (`safety_vs_touchback_cross_rule_duality`):** Proves every dead ball in a team's own end zone partitions exhaustively and mutually exclusively into safety (own impetus) or touchback (opponent impetus), with every touchback spot strictly in $(0, 100)$.",
            "**Penalty Enforcement Safety (`penalty_enforcement_cross_rule_safety`):** Proves half-distance (`14-2-1`) never pushes a field-of-play spot into an end zone, DPI (`8-5-4`, `8-6-1`) never directly awards a touchdown, Three-and-One (`14-3-6`) is total and deterministic, and Clean Hands (`14-5-2`) preserves turnover possession.",
            "**Clock, Runoff & Postseason OT (`clock_and_runoff_cross_rule_safety`, `postseason_ot_fairness_and_no_ties`, `rule14_lod_and_afd_lists_complete`):** Proves 10-second runoffs never hit the defense (`4-5-4 Note 9`), `4-7-4` and `15-5-2` match identically on replay runoff, all 7 combination distance+LOD fouls and 10 Team B non-AFD exceptions in `14-1-2` cross-check completely, and Postseason OT (`16-1-4`) never ends in a tie across arbitrary traces.",
          ],
        },
      ],
    },
    {
      id: "direct-contradictions",
      eyebrow: "IV",
      title: "Thirteen Airtight Direct Contradictions Across Rules 1–19",
      blocks: [
        {
          kind: "paragraph",
          text: "Where cross-rule invariants prove soundness, `Contradictions.lean` (`845` lines, `29` theorems) constructs explicit reachable game states on which two operative clauses in Rules 1–19 command mutually incompatible rulings with no reconciling clause. Every single one of the **13 Tier-1 direct contradictions** (`verified_tier1_count = 13`) is verbatim-verified against the 91-page 2026 PDF and accompanied in the interactive report by a 3-step animated play diagram and an In-Context 2026 Rule Reader displaying the surrounding lines and full unabridged Articles.",
        },
        {
          kind: "image",
          label: "Animated T1-01 contradiction card with Ref A vs. Ref B split",
          image: nflContradictions,
          alt: "Contradictions page displaying T1-01 suspended player return conflict with broadcast scorebug, X's and O's field play diagram, 35-yard swing bracket, and Ref A vs. Ref B ruling split",
          caption:
            "Tier-1 contradiction `T1-01` (`t1_01_suspended_player_return_spot`): Rule `3-32` defines a suspended player exclusively via equipment withdrawal under Rule `5-4`, yet an illegal return caught during a live 35-yard completion is enforced from the previous spot under `5-2-8(f)` (3rd-and-11 at A-35) versus unconditionally from the succeeding spot under `5-4-9-Pen.(e)` (1st-and-10 at B-30)—a 35-yard swing on the exact same flag.",
        },
        {
          kind: "example",
          label: "Machine-checked proof of offensive crackback auto first down (Contradictions.lean)",
          language: "lean",
          code: `theorem new_t1_07_offensive_defenseless_player_auto_first_down :
    let offCrackbackCtx : Rule12.DefenselessPlayerContext :=
      { posture := .recipientOfBlindsideOrCrackback
        prohibitedContact := some .forcibleHeadOrNeckHit }
    let downInp : Rule14.NextDownInput :=
      { currentDown := .third, lineToGain := 60, newSpot := 35, foulBy := .teamA }
    Rule12.isDefenselessPlayerFoul offCrackbackCtx = true ∧
    literalRule12_2_9_autoFirstDown false = true ∧
    (Rule12.defenselessPlayerFoulSpec false).autoFirstDown = false ∧
    literalRule12_2_9_autoFirstDown false ≠
      (Rule12.defenselessPlayerFoulSpec false).autoFirstDown ∧
    Rule14.computeNextDownAfterPenalty downInp = .replayDown .third 35 60 := by
  decide`,
          caption:
            "Tier-1 #13 (`T1-13`): Unlike `12-2-8`, `12-2-10`, `12-2-14`, `12-2-15`, and `12-2-17`, Rule `12-2-9 Penalty` omits the qualifier *if the foul is by the defense* even though `(a)(7)` and `(a)(10)` explicitly penalize offensive crackback/blindside blocks—literally rewarding an offending offense with 1st-and-10 instead of 3rd-and-25.",
        },
        {
          kind: "bullets",
          items: [
            "**Free Kick Restraining Line Conflict (`T1-07`, `6-1-1` vs. `6-1-2`):** Rule `6-1-1` still commands kicking from *the kicking team's restraining line*—which the Dynamic Kickoff rewrite in `6-1-2(b)` redefined as **R-40**, 25 yards downfield from the K-35 kickoff spot (40 yards from a K-20 safety kick).",
            "**Unrecovered Loose Ball & Doink-In Field Goals (`T1-08`, `T1-09`):** Literal `7-2-1(i)` spots any unrecovered loose ball coming to rest behind a goal line at the **1-yard line** with zero exception (turning untouched kickoff touchbacks into R-1 and offensive end-zone fumbles into own-1 instead of a 2-point Safety), while `7-2-1(h)` declares any kick dead immediately on upright/crossbar contact—omitting `11-6-2(d)`'s scoring carve-out and literally outlawing doink-in field goals.",
            "**3-Way In-Flight Batting Impetus Clash (`T1-04`, `3-16` vs. `11-5-1 Note 2`):** Three pairwise-distinct impetus rules flip 2-point Safeties into 0-point Touchbacks depending on which clause governs a defensive backward bat of a punt, fumble, or backward pass in flight.",
            "**Missed 55-Yard FG Off Upright & Goal-Line Grounding (`T1-06`, `T1-11`):** `11-6-2(d)` awards an R-20 touchback on a 55-yard miss hitting the upright while `11-4-2(b)` and `9-4-2` spot the ball at R-45 (a 25-yard clash); meanwhile, intentional grounding while straddling own goal line (`8-2-1 Pen.(b)-(c)`) denies a safety because the passer's entire body is not in the end zone, leaving `Pen.(b)` to spot the next snap at `-1` inside the end zone.",
            "**Excess Timeout, Dead-Ball/Between-Downs, Scrimmage Free-Kick Corruption & Video DQ (`T1-02`, `T1-05`, `T1-10`, `T1-12`):** `4-5-1 Item 3 Pen.` hands the clock-start option to the offending *offense* instead of the *opponent* (`4-3-2(c)`); `14-4-9` and `14-5-1 Exc. 4` yield three different outcomes (`+10`, `+15 + 1st down`, or `0` offset) on the same pre-snap fouls; a Dynamic Kickoff find-and-replace grafted free-kick touchback language onto scrimmage-only `8-6-1 Note 1`; and `12-2-14 Pen.` still bars disqualifications unless *the entire action is observed by the official(s)*, colliding directly with 2026 Rule `19-2` video disqualifications.",
          ],
        },
      ],
    },
    {
      id: "dynamic-kickoff-bugs",
      eyebrow: "V",
      title: "The 2026 Dynamic Kickoff Rewrite and Rule 6-1-5 Non-Monotonicity",
      blocks: [
        {
          kind: "paragraph",
          text: "The single highest concentration of freshly introduced defects sits inside **Rule 6 (Free Kicks)**—precisely where the 2026 edition absorbed its heaviest editorial revisions. Because the Dynamic Kickoff altered restraining lines, landing zones, and touchback yardage simultaneously, literal equality checks and un-updated ripple clauses across Rules 6, 10, and 14 produce provably broken edge cases.",
        },
        {
          kind: "image",
          label: "Interactive Kickoff Lab proving 2026 Rule 6-1-5 non-monotonicity",
          image: nflKickoffLab,
          alt: "Kickoff Lab interactive SVG football field illustrating Step 3 of the Rule 6-1-5 non-monotonicity bug where advancing the kickoff from K-50 to R-45 snaps the touchback 15 yards worse back to R-35",
          caption:
            "Interactive Kickoff Lab (`kickoff-lab.html`): stepping from K-45 to K-50 drops an untouched touchback from R-35 to R-20 as intended—yet accepting a 5-yard defensive offside to kick from R-45 (`55`) fails literal equality `kickSpot == 50` and snaps the receiving team's touchback 15 yards backward to R-35.",
        },
        {
          kind: "equation",
          label: "Non-monotonic 2026 Rule 6-1-5 untouched touchback function",
          tex: "T_{\\text{kickoff}}(k) = \\begin{cases} 20 & \\text{if } k = 50 \\\\ 35 & \\text{otherwise} \\end{cases} \\implies T(45) = 35,\\; T(50) = 20,\\; T(55) = 35",
          caption:
            "Machine-proved in `t2_01_kickoff_50yd_nonmonotonicity`: there exists no monotonic ordering $k_1 \\le k_2 \\implies T(k_2) \\le T(k_1)$ because 2026 Rule `6-1-5` (`Rule06.txt:112`) tests exact equality on *from the 50-yard line* instead of `k >= 50`.",
        },
        {
          kind: "paragraph",
          text: "Two companion Rule 6 defects sit immediately adjacent. First, `t2_02_safety_kick_50yd_gap` proves that `6-1-5` switches mid-sentence from *a kickoff or a safety kick* to *if the kickoff is from the 50-yard line*, excluding penalty-advanced safety kicks from midfield (`35 ≠ 20`). Second, `t1_03_kicker_boundary_conflict` proves that `6-1-3(a)(4)` (barring the kicker from crossing the 50-yard line) and `6-1-3 Penalty` (penalizing movement beyond `kickSpot + 15`) agree **if and only if** `kickSpot = 35`: on a K-20 safety kick they diverge by 15 yards (`50` vs. `35`), and on a K-50 penalty-adjusted kickoff `6-1-3(a)(4)` grants zero yards of follow-through while `6-1-3 Penalty` lets the kicker sprint to R-35—five yards *past* the kicking team's own R-40 restraining line! Across the rest of the book, `10-2-4` still hardcodes the legacy 20-yard touchback (`R-35` after `+15` vs. `R-50`), and `6-2-4(c)` omits an explicit declared-onside-kick exemption from the short-of-landing-zone foul.",
        },
      ],
    },
    {
      id: "paradoxes-and-backmatter",
      eyebrow: "VI",
      title: "Structural Paradoxes, Formal Non-Determinism, and Back-Matter Decay",
      blocks: [
        {
          kind: "paragraph",
          text: "Beyond binary textual contradictions, **Tier 3** (`7` verified findings) examines structural properties of the rulebook as a formal system. Theorem `t3_04_nonfinality_and_equitable_discretion` proves that the 2026 NFL Rulebook is **not a closed deterministic system**: although Rule `19-1-3` declares the Referee the *final authority for the score*, Rule `17-2-3` empowers the Commissioner to reverse any game's winner to its opponent, Rule `19-2` introduces League-office disqualification authority, and Rules `12-3-4` and `13-1-7` permit awarding either `0` or `6` equitable points from the exact same game state. Meanwhile, Rule `9-2-3` creates a perverse incentive paradox (`t3_01_rule_9_2_3_oob_touching_paradox`): touching a punt at R-2 while still out of bounds is no foul (ball spotted at R-2), whereas lawfully reestablishing inbounds first triggers a 5-yard foul plus an R-20 touchback option—an 18-yard penalty for obeying the rules.",
        },
        {
          kind: "paragraph",
          text: "Other Tier-2 and Tier-3 findings expose systematic copy-paste drift: all four duplicated clauses `14-4-5(e)`, `8-6-1(e)`, `14-4-6(c)`, and `8-7-7(c)` apply dead-ball-spot enforcement *when the offense fails to make the line to gain* without adding *on fourth down* (`T2-03`); Rule `4-6-5(g)` cancels itself to `false` by citing `Rule 4-5-1-Item 3` instead of `Item 4` (`T2-04`); Rule `17-1-2` omits three of seven emergency resumption fields and still names the **Line Judge** as timing official, contradicting `4-1-4` (**Side Judge**, `T2-05`); and a wind-blown pass initially moving forward yet landing behind the release yard line simultaneously satisfies `3-21-3(a)` (forward pass) and `3-21-4` (backward pass, `T2-08`).",
        },
        {
          kind: "paragraph",
          text: "Finally, `PenaltySummaryAudit.lean` (`1,410` lines, `45` theorems) executes a line-by-line cross-audit of every line of the official `PenaltySummary.txt` (`215` lines, `142` entries across `27` subheadings), `63` foul codes, and the printed Index in `Appendix.txt`. It proves **34 Penalty Summary discrepancies** (`22` substantive, `12` minor editorial) and **5 Appendix/PDF Index defects**:",
        },
        {
          kind: "bullets",
          items: [
            "**Published 91-Page PDF Index Truncated at `U` (`NEW-APP-01`):** PDF page 91 (printed page 84, `Appendix.txt:734–736`) prints the bare heading `U` and abruptly terminates—dropping every Index entry for letters `U–Z` (*Umpire*, *Unnecessary roughness*, *Unsportsmanlike conduct*, *Uniforms*, *Whistle*, *Yardage*) from the official published 2026 PDF.",
            "**11-Year-Stale Pre-2015 & Pre-2024 Summary Text (`D21`, `D22`, `NEW-PS-03`):** `PenaltySummary.txt:152–154` still prints pre-2015 Try recovery text (missing defensive 2-point returns and misstating Try touchbacks), while line 211 still prints pre-2024 touchdown kickoff carryover rules.",
            "**Phantom Penalties, Non-Existent Sections & Missing 2026 Rules (`D01`, `D16`, `D24`, `NEW-PS-01`, `NEW-PS-02`):** Line 162 prints a phantom *Loss of Ball* on `12-2-9(a)(6)`; line 75 cites non-existent Section `13-8` (should be `13-1-8`); `15-1-1(d)`, 2026 `19-2`, the entire `Disqualification` category, `8-7-2`/`8-2-1` yardages, and `10-1-1(a)` Kick Catch Interference are omitted; and `Appendix.txt:631` sends *Running into the kicker* to printed page `52` (`12-4`/`12-5`) instead of page `49` (`12-2-12`).",
          ],
        },
      ],
    },
    {
      id: "adversarial-audit-and-metrics",
      eyebrow: "VII",
      title: "Adversarial Devil's Advocate Trial and Reproducible Audit",
      blocks: [
        {
          kind: "paragraph",
          text: "The greatest risk in formalizing natural-language rules is over-claiming: turning benign editorial shorthand, *lex specialis* overrides, or domain assumptions into artificial contradictions. After initial formalization completed, every candidate finding underwent an adversarial **Devil's Advocate trial** alongside an exhaustive 91-page sweep of the raw PDF. Every candidate that could be reconciled cleanly under the text—such as 3D solid-steel goalpost equivalence below 45 feet (promoted to a positive invariant in `CrossRuleInvariants.lean`), regular-season overtime wording, uniform socks, `15-4` Replay Assist phrasing, and *lex specialis* exceptions—was stripped completely so that the final verification suite and published website report **only airtight, machine-checked defects**.",
        },
        {
          kind: "example",
          label: "Verified module inventory and Lean 4.37.1 build summary",
          language: "text",
          code: `Layer                                   | Files |  Lines | Decls | Theorems | Verified Coverage / Outcome
----------------------------------------+-------+--------+-------+----------+---------------------------------------------
Core Domain (NFLRulebook/Core/*)        |     4 |  1,169 |    97 |       51 | Exact FieldPos, Inches/PSI/oz, Fouls, State
Rules 1-5   (Rule01..Rule05)            |     5 |  3,608 |   339 |       93 | 61 / 61 Sections, 124 / 124 Articles
Rules 6-8   (Rule06..Rule08)            |     3 |  2,805 |   205 |       83 | 16 / 16 Sections,  63 /  63 Articles
Rules 9-11  (Rule09..Rule11)            |     3 |  2,051 |   129 |       75 | 13 / 13 Sections,  43 /  43 Articles
Rules 12-14 (Rule12..Rule14)            |     3 |  2,806 |   194 |       58 | 11 / 11 Sections,  67 /  67 Articles
Rules 15-19 (Rule15..Rule19)            |     5 |  2,510 |   143 |       94 | 15 / 15 Sections,  51 /  51 Articles
Verification Suites (Verification/*)    |     4 |  3,377 |    73 |      113 | 8 Invariants · 32 Defects · 39 Back-Matter
Root & SmokeTest                        |     2 |     63 |     2 |        4 | Unified build entry & sanity proofs
----------------------------------------+-------+--------+-------+----------+---------------------------------------------
Total (59/59 Lake jobs, 0 sorry/axiom)  |    29 | 18,389 | 1,182 |      571 | 19/19 Rules · 116/116 Sections · 348/348 Art.`,
          caption:
            "Reproducible from a clean checkout via `lake clean && lake build` on Lean `4.37.1` (`lean-toolchain` pinned; zero external Mathlib dependencies; 0 errors, 0 warnings, 0 escape hatches).",
        },
        {
          kind: "paragraph",
          text: "To make the formal proofs accessible to readers who do not read Lean 4, the repository also ships a zero-dependency 6-page static web application deployed at `nfl-rulebook-verification.jaggerbrulato.com`. Every verified finding pairs its exact Lean 4 theorem with a broadcast scorebug, an interactive 3-step animated SVG play diagram (`Setup`, `The Play`, `The Clash`), a side-by-side *Ref A vs. Ref B* ruling split, and an In-Context 2026 Rule Reader displaying line-numbered surrounding excerpts and expandable full unabridged Articles. Taken together, the proof suite and interactive labs demonstrate how dependent type theory can audit complex real-world regulatory documents—proving what holds cleanly while pinpointing the exact lines where prose edits broke structural consistency.",
        },
      ],
    },
  ],
};
