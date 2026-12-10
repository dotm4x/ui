import { Button, NumberWheel, RotateCcw, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <strong style={{ fontSize: '2.5rem' }}>
        {/* A new key starts it over. */}
        <NumberWheel key={run} value={2026} format={{ useGrouping: false }} />
      </strong>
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
