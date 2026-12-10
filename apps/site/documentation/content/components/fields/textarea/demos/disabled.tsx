import { Stack, Textarea } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <Stack gap={6}>
      <Textarea label="Disabled" placeholder="Unavailable" disabled />
      <Textarea label="Read only" value="Locked value" readOnly />
    </Stack>
  )
}
