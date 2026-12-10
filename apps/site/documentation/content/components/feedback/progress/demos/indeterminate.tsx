import { Progress, Stack } from '@dotm4x/ui'

export default function Indeterminate() {
  return (
    <Stack style={{ width: '100%' }}>
      <Progress aria-label="Loading" />
      <Progress shape="circular" aria-label="Loading" />
    </Stack>
  )
}
