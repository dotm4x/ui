import { EmojiPicker as Frimousse } from 'frimousse'
import { type ReactElement, useState } from 'react'

import { Button } from '../../actions/button/index.js'
import { Popover } from '../../overlays/popover/index.js'
import { ChoiceList } from '../choice-list/index.js'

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
            <ChoiceList
              aria-label={labels.skinTone}
              value={value}
              onValueChange={(next) => {
                onChange(next as EmojiSkinTone)
                setOpen(false)
              }}
            >
              {skinToneVariations.map((variation) => (
                <ChoiceList.Item
                  key={variation.skinTone}
                  aria-label={labels.tones[variation.skinTone]}
                  indicator={null}
                  value={variation.skinTone}
                >
                  {variation.emoji}
                </ChoiceList.Item>
              ))}
            </ChoiceList>
          </Popover.Content>
        </Popover>
      )}
    </Frimousse.SkinTone>
  )
}
