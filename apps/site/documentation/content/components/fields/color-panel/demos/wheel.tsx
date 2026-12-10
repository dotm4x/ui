import { ColorPanel, Stack } from '@dotm4x/ui'

export default function Wheel() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <Stack style={{ width: '16rem' }} align="center">
        <ColorPanel.Wheel />
        <ColorPanel.Slider channel="brightness" />
        <ColorPanel.Input label="Color" />
      </Stack>
    </ColorPanel>
  )
}
