import type { Meta, StoryObj } from '@storybook/react-vite'

import { Meter } from './meter.js'

const meta = {
  title: 'Components/Meter',
  component: Meter,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A bar that shows how much of a known range an amount takes. For a task that moves towards its end, use `Progress`.',
      },
    },
  },
  args: { label: 'Storage used', showValue: true, value: 62 },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    color: { control: 'inline-radio', options: ['primary', 'success', 'danger'] },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(22rem, 100%)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Meter>

export default meta

type TStory = StoryObj<typeof meta>

export const Default: TStory = {}

export const Sizes: TStory = {
  parameters: { docs: { description: { story: 'The three sizes, those of `Progress`.' } } },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)' }}>
      <Meter {...args} label="Small" size="small" />
      <Meter {...args} label="Medium" size="medium" />
      <Meter {...args} label="Large" size="large" />
    </div>
  ),
}

export const Levels: TStory = {
  parameters: {
    docs: { description: { story: 'Choose the color by what the amount means.' } },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)' }}>
      <Meter showValue color="success" label="Battery" value={86} />
      <Meter showValue color="danger" label="Disk" value={94} />
    </div>
  ),
}

export const Format: TStory = {
  parameters: {
    docs: { description: { story: '`format` takes the options of `Intl.NumberFormat`.' } },
  },
  args: { format: { style: 'unit', unit: 'gigabyte' }, max: 128, value: 48 },
}
