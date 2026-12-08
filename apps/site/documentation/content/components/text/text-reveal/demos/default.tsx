import { Button, RotateCcw, TextReveal } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
      <p style={{ fontSize: '1.5rem' }}>
        {/* A new key starts it over. */}
        <TextReveal key={run}>A design system you can make your own.</TextReveal>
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
