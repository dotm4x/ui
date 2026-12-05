import { Button, Tour } from '@rayscale/frontier'
import { useState } from 'react'

const steps = (
  <>
    <Tour.Step title="Welcome">A short walk through these buttons.</Tour.Step>
    <Tour.Step target="#demo-tour-create" title="Start something">
      Make a project here.
    </Tour.Step>
    <Tour.Step target="#demo-tour-share" title="Share it">
      Invite your team.
    </Tour.Step>
  </>
)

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
      <Tour open={open} onOpenChange={setOpen}>
        {steps}
      </Tour>
    </div>
  )
}
