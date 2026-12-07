import type { Meta, StoryObj } from '@storybook/react-vite'

import { Field } from './field.js'

const meta = {
  parameters: {
    layout: 'centered',
  },
  title: 'Components/Field',
  component: Field,
  tags: ['autodocs'],
  args: {
    className: 'frontier-story-field',
  },
  render: (args) => (
    <Field {...args}>
      <Field.Label>Email address</Field.Label>
      <Field.Box>
        <Field.Control placeholder="you@example.com" />
      </Field.Box>
      <Field.Description>We will only use this to contact you.</Field.Description>
    </Field>
  ),
} satisfies Meta<typeof Field>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'The default field structure with label, control, and description.',
      },
    },
  },
}

export const Invalid: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Fields support invalid state and error message presentation.',
      },
    },
  },
  args: {
    invalid: true,
  },
  render: (args) => (
    <Field {...args}>
      <Field.Label>Email address</Field.Label>
      <Field.Box>
        <Field.Control defaultValue="not-an-email" />
      </Field.Box>
      <Field.Error match>Enter a valid email address.</Field.Error>
    </Field>
  ),
}

export const Disabled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Fields can be disabled to prevent interaction.',
      },
    },
  },
  args: {
    disabled: true,
  },
}

export const CustomControl: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Fields can wrap custom controls such as textareas via the `render` prop.',
      },
    },
  },
  render: (args) => (
    <Field {...args}>
      <Field.Label>Notes</Field.Label>
      <Field.Box>
        <Field.Control render={<textarea rows={3} />} />
      </Field.Box>
      <Field.Description>Shown to the reviewer.</Field.Description>
    </Field>
  ),
}
