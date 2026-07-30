import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=10'

function App() {
  const [posts, setPosts] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then(setPosts)
      .catch((err) => setError(err.message))
  }, [])

  return (
    <main className="page">
      <h1>CSR Example</h1>
      <p className="subtitle">
        This page starts empty. React mounts, fetches data client-side, then
        renders the list below — watch the network waterfall in DevTools.
      </p>

      {error && <p className="error">Failed to load: {error}</p>}
      {!posts && !error && <p className="loading">Loading posts…</p>}

      {posts && (
        <ul className="posts">
          {posts.map((post) => (
            <li key={post.id} className="post">
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
