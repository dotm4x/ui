import { BottomNavigation, Home, Plus, Search, UserRound } from '@rayscale/frontier'
import { useRef } from 'react'

const payments = ['Music', 'Design tool', 'Taxi', 'Notes', 'Flights', 'Hosting', 'Cloud', 'Films']

export default function Scroll() {
  const list = useRef<HTMLUListElement>(null)

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <ul ref={list} style={{ height: '20rem', overflow: 'auto', paddingBottom: '6rem' }}>
        {payments.map((name) => (
          <li key={name} style={{ padding: '0.75rem 0' }}>
            {name}
          </li>
        ))}
      </ul>
      <BottomNavigation
        aria-label="Wallet"
        defaultValue="home"
        labels="below"
        placement="absolute"
        scrollBehavior="minimize"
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
