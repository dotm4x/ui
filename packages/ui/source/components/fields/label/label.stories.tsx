import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from './index.js'

const meta = {
  title: 'Components/Label',
  component: Label,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Names a control and makes its text part of the control.',
      },
    },
  },
  args: {
    children: 'Your email address',
  },
  argTypes: {
    htmlFor: {
      control: 'text',
      description: 'The id of the control the label names.',
    },
  },
} satisfies Meta<typeof Label>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  name: 'Default',
  parameters: {
    docs: {
      description: {
        story: 'Shows a label on its own.',
      },
    },
  },
}

export const AssociatedControl: StoryCase = {
  name: 'Associated control',
  parameters: {
    docs: {
      description: {
        story: 'Names a native field, so clicking the text moves focus into it.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-2)' }}>
      <Label htmlFor="label-story-email">Your email address</Label>
      <input
        id="label-story-email"
        style={{
          boxSizing: 'border-box',
          height: 'var(--m4x-control-size-medium)',
          paddingInline: 'var(--m4x-spacing-3)',
          border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
          background: 'var(--m4x-color-background)',
          color: 'var(--m4x-color-text)',
          fontFamily: 'var(--m4x-font-family)',
          fontSize: 'var(--m4x-font-size-sm)',
        }}
        type="email"
      />
    </div>
  ),
}
