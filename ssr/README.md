# SSR Example

A minimal server-side-rendered React app, built with Vite's SSR mode and a
small Express server. Companion to the `csr/` example — same UI, same data
source, same Web Vitals overlay, so the two can be compared directly.

## What "SSR" means here

The server renders the initial HTML for every request, with the data already
baked in. The browser can paint real content (title, text, all 10 posts)
before any JavaScript runs. JS then "hydrates" that existing HTML to make it
interactive, instead of building the page from scratch like `csr/` does.

## Request lifecycle, from scratch

A fresh `GET http://localhost:5174/`, dev mode, step by step:

1. **Express receives the request** ([server.js](server.js)). Vite's dev
   middleware (`vite.middlewares`) gets first look — it handles asset/module
   requests — but `/` falls through to our catch-all handler.
2. **Read the HTML template** — `index.html` is read from disk as a plain
   string. It contains two placeholders:
   `<div id="root"><!--app-html--></div>` and
   `window.__INITIAL_DATA__ = /*--initial-data--*/null`.
3. **`vite.transformIndexHtml()`** injects Vite's dev-time HMR client script
   into the template. (Dev only — a production build skips this, since
   `dist/client/index.html` is already final.)
4. **`vite.ssrLoadModule('/src/entry-server.jsx')`** — Vite transpiles
   `entry-server.jsx` and everything it imports (`App.jsx`, its CSS) on the
   fly into something Node can `import()`, no separate build step needed in
   dev.
5. **`render()` runs** ([src/entry-server.jsx](src/entry-server.jsx)):
   - `fetch(API_URL)` calls jsonplaceholder **from the server** — this
     network round-trip is invisible to the browser; it's not part of the
     page's own loading waterfall.
   - `renderToString(<App {...data} />)` walks the component tree and
     produces a plain HTML string — no browser, no DOM, just markup, run
     synchronously in Node.
6. **Splice the results into the template** (back in `server.js`):
   - The rendered markup replaces `<!--app-html-->` inside `<div id="root">`.
   - The fetched data is `JSON.stringify`'d (escaping `<` so a post body
     containing `</script>` can't break out of the inline `<script>` tag —
     an XSS guard) and replaces the `null` in `window.__INITIAL_DATA__`.
7. **Response sent** — a complete, already-populated HTML document, as one
   string, with `Content-Type: text/html`.
8. **Browser paints immediately.** The heading, subtitle, and all 10 post
   cards are visible before any JavaScript has executed. This is the whole
   point of SSR: first paint doesn't wait on JS to load, run, and fetch.
9. **Browser loads `/src/entry-client.jsx`** (plus its imports — `App.jsx`,
   `VitalsOverlay.jsx`, React, ReactDOM — all served through Vite's dev
   middleware).
10. **Hydration** ([src/entry-client.jsx](src/entry-client.jsx)):
    - `hydrateRoot(#root, <App {...window.__INITIAL_DATA__} />)` — React
      walks the *existing* server-rendered DOM and attaches event
      listeners/internal state to it, reusing the data the server already
      embedded. No re-fetch, no flash of different content — React just
      confirms the markup it would produce matches what's already on screen.
    - `createRoot(#vitals-overlay-root).render(<VitalsOverlay />)` mounts the
      metrics panel as a **separate** React root. It's kept out of the
      hydrated tree on purpose: the server never renders it, so including it
      inside `hydrateRoot` would cause a server/client markup mismatch.
11. From here it's a normal interactive React app.

## Files

| File | Role |
|---|---|
| [server.js](server.js) | Express server. Owns the request → render → respond cycle above. |
| [src/entry-server.jsx](src/entry-server.jsx) | Runs **only on the server**. Fetches data, calls `renderToString`. |
| [src/entry-client.jsx](src/entry-client.jsx) | Runs **only in the browser**. Hydrates the App, mounts the vitals overlay. |
| [src/App.jsx](src/App.jsx) | Shared UI component — pure, takes `posts`/`error` as props, no fetching of its own. |
| [src/VitalsOverlay.jsx](src/VitalsOverlay.jsx) | Client-only Web Vitals panel (TTFB/FCP/LCP/INP/CLS), same as in `csr/`. |
| [index.html](index.html) | Template with the two placeholders described in step 2. |

## Running it

```bash
npm install
npm run dev   # http://localhost:5174
```

The server-side `fetch()` in step 5 needs `NODE_EXTRA_CA_CERTS` set to trust
this network's corporate TLS-inspection root CA — already wired into the
`dev`/`start` scripts in `package.json`. That env var is machine-specific and
won't be needed on a network without TLS interception.

## SSR vs CSR

|  | `csr/` | `ssr/` (this app) |
|---|---|---|
| Initial HTML | Empty `<div id="root">` | Fully populated with post content |
| Data fetch | In the browser, after JS loads | On the server, before responding |
| First paint | Waits for JS + fetch | Immediate — content is already there |
| `view-source:` | Shows nothing but the shell | Shows the actual rendered posts |

Open both with the Web Vitals overlay running to compare FCP/LCP directly.
