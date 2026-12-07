import { Progress } from '@rayscale/frontier'

export default function Colors() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: '100%' }}>
      <Progress variant="primary" value={50} aria-label="Primary" />
      <Progress variant="success" value={100} aria-label="Complete" />
      <Progress variant="danger" value={25} aria-label="Failing" />
    </div>
  )
}
