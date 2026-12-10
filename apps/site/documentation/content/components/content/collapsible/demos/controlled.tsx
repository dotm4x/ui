import { Button, Collapsible, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [open, setOpen] = useState(false)

  return (
    <Stack gap={3}>
      <Collapsible open={open} onOpenChange={setOpen}>
        <Collapsible.Trigger>Shipping details</Collapsible.Trigger>
        <Collapsible.Content>Orders ship within two business days.</Collapsible.Content>
      </Collapsible>
      <Button
        variant="outline"
        onClick={() => {
          setOpen(false)
        }}
      >
        Close from outside
      </Button>
    </Stack>
  )
}
