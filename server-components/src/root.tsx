import './index.css' // css import is automatically injected in exported server components
import { Dashboard } from './Dashboard.tsx'

export function Root(_props: { url: URL }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>RSC Dashboard Example</title>
      </head>
      <body>
        <Dashboard />
      </body>
    </html>
  )
}
