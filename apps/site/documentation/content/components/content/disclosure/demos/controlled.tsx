import { Disclosure, Paragraph, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [open, setOpen] = useState(false)

  return (
    <Stack gap={3}>
      <Disclosure title="Shipping details" open={open} onOpenChange={setOpen}>
        Orders ship within two business days.
      </Disclosure>
      <Paragraph>The section is {open ? 'open' : 'closed'}.</Paragraph>
    </Stack>
  )
}
