import { Accordion, Paragraph, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [value, setValue] = useState<string | null>('shipping')

  return (
    <Stack style={{ width: 360 }} gap={3}>
      <Accordion type="single" value={value} onValueChange={setValue}>
        <Accordion.Item value="shipping" title="Shipping">
          Orders ship within two business days.
        </Accordion.Item>
        <Accordion.Item value="returns" title="Returns">
          Items can be returned within thirty days.
        </Accordion.Item>
      </Accordion>
      <Paragraph>Open item: {value ?? 'none'}</Paragraph>
    </Stack>
  )
}
