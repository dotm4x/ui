import { Button, Card, RotateCcw, SlideEffect, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      {/* A new key starts it over. */}
      <SlideEffect key={run}>
        <Card style={{ padding: '1.5rem 2rem' }}>
          <strong>Slide in</strong>
        </Card>
      </SlideEffect>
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
