'use client'

import { ColorPicker } from '@rayscale/frontier'
import { type ReactElement, type ReactNode, useRef, useState } from 'react'

/** How long a color has to stay still before the editor takes it. */
const settle = 150

/**
 * A color picker that is cheap to drag. Every step only redraws the picker and calls `onPreview`,
 * which paints without React; `onCommit` waits for the color to stay still.
 */
export function LiveColorPicker({
  value,
  onPreview,
  onCommit,
  children,
}: {
  value: string
  onPreview: (color: string) => void
  onCommit: (color: string) => void
  children: ReactNode
}): ReactElement {
  const [draft, setDraft] = useState<string>()
  // Not cleared on unmount: a popover closed mid-wait still keeps the color.
  const waiting = useRef<ReturnType<typeof setTimeout>>(undefined)

  return (
    <ColorPicker.Root
      value={draft ?? value}
      onValueChange={(color) => {
        setDraft(color)
        onPreview(color)
        clearTimeout(waiting.current)
        waiting.current = setTimeout(() => {
          setDraft(undefined)
          onCommit(color)
        }, settle)
      }}
    >
      {children}
    </ColorPicker.Root>
  )
}
