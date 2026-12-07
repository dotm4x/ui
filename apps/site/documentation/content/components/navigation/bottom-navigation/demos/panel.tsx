import { Bell, BottomNavigation, Button, Home, Play, UserRound } from '@rayscale/frontier'
import { useRef } from 'react'

const songs = [
  'Night drive',
  'Low tide',
  'Paper moon',
  'Static',
  'Harbor',
  'Ember',
  'Slow rain',
  'Northern line',
  'Glass house',
  'Afterglow',
  'Salt road',
  'Quiet hours',
]

export default function Panel() {
  const list = useRef<HTMLUListElement>(null)

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <ul ref={list} style={{ height: '20rem', overflow: 'auto', paddingBottom: '9rem' }}>
        {songs.map((name) => (
          <li key={name} style={{ padding: '0.75rem 0' }}>
            {name}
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
          <span style={{ flex: 1, overflow: 'hidden', whiteSpace: 'nowrap' }}>Night drive</span>
          <Button aria-label="Play" size="icon-small" variant="ghost">
            <Play />
          </Button>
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
