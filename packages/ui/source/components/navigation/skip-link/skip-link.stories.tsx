import type { Meta, StoryObj } from '@storybook/react-vite'

import { SkipLink } from './skip-link.js'

const meta = {
  title: 'Components/Skip Link',
  component: SkipLink,
  tags: ['autodocs'],
} satisfies Meta<typeof SkipLink>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: { description: { story: 'Press Tab inside the canvas to show the link.' } },
  },
  render: (args) => (
    <>
      <SkipLink {...args} />
      <p>Press Tab to show the link.</p>
      <main id="content">The content of the page.</main>
    </>
  ),
}
