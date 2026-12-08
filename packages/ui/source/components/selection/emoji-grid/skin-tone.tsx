import { EmojiPicker as Frimousse } from 'frimousse'
import { type ReactElement, useState } from 'react'

import { Button } from '../../actions/button/button.js'
import { Popover } from '../../overlays/popover/popover.js'

import type { EmojiGridLabels, EmojiSkinTone } from './types.js'

interface SkinToneProps {
  labels: EmojiGridLabels
  onChange: (skinTone: EmojiSkinTone) => void
  value: EmojiSkinTone
}

/** A button with a hand in the current tone, which opens the other tones. */
export function SkinTone({ labels, onChange, value }: SkinToneProps): ReactElement {
  const [open, setOpen] = useState(false)

  return (
    <Frimousse.SkinTone emoji="✋">
      {({ skinToneVariations }) => (
        <Popover open={open} onOpenChange={setOpen}>
          <Popover.Trigger>
            <Button
              aria-label={`${labels.skinTone}: ${labels.tones[value]}`}
              className="m4x-emoji-grid__tone-trigger"
              size="icon-small"
              variant="ghost"
            >
              {skinToneVariations.find((variation) => variation.skinTone === value)?.emoji}
            </Button>
          </Popover.Trigger>
          <Popover.Content
            align="end"
            aria-label={labels.skinTone}
            className="m4x-emoji-grid__tones"
            side="top"
          >
            {skinToneVariations.map((variation) => (
              <button
                key={variation.skinTone}
                aria-label={labels.tones[variation.skinTone]}
                aria-pressed={variation.skinTone === value}
                className="m4x-emoji-grid__emoji"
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
