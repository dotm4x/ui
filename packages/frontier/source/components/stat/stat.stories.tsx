import type { Meta, StoryObj } from '@storybook/react-vite'

import { Stat } from './index.js'

const meta = {
  title: 'Components/Stat',
  component: Stat.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: { component: 'A metric with its label, figure, and change, for dashboards.' },
    },
  },
} satisfies Meta<typeof Stat.Root>

export default meta

type TStory = StoryObj<typeof meta>

export const Default: TStory = {
  parameters: { docs: { description: { story: 'One metric compared with the month before.' } } },
  render: () => (
    <div style={{ inlineSize: 'min(16rem, 90vw)' }}>
      <Stat.Root>
        <Stat.Label>Revenue</Stat.Label>
        <Stat.Value value={12400} format={{ style: 'currency', currency: 'USD' }} locale="en-US" />
        <Stat.Change value={0.082} locale="en-US">
          vs last month
        </Stat.Change>
      </Stat.Root>
    </div>
  ),
}

export const Group: TStory = {
  parameters: {
    docs: {
      description: { story: 'Several metrics; for cancellations, going down is good news.' },
    },
  },
  render: () => (
    <div style={{ inlineSize: 'min(44rem, 90vw)' }}>
      <Stat.Group>
        <Stat.Root>
          <Stat.Label>Customers</Stat.Label>
          <Stat.Value value={1893} locale="en-US" />
          <Stat.Change value={0.034} locale="en-US">
            this week
          </Stat.Change>
        </Stat.Root>
        <Stat.Root>
          <Stat.Label>Cancellations</Stat.Label>
          <Stat.Value value={27} />
          <Stat.Change value={-0.12} goodWhen="down" locale="en-US">
            this week
          </Stat.Change>
        </Stat.Root>
        <Stat.Root>
          <Stat.Label>Response time</Stat.Label>
          <Stat.Value>1 h 12 min</Stat.Value>
          <Stat.Change value={0.05} goodWhen="down" locale="en-US">
            this week
          </Stat.Change>
        </Stat.Root>
      </Stat.Group>
    </div>
  ),
}
