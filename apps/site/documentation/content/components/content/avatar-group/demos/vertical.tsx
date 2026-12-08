import { Avatar, AvatarGroup } from '@dotm4x/ui'

export default function Vertical() {
  return (
    <AvatarGroup orientation="vertical">
      {['AM', 'JL', 'KR'].map((initials) => (
        <Avatar key={initials}>
          <Avatar.Fallback>{initials}</Avatar.Fallback>
        </Avatar>
      ))}
    </AvatarGroup>
  )
}
