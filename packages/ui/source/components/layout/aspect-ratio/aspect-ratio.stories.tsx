import type { Meta, StoryObj } from '@storybook/react-vite'

import { AspectRatio } from './aspect-ratio.js'

const meta = {
  title: 'Layout/AspectRatio',
  component: AspectRatio,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { ratio: 16 / 9, style: { inlineSize: 320, background: 'gray' } },
} satisfies Meta<typeof AspectRatio>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
