import { Button, ColorPanel, Inline, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [color, setColor] = useState('#2563eb')

  return (
    <ColorPanel value={color} onValueChange={setColor}>
      <Stack style={{ width: '16rem' }}>
        <ColorPanel.Area />
        <ColorPanel.Slider channel="hue" />
        <Inline gap={0} justify="between">
          <span>{color}</span>
          <Button
            variant="outline"
            onClick={() => {
              setColor('#ef4444')
            }}
          >
            Reset to red
          </Button>
        </Inline>
      </Stack>
    </ColorPanel>
  )
}
