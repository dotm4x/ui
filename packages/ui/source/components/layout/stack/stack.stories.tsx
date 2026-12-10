import type { Meta, StoryObj } from '@storybook/react-vite'

import { Stack } from './stack.js'

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { children: [<div key="a">One</div>, <div key="b">Two</div>, <div key="c">Three</div>] },
} satisfies Meta<typeof Stack>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
