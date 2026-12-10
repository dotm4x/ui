import { Button, Inline, NumberFlow } from '@dotm4x/ui'
import { useState } from 'react'

export default function Animated() {
  const [value, setValue] = useState(1234)

  return (
    <Inline gap={4}>
      <NumberFlow value={value} />
      <Button
        variant="outline"
        onClick={() => {
          setValue((current) => current + Math.round(Math.random() * 900))
        }}
      >
        Add
      </Button>
    </Inline>
  )
}
