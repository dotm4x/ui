import { Bell, BottomNavigation, Home, UserRound } from '@rayscale/frontier'

export default function Badges() {
  return (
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
  )
}
