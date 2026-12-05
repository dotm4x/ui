import type { Meta, StoryObj } from '@storybook/react-vite'

import { ColorPicker } from './index.js'

const meta = {
  title: 'Components/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'A field that opens a color panel.' } },
  },
} satisfies Meta<typeof ColorPicker>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { story: 'A press opens the picker.' } },
  args: { label: 'Brand color', defaultValue: '#2563eb' },
}

export const Invalid: StoryCase = {
  parameters: { docs: { story: 'An error marks the field.' } },
  args: { label: 'Brand color', error: 'Choose a color.' },
}
