import { ColorPanel } from '@rayscale/frontier'

const formats = ['hex', 'rgb', 'hsl', 'oklch'] as const

export default function Formats() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <div style={{ display: 'grid', gap: '1rem', width: '18rem' }}>
        <ColorPanel.Area />
        {formats.map((format) => (
          <ColorPanel.Input key={format} format={format} label={format} />
        ))}
      </div>
    </ColorPanel>
  )
}
