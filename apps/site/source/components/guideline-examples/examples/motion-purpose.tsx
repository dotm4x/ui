import { SegmentedControl } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import type { ExampleProps } from '../types.ts'

const options = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
]

const keyframes = `
@keyframes guideline-pulse { 50% { transform: scale(1.06); } }
@media (prefers-reduced-motion: reduce) { [style*='guideline-pulse'] { animation: none !important; } }
`

export default function MotionPurpose({ side }: ExampleProps): ReactElement {
  return side === 'do' ? (
    <SegmentedControl label="Period" defaultValue="week">
      {options.map(({ label, ...option }) => (
        <SegmentedControl.Item key={option.value} {...option}>
          {label}
        </SegmentedControl.Item>
      ))}
    </SegmentedControl>
  ) : (
    <>
      <style>{keyframes}</style>
      <div
        style={{
          animation: 'guideline-pulse 1.6s ease-in-out infinite',
          background: 'var(--frontier-color-surface-raised)',
          border: '1px solid var(--frontier-color-border)',
          borderRadius: 'var(--frontier-radius-md)',
          padding: '20px 28px',
        }}
      >
        Settings
      </div>
    </>
  )
}
