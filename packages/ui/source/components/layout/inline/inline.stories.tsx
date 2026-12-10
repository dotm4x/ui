import type { Meta, StoryObj } from '@storybook/react-vite'

import { Inline } from './inline.js'

const meta = {
  title: 'Layout/Inline',
  component: Inline,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { children: [<div key="a">One</div>, <div key="b">Two</div>, <div key="c">Three</div>] },
} satisfies Meta<typeof Inline>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
