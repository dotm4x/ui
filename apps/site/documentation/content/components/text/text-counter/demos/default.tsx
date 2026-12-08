import { Button, RotateCcw, TextCounter } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
      <strong style={{ fontSize: '3rem' }}>
        {/* A new key starts it over. */}
        <TextCounter
          key={run}
          value={48250}
          format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
        />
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
