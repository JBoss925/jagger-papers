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

export const tsxlightNarrative: NarrativePlan = {
  name: "TSXLight Renderer",
  subtitle:
    "What happens when you keep React-style TSX authoring syntax, throw out client-side component state, and let the server own every user's component tree, page lifecycle, and callbacks over sockets.",
  abstract:
    "TSXLight Renderer is a server-owned UI rendering experiment for web and Electron shells. Instead of shipping a client framework that hydrates components and keeps event closures in browser memory, TSXLight supplies a custom JSX factory that renders component trees server-side inside JSDOM, registers every event prop in a per-user, per-page callback table, and delivers plain HTML plus a thin socket bridge to the client. Each connected user receives an isolated renderer instance $R_u = (D_u, C_u, P_u, K_u)$ managed by `UserManager` and `PageManager`, keeping DOM shells, component instances, viewport dimensions, and active callbacks strictly disjoint across sessions. Clicks and input events travel back over Socket.io as addressed identities, mutate server state in one ordered transaction, regenerate the page's callback table to eliminate stale-DOM handlers, and push the fresh shell—demonstrated in the Juice Messenger application.",
  sections: [
    richChapter(
      "motivation",
      "Inverting React: Server-Owned Component Trees",
      [
        p(
          "In standard React, the browser owns the component tree: component instances live in client memory, hooks update client state, and `onClick` props are ordinary JavaScript closures sitting right next to the DOM node. TSXLight asks a deliberately inverted question: what if you kept TSX authoring syntax, yet moved component instances, mutable state, page navigation, and event handlers completely onto the server?",
        ),
        flow(
          "TSXLight Renderer at a glance",
          [
            "Thin client shell",
            "Socket event",
            "Resolve user/page",
            "Run server callback",
            "Rerender & deliver",
          ],
          "The browser or Electron window behaves like a lightweight terminal: it displays generated markup and reports user events back to the server.",
        ),
        p(
          "Flipping ownership like that immediately turns three problems that client React hides into the core architecture of the framework: how to keep separate users from colliding on server state, how to serialize event callbacks across a network boundary without shipping closures, and how to guarantee that a click from an old render can never trigger a handler on the wrong page.",
        ),
      ],
    ),
    richChapter(
      "component-model",
      "Custom JSX Factory and Server-Side Tree Rendering",
      [
        p(
          "TSXLight separates TSX syntax from React's runtime completely. Its custom JSX factory creates plain element records for intrinsic HTML tags and component records for server-resident classes. A component object lives on the server, owns mutable state, implements `render()`, and can opt into `saveState()`, `loadState()`, and `afterRender()` lifecycle hooks.",
        ),
        code(
          "Server component contract and TSX usage",
          `type Component = {
  props: Record<string, unknown>;
  state?: Record<string, unknown>;
  render(): TsxNode;
  saveState?(): unknown;
  loadState?(state: unknown): void;
  afterRender?(): void;
};

// Inside render():
<button onClick={this.increment}>{this.state.count}</button>`,
          "Authoring looks familiar, yet the button's `onClick` function never leaves Node—rendering registers it server-side and emits only a callback identity into the HTML shell.",
          "typescript",
        ),
        p(
          "To produce a view, the renderer walks the tree recursively inside a JSDOM shell: `null` and `false` disappear, primitives are HTML-escaped, arrays concatenate their children, style objects flatten into CSS strings, and any event-style prop is diverted into `CallbackManager` instead of being written as raw inline logic.",
        ),
        code(
          "Recursive server render walk",
          `render(node):
  if node is null/false:   return ""
  if node is string/num:   return escapeHtml(node)
  if node is array:        return node.map(render).join("")
  if node is component:
    instance = resolveOrCreateComponentInstance(node)
    return render(instance.render())
  if node is intrinsic tag:
    elId  = allocateElementId()
    attrs = serializeNonEventProps(node.props)   // incl. style object -> CSS
    hooks = registerEventProps(elId, node.props) // stored in CallbackManager
    return "<tag " + attrs + hooks + ">" + render(node.children) + "</tag>"`,
          "With deterministic element-ID allocation and a freshly cleared callback table, identical component trees always produce identical HTML shells.",
          "text",
        ),
        eq(
          "Render function and determinism",
          "H = \\operatorname{render}(T, K), \\qquad T_1 = T_2 \\land K_0 = \\varnothing \\implies \\operatorname{render}(T_1) = \\operatorname{render}(T_2)",
          "Clearing the active page's callback registry before each render ensures deterministic IDs and leaves zero stale callbacks behind.",
        ),
      ],
      {
        relatedSourceIds: ["jsx-rendering", "render-algorithm"],
        docLinks: [
          {
            sourceId: "jsx-rendering",
            label: "JSX rendering and render algorithm reference",
          },
        ],
      },
    ),
    richChapter(
      "renderer-instances",
      "Per-User Renderer Isolation and Page Lifecycle",
      [
        p(
          "The second you put component trees on a server, a single global tree breaks—two connected users would stomp on each other's pages, clicks, and viewport sizes. TSXLight solves this with strict per-user renderer instances. `UserManager` maps each authenticated user to a dedicated renderer ID, and `PageManager` tracks each renderer's active page and per-page component instances separately.",
        ),
        eq(
          "Per-user renderer isolation and page state",
          "R_u = (D_u, C_u, P_u, K_u), \\qquad u_1 \\ne u_2 \\implies R_{u_1} \\cap R_{u_2} = \\varnothing, \\qquad \\mathrm{State} = \\{(rendererId, pageId) \\mapsto instance\\}",
          "Each user gets their own DOM shell $D_u$, component tree $C_u$, active page $P_u$, and callback table $K_u$—nothing leaks across sessions.",
        ),
        code(
          "Ordered page transition lifecycle",
          `1. Recursively save outgoing page component state (saveState)
2. Run outgoing page unload hook
3. Update active page pointer for this rendererId
4. Restore saved per-renderer page instance (or instantiate fresh from base page)
5. Render incoming page tree into the user's shell (fresh callback table)
6. Run incoming page load and afterRender hooks`,
          "Moving from an inbox screen to settings and back preserves renderer-local state explicitly without implicit client-side router magic.",
          "text",
        ),
        bullets([
          "`UserManager` controls session-to-renderer mapping and can enforce limits on duplicate concurrent connections per user.",
          "`ScreenSizeManager` tracks viewport dimensions per user so responsive server components never let one client resize another user's layout.",
          "Page definitions act as shared blueprints while live instances belong strictly to one `(rendererId, pageId)` pair.",
        ]),
      ],
      {
        relatedSourceIds: ["page-state", "state-model", "security-isolation"],
        docLinks: [
          {
            sourceId: "page-state",
            label: "PageManager and state persistence reference",
          },
        ],
      },
    ),
    richChapter(
      "identity",
      "Callback Addressing and the Socket Event Protocol",
      [
        p(
          "Because the browser cannot close over server functions, every interactive element carries a four-part callback address instead: `(userId, pageId, elementId, eventName)`. On the server, `CallbackManager` maps that key to the exact executable function and its recorded `this`-binding.",
        ),
        eq(
          "Callback table and active-page guard",
          "K_u : (pageId, elementId, eventName) \\mapsto (\\mathrm{this}, f), \\qquad \\mathrm{msg}.pageId \\ne \\operatorname{activePage}(rendererId) \\implies \\operatorname{reject}(\\mathrm{msg})",
          "Callback IDs are scoped to one user and one active page—never global capabilities—so stale or cross-page events fail validation immediately.",
        ),
        code(
          "Client-to-server socket event payload",
          `{
  "type": "callback",
  "rendererId": "renderer-7",
  "pageId": "inbox",
  "callbackId": "cb-42",
  "eventName": "click",
  "payload": {
    "value": "Send",
    "clientX": 144,
    "clientY": 220
  }
}`,
          "The thin client bridge forwards only event metadata and callback identity; business logic and receiver bindings stay strictly on the server.",
          "json",
        ),
        diagram(
          "End-to-end callback dispatch (e.g., clicking a counter at 4 -> 5)",
          `Client click on button showing "4"
  -> thin bridge emits socket message(rendererId, pageId, callbackId, "click")
  -> server validates rendererId -> user session
  -> server validates pageId == activePage(rendererId)
  -> CallbackManager resolves (this, increment)
  -> increment() mutates count: 4 -> 5 on the server component
  -> clear page callback table & rerender tree -> fresh HTML showing "5"
  -> push updated shell back over socket`,
          "Regenerating the active page's callback table on every render is blunt, yet it guarantees a simple safety rule: only elements currently on screen can be invoked.",
        ),
      ],
      {
        relatedSourceIds: ["communication", "socket-protocol"],
        docLinks: [
          {
            sourceId: "socket-protocol",
            label: "Socket event protocol and CallbackManager reference",
          },
        ],
      },
    ),
    richChapter(
      "rerender-consistency",
      "Transactional Rerender Consistency",
      [
        p(
          "Client-side React reconciles state changes by diffing virtual DOM fibers locally in the browser. TSXLight replaces fiber diffing with an ordered server transaction per user renderer: handle one validated callback, mutate that renderer's component state, rebuild the active page's callback registry and HTML shell, and deliver the result.",
        ),
        eq(
          "Per-renderer state transaction",
          "R_u^{t+1} = \\operatorname{deliver}\\!\\Bigl(\\operatorname{render}\\!\\bigl(\\operatorname{mutate}(R_u^t,\\; \\mathrm{callback})\\bigr)\\Bigr)",
          "Each incoming event advances one renderer through mutation, fresh rendering, and shell delivery in strict sequence.",
        ),
        p(
          "The Juice Messenger sample app built on top of TSXLight exercises this entire cycle end to end—combining Express, Socket.io, Firebase Admin, Material-styled templates, Electron/web shells, and callback-triggered rerenders across multiple views.",
        ),
        bullets([
          "A callback transaction can only mutate the single renderer that owns it.",
          "Callback tables are rebuilt atomically with each render so deleted buttons cannot fire late.",
          "Viewport updates flow into the same per-renderer state and take effect on the next render.",
        ]),
      ],
    ),
    richChapter(
      "fit",
      "Where This Architecture Fits—and Where It Breaks",
      [
        p(
          "TSXLight is not trying to dethrone client-side React, and being honest about where server-owned UI wins versus where it hurts is the whole point of the experiment.",
        ),
        bullets([
          "Strong fit: controlled Electron shells, internal admin panels, developer dashboards, teaching demos, and trusted server tools where keeping state, secrets, and authority in Node eliminates an entire API + client-cache layer.",
          "Poor fit: latency-sensitive drawing tools, offline-first apps, public high-concurrency web apps, or rich drag-and-hover UIs—every meaningful interaction pays a socket round-trip and holds live per-user component memory on the server.",
          "Full-shell rerendering makes consistency and debugging dead simple, at the cost of coarser DOM updates than fine-grained client reconciliation.",
        ]),
        p(
          "As a systems exercise, TSXLight proves that TSX authoring ergonomics are completely separable from React's browser runtime—and lays bare the exact isolation, addressing, and consistency contracts that server-driven UI frameworks have to uphold once the client becomes a thin event bridge.",
        ),
      ],
      {
        relatedSourceIds: ["results"],
        docLinks: [
          {
            sourceId: "fit",
            label: "Full architectural fit and design properties notes",
          },
        ],
      },
    ),
  ],
};
