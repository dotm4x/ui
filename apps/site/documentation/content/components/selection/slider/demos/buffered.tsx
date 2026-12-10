import { Slider, Stack } from '@dotm4x/ui'

export default function Demo() {
  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <Slider buffered={70} defaultValue={25} label="Position" />
    </Stack>
  )
}
