import { Inline, Skeleton, Stack } from '@dotm4x/ui'

export default function Layout() {
  return (
    <Inline
      aria-busy="true"
      aria-label="Loading profile"
      role="group"
      style={{ width: 280 }}
      gap={3}
    >
      <Skeleton variant="circular" width={40} />
      <Stack style={{ flex: 1 }} gap={2}>
        <Skeleton variant="text" width="50%" />
        <Skeleton variant="text" />
      </Stack>
    </Inline>
  )
}
