import { SITE_URLS } from "@jagger-ui/urls";
import type { PaperDocument } from "@jagger-ui/types/content";
import bossRushPreview from "../../assets/boss-rush-preview.jpg";
import bossRushRotated from "../../assets/boss-rush-rotated-25d.jpg";
import bossRushLoot from "../../assets/boss-rush-loot-portal.jpg";

export const bossRushPaper: PaperDocument = {
  slug: "boss-rush",
  title: "Boss Rush: Authoritative 2.5D Cooperative Bullet-Hell Simulation in Godot 4.5",
  subtitle:
    "How a player-hosted 1–4 player roguelike achieves 60 Hz >1,200-projectile fairness, 360° rotatable 2.5D depth sorting, MTU-bounded ENet snapshots, and atomic persistence.",
  authors: ["Jagger Brulato"],
  date: "2026",
  abstract:
    "Boss Rush is a 1–4 player cooperative bullet-hell roguelike built in Godot 4.5 and 100% typed GDScript, featuring 19 playable classes, 56 procedural dungeons, 65 multi-phase bosses, 809 items, and a manifest-driven static encyclopedia. Rather than relying on dedicated servers or per-bullet `SceneTree` nodes, Boss Rush separates a pure 60 Hz host-authoritative simulation addon from a rotatable 2.5D oblique renderer. Projectiles run in a zero-node `RefCounted` pool with spatial hashing and swept segment collision; 360° camera rotation depth-sorts extruded walls, actors, and segmented energy barrier walls in $O(N)$ time through 512 depth bins; and 30 Hz ENet snapshots stay strictly under 1,200 bytes via flat-packed `PackedInt32Array` strides and relevance culling. Domain-separated `xoshiro128++` RNG streams, a single-owner item ledger, and post-write SHA-256 verified A/B checkpoints enforce fairness across disconnects and saves. Across 18 headless suites (10,812+ assertions) and multi-process Vulkan parity harnesses, 4-player finale ticks average 3.65 ms (p95 5.48 ms) with 2.42 ms Vulkan draw time.",
  description:
    "A technical paper covering Boss Rush's pure simulation boundary, zero-node projectile engine, anti-instakill combat math, rotatable 2.5D 512-bin painter's order, MTU-hygienic ENet protocol, deterministic RNG, and atomic A/B persistence.",
  categories: ["Game Systems", "Engine Architecture", "Systems"],
  tags: [
    "Godot 4.5",
    "GDScript",
    "ENet P2P",
    "Bullet-Hell",
    "2.5D Rendering",
    "Deterministic RNG",
    "Spatial Hashing",
    "State Synchronization",
    "VitePress",
  ],
  repoUrl: "https://github.com/JBoss925/BossRush",
  hasDocs: false,
  previewImage: bossRushPreview,
  previewAlt: "Boss Rush Finale 3/3 Astral Crown fight against The Uncrowned Star surrounded by a glowing lava ring and dense radial bullet-hell patterns",
  previewCaption:
    "Finale 3/3 (The Astral Crown): The Uncrowned Star unleashing dense radial bullet-hell rings inside a lava-rimmed circular arena, with boss phase/stagger tracking, T11 gear HUD, and fog-of-war minimap.",
  actionLinks: [
    {
      label: "Open Wiki",
      href: `${SITE_URLS.bossrushWiki}/`,
      description: "Browse all 1,145 auto-synced classes, bosses, dungeons, items, and combat formulas",
    },
  ],
  audioSamples: [],
  sections: [
    {
      id: "thesis",
      eyebrow: "I",
      title: "Cooperative Bullet-Hell Without Dedicated Servers",
      blocks: [
        {
          kind: "paragraph",
          text: "Cooperative bullet-hell roguelikes put unusual pressure on game architecture. A single encounter can put more than 1,200 live projectiles on screen while four players rotate their cameras independently around a 2.5D arena, cast area abilities, trigger boss stagger thresholds, and drop personal loot bags—all without a dedicated server farm or visual desync.",
        },
        {
          kind: "flow",
          label: "Boss Rush at a glance",
          stages: [
            "Seeded DAG & Map",
            "60 Hz Pure Sim",
            "MTU ENet Sync",
            "512-Bin 2.5D Draw",
            "A/B Ledger Save",
          ],
          caption:
            "Every expedition flows from domain-separated deterministic seeds through a `SceneTree`-free 60 Hz simulation, flat-packed ENet snapshots, an $O(N)$ 360° depth-sorted renderer, and SHA-256 verified atomic checkpoints.",
        },
        {
          kind: "paragraph",
          text: "Boss Rush solves this in Godot 4.5 and 100% typed GDScript by enforcing a strict structural boundary (invariant `BR06`) between its reusable simulation addon (`addons/mad_lab/`, 95,558 LOC across 215 files with zero runtime references to `game/`) and the host game layer (`game/`, 64,648 LOC). The simulation knows nothing about camera angles, shaders, or `SceneTree` nodes. That single separation enables deterministic headless testing at thousands of ticks per second, identical physics rules across solo and 4-player ENet sessions, and an automated VitePress encyclopedia generated directly from the canonical `core_manifest.json`.",
        },
        {
          kind: "paragraph",
          text: "Built on top of that core is a full cooperative expedition catalog: 19 playable classes with distinct stat caps and focus abilities, 56 procedural dungeons spanning 33 biome styles and 30 arena mechanics, 65 unique multi-phase bosses, 809 tiered and boss-specific items, 16 companion pets, and a three-stage Citadel Finale culminating in The Uncrowned Star.",
        },
      ],
    },
    {
      id: "simulation-and-combat",
      eyebrow: "II",
      title: "Zero-Node Pooled Simulation and Anti-Instakill Math",
      blocks: [
        {
          kind: "paragraph",
          text: "Instantiating a Godot `SceneTree` node for every bullet collapses frame budgets once four players and a finale boss push active projectiles past a thousand. Boss Rush replaces per-bullet nodes with a pre-managed `ProjectilePool` of typed `RefCounted` bullet records (zero `Dictionary` hashing in the 60 Hz hot loop) backed by a spatial hash grid and pre-unpacked `PackedFloat32Array` tables for players and barrier walls. Hard caps bound active counts at 1,200 hostile bullets in standard dungeons (1,800 in the Citadel Finale) and 256 friendly projectiles, while swept segment-vs-circle and segment-vs-segment tests eliminate high-speed tunneling.",
        },
        {
          kind: "paragraph",
          text: "Projectiles execute 8 deterministic kinematics—straight, boomerang (clearing hit records at apex so outbound and return arcs both connect), sine-wave, hover-decel, acceleration, curve-turn, split-burst (detonating into 6 child bullets), and orbit-expand—plus deterministic X/Y tile-face wall ricochets mirrored identically on host and substepped clients. Boss behaviors compose 220 canonical patterns across 20 pattern opcodes with built-in geometric fairness guards enforcing at least a 24° safe gap in rings and 24 px minimum safe lanes.",
        },
        {
          kind: "equation",
          label: "Defense mitigation and progressive shotgun attenuation",
          tex: "D_{\\text{mit}} = \\max\\!\\left(1,\\; \\max\\!\\left(\\lceil 0.20\\,D_{\\text{raw}} \\rceil,\\; \\operatorname{round}(D_{\\text{raw}} - \\operatorname{DEF})\\right)\\right), \\qquad w_k = [1.00,\\; 0.55,\\; 0.30,\\; 0.15,\\; 0.00]",
          caption:
            "Every hit passes through `DamageResolver`. Armor never reduces hits below 20% of raw damage (preserving high-volume chip pressure), while a 5-tick (~83 ms) per-emitter attenuation window scales successive pellets of a point-blank shotgun volley so total burst caps near $2.0\\times$ instead of causing unfair $9\\times$ frame-1 instakills.",
        },
        {
          kind: "paragraph",
          text: "Co-op scaling preserves solo readability without turning 4-player fights into sponges: for $n$ players, Boss HP scales as $1 + 0.72(n - 1)$, trash HP as $1 + 0.38(n - 1)$, and incoming damage caps at $\\min(1.18,\\; 1 + 0.06(n - 1))$. Hard crowd control against bosses converts into a bounded Stagger gauge (capped at 20 per skill, triggering a 2.0 s +25% guaranteed-crit window at 60 stagger once per phase) rather than stunlocking encounters. Even Phalanx's 2-click `draw_barrier_wall` ability enforces anti-cheese invariants: barrier MP scales linearly with drawn tile length, and boss spawn-camp protection skips interception when a bullet's spawn origin already lies inside the barrier capsule—preventing players from dropping a wall directly on a boss center to erase 360° patterns on tick 1.",
        },
      ],
    },
    {
      id: "rotatable-25d",
      eyebrow: "III",
      title: "Rotatable 2.5D Projection and O(N) 512-Bin Painter's Order",
      blocks: [
        {
          kind: "paragraph",
          text: "Players expect free `Q`/`E` camera rotation and optional forward-offset aiming so they can look deep into incoming bullet streams, yet Boss Rush renders extruded 3D brick walls, tall pillars, torches, bosses, and angled energy barriers in crisp 16-bit pixel art. Because the authoritative simulation remains strictly 2D, `ArenaShell` computes an oblique rotated projection in screen space around the player's focus point.",
        },
        {
          kind: "equation",
          label: "Oblique rotated world-to-screen transform and depth key",
          tex: "\\begin{bmatrix} r_x \\\\ r_y \\end{bmatrix} = \\begin{bmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{bmatrix} \\begin{bmatrix} w_x - f_x \\\\ w_y - f_y \\end{bmatrix}, \\qquad \\text{screen} = o_{\\text{cam}} + \\bigl(r_x Z,\\; (r_y - h) Z\\bigr)",
          caption:
            "Every vertical extrusion height $h$ (14 px walls, 20 px pillars) shifts strictly upward in screen space after rotation, while rotated depth $D(x, y) = r_y$ orders every wall face and actor consistently across all 360°.",
        },
        {
          kind: "image",
          label: "360° rotated 2.5D combat and segmented barrier depth sorting",
          image: bossRushRotated,
          alt: "Boss Rush combat in The Capo's Safehouse rotated approximately 30 degrees in 2.5D perspective with Phalanx's cyan barrier wall intercepting projectiles",
          caption:
            "Combat inside The Capo's Safehouse rotated ~30° in 2.5D oblique projection. Extruded walls, actors, and Phalanx's translucent cyan energy barrier sort cleanly without clipping, while floor telegraphs composite underneath walls via an offscreen `SubViewport`.",
        },
        {
          kind: "paragraph",
          text: "Naively sorting thousands of static wall faces alongside moving actors every frame wastes CPU cycles. Instead, `ArenaShell` splits rendering into strict layered passes. Floor telegraphs and arena hazards render into an offscreen 2× pixel-scaled `SubViewport` composited strictly onto the floor plane beneath all 3D geometry (invariant `BR11`). In Pass 3, an inverse-projected 4-corner world frustum culls tile cuboids and dynamic actors, then quantizes rotated depth $D(x, y)$ into 512 fixed buckets (~2 px resolution). Cuboids carry a $+0.5\\text{ px}$ bias to win diagonal corner ties cleanly, dynamic actors insertion-sort only within their tiny bucket, and contiguous wall faces batch into `RenderingServer` polygon arrays flushed before each occupied dynamic bin. Diagonal Phalanx energy walls subdivide into ~14 px segments bucketed individually so heroes walking in front of or behind any angled barrier occlude accurately at every camera angle.",
        },
      ],
    },
    {
      id: "networking",
      eyebrow: "IV",
      title: "MTU-Bounded Listen-Host ENet Protocol and Client Smoothness",
      blocks: [
        {
          kind: "paragraph",
          text: "Multiplayer runs through a unified `TransportAdapter` behind `/root/Session`, supporting `OfflineTransport` for solo play, `ENetTransport` (UDP port `24680`, 16 channels, `server_relay` disabled) for 1–4 player LAN and direct-IP co-op, and an optional dynamic `SteamTransport` that probes `GodotSteam` at runtime so standalone builds carry zero SDK dependencies.",
        },
        {
          kind: "diagram",
          label: "Four-channel listen-host ENet architecture",
          body: `  Guest Client                                   Authoritative Listen Host
  ============                                   =========================
  Input + Local Predict ---[Ch 1 Unreliable: 120/s max]---> Input Queue -> 60 Hz Sim
                                                                      |
  56ms Interp Buffer  <---[Ch 2 Unreliable: 30 Hz <=1200B]--- Flat PackedInt32 Snapshot
  Substepped Pool     <---[Ch 3 Reliable: Chunked <=20]------ Projectile / Bag / RLE Room
  Lobby / Trade / UI  <===[Ch 0 Reliable: Validated RPC]====> Session / RunDirector`,
          caption:
            "Traffic separates strict lifecycle RPCs (Ch 0), client input batches (Ch 1), MTU-safe 30 Hz actor snapshots (Ch 2), and reliable state deltas, RLE dungeon sync (~2.5 KB for 132×98 tiles), and 12 KB full-resync chunks (Ch 3).",
        },
        {
          kind: "paragraph",
          text: "Early nested `Variant` snapshot arrays peaked at 1,764 bytes during 4-player boss chaos—exceeding standard Ethernet MTU and triggering IP fragmentation spikes. Replacing `Variant` dictionaries with flat-packed `PackedInt32Array` strides (13 ints per player encoding full 18-bit status flags, 7 ints per enemy with 30-bit state flags and 240 px sleeping-trash relevance culling, and 10 ints per barrier wall) cut worst-case 4-player snapshots below 800 bytes—strictly honoring the 1,200-byte MTU ceiling (`BR03`). Reliable projectile batches cap at 20 spawns per packet and cancel same-tick spawn/despawn pairs before transmission.",
        },
        {
          kind: "paragraph",
          text: "Every inbound client envelope passes `NetProtocol.validate_client_envelope()`, enforcing protocol version, command allowlists, generation epoch matching, finite float checks, recursion depth $\\le 12$, zero `Object` deserialization, a 16 KB payload limit, and per-peer rate buckets. On the rendering side, the host interpolates smoothly via `Engine.get_physics_interpolation_fraction()` with zero-allocation dictionary swaps, while guests combine local movement prediction with reconciliation error damping, a 56 ms bracketing snapshot buffer for remote entities, and substepped client projectile simulation. Mid-combat disconnects automatically pause the simulation; a fresh client process can reclaim its original slot with a 128-bit SHA-256-hashed reconnect token and receive a chunked, hash-verified full snapshot.",
        },
      ],
    },
    {
      id: "determinism-and-persistence",
      eyebrow: "V",
      title: "Domain-Separated RNG, Single-Owner Loot Ledger, and Atomic Saves",
      blocks: [
        {
          kind: "paragraph",
          text: "GDScript's built-in `RandomNumberGenerator` is unsuitable for long-term cross-build determinism and multi-stream isolation. Boss Rush implements a 32-bit unsigned-masked `xoshiro128++` generator (`StableRNG`) whose named streams are seeded via `SHA-256(\"xoshiro128pp_v1|\" + seed + \"|\" + stream_name)` and serialized as 32-character hex strings inside `RunState`. Because route generation, per-player loot (`loot:<pid>`), shrine events, shops, and combat each own an isolated stream, party size or player trading never perturbs another player's drop sequence, and saving and resuming never rerolls offers.",
        },
        {
          kind: "image",
          label: "Six-tier personal loot bags and post-boss exit portal",
          image: bossRushLoot,
          alt: "White, Blue, Cyan, and Purple personal loot bags surrounding a swirling dungeon exit portal with a T11 blade displayed in the ground bag panel",
          caption:
            "Defeating a boss opens the exit portal and spawns personal loot bags across six rarity tiers (Brown through White UT Relics). Unclaimed personal drops automatically rescue into a 4-slot overflow bag on portal transition.",
        },
        {
          kind: "paragraph",
          text: "Loot integrity is enforced structurally by the Single-Owner Item Ledger (invariant `BR02`): every non-consumed item UID exists in exactly one canonical location—equipped, backpack, overflow, ground bag, trade escrow, or consumed—verified by `RunState.validate_invariants()` before every save and after every load. Six-tier personal loot bags integrate pity counters (gear pity at 3 clears, relic pity at 4 clears, and 65% boss signature UT affinity across all 57 boss relics), while players share gear either by dropping claimed items into public floor bags or through escrow-locked safe-room trades protected by offer hashes and atomic disconnect rollback.",
        },
        {
          kind: "paragraph",
          text: "Persistence uses alternating A/B checkpoints (`checkpoint_a.json` and `checkpoint_b.json`) managed by `RunStore`. Every write serializes canonical JSON, computes its SHA-256 digest, writes to a temporary file, renames atomically, and re-reads the file from disk to re-verify the SHA-256 hash before atomically advancing `manifest.json`. If power loss or corruption damages the latest slot, boot transparently falls back to the highest valid revision. Suspending mid-combat rolls cleanly back to encounter start without duplicating rewards or re-rolling the expedition DAG.",
        },
      ],
    },
    {
      id: "verification-and-wiki",
      eyebrow: "VI",
      title: "Verification, PCM Audio Calibration, and Auto-Synced Wiki",
      blocks: [
        {
          kind: "paragraph",
          text: "Rather than relying on manual playtesting alone, Boss Rush treats gameplay invariants, network parity, loudness balance, and documentation accuracy as automated build gates. Eighteen headless Godot test suites execute 10,812+ assertions covering deterministic combat math, 4,878 spawn-safety and wall-escape checks across all 56 dungeons and finale rooms, 2,669 procedural layout and style audits across 168 generated dungeons, 158 multi-boss gauntlet assertions, 105 Phalanx barrier wall tests, and a standalone addon load proof enforcing `BR06`.",
        },
        {
          kind: "example",
          label: "Measured runtime performance and multi-process parity (Godot 4.5 Vulkan)",
          language: "text",
          code: `Benchmark / Harness                              | Measured Result              | Budget / Target
-------------------------------------------------+------------------------------+----------------
4-Player >1,200-bullet Finale 60 Hz sim tick     | p50 3.65 ms  /  p95 5.48 ms  | < 8.00 ms
Live 2-Process Vulkan 2.5D rotated draw (Host)   | p50 2.42 ms  /  p95 2.68 ms  | < 4.00 ms
Live 2-Process Vulkan 2.5D rotated draw (Guest)  | p50 2.40 ms  /  p95 2.78 ms  | < 4.00 ms
ENet Guest snapshot latency & motion continuity  | 26.8 ms  /  100.0% smooth    | <= 45 ms
4P Co-op + Reconnect Adversity + Visual Parity   | ALL PASS (22/22), 0 leaks    | 0 ObjectDB/RID`,
          caption:
            "Benchmarked locally on Godot 4.5.stable (Vulkan Forward Mobile) across real multi-process OS launches, including malformed-packet rejection, mid-combat auto-pause, and 128-bit token reconnect resync.",
        },
        {
          kind: "paragraph",
          text: "Audio consistency receives the same rigor. A native Godot 4.5 PCM auditor (`audit_audio_rms.gd`) decodes all 57 music track IDs and 101 CC0 SFX variants through `AudioStreamPlayback.mix_audio()`, calibrating exploration tracks within a 1.0 dB loudness band (−32.2 to −31.2 dBFS), boss themes +2.5 dB higher (−29.8 to −28.8 dBFS), and every SFX cue below −2.0 dBFS peak with zero intra-cue variant spreads above 2.0 dB. Finally, a Python sync pipeline parses `core_manifest.json`, live sprite sheets, and audio assets into a VitePress + Vue 3 wiki generating 1,145 cross-linked entity pages deployed at `bossrush-wiki.jaggerbrulato.com`—ensuring every stat cap, drop table, and combat formula shown to players stays mechanically tied to the game's canonical source of truth.",
        },
      ],
    },
  ],
};
