import { ColorPanel, Stack } from '@dotm4x/ui'

export default function Default() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <Stack style={{ width: '16rem' }}>
        <ColorPanel.Area />
        <ColorPanel.Slider channel="hue" />
        <ColorPanel.Input label="Color" />
      </Stack>
    </ColorPanel>
  )
}
