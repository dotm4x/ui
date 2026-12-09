import type { Meta, StoryObj } from '@storybook/react-vite'

import { PasswordInput } from './password-input.js'

const meta = {
  title: 'Components/PasswordInput',
  component: PasswordInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'An input for a password, with a button that shows and hides it.',
      },
    },
  },
  args: { label: 'Password', placeholder: 'Your password' },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(22rem, 100%)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PasswordInput>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}

export const NewPassword: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'With `autoComplete="new-password"` password managers offer to make one.',
      },
    },
  },
  args: {
    autoComplete: 'new-password',
    description: 'At least 12 characters.',
    label: 'New password',
  },
}

export const Invalid: StoryCase = {
  args: { defaultValue: 'short', error: 'Use at least 12 characters.' },
}

export const Disabled: StoryCase = {
  args: { defaultValue: 'secret', disabled: true },
}
