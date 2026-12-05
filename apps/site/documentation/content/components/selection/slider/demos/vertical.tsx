import { Slider } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [saved, setSaved] = useState('30')

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <Slider
        defaultValue={30}
        label="Level"
        largeStep={20}
        orientation="vertical"
        onValueCommitted={(next) => {
          setSaved(String(next))
        }}
      />
      <output>Saved: {saved}</output>
    </div>
  )
}
