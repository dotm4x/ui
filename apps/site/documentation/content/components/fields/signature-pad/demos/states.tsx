import { SignaturePad } from '@dotm4x/ui'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-4)', width: 'min(100%, 22rem)' }}>
      <SignaturePad error="Sign before sending." label="Bold stroke" strokeWidth={6} />
      <SignaturePad disabled label="Closed" placeholder="Signing is closed" />
    </div>
  )
}
