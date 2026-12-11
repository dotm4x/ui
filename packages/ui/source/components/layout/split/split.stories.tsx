import type { Meta, StoryObj } from '@storybook/react-vite'

import { Split } from './split.js'

const meta = {
  title: 'Layout/Split',
  component: Split,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { sideWidth: '10rem' },
} satisfies Meta<typeof Split>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  render: (args) => (
    <Split {...args}>
      <nav>Sections</nav>
      <main>The page, which takes what is left.</main>
    </Split>
  ),
}
