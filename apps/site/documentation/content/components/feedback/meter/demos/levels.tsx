import { Meter } from '@rayscale/frontier'

export default function Levels() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: '100%' }}>
      <Meter showValue color="success" label="Battery" size="small" value={86} />
      <Meter showValue color="danger" label="Disk" size="large" value={94} />
    </div>
  )
}
