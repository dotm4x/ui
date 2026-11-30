import { Button, Tour, type TTourStep } from '@rayscale/frontier'
import { useState } from 'react'

const steps: readonly TTourStep[] = [
  { title: 'Welcome', description: 'A short walk through these buttons.' },
  { target: '#demo-tour-create', title: 'Start something', description: 'Make a project here.' },
  { target: '#demo-tour-share', title: 'Share it', description: 'Invite your team.' },
]

export default function Default() {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--frontier-spacing-3)' }}>
      <Button id="demo-tour-create" variant="outline">
        New project
      </Button>
      <Button id="demo-tour-share" variant="outline">
        Share
      </Button>
      <Button
        onClick={() => {
          setOpen(true)
        }}
      >
        Take the tour
      </Button>
      <Tour open={open} steps={steps} onOpenChange={setOpen} />
    </div>
  )
}
