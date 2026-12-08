import { Button, Card, RotateCcw, ZoomEffect } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
      {/* A new key starts it over. */}
      <ZoomEffect key={run}>
        <Card style={{ padding: '1.5rem 2rem' }}>
          <strong>Zoom in</strong>
        </Card>
      </ZoomEffect>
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
