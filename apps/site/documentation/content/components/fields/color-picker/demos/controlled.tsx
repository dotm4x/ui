import { ColorPicker } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [value, setValue] = useState('')

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <ColorPicker
        format="oklch"
        label="Accent"
        placeholder="No accent"
        value={value}
        onValueChange={setValue}
      />
      <ColorPicker
        description="Used behind text."
        error={value ? undefined : 'Choose an accent first.'}
        label="Background"
      />
    </div>
  )
}
