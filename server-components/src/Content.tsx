import { LikeButton } from './LikeButton.tsx'

const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/comments?_limit=8'

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Another independent Server Component with its own fetch. It knows
// nothing about Sidebar — no prop drilling, no shared loader — and
// because it resolves faster (400ms vs Sidebar's 1800ms), React streams
// it to the browser first, while Sidebar's <Suspense> boundary is still
// showing its fallback.
export async function Content() {
  await delay(400)
  const res = await fetch(COMMENTS_URL)
  const messages = await res.json()

  return (
    <main className="content">
      <h2>Messages</h2>
      <ul>
        {messages.map(
          (message: { id: number; name: string; body: string }) => (
            <li key={message.id} className="message">
              <p className="message-name">{message.name}</p>
              <p className="message-body">{message.body}</p>
              <LikeButton messageId={message.id} />
            </li>
          ),
        )}
      </ul>
    </main>
  )
}
