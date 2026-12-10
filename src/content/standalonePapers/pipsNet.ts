import { SITE_URLS } from "@jagger-ui/urls";
import type { PaperDocument } from "@jagger-ui/types/content";
import pipsnetPreview from "../../assets/pipsnet-preview.jpg";
import pipsnetBenchmark from "../../assets/pipsnet-benchmark.jpg";

export const pipsNetPaper: PaperDocument = {
  slug: "pipsnet",
  title: "PipsNet: A 15K-Parameter Constraint-Graph Neural Solver and In-Browser Trainer for NYT Pips",
  subtitle:
    "How a zero-dependency recurrent graph neural network learns domino constraint reasoning, trains live in a Web Worker, and cuts backtracking by 16.6× on hard puzzles.",
  authors: ["Jagger Brulato"],
  date: "2026",
  abstract:
    "PipsNet is a browser-native neuro-symbolic solver and live training lab for NYT Pips, a polyomino domino-tiling puzzle governed by colored region constraints (sum, equal, not-equal, less-than, and greater-than). Rather than relying on a server-side model or heavy ML runtime, PipsNet implements a weight-tied, 4-step recurrent Graph Neural Network directly in TypeScript over typed `Float32Array` buffers—complete with exact analytical backpropagation through time (BPTT), AdamW optimization, and symmetric `int16` quantization packing its 15,408 parameters into ~30 KB. Trained purely on procedurally generated solution-first puzzles with a partial-state exposure curriculum and a four-term multi-task loss, PipsNet guides a minimum-remaining-values (MRV) solver equipped with exact region validation and checkerboard-parity pruning. Across unseen hard puzzles, the bundled 15.4K checkpoint reduces average backtracks by 16.6× and search steps by 8.2× over a classical local-greedy baseline sharing the exact same symbolic pruning.",
  description:
    "A technical paper covering PipsNet's 48-feature relational constraint graph, weight-tied recurrent message passing, multi-task analytical BPTT, int16 serialization, neuro-symbolic parity pruning, and empirical benchmarks.",
  categories: ["Machine Learning", "Systems", "Research Notes"],
  tags: [
    "Graph Neural Networks",
    "Neuro-Symbolic AI",
    "TypeScript",
    "Backpropagation",
    "Web Workers",
    "Constraint Satisfaction",
    "AdamW",
    "Int16 Quantization",
    "Procedural Data",
  ],
  repoUrl: "https://github.com/JBoss925/PipsNet",
  hasDocs: false,
  previewImage: pipsnetPreview,
  previewAlt: "PipsNet side-by-side race against Classical Greedy with Neural Vision overlays and the In-Browser Neural Training Lab",
  previewCaption:
    "PipsNet racing a classical local-greedy solver on a 9-domino Hard NYT Pips board. Purple Neural Vision overlays project live per-cell pip beliefs, edge-pairing probabilities, and top-ranked candidate placements while the right panel hosts the live Web Worker training lab.",
  actionLinks: [
    {
      label: "Open PipsNet",
      href: `${SITE_URLS.pipsnet}/`,
      description: "Race the neural solver, inspect Neural Vision beliefs, and train models live in the browser",
    },
  ],
  audioSamples: [],
  sections: [
    {
      id: "thesis",
      eyebrow: "I",
      title: "A Constraint-Graph Solver in 30 Kilobytes",
      blocks: [
        {
          kind: "paragraph",
          text: "Domino constraint puzzles sit right on the boundary where purely local search struggles and oversized black-box networks feel wasteful. In NYT Pips, a connected polyomino of $2N$ cells must be tiled by $N$ unique double-6 dominoes while simultaneously satisfying region arithmetic and set constraints: exact sums, all-equal, all-distinct, strict upper bounds, and strict lower bounds. A local heuristic sees whether a single tile looks plausible inside its immediate region, yet fails to notice that spending the `[5|6]` domino here starves a $>10$ region across the board or forces an un-tileable parity split three moves later.",
        },
        {
          kind: "flow",
          label: "PipsNet at a glance",
          stages: [
            "Encode graph",
            "4-step MPNN",
            "Score moves",
            "Parity prune",
            "MRV + DFS",
          ],
          caption:
            "Each partial board state is encoded into a 48-feature relational constraint graph, updated through weight-tied recurrent message passing, factored into candidate domino move scores, and combined with exact symbolic feasibility checks.",
        },
        {
          kind: "paragraph",
          text: "PipsNet takes a deliberately constrained systems stance: zero external ML frameworks, zero GPU assumptions, and zero backend inference. The entire neural engine—graph feature extraction, forward inference, exact analytical backpropagation through time (BPTT), decoupled AdamW updates, and symmetric `int16` weight quantization—is written in plain TypeScript over contiguous `Float32Array` buffers. The bundled 15,408-parameter checkpoint weighs roughly 30 KB on disk, runs in milliseconds per search node, and can even be trained live from random initialization inside a dedicated browser Web Worker while the UI stays at 60 fps.",
        },
        {
          kind: "paragraph",
          text: "The core thesis is that matching network inductive bias to the combinatorial structure of the problem matters far more than raw parameter count. By letting messages flow simultaneously across intra-region neighbors, cross-region boundaries, region hyperedges, and the global remaining domino pool, a tiny weight-tied graph network develops genuine lookahead intuition—enough to solve 50% of unseen Hard puzzles on the very first greedy pass with zero backtracks, compared to 3% for a classical heuristic sharing the exact same symbolic legality filter.",
        },
      ],
    },
    {
      id: "graph-encoding",
      eyebrow: "II",
      title: "Encoding Pips as a Relational Constraint Graph",
      blocks: [
        {
          kind: "paragraph",
          text: "A Pips board is naturally a multi-relational graph rather than a fixed image grid. Polyomino shapes vary arbitrarily across puzzles, and two orthogonally adjacent cells interact differently depending on whether they belong to the same colored region or straddle a region boundary. PipsNet represents every board with $C = 2N$ cell nodes in row-major order, $E$ undirected orthogonal edges $e = (u, v)$ tagged with an intra-region indicator, region hyperedges grouping all cells that share a constraint badge, and a global 28-dimensional vector tracking the exact remaining count of every unordered double-6 domino type.",
        },
        {
          kind: "equation",
          label: "Gaussian RBF soft-target encoding",
          tex: "\\phi_v(r) = \\exp\\!\\left(-\\frac{(\\mu_r - v)^2}{2\\sigma_r^2}\\right), \\quad v \\in \\{0, \\dots, 6\\}, \\quad \\sigma_r^2 = \\begin{cases} 0.45 & \\text{if sum and } u_r = 1 \\\\ 1.15 & \\text{otherwise} \\end{cases}",
          caption:
            "Numeric region constraints (`sum`, `<`, `>`) are projected onto the seven pip values with a Gaussian radial basis centered on the remaining per-cell mean $\\mu_r$ (shifted by $-0.75$ for `<` and $+0.75$ for `>`). When a single unplaced cell remains in a sum region, the narrower variance sharply highlights the exact forced pip.",
        },
        {
          kind: "paragraph",
          text: "Each cell $c$ carries a dense 48-dimensional feature vector computed freshly from the current partial state. It combines placement status and one-hot placed pip value (dimensions 0–7), unplaced orthogonal degree 1–4 and checkerboard bipartition parity $(r_c + c_c) \\bmod 2$ (dimensions 8–12), region constraint type one-hot and remaining unplaced cell count (dimensions 13–23), clamped normalized remaining target and per-cell needed mean (dimensions 24–25), a 7-bit multi-hot vector of pips already placed inside the cell's region to inform $=$ and $\\ne$ rules directly (dimensions 26–33), the global remaining pip frequency across unused dominoes (dimensions 34–40), and the 7-bin Gaussian RBF soft target (dimensions 41–47).",
        },
        {
          kind: "paragraph",
          text: "That representation removes guesswork that a small model would otherwise spend capacity rediscovering. Knowing a cell's checkerboard parity, its live unplaced degree (a degree-1 cell has a forced pairing edge), which pips have already been consumed inside a $\\ne$ region, and how many 6-pip halves remain in the tray gives the very first message-passing step immediate algebraic traction.",
        },
      ],
    },
    {
      id: "recurrent-mpnn",
      eyebrow: "III",
      title: "Weight-Tied Recurrent Message Passing",
      blocks: [
        {
          kind: "paragraph",
          text: "Before iterative propagation begins, PipsNet embeds the global 28-dim domino pool vector $p$ into a shared hidden context $p_{\\text{ctx}} = W_{\\text{pool}} p + b_{\\text{pool}}$ and fuses it into every cell's initial hidden state $h_c^{(0)} = \\tanh(W_{\\text{in}} x_c + b_{\\text{in}} + p_{\\text{ctx}})$. A static skip projection $m_{x0,c} = W_{x0} h_c^{(0)}$ is precomputed once per forward pass and re-injected at every step so deep message passing never washes out local cell constraints.",
        },
        {
          kind: "diagram",
          label: "Multi-relational message flow per recurrent step",
          body: `          Global Unplaced Pool g^(t) = mean_{c in U} h_c^(t)
                                |  W_glob
                                v
   +------------------+   +-------------+   +----------------------+
   | Same-Region Nbrs |-->|             |<--| Cross-Region Nbrs    |
   |   0.25 * W_gs    |   |   Cell c    |   |     0.25 * W_gd      |
   +------------------+   |  Minimal    |   +----------------------+
                          |  GRU Update |
   +------------------+   |  h^(t) ->   |   +----------------------+
   | Region Siblings  |-->|  h^(t+1)    |<--| Self + Input Skip    |
   |  0.25 * W_reg    |   +-------------+   |  W_self + W_x0 h^(0) |
   +------------------+                     +----------------------+`,
          caption:
            "Every cell aggregates six distinct channels at each recurrent step $t = 0, \\dots, T-1$: self state, static input skip, global unplaced mean, region hyperedge siblings, same-region orthogonal neighbors, and cross-region orthogonal neighbors.",
        },
        {
          kind: "equation",
          label: "Message aggregation and update-gated transition",
          tex: "a_c^{(t)} = b_{\\text{msg}} + m_{\\text{self},c}^{(t)} + m_{x0,c} + W_{\\text{glob}} g^{(t)} + \\tfrac{1}{4}\\!\\sum_{j \\in \\mathcal{R}(c)\\setminus\\{c\\}} m_{\\text{reg},j}^{(t)} + \\tfrac{1}{4}\\!\\sum_{k \\in \\mathcal{N}_s(c)} m_{\\text{gs},k}^{(t)} + \\tfrac{1}{4}\\!\\sum_{k \\in \\mathcal{N}_d(c)} m_{\\text{gd},k}^{(t)}",
          caption:
            "Region-sibling sums are computed in $O(C \\cdot H)$ time by summing $W_{\\text{reg}} h_j^{(t)}$ once per region and subtracting self, avoiding quadratic pairwise loops inside large regions.",
        },
        {
          kind: "equation",
          label: "Minimal GRU state update",
          tex: "z_c^{(t)} = \\sigma\\!\\left(W_z [h_c^{(t)} \\,\\|\\, a_c^{(t)}] + b_z\\right), \\quad \\tilde{h}_c^{(t)} = \\tanh\\!\\left(W_h [h_c^{(t)} \\,\\|\\, a_c^{(t)}] + b_h\\right), \\quad h_c^{(t+1)} = (1 - z_c^{(t)}) \\odot h_c^{(t)} + z_c^{(t)} \\odot \\tilde{h}_c^{(t)}",
          caption:
            "Tying weights across all $T$ recurrent iterations keeps parameter count invariant to reasoning depth. Initializing the update-gate bias $b_z = -0.5$ biases early training toward stable state retention before gates specialize.",
        },
        {
          kind: "paragraph",
          text: "Weight tying is a deliberate architectural trade for constraint satisfaction. Reasoning across a Pips board is an iterative fixed-point computation—similar in spirit to loopy belief propagation—where the same deduction rule applies whether a constraint is one hop or four hops away. Sharing one relational transition operator across $T = 4$ steps lets the Standard model propagate information across a 7-cell Hard board span without quadrupling its footprint.",
        },
      ],
    },
    {
      id: "heads-and-scaling",
      eyebrow: "IV",
      title: "Dual Heads, Factored Move Scoring, and Parameter Scaling",
      blocks: [
        {
          kind: "paragraph",
          text: "After $T$ message-passing rounds, two lightweight MLP heads decode the final cell embeddings $h^{(T)}$ into actionable solver beliefs. The cell pip head maps each cell $H \\to H_P \\to 7$ logits representing the marginal belief over pips 0 through 6. Simultaneously, the edge pairing head predicts whether each undirected orthogonal edge $e = (u, v)$ should be covered by a single domino.",
        },
        {
          kind: "equation",
          label: "Permutation-invariant edge features and factored move score",
          tex: "f_e = \\left[\\, h_u^{(T)} + h_v^{(T)} \\;\\big\\|\\; \\left|h_u^{(T)} - h_v^{(T)}\\right| \\;\\big\\|\\; \\mathbb{I}[\\text{reg}(u)=\\text{reg}(v)] \\,\\right], \\qquad S(e, p_u, p_v) = \\ell_{\\text{edge},e} + \\ell_{\\text{pip},u}[p_u] + \\ell_{\\text{pip},v}[p_v]",
          caption:
            "Because undirected edges have no canonical endpoint order, the edge head consumes symmetric sum and absolute-difference features. Candidate domino placements are scored by summing the edge logit with the two endpoint pip logits.",
        },
        {
          kind: "paragraph",
          text: "Factoring move scores over edges and endpoints avoids enumerating an intractable joint action head over all $(\\text{edge} \\times \\text{domino} \\times \\text{orientation})$ combinations while remaining directly composable with symbolic legality masks. Even better, the decomposed probabilities double as PipsNet's live Neural Vision UI: every empty cell can display its argmax ghost pip and 7-bar probability histogram on hover, while every orthogonal edge renders a glowing purple bar proportional to $\\sigma(\\ell_{\\text{edge},e})$.",
        },
        {
          kind: "example",
          label: "Dynamic architecture presets and exact parameter counts",
          language: "typescript",
          code: `// Exact parameter count: 10*H^2 + 81*H + H_P*(H + 8) + H_E*(2*H + 3) + 8
export const MODEL_PRESETS = {
  micro:    { hidden: 16, mpSteps: 3, pipHead: 12, edgeHead: 12 }, //  4,572 params (~ 8.9 KB int16)
  standard: { hidden: 32, mpSteps: 4, pipHead: 24, edgeHead: 24 }, // 15,408 params (~30.1 KB int16) ★
  large:    { hidden: 48, mpSteps: 4, pipHead: 32, edgeHead: 32 }, // 31,896 params (~62.3 KB int16)
  xl:       { hidden: 64, mpSteps: 5, pipHead: 48, edgeHead: 48 }, // 55,896 params (~109.2 KB int16)
};`,
          caption:
            "All weight offsets, activation scratchpads, and serialization buffers are computed dynamically from the chosen architecture descriptor, letting users train and compare models from 4.6K to 55.9K parameters right in the browser.",
        },
      ],
    },
    {
      id: "training-pipeline",
      eyebrow: "V",
      title: "Solution-First Procedural Data and Analytical BPTT",
      blocks: [
        {
          kind: "paragraph",
          text: "PipsNet requires no scraped puzzle corpus and no expensive solver to label training targets. Instead, the procedural generator constructs puzzles solution-first: it grows a connected polyomino by attaching $N$ domino spots with neighbor-touch weighting (favoring compact, organic shapes), shuffles and assigns $N$ unique double-6 dominoes with random 50/50 orientation flips, partitions the cells into contiguous regions biased toward crossing domino boundaries so regions couple multiple tiles, computes exact region constraints from the ground-truth pips, and greedily 6-colors the region adjacency graph.",
        },
        {
          kind: "paragraph",
          text: "Training exclusively on empty starting boards would leave the network brittle halfway through a solve. PipsNet therefore applies a partial-state exposure curriculum: 35% of training examples are empty boards, while 65% pre-place $k \\sim \\mathrm{Uniform}\\{1, \\dots, N-1\\}$ ground-truth dominoes before computing features. Mixed difficulty (35% Easy, 43% Medium, 22% Hard) and mixed rule sets (70% full NYT rules, 30% sum-only) keep gradients well-conditioned across board sizes.",
        },
        {
          kind: "equation",
          label: "Four-term multi-task training objective",
          tex: "\\mathcal{L} = \\mathcal{L}_{\\text{pip}} + 0.7\\,\\mathcal{L}_{\\text{edge-BCE}} + 0.7\\,\\mathcal{L}_{\\text{edge-cell}} + 0.8\\,\\mathcal{L}_{\\text{move}}, \\qquad \\mathcal{L}_{\\text{move}} = \\log\\!\\sum_{m \\in \\mathcal{M}} e^{S(m)} - \\log\\!\\sum_{m \\in \\mathcal{P}} e^{S(m)}",
          caption:
            "Alongside cell pip cross-entropy and edge binary cross-entropy, $\\mathcal{L}_{\\text{edge-cell}}$ applies softmax cross-entropy across each cell's incident edges to enforce the 1-to-1 domino matching constraint, while $\\mathcal{L}_{\\text{move}}$ directly trains the factored move score to rank ground-truth placements $\\mathcal{P}$ above all legal alternatives $\\mathcal{M}$.",
        },
        {
          kind: "paragraph",
          text: "Because there is no autograd runtime, PipsNet implements exact analytical backpropagation through time across all four loss terms, the $|h_u - h_v|$ subgradient, every recurrent GRU and relational aggregation step, the static $W_{x0}$ skip connection, and both input encoders. The test suite verifies analytical gradients against centered finite differences ($\\varepsilon = 10^{-3}$, relative error $< 2\\%$) across all four parameter presets. Training uses decoupled AdamW ($\\beta_1 = 0.9$, $\\beta_2 = 0.999$, weight decay $10^{-4}$) with global $L_2$ gradient clipping at $2.0$. Offline pretraining runs 1,800 steps at batch size 16 (28,800 synthetic states) with a 40-step linear warmup to $0.0045$ and cosine annealing to $0.0005$, then quantizes parameters linearly into signed 16-bit integers with max quantization error under $10^{-3}$.",
        },
      ],
    },
    {
      id: "neuro-symbolic-search",
      eyebrow: "VI",
      title: "Neuro-Symbolic Search and Checkerboard Parity Pruning",
      blocks: [
        {
          kind: "paragraph",
          text: "A pure neural policy will occasionally make a single subtle mistake on a 10-domino Hard board; pure symbolic search without learned ordering can thrash for hundreds of backtracks down doomed branches. PipsNet combines both into a clean neuro-symbolic DFS loop where symbolic invariants guarantee 100% soundness and the GNN decides which branch to explore first.",
        },
        {
          kind: "paragraph",
          text: "Before any candidate placement enters the branch list, the validator checks two hard invariants. First, every touched region must remain feasible under its remaining unplaced cell budget—for instance, a sum region fails immediately if its partial sum exceeds the target or if filling every remaining cell with 6s still falls short. Second, a BFS pass over all unplaced cells enforces global domino-tiling parity: every connected unplaced component must have even cardinality and an exact balance of black and white checkerboard squares. Any move that isolates an odd pocket or breaks bipartite balance is discarded before a single recursive call is spent.",
        },
        {
          kind: "paragraph",
          text: "At each search node, PipsNet executes one forward pass, enumerates all consistent placements per unplaced cell, and ranks candidates strictly by their factored score $S(e, p_u, p_v)$. Cell selection follows Minimum Remaining Values (MRV)—picking the cell with the fewest legal moves—tie-broken by PipsNet's highest top-1 softmax confidence. When a branch hits a zero-candidate dead end, DFS backtracks cleanly; toggling `Greedy Only` caps branching at one try per node to expose the network's raw zero-backtrack accuracy directly.",
        },
      ],
    },
    {
      id: "evaluation",
      eyebrow: "VII",
      title: "In-Browser Training Lab and Empirical Evaluation",
      blocks: [
        {
          kind: "paragraph",
          text: "To isolate the true contribution of neural guidance, the benchmark compares the bundled 15.4K PipsNet checkpoint against a Classical Greedy solver that uses the exact same symbolic region validator, the exact same BFS checkerboard-parity pruning, and the exact same 800-node search budget. The classical baseline picks forced degree-1 cells first and scores moves locally by distance to each region's remaining needed average—capturing strong local arithmetic without multi-hop graph reasoning or global domino-pool awareness.",
        },
        {
          kind: "image",
          label: "50-puzzle live Hard NYT Rules suite",
          image: pipsnetBenchmark,
          alt: "PipsNet Random Puzzle Suite benchmark showing 50 Hard NYT Rules puzzles comparing PipsNet against Classical Greedy across steps and backtracks",
          caption:
            "A live 50-puzzle Hard NYT Rules run captured in the browser suite: PipsNet wins 78% of boards (39–8 with 3 ties), averages 42.5 vs 222.0 steps (5.2× reduction) and 33.5 vs 213.5 backtracks (6.4× reduction), and solves 100% of boards within the 800-node cap compared to 84% for Classical Greedy.",
        },
        {
          kind: "example",
          label: "Deterministic 30-puzzle/difficulty benchmark (scripts/bench.ts)",
          language: "text",
          code: `Difficulty | Dominoes | Classical 0-BT | PipsNet 0-BT | Classical Avg BT | PipsNet Avg BT | BT Reduction | Step Speedup
-----------+----------+----------------+--------------+------------------+----------------+--------------+-------------
Easy       |   4 - 5  |      43%       |     57%      |      5.27        |     2.93       |  1.8x fewer  |  1.3x fewer
Medium     |   6 - 7  |      30%       |     60%      |     51.80        |     5.87       |  8.8x fewer  |  4.7x fewer
Hard       |  8 - 10  |       3%       |     50%      |    128.13        |     7.73       | 16.6x fewer  |  8.2x fewer`,
          caption:
            "Evaluated across 30 unseen fixed-seed puzzles per difficulty (21 full NYT rules + 9 sum-only, 600-node budget) via `scripts/bench.ts`. PipsNet's advantage widens sharply with board complexity as multi-hop constraint coupling and domino-pool scarcity dominate.",
        },
        {
          kind: "paragraph",
          text: "Running training and evaluation inside an ES-module Web Worker turns the model from a static artifact into an interactive laboratory. Users can switch between Micro (4.6K), Standard (15.4K), Large (31.9K), and XL (55.9K) architectures, adjust AdamW learning rate, batch size, difficulty curriculum, and boundary rules, watch live EMA loss and Move/Edge/Pip accuracy curves climb in real time, and export or import quantized JSON checkpoints without leaving the tab. Because PipsNet evaluates each board state in pure CPU `Float32Array` loops, very large custom architectures above 56K parameters would benefit from WebGPU or SIMD WASM kernels; within the 4.6K–55.9K regime, pure TypeScript typed arrays keep the entire solver transparent, portable, and self-contained.",
        },
      ],
    },
  ],
};
