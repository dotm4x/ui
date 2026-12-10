import { EmojiPicker, LocaleProvider } from '@dotm4x/ui'
import { useState } from 'react'

export default function Demo() {
  const [emoji, setEmoji] = useState<string | null>(null)

  return (
    <LocaleProvider locale="es">
      <EmojiPicker
        columns={7}
        defaultSkinTone="medium"
        placeholder="Reaccionar"
        recentEmojis={['👋', '🎉', '👍']}
        value={emoji}
        onValueChange={setEmoji}
      />
    </LocaleProvider>
  )
}
