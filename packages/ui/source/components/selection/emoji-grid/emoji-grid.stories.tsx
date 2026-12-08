import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { EmojiGrid } from './emoji-grid.js'

function RecentExample(): ReactElement {
  const [recent, setRecent] = useState<readonly string[]>(['🎉', '🔥', '👍'])

  return (
    <EmojiGrid
      recentEmojis={recent}
      onEmojiSelect={({ emoji }) => {
        setRecent((current) => [emoji, ...current.filter((item) => item !== emoji)])
      }}
    />
  )
}

const meta = {
  title: 'Components/EmojiGrid',
  component: EmojiGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A panel where people find an emoji, by search or by category, in their skin tone.',
      },
    },
  },
} satisfies Meta<typeof EmojiGrid>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}

export const Recent: StoryCase = { render: () => <RecentExample /> }

export const Spanish: StoryCase = {
  args: {
    locale: 'es',
    labels: {
      empty: 'No hay emojis',
      loading: 'Cargando emojis',
      preview: 'Elige un emoji',
      recent: 'Recientes',
      search: 'Buscar emoji',
      skinTone: 'Tono de piel',
    },
  },
}

export const SkinTone: StoryCase = { args: { defaultSkinTone: 'medium' } }

export const Narrow: StoryCase = { args: { columns: 7 } }
