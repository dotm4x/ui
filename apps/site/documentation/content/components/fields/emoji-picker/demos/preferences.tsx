import { EmojiPicker } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [emoji, setEmoji] = useState<string | null>(null)

  return (
    <EmojiPicker
      columns={7}
      defaultSkinTone="medium"
      locale="es"
      placeholder="Reaccionar"
      recentEmojis={['👋', '🎉', '👍']}
      value={emoji}
      onValueChange={setEmoji}
    />
  )
}
