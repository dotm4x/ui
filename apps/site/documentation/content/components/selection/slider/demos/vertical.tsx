import { Slider, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Demo() {
  const [saved, setSaved] = useState('30')

  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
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
    </Stack>
  )
}
