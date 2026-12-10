import { Button, Paragraph, RotateCcw, Stack, TextTyping } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <Paragraph style={{ fontSize: '1.5rem' }}>
        {/* A new key starts it over. */}
        We build{' '}
        <TextTyping key={run}>
          {['interfaces.', 'design systems.', 'tools people like.']}
        </TextTyping>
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
