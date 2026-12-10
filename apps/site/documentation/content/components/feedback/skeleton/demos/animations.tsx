import { Skeleton, Stack } from '@dotm4x/ui'

export default function Animations() {
  return (
    <Stack style={{ width: 240 }} gap={3}>
      <Skeleton animation="shimmer" variant="rectangular" height={24} />
      <Skeleton animation="pulse" variant="rectangular" height={24} />
      <Skeleton animation="none" variant="rectangular" height={24} />
    </Stack>
  )
}
