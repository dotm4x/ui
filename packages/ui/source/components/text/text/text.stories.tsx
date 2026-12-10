import type { Meta, StoryObj } from '@storybook/react-vite'

import { Text } from './text.js'

const meta = {
  title: 'Text/Text',
  component: Text,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { children: 'A run of text', tone: 'muted' },
} satisfies Meta<typeof Text>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
