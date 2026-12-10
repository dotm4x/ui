import { Rating, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [value, setValue] = useState(3)

  return (
    <Stack gap={3} align="start">
      <Rating label="Rate this recipe" value={value} onValueChange={setValue} />
      <span>Rated {value} of 5.</span>
    </Stack>
  )
}
