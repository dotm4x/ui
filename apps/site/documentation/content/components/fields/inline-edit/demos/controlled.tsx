import { InlineEdit, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Demo() {
  const [value, setValue] = useState('Design')
  const [cancelled, setCancelled] = useState(false)

  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <InlineEdit
        label="Team name"
        validate={(next) => (next.trim() ? undefined : 'A name is required.')}
        value={value}
        onCancel={() => {
          setCancelled(true)
        }}
        onValueChange={setValue}
      />
      <output>{cancelled ? 'Change cancelled' : `Saved: ${value}`}</output>
    </Stack>
  )
}
