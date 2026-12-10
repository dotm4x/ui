import { Stack, Text } from '@dotm4x/ui'

export default function Default() {
  return (
    <Stack gap={1}>
      <Text weight="semibold">Workspace</Text>
      <Text tone="muted" size="small">
        Three people have access
      </Text>
      <Text tone="danger">Payment failed</Text>
    </Stack>
  )
}
