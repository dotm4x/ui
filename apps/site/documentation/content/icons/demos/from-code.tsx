'use client'

import { Bell, Button, useIconAnimation } from '@rayscale/frontier'

export default function FromCode() {
  const bell = useIconAnimation()

  return (
    <>
      <Bell controls={bell} size={32} />
      <Button
        variant="outline"
        onClick={() => {
          bell.play().catch(() => undefined)
        }}
      >
        Receive a notification
      </Button>
    </>
  )
}
