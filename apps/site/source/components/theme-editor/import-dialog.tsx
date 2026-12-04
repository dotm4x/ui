'use client'

import { fromCss, type TTheme } from '@frontier/themes/theme'
import { Button, Dialog, Download, Textarea } from '@rayscale/frontier'
import { type ReactElement, useState } from 'react'

/** Takes a stylesheet somebody already has, to keep editing it. */
export function ImportDialog({ onChange }: { onChange: (theme: TTheme) => void }): ReactElement {
  const [open, setOpen] = useState(false)
  const [pasted, setPasted] = useState('')

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>
        <Button size="small" variant="outline">
          <Download />
          Import
        </Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Import theme</Dialog.Title>
          <Dialog.Description>Paste a theme stylesheet to keep editing it.</Dialog.Description>
        </Dialog.Header>
        <Textarea
          aria-label="Stylesheet"
          placeholder="[data-theme='mine'] { … }"
          rows={8}
          value={pasted}
          onChange={(event) => {
            setPasted(event.target.value)
          }}
        />
        <Dialog.Footer>
          <Button
            disabled={pasted.trim() === ''}
            size="small"
            onClick={() => {
              onChange(fromCss(pasted))
              setPasted('')
              setOpen(false)
            }}
          >
            Import
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  )
}
