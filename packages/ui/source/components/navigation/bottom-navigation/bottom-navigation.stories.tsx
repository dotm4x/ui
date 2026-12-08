import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useRef } from 'react'

import { Bell, Home, Play, Plus, Search, UserRound } from '../../../icons/index.js'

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

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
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

export const MinimizesOnScroll: StoryCase = {
  parameters: { docs: { story: 'Going down, it shrinks to its icons; going up, it grows back.' } },
  render: () => <Scrolling behavior="minimize" />,
}

export const HidesOnScroll: StoryCase = {
  parameters: { docs: { story: 'Going down, it leaves; going up, it returns.' } },
  render: () => <Scrolling behavior="hide" />,
}

export const Badges: StoryCase = {
  parameters: { docs: { story: 'A badge counts what waits at a destination, and is read aloud.' } },
  render: () => (
    <BottomNavigation aria-label="Mail" defaultValue="home" placement="static">
      <BottomNavigation.List>
        <BottomNavigation.Item icon={<Home />} value="home">
          Home
        </BottomNavigation.Item>
        <BottomNavigation.Item badge={3} badgeLabel="3 unread" icon={<Bell />} value="inbox">
          Inbox
        </BottomNavigation.Item>
        <BottomNavigation.Item badge="New" icon={<UserRound />} value="profile">
          Profile
        </BottomNavigation.Item>
      </BottomNavigation.List>
    </BottomNavigation>
  ),
}

function Player(): ReactElement {
  const list = useRef<HTMLUListElement>(null)

  return (
    <div style={{ position: 'relative', width: '26rem' }}>
      <ul ref={list} style={{ height: '24rem', overflow: 'auto', paddingBottom: '9rem' }}>
        {Array.from({ length: 20 }, (_, index) => (
          <li key={index} style={{ padding: '0.75rem 0' }}>
            Song {index + 1}
          </li>
        ))}
      </ul>
      <BottomNavigation
        aria-label="Music"
        defaultValue="home"
        placement="absolute"
        scrollBehavior="minimize"
        scrollContainer={list}
      >
        <BottomNavigation.Panel>
          <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>Night drive</span>
          <button aria-label="Play" type="button">
            <Play />
          </button>
        </BottomNavigation.Panel>
        <BottomNavigation.List>
          <BottomNavigation.Item icon={<Home />} value="home">
            Home
          </BottomNavigation.Item>
          <BottomNavigation.Item icon={<Bell />} value="radio">
            Radio
          </BottomNavigation.Item>
          <BottomNavigation.Item icon={<UserRound />} value="library">
            Library
          </BottomNavigation.Item>
        </BottomNavigation.List>
        <BottomNavigation.Search aria-label="Search" />
      </BottomNavigation>
    </div>
  )
}

export const WithPanel: StoryCase = {
  parameters: {
    docs: {
      story: 'A panel of your own floats above the bar, and joins it as the page goes down.',
    },
  },
  render: () => <Player />,
}

export const WithSearch: StoryCase = {
  parameters: {
    docs: { story: 'A search apart from the destinations opens into a field. Escape closes it.' },
  },
  render: () => (
    <div style={{ width: '26rem' }}>
      <BottomNavigation aria-label="Store" defaultValue="home" placement="static">
        <BottomNavigation.List>
          <BottomNavigation.Item icon={<Home />} value="home">
            Home
          </BottomNavigation.Item>
          <BottomNavigation.Item icon={<UserRound />} value="profile">
            Profile
          </BottomNavigation.Item>
        </BottomNavigation.List>
        <BottomNavigation.Search aria-label="Search" />
      </BottomNavigation>
    </div>
  ),
}
