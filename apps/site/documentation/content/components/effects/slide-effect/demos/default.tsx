import { Button, Card, RotateCcw, SlideEffect } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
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
    </div>
  )
}
