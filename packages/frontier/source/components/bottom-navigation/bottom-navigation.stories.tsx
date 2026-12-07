import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useRef } from 'react'

import { Bell, Home, Plus, Search, UserRound } from '../../icons/index.js'

import { BottomNavigation } from './index.js'

const meta = {
  title: 'Components/BottomNavigation',
  component: BottomNavigation,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'A floating bar of destinations.' } },
  },
} satisfies Meta<typeof BottomNavigation>

export default meta

type TStory = StoryObj<typeof meta>

export const Default: TStory = {
  parameters: { docs: { story: 'A highlight glides to the current destination.' } },
  render: () => (
    <BottomNavigation aria-label="Main" defaultValue="home" placement="static">
      <BottomNavigation.List>
        <BottomNavigation.Item icon={<Home />} value="home">
          Home
        </BottomNavigation.Item>
        <BottomNavigation.Item icon={<Search />} value="search">
          Search
        </BottomNavigation.Item>
        <BottomNavigation.Item icon={<Bell />} value="inbox">
          Inbox
        </BottomNavigation.Item>
        <BottomNavigation.Item icon={<UserRound />} value="profile">
          Profile
        </BottomNavigation.Item>
      </BottomNavigation.List>
      <BottomNavigation.Accessory aria-label="New">
        <Plus />
      </BottomNavigation.Accessory>
    </BottomNavigation>
  ),
}

function Scrolling({ behavior }: { behavior: 'hide' | 'minimize' }): ReactElement {
  const list = useRef<HTMLUListElement>(null)

  return (
    <div style={{ position: 'relative', width: '26rem' }}>
      <ul ref={list} style={{ height: '24rem', overflow: 'auto', paddingBottom: '6rem' }}>
        {Array.from({ length: 20 }, (_, index) => (
          <li key={index} style={{ padding: '0.75rem 0' }}>
            Payment {index + 1}
          </li>
        ))}
      </ul>
      <BottomNavigation
        aria-label="Wallet"
        defaultValue="home"
        placement="absolute"
        scrollBehavior={behavior}
        scrollContainer={list}
      >
        <BottomNavigation.List>
          <BottomNavigation.Item icon={<Home />} value="home">
            Home
          </BottomNavigation.Item>
          <BottomNavigation.Item icon={<Search />} value="search">
            Search
          </BottomNavigation.Item>
          <BottomNavigation.Item icon={<UserRound />} value="profile">
            Profile
          </BottomNavigation.Item>
        </BottomNavigation.List>
        <BottomNavigation.Accessory aria-label="Pay">
          <Plus />
        </BottomNavigation.Accessory>
      </BottomNavigation>
    </div>
  )
}

export const MinimizesOnScroll: TStory = {
  parameters: { docs: { story: 'Going down, it shrinks to its icons; going up, it grows back.' } },
  render: () => <Scrolling behavior="minimize" />,
}

export const HidesOnScroll: TStory = {
  parameters: { docs: { story: 'Going down, it leaves; going up, it returns.' } },
  render: () => <Scrolling behavior="hide" />,
}
