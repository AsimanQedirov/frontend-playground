import './App.css'

function App({ posts, error }) {
  return (
    <main className="page">
      <h1>SSG Example</h1>
      <p className="subtitle">
        This HTML was generated once, at build time — fetched, rendered, and
        written to disk before any request ever arrived. The server serving
        this page right now does zero rendering work; it's just handing back
        a static file.
      </p>

      {error && <p className="error">Failed to load: {error}</p>}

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
