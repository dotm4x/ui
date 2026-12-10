import { Button, HoverCard, Inline, Link } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [open, setOpen] = useState(false)

  return (
    <Inline gap={4}>
      <HoverCard open={open} onOpenChange={setOpen}>
        <HoverCard.Trigger>
          <Link href="#ana">@ana</Link>
        </HoverCard.Trigger>
        <HoverCard.Content>Ana designs the system.</HoverCard.Content>
      </HoverCard>
      <Button
        variant="outline"
        onClick={() => {
          setOpen(!open)
        }}
      >
        {open ? 'Close the card' : 'Open the card'}
      </Button>
    </Inline>
  )
}
