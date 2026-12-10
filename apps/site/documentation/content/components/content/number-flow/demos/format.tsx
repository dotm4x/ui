import { NumberFlow, Stack } from '@dotm4x/ui'

export default function Format() {
  return (
    <Stack gap={2}>
      <NumberFlow value={1299.5} format={{ style: 'currency', currency: 'USD' }} />
      <NumberFlow value={0.42} format={{ style: 'percent' }} />
      <NumberFlow value={1299.5} locale="de-DE" format={{ style: 'currency', currency: 'EUR' }} />
    </Stack>
  )
}
