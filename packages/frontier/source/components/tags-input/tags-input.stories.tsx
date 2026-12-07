import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { TagsInput } from './tags-input.js'

function ControlledExample(): ReactElement {
  const [value, setValue] = useState<readonly string[]>(['react'])

  return (
    <TagsInput
      description={`${String(value.length)} tags`}
      label="Topics"
      value={value}
      onValueChange={setValue}
    />
  )
}

const meta = {
  title: 'Components/TagsInput',
  component: TagsInput,
  parameters: {
    docs: {
      description: {
        component:
          'A field where people write tags. Enter or a comma adds one, its button or Backspace removes it.',
      },
    },
  },
  args: {
    defaultValue: ['design', 'frontend'],
    label: 'Topics',
    placeholder: 'Add a topic',
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(22rem, 100%)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TagsInput>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}

export const Limit: StoryCase = {
  parameters: {
    docs: { description: { story: 'With `max`, text that does not fit stays in the field.' } },
  },
  args: { max: 3, description: 'Up to three topics.' },
}

export const Invalid: StoryCase = {
  parameters: { docs: { description: { story: 'The error marks the field as invalid.' } } },
  args: { defaultValue: [], error: 'Add at least one topic.' },
}

export const Controlled: StoryCase = {
  parameters: { docs: { description: { story: 'Pass `value` and `onValueChange`.' } } },
  render: () => <ControlledExample />,
}

export const Disabled: StoryCase = {
  parameters: {
    docs: { description: { story: 'A disabled field shows its tags and cannot change.' } },
  },
  args: { disabled: true },
}

export const ReadOnly: StoryCase = {
  parameters: {
    docs: { description: { story: 'A read-only field has no buttons to remove tags.' } },
  },
  args: { readOnly: true },
}
