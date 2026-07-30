const USERS_URL = 'https://jsonplaceholder.typicode.com/users?_limit=5'

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// A Server Component: runs only on the server, fetches its own data inline,
// and never ships this code (or the fetch logic) to the browser bundle.
// The delay is artificial — it exaggerates the point that Content (below)
// resolves faster and streams to the browser independently, without
// waiting on Sidebar.
export async function Sidebar() {
  await delay(1800)
  const res = await fetch(USERS_URL)
  const users = await res.json()

  return (
    <aside className="sidebar">
      <h2>Contacts</h2>
      <ul>
        {users.map((user: { id: number; name: string; email: string }) => (
          <li key={user.id} className="contact">
            <span className="contact-name">{user.name}</span>
            <span className="contact-email">{user.email}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
