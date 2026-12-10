import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { SearchField } from './search-field.js'

const meta = {
  title: 'Components/SearchField',
  component: SearchField,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    placeholder: 'Search the documentation',
  },
  argTypes: {
    loading: { control: 'boolean' },
    shortcut: { control: 'text' },
  },
} satisfies Meta<typeof SearchField>

export default meta

type StoryCase = StoryObj<typeof meta>

function ControlledExample() {
  const [query, setQuery] = useState('')

  return <SearchField placeholder="Search" value={query} onValueChange={setQuery} />
}

export const Default: StoryCase = { render: () => <ControlledExample /> }

export const Loading: StoryCase = {
  args: { defaultValue: 'chairs', loading: true },
}

export const Shortcut: StoryCase = {
  args: { shortcut: '⌘K' },
}
