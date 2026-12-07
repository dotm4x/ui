import { ColorPanel } from '@rayscale/frontier'

const channels = ['red', 'green', 'blue'] as const

export default function Channels() {
  return (
    <ColorPanel defaultValue="#2563eb">
      <div style={{ display: 'grid', gap: '1rem', width: '18rem' }}>
        {channels.map((channel) => (
          <div
            key={channel}
            style={{ display: 'grid', gridTemplateColumns: '1fr 5rem', gap: '1rem' }}
          >
            <ColorPanel.Slider channel={channel} />
            <ColorPanel.Input channel={channel} />
          </div>
        ))}
      </div>
    </ColorPanel>
  )
}
