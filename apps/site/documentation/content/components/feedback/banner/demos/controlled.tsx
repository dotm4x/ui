import { Banner, Button } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [open, setOpen] = useState(true)

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 40rem)' }}>
      <Banner dismissible dismissLabel="Hide announcement" open={open} onOpenChange={setOpen}>
        We moved to a new address.
      </Banner>
      <Button
        disabled={open}
        variant="outline"
        onClick={() => {
          setOpen(true)
        }}
      >
        Show again
      </Button>
    </div>
  )
}
