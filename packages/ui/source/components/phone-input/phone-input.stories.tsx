import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { PhoneInput } from './index.js'

const meta = {
  title: 'Components/PhoneInput',
  component: PhoneInput,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A phone number with its country. It formats while typing, accepts a pasted international number, and gives it in E.164 form.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(22rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Phone',
    defaultCountry: 'US',
    locale: 'en',
    disabled: false,
    readOnly: false,
  },
} satisfies Meta<typeof PhoneInput>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'Every country, searched by name or code.' } } },
}

export const Suggested: StoryCase = {
  args: { defaultCountry: 'MX', locale: 'es', preferredCountries: ['MX', 'CO', 'ES', 'AR'] },
  parameters: {
    docs: { description: { story: 'Likely countries come first, with names in Spanish.' } },
  },
}

export const Invalid: StoryCase = {
  args: { defaultValue: '+1415', error: 'Write the whole number.' },
  parameters: { docs: { description: { story: 'A number that is not complete.' } } },
}

function Value() {
  const [value, setValue] = useState('')

  return (
    <PhoneInput
      label="Phone"
      value={value}
      onValueChange={setValue}
      description={value ? `Saved as ${value}` : 'Try pasting +34 612 34 56 78.'}
    />
  )
}

export const Controlled: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the value that is saved.' } } },
  render: () => <Value />,
}
