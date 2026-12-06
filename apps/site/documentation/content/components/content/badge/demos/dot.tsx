import { Badge } from '@rayscale/frontier'

export default function Dot() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--frontier-spacing-4)' }}>
      <Badge dot aria-label="Online" variant="success" />
      <Badge dot aria-label="Away" variant="warning" />
      <Badge dot aria-label="Busy" variant="danger" />
      <Badge dot aria-label="New" />
      <Badge size="small">12</Badge>
    </div>
  )
}
