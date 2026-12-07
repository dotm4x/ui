import { ColorPanel } from '@rayscale/frontier'

export default function Wheel() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem', width: '16rem' }}>
        <ColorPanel.Wheel />
        <ColorPanel.Slider channel="brightness" />
        <ColorPanel.Input label="Color" />
      </div>
    </ColorPanel>
  )
}
