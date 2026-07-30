# Server Components Example

A dashboard with two independent panes — `Sidebar` and `Content` — each a
React Server Component fetching its own data, plus one interactive
`LikeButton` Client Component. Built with `@vitejs/plugin-rsc`, Vite's
official (experimental) RSC integration — no Next.js.

## Two kinds of component

Every file in `csr/`/`ssr/`/`ssg/` behaves the same way: it ships to the
browser and re-runs there during hydration. RSC introduces a second kind:

- **Server Component** (the default — no directive). [Sidebar.tsx](src/Sidebar.tsx)
  and [Content.tsx](src/Content.tsx) are both this. They run **only** on the
  server, can be `async` and `await fetch(...)` directly inline, and their
  code — imports, fetch logic, everything — never reaches the client bundle.
  They can't use `useState`/`useEffect`/browser APIs; there's no browser for
  them to run in.
- **Client Component** — a file starting with `"use client"`.
  [LikeButton.tsx](src/LikeButton.tsx) and [VitalsOverlay.tsx](src/VitalsOverlay.tsx)
  are the only two files that behave like everything in the other three
  examples: they ship JS and hydrate.

**Composition rule**: a Server Component can render a Client Component
(passing serializable props — see `<LikeButton messageId={message.id} />`
inside `Content.tsx`). A Client Component can't import a Server Component
back.

## The actual point: independent, streaming data fetching

[Dashboard.tsx](src/Dashboard.tsx) wraps each panel in its own `<Suspense>`:

```tsx
<Suspense fallback={<SidebarSkeleton />}>
  <Sidebar />
</Suspense>
<Suspense fallback={<ContentSkeleton />}>
  <Content />
</Suspense>
```

`Sidebar` fetches `jsonplaceholder/users` behind an artificial 1800ms delay.
`Content` fetches `jsonplaceholder/comments` behind a 400ms delay. Neither
component knows the other exists — no shared loader, no prop drilling, no
waterfall.

Because each is wrapped in its own `Suspense` boundary, React streams each
one to the browser **the moment it individually resolves**. Measured with a
live `curl`, in one HTTP response:

```
[1458 ms] Loading contacts, Loading messages   ← both fallbacks sent immediately
[1458–1768 ms] message-name × 8                ← Content streams in (~400ms fetch)
[2282 ms] contact-name                         ← Sidebar streams in later (~1800ms fetch)
```

`Content` fully renders and streams to the browser roughly 500ms before
`Sidebar` does — **in the same response**. Compare this to
[ssr/entry-server.jsx](../ssr/src/entry-server.jsx): `renderToString` is
synchronous — the whole page blocks on the *slowest* fetch before a single
byte is sent. RSC + `Suspense` is what makes per-component streaming
possible; plain SSR fundamentally can't do this.

## The three environments

`@vitejs/plugin-rsc` builds three separate module graphs (declared in
[vite.config.ts](vite.config.ts)), each with a different entry file under
`src/framework/`:

| Environment | Entry | Responsibility |
|---|---|---|
| `rsc` | [entry.rsc.tsx](src/framework/entry.rsc.tsx) | Runs Server Components, serializes the tree to the RSC/"Flight" wire format. Handles the HTTP request. |
| `ssr` | [entry.ssr.tsx](src/framework/entry.ssr.tsx) | Deserializes that Flight stream, then does traditional `renderToString`-style HTML rendering for the initial response. |
| `client` | [entry.browser.tsx](src/framework/entry.browser.tsx) | Hydrates the HTML **and** deserializes the same Flight stream client-side, so it knows exactly which DOM nodes are Client Component boundaries. |

This is the machinery mentioned in the earlier explanation as "the part
Next.js hides from you" — three coordinated module graphs and two
serialization formats (Flight for the component tree, HTML for the initial
paint), versus `ssr/`'s one `renderToString()` call.

Notably: hydration here targets the whole `document`
(`hydrateRoot(document, ...)` in `entry.browser.tsx`), not a `#root` div —
so `VitalsOverlay` is just rendered inline in the tree like any other
component, no separate React root needed the way `ssr/`/`ssg/` required one
to avoid a hydration mismatch.

## Running it

```bash
npm install
npm run dev   # http://localhost:5176
```

The server-side `fetch()` calls in `Sidebar`/`Content` need
`NODE_EXTRA_CA_CERTS` set to trust this network's corporate TLS-inspection
root CA (same as `ssr/` — see that README for why) — already wired into the
`dev`/`preview` scripts in `package.json`. Machine-specific; not needed on a
network without TLS interception.

## Where this sits relative to CSR/SSR/SSG

RSC is a different axis from the other three chapters — it's not about
*when* rendering happens, it's about *whether a component's code ships to
the browser at all*. It composes with any of the timing strategies:

- This demo fetches on every request (SSR-like timing) — but purely because
  `Sidebar`/`Content` call `fetch()` with no cache directive.
- The same components could be rendered once at build time (SSG-like) if
  the framework cached the fetch — that's exactly what Next.js App Router's
  default `fetch()` caching does.

So the mental model: `csr/`/`ssr/`/`ssg/` answer *when*; this folder answers
*does this code ship to the browser*; a real framework (Next.js App Router)
gives you both axes, per component and per route, at once.
