import { Avatar } from '@rayscale/frontier'

export default function Badges() {
  return (
    <div style={{ display: 'flex', gap: 'var(--frontier-spacing-6)' }}>
      <Avatar size="large">
        <Avatar.Fallback>AM</Avatar.Fallback>
        <Avatar.Badge dot aria-label="Online" variant="success" />
      </Avatar>
      <Avatar size="large">
        <Avatar.Fallback>LR</Avatar.Fallback>
        <Avatar.Badge dot aria-label="Away" variant="warning" />
      </Avatar>
      <Avatar size="large">
        <Avatar.Character seed="max" />
        <Avatar.Badge aria-label="3 unread messages" placement="top" variant="danger">
          3
        </Avatar.Badge>
      </Avatar>
    </div>
  )
}
