import { Skeleton, Stack } from '@dotm4x/ui'

export default function Default() {
  return (
    <Stack style={{ width: 280 }} gap={2}>
      <Skeleton variant="text" width="60%" />
      <Skeleton variant="text" />
      <Skeleton variant="text" width="80%" />
    </Stack>
  )
}
