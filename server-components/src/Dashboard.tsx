import { Suspense } from 'react'
import { Sidebar } from './Sidebar.tsx'
import { Content } from './Content.tsx'
import { VitalsOverlay } from './VitalsOverlay.tsx'
import './Dashboard.css'

function SidebarSkeleton() {
  return <aside className="sidebar skeleton">Loading contacts…</aside>
}

function ContentSkeleton() {
  return <main className="content skeleton">Loading messages…</main>
}

// Each <Suspense> boundary wraps one independently-fetching Server
// Component. React streams each one to the browser the moment it
// resolves — Content (400ms) doesn't wait on Sidebar (1800ms) just
// because it's declared first. Compare this to ssr/'s renderToString,
// which is synchronous: the whole page blocks on the slowest fetch
// before a single byte is sent.
export function Dashboard() {
  return (
    <div className="dashboard">
      <Suspense fallback={<SidebarSkeleton />}>
        <Sidebar />
      </Suspense>
      <Suspense fallback={<ContentSkeleton />}>
        <Content />
      </Suspense>
      <VitalsOverlay />
    </div>
  )
}
