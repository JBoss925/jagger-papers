import {
  bullets,
  code,
  diagram,
  eq,
  flow,
  p,
  richChapter,
  type NarrativePlan,
} from "./types";

export const geneticTsNarrative: NarrativePlan = {
  name: "GeneticTS",
  subtitle:
    "How an interactive browser physics simulator turns elitism, rank-biased crossover, mutation, and random resets into trajectories you can watch adapt in real time.",
  abstract:
    "GeneticTS is a browser-native evolutionary optimizer built in TypeScript and Matter.js where every genome is simply a two-dimensional launch velocity $(v_x, v_y)$ trying to hit a draggable target inside a walled arena with gravity, wind, drag, and bounce restitution. Rather than burying evolutionary dynamics inside console logs, each generation replays its entire population through isolated 60 Hz Matter.js worlds, scores candidates with a deliberately discontinuous hit-versus-miss fitness landscape, and breeds the next generation via clamped elitism, rank-biased parent selection, blend crossover, field-scaled mutation, and an ~8% random-reset exploration tail. Changing gravity, wind, population size, mutation rate, or dragging the target mid-run resizes and re-evaluates the population immediately while resetting the 3-generation, 75%-hit-rate solved streak.",
  sections: [
    richChapter(
      "motivation",
      "Making Evolutionary Search Visible",
      [
        p(
          "Genetic algorithms are weirdly hard to build intuition for when all you see is a table of generation numbers and fitness floats scrolling past in a terminal. You hear words like selection pressure, premature convergence, exploration tails, and fitness cliffs, yet they stay abstract until you watch them fail or succeed on a real problem.",
        ),
        flow(
          "GeneticTS at a glance",
          [
            "Velocity genomes",
            "Isolated Matter.js",
            "Score & rank",
            "Elites + breed",
            "SVG replay",
          ],
          "Every generation evaluates its whole population in isolated physics worlds, breeds the next generation, and projects the winning arcs onto the arena.",
        ),
        p(
          "GeneticTS isn't arguing that you need a genetic algorithm to throw a ball at a circle—a numerical or closed-form projectile solver would find a clean arc far faster. Projectile motion inside a bounced, windy physics box is valuable precisely because every evolutionary tradeoff shows up immediately as geometry on screen. A lucky bank shot off the top wall, an overly narrow elite clique getting stuck after you drag the target across the room, or a burst of random resets rediscovering a lower trajectory all become obvious in seconds.",
        ),
        bullets([
          "Genome: just two continuous scalars—initial launch velocity $g = (v_x, v_y)$ with zero mid-flight steering.",
          "Physics oracle: a bounded $760 \\times 460$ Matter.js arena with walls, restitution, air drag, gravity, and configurable wind.",
          "Success bar: not one lucky hit, but $\\ge 75\\%$ of the population hitting the target for 3 consecutive generations.",
        ]),
      ],
    ),
    richChapter(
      "fitness",
      "Isolated Physics Rollouts and the Fitness Landscape",
      [
        p(
          "Evaluating a genome means spinning up a brand-new Matter.js engine, inserting the four arena walls with restitution, combining gravity and wind into one acceleration field, placing the ball at the launch point $q_0 = (84, 368)$, applying $g = (v_x, v_y)$, and stepping forward at 60 Hz for up to 200 frames.",
        ),
        eq(
          "Genome, net field, and target clearance",
          "g = (v_x, v_y), \\qquad \\vec{a} = (0, g) + w(\\cos\\theta, \\sin\\theta), \\qquad d_t = \\lVert p_t - q \\rVert_2 - (r_{\\text{target}} + r_{\\text{ball}})",
          "Every frame tracks signed clearance $d_t$ between the ball and target; non-positive clearance ($d_t \\le 0$) registers an immediate hit.",
        ),
        diagram(
          "Isolated per-genome rollout",
          `genome (vx, vy)
  -> create fresh Matter.js world (no leftover velocity or sleep flags)
  -> apply net field (gravity + wind) + walls + initial velocity
  -> step up to 200 frames at 60 Hz, recording path, min distance, contacts
       ├── d_t <= 0 (target overlap)   -> stop early, score F_hit
       └── floor rest / max bounces /
           200 frames reached          -> stop early, score F_miss`,
          "Rebuilding the world per candidate costs slightly more CPU than pooling bodies, but makes cross-candidate physics leakage impossible.",
        ),
        p(
          "Early termination keeps rollouts brisk and clean: if a ball settles motionless on the floor for consecutive frames or ricochets around the walls too many times without getting anywhere useful, the rollout stops instead of burning the rest of its 200-frame budget.",
        ),
        eq(
          "Discontinuous hit-versus-miss fitness",
          "F_{\\mathrm{miss}} = \\frac{5000}{1 + d_{\\min}} + 0.0025\\,\\min(L, 900), \\qquad F_{\\mathrm{hit}} = 10000 + 18(T - t_{\\mathrm{hit}})",
          "Near misses form a smooth hill pointing toward the target; any true hit jumps above 10,000, and faster hits outrank slower looping ones.",
        ),
        p(
          "That cliff at $10000$ is completely intentional. Before anyone hits the target, $5000 / (1 + d_{\\min})$ gives a smooth gradient toward closer arcs (with the tiny path-length tie-breaker preferring active launches over sitting still at the launcher). The instant even one candidate touches the target, the big jump ensures true hits dominate near misses, while $18(T - t_{\\mathrm{hit}})$ steadily tightens the population toward crisp, direct shots instead of slow multi-bounce flukes.",
        ),
      ],
      {
        relatedSourceIds: ["physics-model"],
      },
    ),
    richChapter(
      "evolution",
      "Elitism, Rank-Biased Breeding, Mutation, and Reset Tails",
      [
        p(
          "Once every candidate in the generation has a score, the breeder sorts attempts from best to worst and constructs the next population out of three distinct mechanisms: memory (elites), local interpolation (crossover + mutation), and escape velocity (random resets).",
        ),
        flow(
          "Building the next generation",
          [
            "Sort by fitness",
            "Keep elites",
            "Rank-biased parents",
            "Blend & jitter",
            "Append resets",
          ],
          "Each slot plays a specific role so the swarm both sharpens good trajectories and stays able to adapt when conditions move.",
        ),
        eq(
          "Clamped elitism and rank-biased parent selection",
          "E = \\operatorname{clamp}\\!\\left(\\operatorname{round}\\!\\left(\\frac{e}{100}N\\right),\\; 2,\\; N-1\\right), \\qquad i = \\left\\lfloor U^{1.7}\\,|P| \\right\\rfloor,\\; U \\sim \\mathcal{U}(0,1)",
          "Raising a uniform random draw to $1.7$ pulls parent selection toward the top of the ranked pool without turning breeding purely deterministic.",
        ),
        eq(
          "Blend crossover and field-scaled mutation",
          "g_c = \\lambda g_a + (1 - \\lambda)g_b,\\; \\lambda \\in [0.28, 0.72], \\qquad g'_c = g_c + (\\epsilon_x, \\epsilon_y)",
          "Children interpolate strictly between two parents before optional velocity jitter scaled to the active gravity and wind field.",
        ),
        code(
          "Generation breeding loop",
          `evaluate every genome -> sort descending by fitness
copy top E elites directly into nextPopulation

while nextPopulation.length < N - resetCount:
  parentA = rankedPool[floor(rand()^1.7 * rankedPool.length)]
  parentB = rankedPool[floor(rand()^1.7 * rankedPool.length)]
  child   = blend(parentA, parentB, lambda in [0.28, 0.72])
  if rand() < mutationRate:
    child = jitter(child, fieldScale)
  nextPopulation.push(clampVelocity(child))

append ~8% fresh random genomes (reset tail)`,
          "The ~8% random-reset tail looks wasteful when the target sits still, yet it is the exact mechanism that lets a converged swarm rediscover a totally new quadrant after you drag the target.",
          "text",
        ),
      ],
      {
        relatedSourceIds: ["algorithm"],
        docLinks: [
          {
            sourceId: "evolution",
            label: "Evolution parameters and algorithm reference",
          },
        ],
      },
    ),
    richChapter(
      "target-constraints",
      "Live Reconfiguration, Target Bounds, and Solved Streaks",
      [
        p(
          "A single lucky bullet grazing the edge of the target doesn't mean the population actually understands the shot. GeneticTS separates an individual hit from a solved scene using a strict two-part convergence predicate: at least 75% of the current generation must hit the target, and that hit rate has to hold for 3 generations in a row.",
        ),
        eq(
          "Generation-solved predicate and streak counter",
          "\\operatorname{solvedGen}(G) = \\frac{|\\{a \\in G : a.\\mathrm{hit}\\}|}{N} \\ge 0.75, \\qquad s_t = \\begin{cases} s_{t-1} + 1 & \\operatorname{solvedGen}(G_t) \\\\ 0 & \\text{otherwise} \\end{cases}",
          "Requiring consecutive high-hit generations filters out random flukes while staying responsive enough to solve in seconds.",
        ),
        diagram(
          "Live control change or target drag",
          `slider change or target drag
  -> preserve ranked genomes from previous generation
  -> resize population (keep top winners if smaller, append randoms if larger)
  -> clamp target inside legal arena bounds (away from launcher & wind panel)
  -> evaluate immediately under the new physics config
  -> reset solvedStreak = 0`,
          "Rank-preserving resize lets you watch how an already-adapted swarm pivots to a shifted target or sudden headwind instead of wiping everything to zero.",
        ),
        code(
          "Default arena and optimizer settings",
          `arenaBounds          = [0, 760] x [0, 460],  launch = (84, 368)
populationSize       = 42       ballRadius     = 12
targetRadius         = 22       attemptFrames  = 200
gravityStrength      = 0.98     windDirection  = -18 deg
windMagnitude        = 0.18     mutationRate   = 0.18
elitePercent         = 18%      ghostCount     = 5
successStreakTarget  = 3`,
          "Target placement is clamped at least 120 px right of the launcher and clear of the wind-vector overlay so dragged targets remain valid and visible.",
          "text",
        ),
      ],
      {
        relatedSourceIds: ["state-schema", "interaction", "convergence"],
        docLinks: [
          {
            sourceId: "state-schema",
            label: "State schema and interactive controls reference",
          },
        ],
      },
    ),
    richChapter(
      "implementation",
      "Pure Simulation Core, Mulberry32 Seeds, and SVG Replay",
      [
        p(
          "Under the hood, GeneticTS draws a hard line between evolutionary math and React rendering. All genomes, target bounds, Matter.js rollouts, breeding, and reconfiguration live inside a pure `simulation.ts` module driven by a deterministic `Mulberry32` PRNG keyed on seed and generation. That means Vitest tests can assert exact generation convergence without spinning up a DOM or animation loop, while `Reroll` in the UI creates a genuinely fresh seeded run.",
        ),
        code(
          "Persistent simulation state",
          `type VelocityGenome = { vx: number; vy: number };
type Target         = { x: number; y: number; radius: number };

type GeneticSimulationState = {
  seed: number;
  generation: number;
  target: Target;
  population: VelocityGenome[];
  solvedStreak: number;
  bestEverFitness: number;
  lastSummary: GenerationSummary;
};`,
          "No Matter.js engine persists between generations—every summary already contains the exact sampled paths needed for visual replay.",
          "typescript",
        ),
        p(
          "Because every evaluated candidate already recorded its $(x, y)$ path during fitness scoring, the React SVG layer (`GeneticTsPage.tsx`) never runs a second physics loop. It projects the top attempt as a highlighted polyline, draws the next five runners-up as translucent ghost arcs so you can see population spread, overlays the launch velocity arrow and wind vector, and animates the ball smoothly along $\\mathrm{path}[\\lfloor \\alpha t \\rfloor \\bmod |\\mathrm{path}|]$. Pausing playback freezes only the replay cursor, leaving the evaluated state intact.",
        ),
      ],
      {
        relatedSourceIds: ["rendering-replay"],
      },
    ),
    richChapter(
      "tradeoffs",
      "Tradeoffs and Experiments Worth Trying",
      [
        p(
          "GeneticTS optimizes for inspectability over raw throughput. Constructing a fresh Matter.js world per genome is heavier than solving a parabola analytically, and restricting the genome to two initial velocity numbers means the ball cannot steer mid-flight or add spin. Both constraints are deliberate: every bounce, near miss, and converged cluster can be explained directly from two numbers interacting with visible forces.",
        ),
        bullets([
          "Drag mutation to `0%` after the scene solves, then drag the target to the opposite corner—watch how elitism + crossover alone struggle until the 8% random-reset tail finds a foothold.",
          "Crank elite share near `70%`—watch the ghost arcs collapse onto one narrow ribbon and lose exploration speed.",
          "Reverse the wind into a strong headwind—watch the population discover higher lofted arcs or ceiling bank shots that a naive straight-line heuristic misses.",
        ]),
      ],
      {
        relatedSourceIds: ["results"],
        docLinks: [
          {
            sourceId: "tradeoffs",
            label: "Full tradeoffs and design properties notes",
          },
        ],
      },
    ),
  ],
};
