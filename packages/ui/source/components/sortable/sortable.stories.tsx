import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { Sortable, type SortableOrientation } from './sortable.js'

interface ExampleProps {
  items: readonly string[]
  disabled?: boolean | undefined
  orientation?: SortableOrientation | undefined
}

function Example({ disabled, items, orientation }: ExampleProps): ReactElement {
  const [value, setValue] = useState<readonly string[]>(items)

  return (
    <Sortable<string>
      aria-label="Items"
      disabled={disabled}
      orientation={orientation}
      value={value}
      onValueChange={setValue}
    >
      {value.map((item) => (
        <Sortable.Item key={item} label={item} value={item} />
      ))}
    </Sortable>
  )
}

const tasks = ['Write the brief', 'Draw the screens', 'Build the page', 'Ship it']

const meta = {
  title: 'Components/Sortable',
  component: Example,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A list that people put in order. They drag an item by its handle, or press Space on it, move it with the arrow keys, and press Space again.',
      },
    },
  },
  args: { items: tasks },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(24rem, 100%)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Example>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}

export const Horizontal: StoryCase = {
  args: { items: ['One', 'Two', 'Three'], orientation: 'horizontal' },
}

export const Disabled: StoryCase = { args: { disabled: true } }
