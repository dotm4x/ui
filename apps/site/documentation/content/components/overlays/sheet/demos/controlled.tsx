import { Button, Paragraph, Sheet } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true)
        }}
      >
        Open sheet
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <Sheet.Content>
          <Sheet.Header>
            <Sheet.Title>Controlled sheet</Sheet.Title>
            <Sheet.Description>The component owns the open state.</Sheet.Description>
          </Sheet.Header>
          <Sheet.Footer>
            <Sheet.Close>Done</Sheet.Close>
          </Sheet.Footer>
        </Sheet.Content>
      </Sheet>
      <Paragraph>{open ? 'The sheet is open.' : 'The sheet is closed.'}</Paragraph>
    </>
  )
}
