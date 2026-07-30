# SSG Example

A minimal statically-generated React app. Same UI, same data source, same
Web Vitals overlay as `csr/` and `ssr/` — the difference is entirely in
*when* rendering happens.

## What "SSG" means here

`csr/` renders in the browser, per visit. `ssr/` renders on the server, per
request. This app renders **once, at build time** — the output is a plain
HTML file with no server logic left in it at all. Whatever serves it at
request time (here, `vite preview`; in production, any static host or CDN)
just hands back bytes from disk.

## Build pipeline, from scratch

`npm run build` runs three steps in sequence:

1. **`build:client` — `vite build`**
   Bundles `entry-client.jsx` and its imports into hashed, production JS/CSS
   files under `dist/`, and writes `dist/index.html` with `<script>`/`<link>`
   tags already pointed at those hashed filenames. The two placeholders from
   [index.html](index.html) — `<!--app-html-->` and
   `window.__INITIAL_DATA__ = /*--initial-data--*/null` — are left untouched;
   Vite only rewrites recognized `<script src>`/`<link href>` references, not
   arbitrary comments or inline script bodies.

2. **`build:server` — `vite build --ssr src/entry-server.jsx --outDir dist-server`**
   Compiles [src/entry-server.jsx](src/entry-server.jsx) (and `App.jsx`) into
   a plain Node-runnable module: `dist-server/entry-server.js`. This bundle
   is a build-time tool only — it never ships to the browser or runs at
   request time.

3. **`generate` — `node generate.js`** ([generate.js](generate.js))
   - Reads `dist/index.html` (already has the correct hashed asset tags from
     step 1).
   - Dynamically imports `dist-server/entry-server.js` and calls its
     `render()`: this does the `fetch()` to jsonplaceholder and
     `renderToString(<App {...data} />)` — exactly once, right now, not per
     visitor.
   - Splices the resulting markup into `<!--app-html-->` and the fetched
     data (JSON-escaped against `</script>` injection) into
     `__INITIAL_DATA__`, then **overwrites `dist/index.html`** with the
     result.
   - Deletes `dist-server/` — it was only a means to produce that one file;
     nothing in the final `dist/` folder depends on Node anymore.

After this, `dist/` is a fully self-contained static bundle: an
`index.html` with the posts already embedded, plus hashed `.js`/`.css`
assets. No fetch, no render, no server-side code — just files.

## Serving it

```bash
npm install
npm run build     # runs the three steps above
npm run preview   # http://localhost:5175 — vite preview serves dist/ as static files
```

`vite preview` (and any static host) does zero rendering work per request —
confirmed by `curl`'s timing here: ~20ms time-to-first-byte for a page that
already contains all 10 posts, vs. `ssr/`'s TTFB which has to pay for a live
`fetch()` + `renderToString()` on every single request.

## Hydration is identical to SSR

[src/entry-client.jsx](src/entry-client.jsx) is the same pattern as
`ssr/`'s: `hydrateRoot` reuses `window.__INITIAL_DATA__` (now baked into the
static file rather than generated live) to attach React to the existing
DOM, and the Web Vitals overlay mounts into its own separate root so its
absence from the generated HTML can't cause a hydration mismatch.

## CSR vs SSR vs SSG

|  | `csr/` | `ssr/` | `ssg/` (this app) |
|---|---|---|---|
| Data fetch + render happens | In the browser, every visit | On the server, every request | Once, at build time |
| Initial HTML | Empty `<div id="root">` | Fully populated | Fully populated |
| Per-request server work | None (static shell) | fetch + renderToString | None (static file) |
| Content freshness | Always current | Always current | As of last build |
| Typical TTFB | Very low (empty shell) | Higher (waits on fetch+render) | Very low (plain file) |
| FCP / LCP | Delayed until client fetch resolves | Close together, early | Close together, earliest |

The trade-off SSG makes explicit: you get SSR's fast FCP/LCP *and* CSR's
fast TTFB, but the content is only as fresh as your last build — a new post
on jsonplaceholder won't show up here until you run `npm run build` again.
