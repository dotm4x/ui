import { EmojiPicker } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [emoji, setEmoji] = useState<string | null>(null)

  return <EmojiPicker value={emoji} onValueChange={setEmoji} />
}
