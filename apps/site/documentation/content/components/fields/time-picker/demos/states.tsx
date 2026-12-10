import { Stack, TimePicker } from '@dotm4x/ui'

export default function Demo() {
  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <TimePicker aria-label="Hora" format="12h" locale="es" placeholder="Elige la hora" />
      <TimePicker readOnly aria-label="Read only" defaultValue="09:30" />
      <TimePicker disabled aria-label="Disabled" />
    </Stack>
  )
}
