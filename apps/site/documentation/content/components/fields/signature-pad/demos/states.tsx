import { SignaturePad } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <SignaturePad error="Sign before sending." label="Bold stroke" strokeWidth={6} />
      <SignaturePad disabled label="Closed" placeholder="Signing is closed" />
    </div>
  )
}
