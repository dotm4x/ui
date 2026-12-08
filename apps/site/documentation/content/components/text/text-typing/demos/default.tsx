import { Button, RotateCcw, TextTyping } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
      <p style={{ fontSize: '1.5rem' }}>
        {/* A new key starts it over. */}
        We build{' '}
        <TextTyping key={run}>
          {['interfaces.', 'design systems.', 'tools people like.']}
        </TextTyping>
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
