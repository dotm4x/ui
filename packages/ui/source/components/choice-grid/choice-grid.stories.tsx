import type { Meta, StoryObj } from '@storybook/react-vite'

import { ChoiceGrid } from './index.js'

const meta = {
  title: 'Components/ChoiceGrid',
  component: ChoiceGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: { component: 'Cards to choose one of, by looking.' },
    },
  },
} satisfies Meta<typeof ChoiceGrid>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'A highlight glides to the card under the pointer or the focus.' },
    },
  },
  render: () => (
    <ChoiceGrid aria-label="Plan" defaultValue="team" style={{ width: '36rem' }}>
      {['Hobby', 'Team', 'Company'].map((name) => (
        <ChoiceGrid.Item key={name} value={name.toLowerCase()}>
          <ChoiceGrid.Title>{name}</ChoiceGrid.Title>
          <ChoiceGrid.Description>For {name.toLowerCase()} use</ChoiceGrid.Description>
        </ChoiceGrid.Item>
      ))}
    </ChoiceGrid>
  ),
}
