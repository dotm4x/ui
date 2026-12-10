import { Badge, Stack } from '@dotm4x/ui'

export default function Default() {
  return (
    <Stack gap={2} align="start">
      <Badge>One</Badge>
      <Badge variant="secondary">Two</Badge>
      <Badge variant="outline">Three</Badge>
    </Stack>
  )
}
