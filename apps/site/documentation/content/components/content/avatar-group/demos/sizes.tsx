import { Avatar, AvatarGroup, Stack } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <Stack>
      {(['small', 'medium', 'large'] as const).map((size) => (
        <AvatarGroup key={size} size={size}>
          {['AM', 'JL', 'KR'].map((initials) => (
            <Avatar key={initials}>
              <Avatar.Fallback>{initials}</Avatar.Fallback>
            </Avatar>
          ))}
        </AvatarGroup>
      ))}
    </Stack>
  )
}
