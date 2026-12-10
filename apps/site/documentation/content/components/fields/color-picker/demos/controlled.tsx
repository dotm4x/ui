import { ColorPicker, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Demo() {
  const [value, setValue] = useState('')

  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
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
    </Stack>
  )
}
