import type { Meta, StoryObj } from '@storybook/react-vite'

import { InlineEdit } from './index.js'

const meta = {
  title: 'Components/InlineEdit',
  component: InlineEdit,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Text that turns into a field where it is. Enter or leaving the field saves, and Escape cancels.',
      },
    },
  },
  args: { label: 'Project name', defaultValue: 'Frontier', disabled: false, readOnly: false },
} satisfies Meta<typeof InlineEdit>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'Click the name to change it.' } } },
}

export const Heading: StoryCase = {
  parameters: { docs: { description: { story: 'It takes the typography around it.' } } },
  render: (args) => (
    <h2 style={{ margin: 0, fontFamily: 'var(--frontier-font-family)' }}>
      <InlineEdit {...args} />
    </h2>
  ),
}

export const Validation: StoryCase = {
  args: {
    validate: (value) => (value.trim() ? undefined : 'Write a name.'),
  },
  parameters: { docs: { description: { story: 'An empty name cannot be saved.' } } },
}

export const Multiline: StoryCase = {
  args: { label: 'Notes', defaultValue: '', multiline: true, placeholder: 'Add notes' },
  parameters: {
    docs: { description: { story: 'Several lines, saved with Ctrl or Command and Enter.' } },
  },
  render: (args) => (
    <div style={{ inlineSize: 'min(24rem, 90vw)' }}>
      <InlineEdit {...args} />
    </div>
  ),
}
