import { ColorPanel } from '@rayscale/frontier'

export default function Alpha() {
  return (
    <ColorPanel alpha defaultValue="#2563ebcc">
      <div style={{ display: 'grid', gap: '1rem', width: '16rem' }}>
        <ColorPanel.Area />
        <ColorPanel.Slider channel="hue" />
        <ColorPanel.Slider channel="alpha" />
        <ColorPanel.Input label="Color" />
      </div>
    </ColorPanel>
  )
}
