import type { Meta, StoryObj } from '@storybook/react-vite'

import { Paragraph } from './paragraph.js'

const meta = {
  title: 'Text/Paragraph',
  component: Paragraph,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { children: 'Running text reads better with more room between its lines.' },
} satisfies Meta<typeof Paragraph>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
