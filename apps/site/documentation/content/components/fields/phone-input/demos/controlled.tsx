import { PhoneInput } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [value, setValue] = useState('')

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <PhoneInput defaultCountry="MX" label="Phone" value={value} onValueChange={setValue} />
      <output>{value || 'No number yet'}</output>
    </div>
  )
}
