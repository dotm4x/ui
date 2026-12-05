import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { EmojiPicker } from './emoji-picker.js'

function ControlledExample(): ReactElement {
  const [emoji, setEmoji] = useState('🚀')

  return (
    <div style={{ alignItems: 'center', display: 'flex', gap: 'var(--frontier-spacing-3)' }}>
      <EmojiPicker value={emoji} onValueChange={setEmoji} />
      <span>You chose {emoji}</span>
    </div>
  )
}

const meta = {
  title: 'Components/EmojiPicker',
  component: EmojiPicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: { component: 'A button that opens an `EmojiGrid` to choose one emoji.' },
    },
  },
} satisfies Meta<typeof EmojiPicker>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}

export const Controlled: StoryCase = { render: () => <ControlledExample /> }

export const Disabled: StoryCase = { args: { disabled: true } }
