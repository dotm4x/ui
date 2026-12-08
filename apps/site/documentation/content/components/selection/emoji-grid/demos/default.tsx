import { EmojiGrid } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [recent, setRecent] = useState<readonly string[]>([])

  return (
    <EmojiGrid
      recentEmojis={recent}
      onEmojiSelect={({ emoji }) => {
        setRecent((current) => [emoji, ...current.filter((item) => item !== emoji)])
      }}
    />
  )
}
