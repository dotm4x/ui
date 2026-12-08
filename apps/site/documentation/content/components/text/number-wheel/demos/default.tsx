import { Button, NumberWheel, RotateCcw } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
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
    </div>
  )
}
