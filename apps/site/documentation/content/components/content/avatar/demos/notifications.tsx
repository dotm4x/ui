import { Avatar, Button, Inline } from '@dotm4x/ui'
import { useState } from 'react'

export default function Notifications() {
  const [unread, setUnread] = useState(2)

  return (
    <Inline gap={6}>
      <Avatar size="extra-large">
        <Avatar.Character seed="lumen" />
        {unread > 0 && (
          <Avatar.Badge
            aria-label={`${String(unread)} unread messages`}
            placement="top"
            variant="danger"
          >
            {unread > 99 ? '99+' : unread}
          </Avatar.Badge>
        )}
      </Avatar>
      <Button
        variant="outline"
        onClick={() => {
          setUnread((count) => count + 40)
        }}
      >
        Receive more
      </Button>
      <Button
        variant="ghost"
        onClick={() => {
          setUnread(0)
        }}
      >
        Mark as read
      </Button>
    </Inline>
  )
}
