import { Banner, Button, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Demo() {
  const [open, setOpen] = useState(true)

  return (
    <Stack style={{ width: 'min(100%, 40rem)' }}>
      <Banner dismissible dismissLabel="Hide announcement" open={open} onOpenChange={setOpen}>
        The address has changed.
      </Banner>
      <Button
        disabled={open}
        variant="outline"
        onClick={() => {
          setOpen(true)
        }}
      >
        Show again
      </Button>
    </Stack>
  )
}
