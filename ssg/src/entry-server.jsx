import { renderToString } from 'react-dom/server'
import App from './App.jsx'

const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=10'

// Called exactly once, at build time, by generate.js — never per request.
export async function render() {
  let data
  try {
    const res = await fetch(API_URL)
    data = { posts: await res.json() }
  } catch (err) {
    data = { error: err.message }
  }

  const html = renderToString(<App {...data} />)
  return { html, data }
}
