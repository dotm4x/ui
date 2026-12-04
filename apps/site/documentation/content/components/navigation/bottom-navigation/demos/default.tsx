import { Bell, BottomNavigation, Home, Plus, Search, UserRound } from '@rayscale/frontier'

export default function Default() {
  return (
    <BottomNavigation aria-label="Example" defaultValue="home" placement="static">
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
  )
}
