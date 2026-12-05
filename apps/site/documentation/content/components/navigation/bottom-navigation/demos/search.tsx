import { BottomNavigation, Home, UserRound } from '@rayscale/frontier'

export default function Search() {
  return (
    <div style={{ width: '100%' }}>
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
  )
}
