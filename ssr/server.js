import fs from 'node:fs/promises'
import express from 'express'

const isProduction = process.env.NODE_ENV === 'production'
const port = process.env.PORT || 5174
const base = process.env.BASE || '/'

const app = express()

let vite
if (!isProduction) {
  const { createServer } = await import('vite')
  vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    base,
  })
  app.use(vite.middlewares)
} else {
  const compression = (await import('compression')).default
  const sirv = (await import('sirv')).default
  app.use(compression())
  app.use(base, sirv('./dist/client', { extensions: [] }))
}

app.use(async (req, res) => {
  try {
    const url = req.originalUrl.replace(base, '/')

    let template
    let render
    if (!isProduction) {
      template = await fs.readFile('./index.html', 'utf-8')
      template = await vite.transformIndexHtml(url, template)
      render = (await vite.ssrLoadModule('/src/entry-server.jsx')).render
    } else {
      template = await fs.readFile('./dist/client/index.html', 'utf-8')
      render = (await import('./dist/server/entry-server.js')).render
    }

    const { html: appHtml, data } = await render()

    // JSON.stringify escapes '<' as-is; replace it so a post body containing
    // "</script>" can't break out of the inline data script tag.
    const serializedData = JSON.stringify(data).replace(/</g, '\\u003c')
    const html = template
      .replace('<!--app-html-->', appHtml)
      .replace('/*--initial-data--*/null', serializedData)

    res.status(200).set({ 'Content-Type': 'text/html' }).send(html)
  } catch (err) {
    vite?.ssrFixStacktrace(err)
    console.error(err)
    res.status(500).end(err.stack)
  }
})

app.listen(port, () => {
  console.log(`SSR server running at http://localhost:${port}`)
})
