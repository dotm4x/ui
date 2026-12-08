import type { Meta, StoryObj } from '@storybook/react-vite'

import { Pager } from './pager.js'

const meta = {
  title: 'Components/Pager',
  component: Pager,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (StoryCase) => (
      <div style={{ width: 640 }}>
        <StoryCase />
      </div>
    ),
  ],
  args: {
    previous: {
      href: '#installation',
      label: 'Installation',
    },
    next: {
      href: '#components',
      label: 'Components',
    },
  },
} satisfies Meta<typeof Pager>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the default example of the pager.' } } },
}

export const PreviousOnly: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the previous only example of the pager.' } } },
  args: {
    next: undefined,
  },
}

export const NextOnly: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the next only example of the pager.' } } },
  args: {
    previous: undefined,
  },
}

export const CustomLabels: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the custom labels example of the pager.' } } },
  args: {
    previousLabel: 'Anterior',
    nextLabel: 'Siguiente',
  },
}
