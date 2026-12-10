import {
  bullets,
  code,
  diagram,
  eq,
  flow,
  graph,
  p,
  richChapter,
  type NarrativePlan,
} from "./types";

export const ojamlNarrative: NarrativePlan = {
  name: "OJaml",
  subtitle:
    "How an OCaml-inspired language goes from raw text in a browser editor to Hindley-Milner type inference, heap-allocated closures, and executed WebAssembly—with no hidden interpreter.",
  abstract:
    "OJaml is a typed functional language written end to end in TypeScript that compiles directly to WebAssembly inside the browser. The editor, CLI, and test suite all share the exact same pipeline: a lexer, a recursive-descent parser with first-class binder spans, a Hindley-Milner unifier with polymorphic standard-library schemes and compile-time modules, a closure-converting WebAssembly text emitter, WABT binary compilation, and local instantiation. Values cross every WebAssembly boundary through a uniform `i32` slot—mixing immediate ints and booleans with boxed `f64` floats, bump-allocated tuples, sorted-label records, tagged variants, persistent collections, and function-table closures—while static checking and numeric specialization preserve exact meaning before emission. This paper walks through the whole compiler, from surface syntax and unification to heap layouts, pattern lowering, and Monaco tooling.",
  sections: [
    richChapter(
      "thesis",
      "One Real Compiler, Not a Browser Trick",
      [
        p(
          "A lot of browser language demos quietly cheat: they parse a toy syntax into an AST and walk it with a JavaScript interpreter, or they ship your code off to a backend sandbox. OJaml starts from the opposite rule. The editor running on the website executes the exact same compiler pipeline as the CLI and test suite—no server round-trip and no hidden interpreter shortcut.",
        ),
        flow(
          "OJaml at a glance",
          ["Source", "Parse", "Infer types", "Emit WAT", "WABT & run"],
          "Every keystroke and Run click travels through the same front-end, type checker, WebAssembly text emitter, and local WASM runtime.",
        ),
        p(
          "Keeping the language compact enough to fit inside one TypeScript codebase lets every stage boundary stay completely visible. Lexing decides which tokens exist and attaches byte spans. Parsing builds an explicit AST. Type checking proves that names, branches, patterns, modules, and polymorphic collection calls actually agree. Only programs that survive checking ever reach WebAssembly emission.",
        ),
        graph({
          kind: "ojaml-pipeline",
          title: "Whole-system compiler pipeline",
          description:
            "The checker consumes the parser's AST while token and span metadata travels along the dashed path to drive Monaco diagnostics, hover types, and completion context.",
        }),
        eq(
          "Compiler contract",
          "\\operatorname{run}(s) = \\operatorname{instantiate}\\!\\bigl(\\operatorname{wabt}(\\operatorname{emit}(\\operatorname{check}(\\operatorname{parse}(\\operatorname{lex}(s)))))\\bigr)",
          "Runtime execution is strictly downstream of syntax and static type checking; invalid programs never emit WebAssembly.",
        ),
        p(
          "The central tension in OJaml is the gap between what the programmer writes and what WebAssembly executes. At the surface you have ints, floats, strings, tuples, structural records, algebraic data types, first-class closures, arrays, lists, sets, maps, and pattern matching. Down in the generated module, almost everything crosses function boundaries as a raw `i32` slot. The type checker is what remembers what every `i32` actually means so the backend can lower it cleanly without tagging every integer at runtime.",
        ),
        bullets([
          "Same pipeline everywhere: Monaco editor, portfolio route, CLI, and Node test suite.",
          "Static validity belongs to the checker; the runtime assumes checked programs and traps only dynamic access faults like out-of-bounds array reads or missing map keys.",
          "Compile-time modules, signatures, and `open` declarations organize code without paying runtime record overhead.",
          "Deliberate boundaries: no file imports, functors, recoverable exceptions, or garbage collector yet.",
        ]),
      ],
    ),
    richChapter(
      "surface-language",
      "Surface Language, Modules, and First-Class Spans",
      [
        p(
          "An OJaml file is a sequence of top-level declarations: `let` and `let rec` bindings, record type declarations, polymorphic algebraic data types, `module type` signatures, `module` implementations, and `open` statements. The syntax borrows the parts of OCaml that make functional code pleasant to read—whitespace application, forward pipelines (`|>`), nested block comments, local `let ... in` expressions, and `match` expressions—without dragging in the entire OCaml grammar.",
        ),
        code(
          "ADTs, modules, pipelines, and pattern matching",
          `type 'a option = None | Some of 'a
type reading = { label: string; value: int }

module Metrics = struct
  let boost n = n * 2 + 1
end

let unwrap fallback maybe =
  match maybe with
  | None -> fallback
  | Some v -> v

let main =
  let item : reading = { label = "core"; value = 20 } in
  let total = item.value |> Metrics.boost in
  unwrap 0 (Some total)`,
          "A single program exercises nominal polymorphic ADTs, structural records with annotations, compile-time modules, forward pipelines, and constructor matching. `main` evaluates to `41`.",
          "ocaml",
        ),
        p(
          "Modules are purely a compile-time namespace and abstraction layer. A module `struct` can nest sub-modules, local record types, and local variants; callers reach them through qualified paths like `Metrics.boost` or bring immediate exports into scope with `open Metrics`. Adding a module type signature (`module M : S = struct ... end`) checks that the module implements every promised abstract type, concrete record/variant manifest, and `val` type signature before emission.",
        ),
        p(
          "Rather than executing directly off parser tokens, the recursive-descent parser constructs a purpose-built AST where every declaration, local binder, function parameter, and pattern variable keeps its own exact byte span in the source text.",
        ),
        eq(
          "Source span invariant",
          "\\forall n \\in \\mathrm{AST},\\quad 0 \\le n.\\mathrm{start} \\le n.\\mathrm{end} \\le |\\mathrm{source}|",
          "Every diagnostic squiggle and hover tooltip maps straight back to an interval in the original buffer—no re-tokenizing required.",
        ),
        p(
          "Keeping binder spans as first-class AST fields pays off immediately in the editor. When you hover over the parameter `x` in `let make_adder x = ...`, the checker already linked `x`'s binding span to the same type variable node that later uses of `x` resolve through. One unification pass updates both the definition site and every use site at once.",
        ),
      ],
      {
        relatedSourceIds: ["ast"],
        docLinks: [
          {
            sourceId: "surface-language",
            label: "Full surface grammar and AST node catalog",
          },
        ],
      },
    ),
    richChapter(
      "static-semantics",
      "Hindley-Milner Inference and Polymorphic Collections",
      [
        p(
          "OJaml uses a Hindley-Milner-style unifier so you rarely have to spell out types unless you want to document a record, ADT, or higher-order function parameter. As the checker walks the AST, it invents fresh type variables whenever a type isn't known yet, then unifies them as literals, operators, branches, calls, and annotations constrain how values relate.",
        ),
        p(
          "Under the hood, unification follows three simple rules: pruning follows already-instantiated type variables to their concrete representative; an occurs check rejects impossible infinite types like `'a = 'a -> 'b`; and numeric variables track polymorphic functions that use `+`, `-`, `*`, `/`, or `**` so a helper like `let square x = x * x` can still be called cleanly with both `9` and `2.5`.",
        ),
        eq(
          "Function application and unification",
          "\\frac{\\Gamma \\vdash f : \\tau_f \\quad \\Gamma \\vdash a_i : \\tau_i \\quad \\operatorname{unify}(\\tau_f,\\; \\tau_1 \\rightarrow \\cdots \\rightarrow \\tau_n \\rightarrow \\alpha)}{\\Gamma \\vdash f\\;a_1\\ldots a_n : \\alpha}",
          "Calling a function creates a fresh return variable $\\alpha$ and unifies the callee against a function arrow from the argument types to $\\alpha$.",
        ),
        eq(
          "No cross-call pollution",
          "\\operatorname{fresh}(\\forall \\alpha.\\,\\tau) = \\tau[\\alpha \\mapsto \\beta_{\\text{new}}]",
          "Every reference to a polymorphic declaration or standard-library function instantiates fresh type variables, so a `string -> int` map in one line never constrains an `int -> bool` map elsewhere.",
        ),
        p(
          "The standard library isn't an untyped escape hatch—every function in `Array`, `List`, `Set`, `Map`, `Float`, and `String` lives in the same typed environment as user code. When you build a map with `Map.set (Map.empty ()) \"ada\" 1815`, the unifier locks that map's key type to `string` and its value type to `int`. Every later `Map.get` or `Map.has` on the same binding must honor both types, or the compiler stops before emitting a single line of WebAssembly.",
        ),
        code(
          "Polymorphic collection inference in action",
          `let main =
  let years = Map.set (Map.empty ()) "ada" 1815 in
  if Map.has years "ada"
  then Map.get years "ada"
  else 0

(* Rejected before emission — key type is string, not int:
   Map.get years 1815
   Rejected before emission — branches disagree (int vs string):
   if true then 1 else "no" *)`,
          "`Map.set` ties the map's key and value variables to `string` and `int`; contradictory lookups or mismatched conditional branches fail statically.",
          "ocaml",
        ),
        p(
          "Recursion works the same way at both top level and local scope. Before checking a declaration's body, the checker installs a placeholder stub for its name in the environment so self-calls can unify against it. Local `let rec` is deliberately restricted to function bindings so the backend can always allocate a self-referential closure instead of guessing at uninitialized cyclic data.",
        ),
      ],
      {
        relatedSourceIds: ["stdlib", "inference-proof"],
        docLinks: [
          {
            sourceId: "stdlib",
            label: "Complete typed standard-library signatures",
          },
        ],
      },
    ),
    richChapter(
      "closures",
      "First-Class Functions and Heap-Allocated Closures",
      [
        p(
          "WebAssembly functions aren't closures—they have fixed static signatures and cannot directly capture outer stack locals. To make functions genuinely first-class, OJaml runs free-variable analysis on every anonymous and local function, packs its captured values onto linear memory alongside a function-table index, and routes indirect calls through WebAssembly's `call_indirect`.",
        ),
        eq(
          "Free-variable capture",
          "\\operatorname{captures}(\\texttt{fun}\\;x \\rightarrow e) = \\mathrm{FV}(e) \\setminus \\{x\\}, \\qquad c = (i_{\\text{table}},\\; v_0, \\ldots, v_k)",
          "A lambda captures only the outer locals and already-captured variables its body actually references, storing them right after its table slot.",
        ),
        diagram(
          "Closure memory layout and indirect call",
          `closure pointer p (i32)
  p + 0   function-table index (i32)
  p + 4   captured value 0
  p + 8   captured value 1
  ...

call_indirect (type $fn_n)
  env = p                  ;; passed as hidden first parameter
  arg_1 ... arg_n          ;; source-level arguments
  index = i32.load(p + 0)  ;; selects target lambda in funcref table`,
          "Every closure pointer serves double duty: slot `0` tells `call_indirect` which table entry to jump to, and the same pointer becomes the callee's environment handle.",
        ),
        code(
          "Captured offsets and higher-order callbacks",
          `let make_adder offset =
  fun value -> offset + value

let main =
  let add_seven = make_adder 7 in
  let nums = List.cons 3 (List.cons 2 (List.cons 1 (List.empty ()))) in
  List.fold_left (fun acc x -> acc + add_seven x) 0 nums`,
          "`add_seven` survives after `make_adder` returns because `offset = 7` lives in its heap environment; `List.fold_left` invokes the outer lambda through `call_indirect`.",
          "ocaml",
        ),
        p(
          "Two practical details keep this clean without unnecessary overhead. First, known top-level functions still compile to fast direct `(call $fn ...)` instructions whenever they are called directly; the compiler only generates a closure wrapper around a top-level function if it is passed as a value. Second, instead of hardcoding a tiny arity limit like 2 or 3 arguments, the emitter inspects the highest first-class or staged closure arity actually used in the program and generates matching `$fn_1` through `$fn_n` indirect-call types automatically. For local `let rec` functions, the emitter allocates the closure slot first and writes its own pointer right into its captured environment slot so recursive calls close over themselves cleanly.",
        ),
      ],
    ),
    richChapter(
      "runtime-layout",
      "Uniform i32 ABI, Bump Allocation, and WAT Lowering",
      [
        p(
          "The backend's biggest design decision is uniform value representation: every OJaml value that crosses a WebAssembly function boundary travels in an `i32` slot. Ints and booleans are immediate 32-bit integers, `unit` is `0`, and everything larger—boxed `f64` floats, null-terminated static strings, tuples, records, ADTs, arrays, lists, sets, maps, and closures—is an `i32` pointer into linear memory.",
        ),
        diagram(
          "Linear-memory heap object layouts",
          `float f     [ f+0: f64 payload (8 bytes) ]
array a     [ a+0: length | a+4: elem 0 | a+8: elem 1 | ... ]
tuple t     [ t+0: arity  | t+4: item 0 | t+8: item 1 | ... ]
record r    [ r+0: count  | r+4: sorted field 0 | r+8: field 1 | ... ]
variant v   [ v+0: tag    | v+4: payload (if constructor has one) ]
list l      [ l+0: head   | l+4: tail ptr (0 = empty) ]
set s       [ s+0: value  | s+4: next ptr (0 = empty) ]
map m       [ m+0: key    | m+4: value  | m+8: next ptr (0 = empty) ]`,
          "Fixed offsets and linked spines keep the emitter small. Sorting record fields by label at compile time lets `{ a = 1; b = 2 }` and `{ b = 2; a = 1 }` share the exact same layout.",
        ),
        p(
          "Memory above the static interned string pool is managed by a monotonic bump-pointer allocator stored in a mutable WebAssembly global `$heap`. Calling `alloc(bytes)` returns the current pointer and advances `$heap` by that size. There is no garbage collector yet, which keeps the generated WAT short and easy to audit at the cost of living for the module instance's lifetime.",
        ),
        eq(
          "Uniform lowering and bump allocation",
          "\\operatorname{wasm}(\\tau) = \\texttt{i32}, \\qquad \\operatorname{alloc}(b) = p \\;\\land\\; \\text{heap}' = p + b",
          "Because every source type lowers to `i32` at function boundaries, polymorphic collection helpers like `List.map` and `Array.reverse` compile once and work over any element type.",
        ),
        p(
          "One subtle catch with uniform `i32` slots is numeric polymorphism. An `int` is an immediate value, whereas a `float` is a pointer to an 8-byte boxed `f64` on the heap—you obviously cannot add them with the same instruction! When a polymorphic function uses numeric operators and gets called with both `int` and `float` arguments, the compiler emits specialized `int` and `float` WebAssembly variants, unboxing float pointers into `f64` registers for arithmetic or `pow_f64` and re-boxing the result.",
        ),
        code(
          "Direct lowering vs. generated module structure",
          `(module
  (type $fn_1 (func (param i32 i32) (result i32)))
  (import "env" "print_i32" (func $print_i32 (param i32 i32)))
  (import "env" "print_f64" (func $print_f64 (param f64 i32)))
  (import "env" "to_string" (func $to_string (param i32 i32) (result i32)))
  (memory (export "memory") 1)
  (table 2 funcref)
  (global $heap (mut i32) (i32.const 1024))

  ;; bump allocator + trapping Array/List/Set/Map helpers
  ;; top-level closure wrappers + specialized user funcs + pending lambdas
  ;; interned null-terminated string data segments

  (func $main (result i32)
    (i32.add (i32.const 40) (i32.const 2)))
  (export "main" (func $main)))`,
          "The emitter outputs complete, readable WebAssembly text; WABT compiles it straight to binary bytes in the browser before `WebAssembly.instantiate` runs `main`.",
          "wat",
        ),
        p(
          "Even though static typing prevents type confusion, dynamic container errors can still happen—like indexing past the end of an array, calling `List.head` on `[]`, or looking up a missing key in a map. Those runtime helpers explicitly trap instead of silently reading junk memory, while `Map.has` and `List.is_empty` give non-trapping checks.",
        ),
      ],
      {
        relatedSourceIds: ["wasm-backend"],
        docLinks: [
          {
            sourceId: "wasm-backend",
            label: "WebAssembly backend and runtime layout reference",
          },
        ],
      },
    ),
    richChapter(
      "patterns",
      "Pattern Matching and Conservative Exhaustiveness",
      [
        p(
          "Pattern matching in OJaml isn't limited to integers—you can destructure primitives, tuples, sorted structural records, lists (`[]` and `head :: tail`), fixed-length arrays, sets and maps (`{| ... |}`), and nominal variant constructors, nested arbitrarily deep. During type checking, every pattern unifies against the scrutinee type, extends the arm's environment with any newly bound variables, and forces every arm body to unify to one shared result type.",
        ),
        eq(
          "Match typing rule",
          "\\frac{\\Gamma \\vdash e_s : \\tau_s \\quad p_i \\sim \\tau_s \\Rightarrow \\Gamma_i \\quad \\Gamma_i \\vdash e_i : \\tau}{\\Gamma \\vdash \\texttt{match}\\;e_s\\;\\texttt{with}\\;p_i \\rightarrow e_i : \\tau}",
          "Every arm pattern must agree with the scrutinee's type, and all branches must agree on one result type $\\tau$.",
        ),
        code(
          "Recursive list and variant destructuring",
          `type ('ok, 'err) result = Ok of 'ok | Error of 'err

let rec sum_list xs =
  match xs with
  | [] -> 0
  | head :: tail -> head + sum_list tail

let score outcome =
  match outcome with
  | Ok values -> sum_list values
  | Error code -> 0 - code`,
          "List arms cover the empty/cons split exhaustively; variant arms test constructor tags and bind payloads under freshly instantiated type parameters.",
          "ocaml",
        ),
        p(
          "Exhaustiveness checking is deliberately conservative. Rather than building a full finite-domain decision-tree analyzer for every integer or array length, the checker accepts a match as exhaustive when it sees a wildcard or variable catch-all, a tuple or record pattern whose subpatterns are all catch-alls, complete constructor coverage for an ADT, or both `[]` and a catch-all cons arm for a list. Fixed-length array, set, and map patterns always require a catch-all arm because matching exact stored lengths or insertion orders cannot cover arbitrary collections.",
        ),
        p(
          "At codegen time, the scrutinee evaluates once into a scratch local and lowers into a nested chain of structured WebAssembly `if` expressions. Tuple, record, and array patterns check length/arity and load fixed offsets; list patterns test `pointer == 0` versus non-null cons cells; variant patterns compare the tag at `v + 0` and bind `v + 4`; set and map patterns walk linked entries in newest-first stored order and verify the whole collection was consumed.",
        ),
      ],
    ),
    richChapter(
      "tooling",
      "Monaco Tooling, Testing, and Honest Tradeoffs",
      [
        p(
          "Because the whole compiler runs in milliseconds inside TypeScript, OJaml powers its own Monaco language service directly—no separate language server or duplicate parser. Diagnostics run `parse` and `check` on the active buffer and map `OJamlError` byte spans into Monaco squiggles. Autocomplete pulls standard-library signatures from the exact same table the checker uses, and namespace-aware completion knows that typing `Map.` or `Scores.` should suggest only members of that module.",
        ),
        p(
          "Hover tooltips use a checker-first, lexical-second fallback. When the buffer parses and type-checks, hovering over any local binding, parameter, or stdlib call prints the concrete instantiated type at that exact call site—so hovering `Map.get` on a string-to-int map displays `Map.get : (string, int) map -> string -> int` rather than an abstract generic signature. If the buffer currently has a syntax or type error mid-edit, the hover provider gracefully falls back to lexical token descriptions so the editor never goes silent.",
        ),
        diagram(
          "Stage-shaped repository layout",
          `src/lexer.ts        tokens, nested comments, escapes, byte spans
src/parser.ts       recursive-descent parser -> AST with binder spans
src/ast.ts          Program, Declaration, Expr, Pattern node definitions
src/check.ts        Hindley-Milner unifier, stdlib schemes, hover tokens
src/compiler.ts     WAT emission, heap layouts, closures, specializations
src/runtime.ts      WABT binary conversion, host imports, main execution
src/monacoOJaml.ts  diagnostics, context-aware completions, hovers`,
          "Each stage in the paper maps one-to-one onto a single TypeScript file, keeping name and representation invariants easy to verify.",
        ),
        p(
          "Validation leans hardest on two halves of the contract: negative checker tests that prove bad programs (branch mismatches, non-exhaustive matches, mismatched map keys, ambiguous opens, bad module signatures) are rejected before emission, and end-to-end WASM execution tests that compile real programs, instantiate them through WABT, and assert both the return value of `main` and exact captured `println` transcripts.",
        ),
        bullets([
          "Big win: uniform `i32` ABI + static checking makes higher-order polymorphic collections and closures remarkably concise.",
          "Honest limit #1: bump allocation never frees memory, so long-running heap-heavy loops would eventually need a garbage collector.",
          "Honest limit #2: runtime traps catch invalid array/list/map accesses cleanly, but OJaml has no `try`/`with` exception recovery yet.",
          "Honest limit #3: modules handle nested namespaces and signature ascription, while multi-file imports and functors remain outside the current core.",
        ]),
      ],
      {
        relatedSourceIds: [
          "validation",
          "tradeoffs",
          "implementation-correspondence",
        ],
        docLinks: [
          {
            sourceId: "tooling",
            label: "Monaco language service and validation notes",
          },
        ],
      },
    ),
  ],
};
