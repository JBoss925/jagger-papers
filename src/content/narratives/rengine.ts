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

export const rengineNarrative: NarrativePlan = {
  name: "Rengine",
  subtitle:
    "How a compact TypeScript scene-graph engine isolates transform hierarchies, delta-time component pipelines, swappable Canvas/React renderers, and live wireframe inspection.",
  abstract:
    "Rengine is a deliberately small TypeScript rendering and game-engine sandbox focused on the mechanics that sit underneath game content: entities, folder-based transform hierarchies, ordered delta-time update components, renderer abstraction, and live debugging. Every entity carries local position, anchor, rotation, and scale alongside an ordered component list and a curried render function; a `FolderEntity` simply extends `Entity` with child ownership so transform composition and tree traversal stay completely uniform. The exact same stepped scene graph can render either through HTML5 Canvas 2D (with anchor/position wireframe overlays) or React DOM/CSS, while an immutable snapshot projects local and world transforms into a collapsible live tree inspector. A curated showcase of interactive demos—from an 18-segment Neon Serpent Hunt, 4-level Clockwork Orrery, Path Grid Festival, and 6-legged articulated Kinetic Spider Walker down to single-axis primitives—stress-tests every layer of the runtime.",
  sections: [
    richChapter(
      "motivation",
      "A Transform Debugger That Renders Animated Scenes",
      [
        p(
          "When you build a game inside a massive engine, transform math stays mostly invisible until a child sprite suddenly orbits the wrong corner of the screen and you aren't sure whether its local offset, its pivot anchor, its parent rotation, or the renderer's coordinate order is to blame. Rengine strips away art pipelines, physics engines, audio, and asset loaders to isolate just those core runtime boundaries.",
        ),
        flow(
          "Rengine at a glance",
          [
            "Scene & folders",
            "Delta components",
            "Compose transforms",
            "Canvas / React",
            "Tree snapshot",
          ],
          "Components update entity state cleanly before folder transforms compose local-to-world coordinates for whichever renderer is active.",
        ),
        p(
          "The visual vocabulary stays intentionally geometric—colored boxes, nested folders, articulated limbs, trails, and debug markers—so every pixel on screen can be traced straight back to an entity in the live runtime tree.",
        ),
        code(
          "The entire core type model",
          `type Vector2 = { x: number; y: number };

type Component = {
  name: string;
  update: (
    delta: number,
    e: Entity,
    s: Scene,
    prev: EngineState,
  ) => [Entity, EngineState];
};

type Entity = {
  id: string;
  position: Vector2;
  anchor: Vector2;
  rotation: number;
  scale: Vector2;
  components: Component[];
  render: (state: EngineState) => (entity: Entity) => unknown;
};

type FolderEntity = Entity & { entities: Entity[] };
type Scene        = { name: string; entities: Entity[] };`,
          "Making `FolderEntity` a subtype of `Entity` means updating, transforming, and rendering walk one uniform tree instead of juggling separate node APIs.",
          "typescript",
        ),
      ],
      {
        relatedSourceIds: ["entities", "engine-types"],
      },
    ),
    richChapter(
      "transform-composition",
      "Folder Hierarchies and Local-to-World Math",
      [
        p(
          "Rengine's central mathematical object is the local-to-world transform. Every entity owns four local properties: position $p_e$, pivot anchor $a_e$, rotation $r_e$, and scale $s_e$. Rather than inventing a separate `TransformNode` hierarchy, a `FolderEntity` acts as an ordinary entity that owns children and applies its composed transform before any child is drawn—and can optionally recenter its origin around the geometric bounds of its children.",
        ),
        eq(
          "Local transform and parent-before-local composition",
          "M_e = T(p_e)\\,R(r_e)\\,S(s_e)\\,T(-a_e), \\qquad W_e = W_{\\mathrm{parent}}\\,M_e, \\qquad r_{\\mathrm{world}} = (r_{\\mathrm{parent}} + r_{\\mathrm{local}}) \\bmod 2\\pi",
          "A child's world matrix multiplies the parent's world matrix on the left, so rotating a parent swings every descendant without ever mutating their local coordinates.",
        ),
        diagram(
          "How a rotating parent moves a child while local coordinates stay fixed",
          `Parent folder: position (100, 50), anchor (0, 0), scale (1, 1)
  └── Child box: local position (20, 0)

  Parent rotation  0°  -> child world position (120, 50)
  Parent rotation 90°  -> child world position (100, 70)

  Notice: child.position is STILL (20, 0) the entire time.`,
          "Separating local and world space lets a 4-level planetary system or a 3-joint articulated leg compose cleanly without manual trigonometry in every leaf.",
        ),
        p(
          "Anchor convention is where most subtle hierarchy bugs hide—and building articulated demos like the Kinetic Spider Walker and Spirograph Epicycle Loom puts that contract under a microscope. In Rengine's `BoxRenderer`, rotation pivots `position` around `anchor`. For a free-roaming self-spinning box (like a snake segment or firefly), setting `anchor = position` rotates the box cleanly around its own center. For an articulated joint folder spanning length $L$ from a parent pivot, the child joint folder sits at local `position = (L, 0)` with `anchor = (0, 0)`, and its drawn strut spans back from the tip at `(-L/2, 0)` with `anchor = (0, 0)`—keeping every hip, knee, and epicycle pin locked together at all angles.",
        ),
      ],
      {
        docLinks: [
          {
            sourceId: "transform-composition",
            label: "Transform composition and entity model reference",
          },
        ],
      },
    ),
    richChapter(
      "scenes",
      "Delta-Time Component Pipelines and Loop Scheduling",
      [
        p(
          "Rengine skips the complexity of a data-oriented ECS with archetype tables and query planners. Instead, each entity carries an ordered list of small deterministic component functions. On every tick, each component receives elapsed delta time, the current entity, the active scene, and the previous engine state, and explicitly returns the next `[entity, engineState]` pair.",
        ),
        flow(
          "The frame sequence",
          [
            "Measure delta",
            "Cap stutter",
            "Tick active scene",
            "Global update",
            "Render & retain",
          ],
          "Whether driven by `requestAnimationFrame` or a fixed interval scheduler, every frame runs the exact same state-to-render pipeline.",
        ),
        eq(
          "Ordered component chain and frame step",
          "e' = c_n\\!\\bigl(\\Delta t,\\, \\ldots\\, c_1(\\Delta t, e, S)\\,\\ldots\\bigr), \\qquad S_{t+\\Delta t} = R\\!\\bigl(U_{\\mathrm{global}}(\\Delta t,\\; U_{\\mathrm{scene}}(\\Delta t, S_t))\\bigr)",
          "Components compose left-to-right on each entity, and delta-time scaling keeps motion speed independent of monitor refresh rate.",
        ),
        code(
          "Typical component patterns",
          `rotation:      rotation += angularVelocity * delta
velocity:      position += velocity * delta
path follow:   advance phase -> interpolate along square / star / figure-8 edges
trail follow:  sample leader history buffer at fixed arc-length spacing
kinematic leg: drive hip + knee FolderEntity angles from tripod gait phase`,
          "Because components carry human-readable names, their labels appear right inside the runtime inspector—telling you why a node is moving, not just where it is.",
          "text",
        ),
        p(
          "In the browser route, large deltas are clamped before stepping so switching away from a tab and coming back ten seconds later never teleports entities off the canvas in one giant jump.",
        ),
      ],
      {
        relatedSourceIds: ["loop-scheduling", "components"],
      },
    ),
    richChapter(
      "rendering",
      "Swappable Renderers and Live Tree Snapshots",
      [
        p(
          "Renderers in Rengine never own simulation state—they are pure curried projections from `EngineState` and `Entity` into a target surface. The exact same scene graph can draw imperatively onto an HTML5 2D Canvas or return absolutely positioned React elements with CSS transforms.",
        ),
        eq(
          "Renderer and inspector snapshot contracts",
          "\\operatorname{render} : \\mathrm{EngineState} \\rightarrow \\mathrm{Entity} \\rightarrow \\mathrm{Output}, \\qquad \\operatorname{snapshot} : \\mathrm{EngineState} \\rightarrow \\mathrm{Tree}",
          "Decoupling simulation from projection lets both Canvas/React output and the React inspector read the same authoritative graph cleanly.",
        ),
        code(
          "Canvas 2D transform sequence",
          `ctx.save()
ctx.translate(entity.position.x, entity.position.y)
ctx.rotate(entity.rotation)
ctx.scale(entity.scale.x, entity.scale.y)
ctx.translate(-entity.anchor.x, -entity.anchor.y)
drawBox(entity)
if (wireframes) drawAnchorPositionAndLinkMarkers(entity)
ctx.restore()`,
          "When wireframe mode is toggled on, blue/red markers and relationship lines expose the exact anchor-to-position vector used by the renderer.",
          "text",
        ),
        code(
          "Immutable runtime inspector snapshot node",
          `type RuntimeTreeNode = {
  id: string;
  label: string;
  kind: "entity" | "folder";
  componentLabels: string[];
  local: TransformSnapshot;
  world: TransformSnapshot;
  color?: string;
  children: RuntimeTreeNode[];
};`,
          "React never mutates live engine objects; it receives periodic read-only snapshots with both local and composed world transforms per node.",
          "typescript",
        ),
        p(
          "Inside the browser playground, you can zoom from $0.1\\times$ to $2\\times$, flip wireframes on to verify pivots, collapse folders, and toggle any node between `Local` and `World` coordinate readouts. When you switch scenes, collapsed-ID and coordinate-mode UI sets filter against the new scene's node IDs so stale state never leaks across demos.",
        ),
      ],
      {
        relatedSourceIds: [
          "renderer-contract",
          "browser-surface",
          "inspector-snapshots",
        ],
        docLinks: [
          {
            sourceId: "renderer-contract",
            label: "Renderer contract and inspector snapshot reference",
          },
        ],
      },
    ),
    richChapter(
      "sample-suite",
      "Showcase Demos Ordered by Visual Complexity",
      [
        p(
          "Every demo in Rengine is both something genuinely fun to watch and a targeted stress test for a specific engine capability. The suite is ordered from the most visually complex, multi-system showcases at the top down to clean single-mechanic building blocks:",
        ),
        diagram(
          "Flagship demos and the engine mechanics they stress-test",
          `1. Neon Serpent Hunt        -> 18-segment arc-length trail kinematics, sinusoidal
                               steering, glowing head/eyes, pulsing prey beacon
2. Clockwork Orrery         -> 4-level nested FolderEntity planetary system
                               (star -> planet -> moon -> probe + ringed giant + comet)
3. Path Grid Festival       -> dense tiled grid of synchronized multi-shape paths
4. Kinetic Spider Walker    -> 6 articulated Hip->Femur->Knee->Foot folder chains
                               walking a figure-8 with an alternating tripod gait
5. Spirograph Epicycle Loom -> 3 nested harmonic arms (+1x, -3x, +5x) tracing a
                               live 28-bead fading rainbow trail
6. Firefly Flock            -> 20 emergent boids steering around a drifting lantern
7. Mandala Kaleidoscope     -> 30 petals in 3 counter-rotating breathing rings
8. Harmonic Wave Ribbon     -> 28 dual-strand sine-interference gradient tiles
9+ Foundational Suite       -> Path Choreography, Stacked Orbits, Counter Drift,
                               Layered Motion, Sweep Arrays, Late Joiner Timing`,
          "Each top showcase exercises multi-level transform composition, stateful components, or coordinated multi-entity motion—while staying 100% inspectable in the tree.",
        ),
        p(
          "Because every single one of those scenes—even the slithering snake, the 6-legged spider walker, and the 4-level planetary orrery—is constructed strictly from Rengine's plain Box entities, `FolderEntity` hierarchies, and delta-time components, flipping wireframes on or expanding the runtime tree lets you inspect every single joint angle and world coordinate live.",
        ),
      ],
    ),
    richChapter(
      "tradeoffs",
      "Tradeoffs and Intentional Scope",
      [
        p(
          "Rengine purposefully stops short of trying to be Unity or PixiJS. There is no collision solver, asset loader, WebGL sprite batcher, audio mixer, or serialization format. Keeping the surface area small is what makes the entire engine readable in one sitting.",
        ),
        bullets([
          "`FolderEntity` keeps hierarchy traversal tiny and intuitive, though a production 3D engine would use flat contiguous transform matrices and dirty flags.",
          "Ordered component functions are crystal clear in the inspector, whereas thousands of entities at 120 Hz would eventually push toward a data-oriented ECS.",
          "Maintaining both Canvas and React renderers proves the renderer abstraction works cleanly, even if Canvas is clearly the better path for dense animation and wireframe markers.",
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
