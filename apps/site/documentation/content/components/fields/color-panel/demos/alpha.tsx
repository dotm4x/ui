import { ColorPanel, Stack } from '@dotm4x/ui'

export default function Alpha() {
  return (
    <ColorPanel alpha defaultValue="#2563ebcc">
      <Stack style={{ width: '16rem' }}>
        <ColorPanel.Area />
        <ColorPanel.Slider channel="hue" />
        <ColorPanel.Slider channel="alpha" />
        <ColorPanel.Input label="Color" />
      </Stack>
    </ColorPanel>
  )
}
