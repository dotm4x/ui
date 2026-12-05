import { Button, type Signature, SignaturePad } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [signature, setSignature] = useState<Signature>([])

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <SignaturePad label="Signature" value={signature} onValueChange={setSignature} />
      <Button disabled={signature.length === 0}>Accept</Button>
    </div>
  )
}
