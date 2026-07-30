import './App.css'

function App({ posts, error }) {
  return (
    <main className="page">
      <h1>SSR Example</h1>
      <p className="subtitle">
        The server fetched this data and rendered the HTML below before
        sending the response — view-source to see it's already there, no
        client-side fetch required.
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
