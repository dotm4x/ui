import { Meter, Stack } from '@dotm4x/ui'

export default function Levels() {
  return (
    <Stack style={{ width: '100%' }}>
      <Meter showValue variant="success" label="Battery" size="small" value={86} />
      <Meter showValue variant="danger" label="Disk" size="large" value={94} />
    </Stack>
  )
}
