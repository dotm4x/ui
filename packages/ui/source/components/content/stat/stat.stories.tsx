import type { Meta, StoryObj } from '@storybook/react-vite'

import { Stat } from './index.js'

const meta = {
  title: 'Components/Stat',
  component: Stat,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: { component: 'A metric with its label, figure, and change, for dashboards.' },
    },
  },
} satisfies Meta<typeof Stat>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'One metric compared with the month before.' } } },
  render: () => (
    <div style={{ inlineSize: 'min(16rem, 90vw)' }}>
      <Stat>
        <Stat.Label>Revenue</Stat.Label>
        <Stat.Value value={12400} format={{ style: 'currency', currency: 'USD' }} locale="en-US" />
        <Stat.Change value={0.082} locale="en-US">
          vs last month
        </Stat.Change>
      </Stat>
    </div>
  ),
}

export const Group: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'Several metrics; for cancellations, going down is good news.' },
    },
  },
  render: () => (
    <div style={{ inlineSize: 'min(44rem, 90vw)' }}>
      <Stat.Group>
        <Stat>
          <Stat.Label>Customers</Stat.Label>
          <Stat.Value value={1893} locale="en-US" />
          <Stat.Change value={0.034} locale="en-US">
            this week
          </Stat.Change>
        </Stat>
        <Stat>
          <Stat.Label>Cancellations</Stat.Label>
          <Stat.Value value={27} />
          <Stat.Change value={-0.12} goodWhen="down" locale="en-US">
            this week
          </Stat.Change>
        </Stat>
        <Stat>
          <Stat.Label>Response time</Stat.Label>
          <Stat.Value>1 h 12 min</Stat.Value>
          <Stat.Change value={0.05} goodWhen="down" locale="en-US">
            this week
          </Stat.Change>
        </Stat>
      </Stat.Group>
    </div>
  ),
}
