import {
  audioSamplesBlock,
  bullets,
  diagram,
  eq,
  flow,
  graph,
  p,
  richChapter,
  type NarrativePlan,
} from "./types";

export const hearthNarrative: NarrativePlan = {
  name: "Hearth",
  subtitle:
    "How a low-latency Max for Live saturation device combines anti-aliased tube curvature, quasi-hysteretic flux memory, transient bloom, and an adaptive Warmth Servo to add density without harshness.",
  abstract:
    "Hearth is a Max for Live audio effect written in GenExpr and packaged as a live-safe Ableton Live device. Rather than exposing a single static waveshaper that turns vocals, guitars, or drum buses brittle as soon as you push the drive, Hearth separates warmth into three specialized nonlinear lanes—an anti-aliased asymmetric tube lane, a direction-sensitive quasi-hysteretic flux lane, and a transient-gated bloom lane—supervised by a slow, bounded Warmth Servo. The servo monitors inexpensive spectral brightness, roughness, level, and transient proxies, automatically backing off upper-band drive and shifting work toward body and flux before glare sets in. Local antiderivative anti-aliasing (ADAA) keeps aliasing controlled without full-path oversampling latency, and macro-first controls let you dial in musical warmth in seconds.",
  sections: [
    richChapter(
      "motivation",
      "Warmth Is a Signal Path, Not One Transfer Curve",
      [
        p(
          "If you drop a plain $\\tanh(g \\cdot x)$ waveshaper onto a vocal, picked guitar, or bright synth pad and turn up the drive, you find out pretty quickly why most naive distortion sounds cheap. Peaks flatten, upper-mid harmonics stack into gritty digital aliasing, asymmetric clipping sneaks DC offset into downstream compressors, and uneven stereo energy starts pulling the center image sideways.",
        ),
        flow(
          "Hearth at a glance",
          [
            "Condition & analyze",
            "Pre-emphasis",
            "Tube / Flux / Bloom",
            "Warmth Servo",
            "De-emphasis & protect",
          ],
          "Input conditioning and sidechain analysis surround three parallel nonlinear lanes, complementary de-emphasis, and stereo-safe output limiting.",
        ),
        p(
          "Commercial saturation tools like Decapitator, Saturn, Roar, and tape/transformer emulations all converge on the same core lesson: pleasant warmth is just as much about restraint and compensation as it is about distortion. You shape the spectrum going into the nonlinearity, manage dynamics around it, suppress aliasing, and undo your pre-emphasis afterward so the added harmonics read as weight and closeness instead of glare.",
        ),
        p(
          "Hearth takes that insight and focuses it tightly. It isn't trying to be a brutal fuzz box or a 12-band sound-destruction lab. Version 1.0 is built to be a live-safe Max for Live saturation device you can put on a track or mix bus with low latency and push with one knob—getting body, low-order harmonic glue, and rounded attacks while a built-in guard rail actively fights harshness.",
        ),
        bullets([
          "Primary targets: lead vocals, clean DI guitars, bright synths, drum buses, and mix glue.",
          "Core design constraint: density and perceived weight without brittle upper-band roughness.",
          "Runtime target: a compact GenExpr DSP core compiled into a zero-oversampling-latency Max for Live device.",
        ]),
      ],
    ),
    richChapter(
      "architecture",
      "Three Cooperating Nonlinear Lanes",
      [
        p(
          "Audio entering Hearth hits a DC blocker and input gain stage, then splits into two paths: a lightweight sidechain analysis bus and a pre-emphasized main path. The main signal feeds three parallel nonlinear lanes, each responsible for a different physical aspect of warmth, before recombining through complementary de-emphasis, stereo-image protection, wet/dry blend, and a soft safety ceiling.",
        ),
        graph({
          kind: "signal-flow",
          title: "Hearth processing graph",
          description:
            "The sidechain analysis bus steers pre-emphasis, lane drive, de-emphasis, and stereo protection without adding latency to the main audio path.",
        }),
        p(
          "Splitting saturation into three narrow white-box lanes solves a problem single-shaper plugins always run into. When one waveshaper does everything, backing off drive to save a sibilant vocal also throws away all your low-mid weight and transient glue. In Hearth, the tube lane supplies steady low-order curvature, the flux lane supplies path-dependent magnetic density, and the bloom lane reacts strictly to attacks. The adaptive layer can dial back high-frequency tube harmonics on a bright cymbal hit while letting flux density and transient rounding keep doing their job.",
        ),
      ],
    ),
    richChapter(
      "tube-lane",
      "Anti-Aliased Tube Curvature Without Full-Path Oversampling",
      [
        p(
          "The tube lane does the heavy lifting for harmonic richness. It uses a smooth saturating curve with a small, controllable bias term so the waveform bends slightly asymmetrically—generating musical 2nd-order even harmonics alongside warm 3rd-order odd harmonics, while higher partials drop off fast instead of spraying harsh energy across the top octave.",
        ),
        graph({
          kind: "harmonic-profile",
          title: "Low-order harmonic emphasis",
          description:
            "A conceptual low-order harmonic profile showing the intended tube character. Bar heights are illustrative, not device measurements.",
        }),
        eq(
          "Driven and biased tube input",
          "u[n] = g[n]\\,x[n] + b[n]",
          "The tube shaper sees the pre-emphasized sample scaled by dynamic drive $g[n]$ and shifted by a slowly moving bias offset $b[n]$.",
        ),
        p(
          "Two details keep this lane clean in a live session. First, global 4× or 8× oversampling would burn CPU and introduce linear-phase filter latency across the entire device. Instead, Hearth uses local Antiderivative Anti-Aliasing (ADAA) inside the tube lane, with the `Quality` switch (`Eco`, `Live`, `High`) selecting how many internal ADAA evaluations run per sample segment. That knocks down foldover glare right where the nonlinearity happens without delaying the rest of the graph.",
        ),
        eq(
          "Bias-compensated ADAA output",
          "y_T[n] = f_{\\mathrm{ADAA}}\\bigl(u[n]\\bigr) - f_{\\mathrm{ADAA}}\\bigl(b[n]\\bigr)",
          "Evaluating the same transfer function at the bias point $b[n]$ and subtracting it cancels DC offset before it can accumulate downstream.",
        ),
        p(
          "That subtraction matters more than it looks. Without it, modulating bias dynamically with program level pumps sub-audible DC straight into your bus compressor and meters. Subtracting $f_{\\mathrm{ADAA}}(b[n])$ keeps the asymmetry purely harmonic, leaving only tiny residual drift for the final DC filter and stereo protector.",
        ),
      ],
    ),
    richChapter(
      "flux-memory",
      "Quasi-Hysteretic Flux Memory and Transient Bloom",
      [
        p(
          "Real analog transformers and magnetic tape don't just map an input voltage $x[n]$ to an output $y[n]$—their output depends on where the signal just came from. Full physical Jiles-Atherton hysteresis models are expensive and finicky to stabilize in GenExpr, so Hearth uses a lighter quasi-hysteretic memory abstraction that captures the audible payoff: thicker lower mids, slightly softened attack edges, and distinct rising-versus-falling return paths.",
        ),
        eq(
          "Direction-sensitive memory state",
          "m[n] = m[n-1] + \\alpha_{\\mathrm{dir}}\\!\\bigl(u[n] - m[n-1]\\bigr)",
          "The memory state chases the driven input using a different slew coefficient $\\alpha_{\\mathrm{dir}}$ depending on whether the waveform is rising or falling.",
        ),
        eq(
          "Flux lane output",
          "y_F[n] = f_{\\mathrm{soft}}\\!\\bigl(u[n] + h\\,m[n]\\bigr) - \\eta\\,m[n]",
          "A loop-area gain $h$ folds memory back into the soft nonlinearity while damping term $\\eta$ prevents runaway resonance on sustained notes.",
        ),
        diagram(
          "Why the three lanes feel different on a drum hit",
          `Transient attack (first few ms)     Sustain / body tail
  Tube lane   --> steady 2nd/3rd harmonics throughout the whole hit
  Flux lane   --> asymmetric rise vs. fall lag thickens lower-mid weight
  Bloom lane  --> transient-gated burst rounds the spike, then steps back`,
          "Keeping Bloom transient-gated lets you add punch and perceived size to snare cracks or picked guitars without crushing the sustain tail.",
        ),
        p(
          "Alongside Flux, the Bloom lane runs a parallel transient-gated saturation path. Because it opens primarily on rapid level jumps and closes again during steady sustain, turning up `Bloom` makes picked strings and drum hits feel rounder and wider without turning the whole track into a flat brick.",
        ),
      ],
    ),
    richChapter(
      "warmth-servo",
      "The Warmth Servo: Adaptive Spectral Guard Rails",
      [
        p(
          "Most saturation plugins sound great on the exact bar you tuned them on, then bite your head off two bars later when the singer hits a loud 's' or a synth filter opens up. The Warmth Servo is Hearth's answer to that problem. Instead of forcing you to automate drive curves by hand, the analysis bus tracks four cheap proxies—level, spectral brightness, roughness, and transient density—and applies conservative, smooth corrections to the nonlinear core.",
        ),
        graph({
          kind: "servo-response",
          title: "Upper-band drive response",
          description:
            "A conceptual response showing upper-band drive decreasing as brightness rises. The curve is illustrative, not a calibrated device measurement.",
        }),
        eq(
          "Spectral brightness proxy",
          "B[n] = \\frac{E_{\\mathrm{high}}[n]}{E_{\\mathrm{low}}[n] + E_{\\mathrm{mid}}[n] + \\epsilon}",
          "A lightweight three-band energy ratio approximates spectral centroid without FFT frame latency; $\\epsilon$ keeps the denominator well-behaved near silence.",
        ),
        eq(
          "Bounded upper-band servo gain",
          "G_{\\mathrm{upper}}[n] = 1 - A\\,\\sigma\\!\\bigl(B[n] - B_0\\bigr) - R\\,\\sigma\\!\\bigl(\\rho[n] - \\rho_0\\bigr)",
          "Once brightness $B[n]$ or roughness $\\rho[n]$ crosses its comfort threshold, smooth sigmoids pull back upper-band drive automatically.",
        ),
        p(
          "The key to making the servo musical is restraint. It runs slowly and stays tightly bounded so you never hear it pumping like a compressor or acting like an aggressive auto-EQ. On dark, peaky material it leaves drive alone and lets mild bias and bloom open up; on bright, already-dense material it backs off upper-band tube drive and lets the flux lane supply warmth instead. It behaves like good gain staging and tone placement built right into the box.",
        ),
      ],
      {
        docLinks: [
          {
            sourceId: "warmth-servo",
            label: "Warmth Servo reference and parameter interactions",
          },
        ],
      },
    ),
    richChapter(
      "controls",
      "Macro-First Controls, GenExpr Build, and Tradeoffs",
      [
        p(
          "Hearth's front panel is laid out left-to-right in the exact order audio flows—and also grouped by risk. On the left sit `Input dB`, the primary `Hearth` macro, and `Body dB` so your very first move dials the device straight into a warm operating region. The middle exposes the character lanes (`Bias`, `Bloom`, `Flux`, plus optional `Patina` texture starting at `0` so clean buses stay clean). The right holds the guard rails and output finishing: `Adapt` (servo authority), `Dyn`, `Recovery`, `Velvet` (upper-band softening), `Detail` (presence recovery), `Stereo` protection, `Quality`, `Mix`, `Output dB`, and `Auto` gain matching.",
        ),
        diagram(
          "Source-driven Max for Live build workflow",
          `hearth_core.genexpr        ;; hand-written DSP source (lanes + servo + ADAA)
         |
         v  node tools/build_max_files.js
Hearth-Core.gendsp         ;; generated Gen DSP patch
         +
Hearth.maxpat              ;; Max for Live UI wrapper, presets, and metering
         |
         v  Save as Max Audio Effect (Max 10+)
Hearth.1.0.amxd            ;; drop-in Ableton Live device`,
          "Keeping every line of audio math in `hearth_core.genexpr` and regenerating `Hearth-Core.gendsp` via `tools/build_max_files.js` makes the DSP version-controllable instead of buried inside binary Max patch coordinates.",
        ),
        p(
          "Every engineering choice here accepts a clear tradeoff in favor of real-time playability:",
        ),
        bullets([
          "Local ADAA vs. global oversampling: keeps latency and CPU low enough for live tracking, even though an offline 8× linear-phase oversampler can suppress extreme high-frequency aliasing even further.",
          "Macro-first panel vs. lab instrument: one `Hearth` knob gets you 80% there immediately, at the cost of hiding raw filter cutoffs and detector time constants.",
          "Guard rail, not autopilot: the Warmth Servo dramatically narrows the zone where saturation sounds ugly, but proper input gain staging and ear-checked output matching still matter.",
        ]),
      ],
      {
        relatedSourceIds: ["ui-controls", "implementation", "tradeoffs"],
        docLinks: [
          {
            sourceId: "ui-controls",
            label: "Complete 17-control panel guide",
          },
          {
            sourceId: "implementation",
            label: "Max for Live build and loading instructions",
          },
        ],
      },
    ),
    richChapter(
      "audio-samples",
      "Wet / Dry Listening Examples",
      [
        p(
          "Numbers and graphs only go so far for an audio plugin—you have to hear what happens when you flip between dry and processed audio at matched levels. Each player below starts both synchronized buffers together so toggling Dry / Wet lets you compare tone, transient shape, and upper-band control cleanly.",
        ),
        bullets([
          "Lead vocal: listen for fuller chest weight while sibilant 's' and 't' consonants stay smooth instead of spitting.",
          "Clean guitar DI: notice how sharp pick attacks round off and feel more sitting-in-the-mix without dulling the strings.",
          "Saw pad: a deliberately bright synth where static saturation turns fizzy—listen for the Warmth Servo keeping the top end composed.",
          "Full drum loop: listen to the snare and kick picking up low-mid density and transient bloom while hi-hats stay clean.",
        ]),
        audioSamplesBlock(),
      ],
    ),
  ],
};
