import { Button, RotateCcw, TextHighlight } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
      <p style={{ fontSize: '1.5rem' }}>
        {/* A new key starts it over. */}
        Ship it <TextHighlight key={run}>without surprises</TextHighlight>.
      </p>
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
