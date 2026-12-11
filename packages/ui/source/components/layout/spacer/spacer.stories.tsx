import type { Meta, StoryObj } from '@storybook/react-vite'

import { Spacer } from './spacer.js'

const meta = {
  title: 'Layout/Spacer',
  component: Spacer,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {},
} satisfies Meta<typeof Spacer>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, inlineSize: 320 }}>
      <span>Logo</span>
      <Spacer {...args} />
      <span>Actions</span>
    </div>
  ),
}
