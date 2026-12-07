import { ColorPanel } from '@rayscale/frontier'

export default function Default() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <div style={{ display: 'grid', gap: '1rem', width: '16rem' }}>
        <ColorPanel.Area />
        <ColorPanel.Slider channel="hue" />
        <ColorPanel.Input label="Color" />
      </div>
    </ColorPanel>
  )
}
