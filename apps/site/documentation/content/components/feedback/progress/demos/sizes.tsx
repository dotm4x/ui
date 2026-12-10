import { Progress, Stack } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <Stack style={{ width: '100%' }}>
      <Progress size="small" value={40} aria-label="Small" />
      <Progress size="medium" value={60} aria-label="Medium" />
      <Progress size="large" value={80} aria-label="Large" />
    </Stack>
  )
}
