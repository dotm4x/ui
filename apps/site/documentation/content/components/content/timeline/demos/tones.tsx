import { Timeline } from '@rayscale/frontier'

const tones = ['neutral', 'info', 'success', 'warning', 'danger'] as const

export default function Tones() {
  return (
    <Timeline aria-label="Tones">
      {tones.map((variant) => (
        <Timeline.Item key={variant} variant={variant}>
          <Timeline.Indicator />
          <Timeline.Content>
            <Timeline.Title>{variant}</Timeline.Title>
          </Timeline.Content>
        </Timeline.Item>
      ))}
    </Timeline>
  )
}
