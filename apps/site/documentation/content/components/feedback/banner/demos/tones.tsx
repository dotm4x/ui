import { Banner, Bell } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 40rem)' }}>
      <Banner variant="info">A new version is available.</Banner>
      <Banner variant="success">Your changes are live.</Banner>
      <Banner icon={<Bell aria-hidden="true" />} variant="danger">
        Payments are failing.
      </Banner>
    </div>
  )
}
