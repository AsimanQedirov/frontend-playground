'use client'

import { useState } from 'react'

// The only interactive piece of the dashboard. Everything else (Sidebar,
// Content, the fetch calls) is server-only and ships zero JS to the
// browser — this file is the one exception, and it's the only code the
// client bundle needs to include for the message list to work.
export function LikeButton({ messageId }: { messageId: number }) {
  const [liked, setLiked] = useState(false)

  return (
    <button
      className={`like-button${liked ? ' liked' : ''}`}
      onClick={() => setLiked((v) => !v)}
    >
      {liked ? '♥ Liked' : '♡ Like'}
    </button>
  )
}
