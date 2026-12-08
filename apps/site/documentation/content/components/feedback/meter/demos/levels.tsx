import { Meter } from '@dotm4x/ui'

export default function Levels() {
  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-4)', width: '100%' }}>
      <Meter showValue variant="success" label="Battery" size="small" value={86} />
      <Meter showValue variant="danger" label="Disk" size="large" value={94} />
    </div>
  )
}
