import fs from 'node:fs/promises'

// dist/index.html was just produced by `vite build` — it already has the
// correct hashed <script>/<link> tags for the client bundle. We only need
// to splice rendered markup + data into the two placeholders that vite
// build left untouched (it doesn't transform arbitrary comments/text).
const template = await fs.readFile('./dist/index.html', 'utf-8')

const { render } = await import('./dist-server/entry-server.js')
const { html: appHtml, data } = await render()

// Escape '<' so a post body containing "</script>" can't break out of the
// inline data script tag.
const serializedData = JSON.stringify(data).replace(/</g, '\\u003c')

const finalHtml = template
  .replace('<!--app-html-->', appHtml)
  .replace('/*--initial-data--*/null', serializedData)

await fs.writeFile('./dist/index.html', finalHtml)

// dist-server only existed to produce the line above — remove it so dist/
// is a plain static bundle with no server-only code left inside it.
await fs.rm('./dist-server', { recursive: true, force: true })

console.log('Generated static dist/index.html')
