import { Button, Command, Paragraph } from '@dotm4x/ui'
import { useState } from 'react'

export default function Selection() {
  const [open, setOpen] = useState(false)
  const [last, setLast] = useState('Nothing chosen yet.')
  const items = [
    {
      value: 'new',
      label: 'New note',
      onSelect: () => {
        setLast('Chosen: New note.')
      },
    },
    {
      value: 'settings',
      label: 'Open settings',
      onSelect: () => {
        setLast('Chosen: Open settings.')
      },
    },
  ]

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true)
        }}
      >
        Open the palette
      </Button>
      <Paragraph>{last}</Paragraph>
      <Command.Dialog items={items} open={open} onOpenChange={setOpen} />
    </>
  )
}
