import type { Meta, StoryObj } from '@storybook/react-vite'

import { ChevronRight, FileText, Settings } from '../../../icons/index.js'
import { Button } from '../../actions/button/index.js'
import { Avatar } from '../avatar/index.js'

import { Item } from './index.js'

const meta = {
  title: 'Components/Item',
  component: Item,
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
} satisfies Meta<typeof Item>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'A person with one action.' } } },
  render: (args) => (
    <Item {...args}>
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
    </Item>
  ),
}

export const Links: StoryCase = {
  parameters: {
    docs: { description: { story: 'A list whose items are links, separated by lines.' } },
  },
  render: () => (
    <Item.Group>
      {[
        { icon: <Settings />, title: 'Preferences', detail: 'Theme, language, and region' },
        { icon: <FileText />, title: 'Invoices', detail: 'Download past payments' },
      ].map((entry) => (
        <Item key={entry.title} render={<a href="#top" />}>
          <Item.Media>{entry.icon}</Item.Media>
          <Item.Content>
            <Item.Title>{entry.title}</Item.Title>
            <Item.Description>{entry.detail}</Item.Description>
          </Item.Content>
          <Item.Actions>
            <ChevronRight />
          </Item.Actions>
        </Item>
      ))}
    </Item.Group>
  ),
}

export const Boxed: StoryCase = {
  render: () => (
    <Item.Group variant="boxed" title="Break reminders">
      <Item pressable>
        <Item.Content>
          <Item.Title>Sounds</Item.Title>
          <Item.Description>Play a sound when a break ends</Item.Description>
        </Item.Content>
        <Item.Actions>
          <input aria-label="Sounds" type="checkbox" />
        </Item.Actions>
      </Item>
      <Item render={<a href="#website" />}>
        <Item.Content>
          <Item.Title>Website</Item.Title>
        </Item.Content>
        <Item.Actions>
          <Item.Indicator type="external" />
        </Item.Actions>
      </Item>
    </Item.Group>
  ),
}
