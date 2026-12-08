import { Button, RotateCcw, TextScramble } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
      <strong style={{ fontSize: '2rem' }}>
        {/* A new key starts it over. */}
        <TextScramble key={run}>Access granted</TextScramble>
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
