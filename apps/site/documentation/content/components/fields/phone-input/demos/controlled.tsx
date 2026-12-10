import { PhoneInput, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Demo() {
  const [value, setValue] = useState('')

  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <PhoneInput defaultCountry="MX" label="Phone" value={value} onValueChange={setValue} />
      <output>{value || 'No number yet'}</output>
    </Stack>
  )
}
