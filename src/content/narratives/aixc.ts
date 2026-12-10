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

export const aixcNarrative: NarrativePlan = {
  name: "AIXC",
  subtitle:
    "How a deterministic predictor-based compression format turns shared next-unit models into exact lossless archives—and where the math actually beats zstd and xz.",
  abstract:
    "AIXC explores a clean systems question: if encoder and decoder share the exact same deterministic next-unit predictor, how little of the original file do you actually have to store? The codec writes a short seed, packs hit/miss decisions from the predictor, and stores residuals—either raw literals or compact top-k rank codes—only when the predictor misses, optionally entropy-coding each section with Huffman or `zstd`. Surrounding that loop is a 96-byte section-addressed binary container, canonical predictor manifest hashing (SHA-256), CRC32 integrity verification, native C hot paths, and a local benchmarking workbench. Across five LogHub server-log datasets, self-contained AIXC LZP trails native `zstd`/`xz`, while out-of-band order-64 shared corpus models beat the best native codecs on all five logs (reaching 1.2%–2.2% of original size)—making clear exactly where predictor-contract compression earns its keep.",
  sections: [
    richChapter(
      "motivation",
      "Compression as a Shared Predictor Contract",
      [
        p(
          "At its core, AIXC asks a very simple question: if both the encoder and the decoder can run the exact same deterministic predictor, why store every byte of the file? Store just enough seed material to kick off context, then record a stream of yes/no bits saying whether the predictor guessed the next unit right. Whenever it guessed wrong, store the actual residual so reconstruction stays 100% lossless.",
        ),
        flow(
          "AIXC at a glance",
          [
            "Seed context",
            "Predict next unit",
            "Hit / miss bit",
            "Residual on miss",
            "Exact decode",
          ],
          "Both sides march through the exact same sequence of contexts; only prediction failures cost residual bytes.",
        ),
        code(
          "Schematic byte-mode hit and miss trace",
          `Source stream:       A  B  B  A
Stored seed:         A
Toy predictor rule:  repeat the most recent unit

Step:                1     2     3
Actual next unit:    B     B     A
Predictor guess:     A     B     B
Decision bit:       MISS  HIT   MISS   (0, 1, 0)
Stored residual:     B     —     A
Decoded output:      B     B     A     -> exact ABBA`,
          "Even with a trivial predictor, hits emit zero residual bytes. Packing and container headers are omitted here to show the bare mechanism.",
          "text",
        ),
        p(
          "This isn't magic compression, and it doesn't pretend a language model makes arbitrary files free. The model bytes are real: a predictor only pays for itself if it is adaptive and tiny (built on the fly from the file itself), already installed on the decoding machine, or amortized across hundreds of related archives from the same family—like server logs, telemetry dumps, or generated reports. If every single file had to ship an 11 MB sidecar model next to it, the model would swamp the savings.",
        ),
      ],
    ),
    richChapter(
      "reference-codec",
      "The Lockstep Codec State Machine",
      [
        p(
          "The reference codec is easiest to understand as two state machines marching in strict lockstep. Both hold a context window, a predictor instance, and stream cursors. At position $i$, the encoder asks for the deterministic top prediction (`argmax`), writes decision bit $d_i = 1$ on a match or $d_i = 0$ plus a residual on a miss.",
        ),
        eq(
          "Encoder decision and decoder reconstruction",
          "d_i = \\mathbb{1}\\!\\left[\\operatorname*{argmax}_u\\,p(u \\mid u_{<i}) = u_i\\right], \\qquad \\hat{u}_i = d_i\\,\\operatorname*{argmax}_u\\,p(u \\mid \\hat{u}_{<i}) + (1 - d_i)\\,r_i",
          "On a hit ($d_i = 1$), the decoder accepts the predictor's `argmax`; on a miss ($d_i = 0$), it pops the next stored residual $r_i$.",
        ),
        p(
          "One tiny detail makes lossless decoding airtight: on a miss, both encoder and decoder feed the actual true unit back into the predictor context—never the wrong prediction. That single rule guarantees that a miss is strictly local and can never cascade into permanent drift.",
        ),
        diagram(
          "Lockstep encoder and decoder loops",
          `ENCODER                              DECODER
  context = seed                       context = seed
  for u in source[seedLen:]:           while len(out) < originalLength:
    pred = predictor.argmax(context)     pred = predictor.argmax(context)
    if pred == u:                        if decisions[dCur] == 1:
      decisions.push(1)                    u = pred
    else:                                else:
      decisions.push(0)                    u = residuals[rCur++]
      residuals.push(u)                  out.push(u)
    context.push(u)                      context.push(u)
                                         dCur += 1`,
          "Because both loops always advance context with the exact same true unit $u$, induction guarantees $\\mathrm{pred}_{\\mathrm{decoder}} = \\mathrm{pred}_{\\mathrm{encoder}}$ at every step.",
        ),
        eq(
          "Cursor and induction invariants",
          "j_i = \\sum_{t < i}(1 - d_t), \\qquad \\hat{u}_{<i} = u_{<i} \\implies \\operatorname{pred}(\\hat{u}_{<i}) = \\operatorname{pred}(u_{<i})",
          "The residual cursor before step $i$ equals the exact count of prior misses; matching prefixes guarantee matching next predictions.",
        ),
      ],
      {
        relatedSourceIds: ["codec-state-machine", "correctness"],
      },
    ),
    richChapter(
      "compression-economics",
      "Compression Economics, Rank Residuals, and Entropy Sections",
      [
        p(
          "If you stop at the bare v0 reference loop in byte mode—1 raw decision bit per byte plus 8 literal bits on every miss—the math is brutally simple. You beat uncompressed text as soon as the miss rate drops below $7/8$ (87.5%), which is an easy sanity bar but nowhere near competitive compression.",
        ),
        eq(
          "Naive byte-mode cost and binary decision entropy",
          "C_{\\mathrm{raw}} \\approx 1 + 8m \\;\\text{bits/byte}, \\qquad H_2(p) = -p\\log_2 p - (1 - p)\\log_2(1 - p)",
          "Raw packing spends 1 full bit per position even when hits happen 95% of the time; entropy coding pushes the decision stream toward $H_2(p)$.",
        ),
        p(
          "Real compression happens by squeezing two places where the naive scheme leaves huge wins on the table. First, hit/miss streams from a strong predictor are heavily biased and clustered—long runs of `1`s broken by occasional `0`s—so coding the decision stream as a Huffman or `zstd` section shrinks it way below 1 bit per unit. Second, even when a predictor misses #1, the true unit is often sitting at rank #2 or #3 in its distribution. Storing a compact rank code instead of a raw literal uses far more of what the predictor actually knows.",
        ),
        eq(
          "Rank residual and top-k bound",
          "r_i = \\operatorname{rank}_{p(\\cdot \\mid u_{<i})}(u_i), \\qquad u_i \\in \\operatorname{TopK}\\!\\bigl(p(\\cdot \\mid u_{<i})\\bigr) \\implies C(r_i) \\le \\lceil \\log_2 k \\rceil",
          "When the true unit lands inside the top-$k$ predictions, its residual costs at most $\\lceil \\log_2 k \\rceil$ bits instead of a full byte or token ID.",
        ),
        diagram(
          "Progressive residual decision tree",
          `predict next unit distribution
  ├── exact #1 argmax match  -> decision HIT,  0 residual bits
  ├── true unit in Top-K     -> decision MISS, compact rank residual
  └── outside Top-K          -> decision MISS, literal fallback (always exact)`,
          "Every residual mode keeps a literal escape hatch so even wild surprises decode bit-for-bit identically.",
        ),
        p(
          "AIXC also supports sparse top-$k$ residual coding for very high hit-rate regimes (storing miss offsets alongside compact ranks) and treats section entropy coding (`raw`, canonical `huffman`, or `zstd`) as an explicit container setting so decoders never guess how a section is packed.",
        ),
      ],
      {
        relatedSourceIds: ["residual-coding", "entropy-sections"],
        docLinks: [
          {
            sourceId: "residual-coding",
            label: "Residual coding and entropy section specifications",
          },
        ],
      },
    ),
    richChapter(
      "determinism",
      "Determinism, Manifests, and Tokenizer Traps",
      [
        p(
          "The unglamorous problem that actually breaks neural or model-backed codecs isn't bit packing—it's reproducibility. If two machines disagree on floating-point rounding, tie-breaking, quantization, or special-token handling on even one byte out of a million, the decoder silently drifts and produces garbage.",
        ),
        p(
          "AIXC treats the predictor as part of the file format contract rather than an informal side dependency. Every predictor implements a narrow interface separating `reset`, `observe`, and `argmax`/`topK` so prediction calls can never sneak hidden state mutations, and ties always break by lowest unit ID.",
        ),
        code(
          "Deterministic predictor interface",
          `type Unit = number;

type Predictor = {
  manifest: CanonicalManifest;
  reset(seed: Unit[]): void;
  observe(unit: Unit): void;
  argmax(): Unit;
  topK?(k: number): Unit[];
};`,
          "Separating `observe()` from `argmax()` keeps encoder/decoder equivalence testable across byte and token backends.",
          "typescript",
        ),
        eq(
          "Manifest fingerprint, tie-break, and tokenizer round-trip",
          "F = \\operatorname{SHA256}\\!\\bigl(\\operatorname{canonical\\_json}(M)\\bigr), \\qquad \\operatorname{score}(a) = \\operatorname{score}(b) \\land a < b \\implies \\operatorname{rank}(a) < \\operatorname{rank}(b)",
          "Hashing the canonical manifest lets a decoder reject mismatched runtimes immediately before wasting cycles on a doomed decode.",
        ),
        p(
          "Token-level Hugging Face models add one more sharp edge: the tokenizer itself must satisfy $\\operatorname{decode}(\\operatorname{encode}(x)) = x$ on the exact input bytes. Many subword tokenizers normalize whitespace or Unicode subtly, so token mode has to verify lossless round-tripping up front or fall back to raw passthrough—whereas byte-mode predictors dodge tokenizer loss entirely.",
        ),
        bullets([
          "Always run predictors in eval mode with sampling disabled (pure `argmax` / fixed `topK` order).",
          "Pin model weights, tokenizer files, runtime version, tie-break rule, and quantization switches inside the manifest.",
          "Reject mismatched manifest SHA-256 fingerprints before decoding begins.",
        ]),
      ],
      {
        relatedSourceIds: ["predictor-interface"],
      },
    ),
    richChapter(
      "container",
      "The 96-Byte Binary Container and Trust Boundaries",
      [
        p(
          "On disk, every archive uses a fixed-prefix section-addressed binary layout starting with the 4-byte magic `AIXC` and a 96-byte little-endian header. Recording exact section offsets and lengths up front means a decoder can sanity-check bounds, verify CRC32 / SHA-256 integrity metadata, and confirm the predictor manifest hash before allocating decode buffers or touching any predictor.",
        ),
        diagram(
          "Section-addressed AIXC archive layout",
          `+------------------------------------+  offset 0
| 96-byte fixed header (magic AIXC)  |  mode, predictorKind, entropy, offsets
+------------------------------------+
| seed section                       |  initial context bytes or token IDs
+------------------------------------+
| decision section                   |  LSB-first packed bits or entropy-coded
+------------------------------------+
| residual section                   |  raw literals / ULEB128 / top-k ranks
+------------------------------------+
| optional TLV metadata + integrity  |  manifest SHA-256, body CRC32
+------------------------------------+`,
          "Direct section offsets let decoders inspect, verify, or reject archives without linearly scanning payloads.",
        ),
        code(
          "Core header fields",
          `magic:           4 bytes = "AIXC"
version:         u16
flags:           u32
unitMode:        enum(byte, token)
predictorKind:   enum(toy, lzp, byte-model, hf-token)
entropyMode:     enum(raw, huffman, zstd)
originalLength:  u64
seedOffset,      seedLength:      u64, u64
decisionOffset,  decisionLength:  u64, u64
residualOffset,  residualLength:  u64, u64
metadataOffset,  metadataLength:  u64, u64
bodyCrc32:       optional u32
manifestSha256:  optional bytes32`,
          "Every section range is validated against archive size ($0 \\le \\mathrm{offset}_s < \\mathrm{offset}_s + \\mathrm{length}_s \\le |A|$) before decoding starts.",
          "text",
        ),
      ],
      {
        relatedSourceIds: ["header-schema"],
        docLinks: [
          {
            sourceId: "container",
            label: "Binary container and header schema reference",
          },
        ],
      },
    ),
    richChapter(
      "predictor-families",
      "Predictor Families, C Hot Paths, and the Workbench",
      [
        p(
          "Because AIXC is a codec contract rather than a single algorithm, the repository implements five distinct predictor families so their real-world economics can be compared head-to-head on the same container and tests:",
        ),
        bullets([
          "Toy byte backend: zero-dependency baseline for deterministic unit tests and readable walkthroughs.",
          "LZP byte backend: fast adaptive full-file baseline with no external sidecar model, accelerated through a native C extension for hot loops.",
          "Trained corpus byte models (up to order-64): compact sidecar tables trained on a target text family and amortized across many archives.",
          "Neural byte models: learned next-byte predictors used as research baselines to test capacity versus inference speed.",
          "Hugging Face causal LM token models: high-overhead experiments exploring pretrained LLM priors alongside exact tokenizer round-trip checks.",
        ]),
        p(
          "The repo ships with a CLI, `pytest` round-trip/varint/bit-packing suites, repeatable benchmark runners, and a local web workbench that lets you manage corpora, train byte or neural sidecar models, inspect binary headers, and regenerate comparison reports.",
        ),
      ],
      {
        relatedSourceIds: ["implementation"],
      },
    ),
    richChapter(
      "results",
      "Honest Benchmark Results and Where AIXC Fits",
      [
        p(
          "Benchmarks on five LogHub system-log datasets (Linux, Zookeeper, Apache, Mac, Proxifier) and Shakespeare make the engineering tradeoff crystal clear—no hand-waving:",
        ),
        bullets([
          "Self-contained archives (no shared model): mature native codecs win hands down. Best native `zstd`/`xz` ratios land around `0.025` (Zookeeper) to `0.047` (Linux, Proxifier), while AIXC's self-contained LZP profile lands between `0.050` and `0.109` and runs slower.",
          "Shared out-of-band corpus models: AIXC order-64 trained byte models beat the best native archive ratio on all five logs—Linux hits `0.012` (1.2% of original size), Zookeeper `0.018`, Apache `0.020`, Mac `0.022`, and Proxifier `0.022`.",
          "Extreme upper bound: on Shakespeare with an order-64 shared model, the archive itself shrinks to just 3,760 bytes (~`0.0007` of the original text), backed by an 11.3 MB shared sidecar model.",
        ]),
        p(
          "That split tells you exactly where AIXC belongs. If you are compressing random one-off files, use `zstd` or `xz`—they are faster, self-contained, and battle-tested. Where AIXC shines is repeated, strongly structured text streams in environments that already hold a shared predictor manifest and sidecar: fleet log archives, recurring telemetry exports, protocol traces, or corpus distributions where one sidecar model amortizes across thousands of tiny archives.",
        ),
      ],
      {
        docLinks: [
          {
            sourceId: "results",
            label: "Full benchmark methodology and report notes",
          },
        ],
      },
    ),
  ],
};
