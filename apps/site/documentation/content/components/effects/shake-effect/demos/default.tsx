import { Button, Input, ShakeEffect } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [tries, setTries] = useState(0)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
      <ShakeEffect trigger={tries}>
        <Input label="Code" defaultValue="0000" invalid={tries > 0} />
      </ShakeEffect>
      <Button
        size="small"
        onClick={() => {
          setTries(tries + 1)
        }}
      >
        Check
      </Button>
    </div>
  )
}
