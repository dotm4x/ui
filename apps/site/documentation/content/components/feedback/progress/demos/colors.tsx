import { Progress, Stack } from '@dotm4x/ui'

export default function Colors() {
  return (
    <Stack style={{ width: '100%' }}>
      <Progress variant="primary" value={50} aria-label="Primary" />
      <Progress variant="success" value={100} aria-label="Complete" />
      <Progress variant="danger" value={25} aria-label="Failing" />
    </Stack>
  )
}
