import { Button, Paragraph, RotateCcw, Stack, TextHighlight } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <Paragraph style={{ fontSize: '1.5rem' }}>
        {/* A new key starts it over. */}
        Ship it <TextHighlight key={run}>without surprises</TextHighlight>.
      </Paragraph>
      <Button
        size="small"
        variant="outline"
        onClick={() => {
          setRun(run + 1)
        }}
      >
        <RotateCcw />
        Replay
      </Button>
    </Stack>
  )
}
