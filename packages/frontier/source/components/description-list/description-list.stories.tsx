import type { Meta, StoryObj } from '@storybook/react-vite'

import { Badge } from '../badge/index.js'
import { CopyButton } from '../copy-button/index.js'

import { DescriptionList } from './index.js'

const meta = {
  title: 'Components/DescriptionList',
  component: DescriptionList.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Names and values of one thing, such as an order, a profile, or an invoice.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(34rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
  args: { orientation: 'horizontal', divided: true, columns: 1 },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    columns: { control: 'inline-radio', options: [1, 2, 3] },
  },
  render: (args) => (
    <DescriptionList.Root {...args}>
      <DescriptionList.Item>
        <DescriptionList.Term>Order</DescriptionList.Term>
        <DescriptionList.Details>
          #FR-1042{' '}
          <CopyButton value="FR-1042" showLabel={false} size="icon-small" variant="ghost" />
        </DescriptionList.Details>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Status</DescriptionList.Term>
        <DescriptionList.Details>
          <Badge variant="success">Paid</Badge>
        </DescriptionList.Details>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Customer</DescriptionList.Term>
        <DescriptionList.Details>Ada Lovelace</DescriptionList.Details>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Total</DescriptionList.Term>
        <DescriptionList.Details>$1,240.00</DescriptionList.Details>
      </DescriptionList.Item>
    </DescriptionList.Root>
  ),
} satisfies Meta<typeof DescriptionList.Root>

export default meta

type TStory = StoryObj<typeof meta>

export const Default: TStory = {
  parameters: {
    docs: { description: { story: 'Each value beside its name, under it when narrow.' } },
  },
}

export const Columns: TStory = {
  args: { orientation: 'vertical', columns: 2, divided: false },
  parameters: { docs: { description: { story: 'Values under their names, in columns.' } } },
}
