import type { Meta, StoryObj } from '@storybook/react-vite'

import { ChevronRight, FileText, Settings } from '../../icons/index.js'
import { Avatar } from '../avatar/index.js'
import { Button } from '../button/index.js'

import { Item } from './index.js'

const meta = {
  title: 'Components/Item',
  component: Item.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A row with media, a title, a description, and actions, for lists of people, files, or settings.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(30rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
  args: { variant: 'outline', size: 'medium' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['plain', 'outline', 'muted'] },
    size: { control: 'inline-radio', options: ['small', 'medium'] },
  },
} satisfies Meta<typeof Item.Root>

export default meta

type TStory = StoryObj<typeof meta>

export const Default: TStory = {
  parameters: { docs: { description: { story: 'A person with one action.' } } },
  render: (args) => (
    <Item.Root {...args}>
      <Item.Media>
        <Avatar>
          <Avatar.Fallback>AL</Avatar.Fallback>
        </Avatar>
      </Item.Media>
      <Item.Content>
        <Item.Title>Ada Lovelace</Item.Title>
        <Item.Description>ada@example.com</Item.Description>
      </Item.Content>
      <Item.Actions>
        <Button size="small" variant="outline">
          Invite
        </Button>
      </Item.Actions>
    </Item.Root>
  ),
}

export const Links: TStory = {
  parameters: {
    docs: { description: { story: 'A list whose items are links, separated by lines.' } },
  },
  render: () => (
    <Item.Group>
      {[
        { icon: <Settings />, title: 'Preferences', detail: 'Theme, language, and region' },
        { icon: <FileText />, title: 'Invoices', detail: 'Download past payments' },
      ].map((entry) => (
        <Item.Root key={entry.title} render={<a href="#top" />}>
          <Item.Media>{entry.icon}</Item.Media>
          <Item.Content>
            <Item.Title>{entry.title}</Item.Title>
            <Item.Description>{entry.detail}</Item.Description>
          </Item.Content>
          <Item.Actions>
            <ChevronRight />
          </Item.Actions>
        </Item.Root>
      ))}
    </Item.Group>
  ),
}
