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

export const jaggerscriptNarrative: NarrativePlan = {
  name: "JaggerScript",
  subtitle:
    "A compact class-based scripting language in TypeScript—owning the PEG grammar, typed normalization pass, stack-and-heap interpreter, and live Monaco playground.",
  abstract:
    "JaggerScript is a small, browser-runnable object-oriented scripting language built end to end in TypeScript. Rather than interpreting raw parse trees or hiding behind JavaScript object semantics, it splits execution into four explicit layers: a PEG grammar, a normalization pass that lowers syntax nodes into a compact typed token graph, a state-transforming interpreter with stack frames and a simulated object heap, and a Monaco playground with Monarch highlighting and parse/type-name diagnostics. The language stays intentionally small—classes, constructors, typed fields, functions, loops, conditionals, `break`, `return`, and dotted member paths—so every runtime mechanism (object identity, aliasing, nested field traversal, and frame unwinding) remains completely transparent.",
  sections: [
    richChapter(
      "motivation",
      "Owning the Entire Language Loop",
      [
        p(
          "JaggerScript was never meant to compete with TypeScript or Java. It exists as an inspectable language laboratory where you own every piece of the loop: a grammar that recognizes source text, a compiler pass that turns messy parse output into clean executable nodes, an interpreter with an explicit stack and heap, and a browser playground where anyone can run code without installing a toolchain.",
        ),
        flow(
          "JaggerScript at a glance",
          ["Source", "PEG parse", "Normalize IR", "Stack & heap", "Console output"],
          "Each stage owns one clear failure boundary: syntax errors stop at parsing, structural lowering happens in normalization, and state lives strictly in the interpreter.",
        ),
        p(
          "The language sits right between a toy calculator and a full production language. A file is a list of class declarations; classes hold typed fields, methods, and an optional constructor; method bodies support local declarations, reassignment, arithmetic and boolean expressions, `if`/`elif`/`else`, `while` loops, `break`, `return`, object instantiation with `new`, and dotted member paths like `node.next.value`. Leaving out generics, inheritance, closures, and async keeps the entire runtime small enough to trace by hand.",
        ),
        code(
          "A Counter program in JaggerScript",
          `class CounterDemo {
  constructor() {}

  func main() {
    Counter counter = new Counter(4);
    console.log(counter.next());
    console.log(counter.next());
  }
}

class Counter {
  number value = 0;

  constructor(number start) {
    value = start;
  }

  func next() {
    value = value + 1;
    return value;
  }
}`,
          "`CounterDemo` provides `main()`. Both calls to `counter.next()` mutate the same heap-allocated `Counter` instance, printing `5` then `6`.",
          "javascript",
        ),
        p(
          "Keeping those four stages separate makes debugging dramatically easier. If a program fails to parse, that's a grammar issue. If a parsed expression drops an operator or mis-orders arguments, that's normalization. If aliasing mutates the wrong object, that's the heap and scope walk. Nothing gets tangled into one giant `eval` function.",
        ),
      ],
      {
        relatedSourceIds: ["language-model"],
      },
    ),
    richChapter(
      "compiler",
      "PEG Grammar and the Normalization Pass",
      [
        p(
          "A tempting shortcut in a small interpreter is to walk the raw parse tree straight from the PEG parser. JaggerScript deliberately pays for an extra normalization pass instead. Raw PEG output is full of whitespace rules, optional punctuation wrappers, and grammar helper productions—letting those leak into the interpreter forces runtime code to care about syntax quirks.",
        ),
        eq(
          "Frontend normalization contract",
          "C : A_{\\mathrm{parse}} \\rightarrow P_{\\mathrm{typed}}, \\qquad \\forall n \\in P_{\\mathrm{typed}},\\; n.\\mathrm{token} \\in \\mathrm{Tokens}",
          "The compiler strips comments and grammar scaffolding so every node reaching the interpreter carries an explicit runtime token tag.",
        ),
        p(
          "At the grammar level, programs are sequences of classes and comments; arithmetic precedence is enforced syntactically by parsing additive tails over multiplicative terms; and both dotted field reads (`a.b.c`) and dotted method calls (`a.b.run()`) share the same scope-prefix rule so the runtime can reuse one scope-walk path for both.",
        ),
        code(
          "Normalized runtime token shapes",
          `Program  = { token: Program, classes: Class[] }
Class    = {
  token: Class;
  name: string;
  globalVars: Definition[];
  functions: Func[];
  construct?: Constructor;
}
Func     = {
  token: Func;
  parent: string;
  name: string;
  args?: ArgsDefine;
  within: Token[];
}
Variable = {
  token: Variable;
  scope?: ScopeSpec;
  variableName: string;
  type: ValueType;
  typeStr: string;
}`,
          "Normalization turns parser productions into a small discriminated token graph: arguments become uniform arrays, primitives become typed `Value` nodes, and comments disappear.",
          "typescript",
        ),
      ],
      {
        relatedSourceIds: ["grammar", "program-representation"],
        docLinks: [
          {
            sourceId: "grammar",
            label: "Full PEG grammar and token representation reference",
          },
        ],
      },
    ),
    richChapter(
      "runtime",
      "Stack Frames, Heap Instances, and Object Identity",
      [
        p(
          "Instead of pretending JavaScript objects and variables are the language runtime, JaggerScript models machine state explicitly. Every step of execution operates on a six-part interpreter state $S = (H,\\; K,\\; sp,\\; i_{\\mathrm{current}},\\; C,\\; F)$: a heap map $H$, a stack of call frames $K$, a stack pointer $sp$, the currently running instance $i_{\\mathrm{current}}$, a class table $C$, and a function table $F$.",
        ),
        eq(
          "Interpreter state and object identity",
          "S = (H,\\; K,\\; sp,\\; i_{\\mathrm{current}},\\; C,\\; F), \\qquad x \\equiv y \\iff \\operatorname{ptr}(x) = \\operatorname{ptr}(y)",
          "Two variables refer to the exact same object when their heap pointers match—making aliasing and linked structures genuine runtime behavior.",
        ),
        diagram(
          "Interpreter state topology",
          `Program
  ├── Class table C ───────── Function table F
  │
  ├── Running instance i ──── Stack frame K[sp]
  │     └── globalScope:        └── locals:
  │         fieldName -> ptr        varName -> Value
  │               │
  │               v
  └──────────► Heap H: ptr -> Value (primitives & Instance records)`,
          "Locals live directly in the active call frame, while object instances and their fields live behind heap pointers.",
        ),
        flow(
          "Scoped field lookup (doll.inner.value)",
          [
            "Resolve doll",
            "Assert Instance",
            "Follow inner ptr",
            "Assert Instance",
            "Read value ptr",
          ],
          "Dotted access like `doll.inner.value` traverses one object boundary at a time, asserting at every intermediate hop that the value is actually a heap `Instance`.",
        ),
        eq(
          "Multi-hop member lookup",
          "v(a.b.c) = H\\!\\left[\\operatorname{scope}\\!\\bigl(H[\\operatorname{scope}(a).b]\\bigr).c\\right]",
          "Each dot resolves a field name in the current instance's `globalScope` to a heap pointer and dereferences it in $H$.",
        ),
        p(
          "Instantiating an object with `new Class(args)` follows a strict seven-step sequence: allocate a fresh heap pointer $p$, write a new `Instance` value at $H[p]$, temporarily switch $i_{\\mathrm{current}}$ to that instance, run all class-level field declarations into its `globalScope`, execute the constructor body with arguments bound in a fresh stack frame, restore the previous $i_{\\mathrm{current}}$, and return the pointer $p$. Because field initialization and constructor execution share the exact same mechanism as ordinary statements, nested object graphs like `DoublyLinkedList` and `NestingDollClasses` work naturally.",
        ),
      ],
      {
        relatedSourceIds: ["allocation"],
      },
    ),
    richChapter(
      "evaluation",
      "Evaluation Semantics, Control Signals, and Runtime Guards",
      [
        p(
          "Evaluation is strict, eager, and state-transforming. Statements transition state directly, while expressions evaluate to a value plus a possibly updated state (since calling a method or allocating with `new` can mutate the heap). Arithmetic tails fold strictly left-to-right after grammar precedence has grouped multiplicative terms, and function calls evaluate all argument expressions before pushing the new call frame.",
        ),
        eq(
          "Statement, expression, and call transitions",
          "\\langle s, S \\rangle \\Downarrow S', \\qquad \\langle e, S \\rangle \\Downarrow (v, S'), \\qquad K' = K[sp + 1][\\mathrm{param}_i \\mapsto \\operatorname{eval}(\\mathrm{arg}_i)]",
          "Every call isolates its locals in frame $sp + 1$ while continuing to share heap-backed instances with its caller.",
        ),
        diagram(
          "Method call lifecycle",
          `FuncCall
  -> resolve receiver instance from optional scope prefix
  -> look up method body in class table C
  -> evaluate arguments eagerly
  -> push frame K[sp + 1], bind parameters, switch i_current
  -> step statements until return / break / end of body
  -> pop frame and restore prior i_current`,
          "Constructors reuse this same call frame mechanism while temporarily binding $i_{\\mathrm{current}}$ to the newly allocated heap instance.",
        ),
        p(
          "Control flow uses explicit signals rather than muddling ordinary values: `break` raises a loop-exit control signal caught by the nearest enclosing `while` loop, and `return` unwinds the active method frame with its return value.",
        ),
        p(
          "Because JaggerScript performs only lightweight static type-name checking in the editor (not a full Hindley-Milner static type checker), the interpreter enforces strict runtime guards right at the point of use instead of silently returning `undefined`:",
        ),
        eq(
          "Runtime field type guard",
          "\\operatorname{typeStr}(\\mathrm{old}) \\ne \\operatorname{typeStr}(\\mathrm{new}) \\implies \\mathrm{error}",
          "Mutating a field checks that the incoming value matches the field's declared or previously stored `typeStr` before updating the heap slot.",
        ),
        bullets([
          "Reading or writing an unbound variable or missing field throws immediately.",
          "Dotted traversal through a primitive (like `n.value` where `n` is a `number`) triggers an instance assertion error.",
          "Type-mismatched field reassignments are rejected before corrupting heap state.",
          "`console.log` calls are intercepted by the runtime wrapper so browser runs capture clean stdout transcripts and restore native hooks afterward.",
        ]),
      ],
      {
        relatedSourceIds: ["expression-semantics", "runtime-errors"],
        docLinks: [
          {
            sourceId: "evaluation",
            label: "Evaluation rules and runtime error reference",
          },
        ],
      },
    ),
    richChapter(
      "playground",
      "Browser Playground, Highlighting, and Diagnostics",
      [
        p(
          "A language experiment is ten times easier to understand when you can break it live in a browser. The JaggerScript playground embeds Monaco with a custom Monarch tokenizer that highlights keywords, type annotations, class names, method names, console calls, numbers, strings, comments, and operators distinctly.",
        ),
        p(
          "Editing runs a live diagnostics pass over the buffer. Parse errors convert directly into Monaco markers with exact line and column spans $(\\mathrm{line}_s, \\mathrm{col}_s, \\mathrm{line}_e, \\mathrm{col}_e, \\mathrm{message}, \\mathrm{severity})$, and a lightweight semantic scan checks declared variable and parameter types against primitive types and classes declared in the file. You can Check without executing, Run to capture console output, or Reset back to any fixture in the example rail.",
        ),
        bullets([
          "Example fixtures double as raw-imported repository tests: `FizzBuzz`, `CubeRoot`, `DoublyLinkedList`, `DoubleBreak`, `OnlyTheEvens`, `NestingDollClasses`, `AllocateAnInstance`, `GetTheReference`, and `Random`.",
          "Each fixture exercises a specific runtime invariant—like nested `break` unwinding, pointer aliasing across frames, or multi-hop dotted dereferencing.",
          "Zero backend dependency: parsing, normalization, and interpretation all run synchronously inside the browser tab.",
        ]),
      ],
      {
        relatedSourceIds: ["diagnostics"],
      },
    ),
    richChapter(
      "tradeoffs",
      "Tradeoffs and What It Teaches",
      [
        p(
          "The clearest tradeoff in JaggerScript is choosing runtime type guards over a full static type checker. Catching unknown type names and parse errors at edit time is fast and keeps the codebase focused on parser, IR, stack-frame, and heap mechanics, whereas proving every expression type statically is a whole different project—in fact, that exact next step is what motivated OJaml.",
        ),
        p(
          "Heap management is similarly minimal: allocated instances stay in $H$ for the duration of a script run without garbage collection, and the normalization pass focuses on clean runtime shape rather than optimization passes. Within that scope, the payoff is total clarity—every printed number, mutated field, and runtime error traces cleanly back to a handful of readable TypeScript modules.",
        ),
      ],
      {
        relatedSourceIds: ["results"],
        docLinks: [
          {
            sourceId: "tradeoffs",
            label: "Full design properties and tradeoffs notes",
          },
        ],
      },
    ),
  ],
};
