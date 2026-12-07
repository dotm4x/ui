import { EmojiPicker as Frimousse } from 'frimousse'
import { type ReactElement, useState } from 'react'

import { Button } from '../button/button.js'
import { Popover } from '../popover/popover.js'

import type { TEmojiGridLabels, TEmojiSkinTone } from './types.js'

interface TSkinToneProps {
  labels: TEmojiGridLabels
  onChange: (skinTone: TEmojiSkinTone) => void
  value: TEmojiSkinTone
}

/** A button with a hand in the current tone, which opens the other tones. */
export function SkinTone({ labels, onChange, value }: TSkinToneProps): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <Frimousse.SkinTone emoji="✋">
      {({ skinToneVariations }) => (
        <Popover open={open} onOpenChange={setOpen}>
          <Popover.Trigger>
            <Button
              aria-label={`${labels.skinTone}: ${labels.tones[value]}`}
              className="frontier-emoji-grid__tone-trigger"
              size="icon-small"
              variant="ghost"
            >
              {skinToneVariations.find((variation) => variation.skinTone === value)?.emoji}
            </Button>
          </Popover.Trigger>
          <Popover.Content
            align="end"
            aria-label={labels.skinTone}
            className="frontier-emoji-grid__tones"
            side="top"
          >
            {skinToneVariations.map((variation) => (
              <button
                key={variation.skinTone}
                aria-label={labels.tones[variation.skinTone]}
                aria-pressed={variation.skinTone === value}
                className="frontier-emoji-grid__emoji"
                type="button"
                onClick={() => {
                  onChange(variation.skinTone)
                  setOpen(false)
                }}
              >
                {variation.emoji}
              </button>
            ))}
          </Popover.Content>
        </Popover>
      )}
    </Frimousse.SkinTone>
  )
}
