'use client'

import { Button, Dialog, Download, Tabs, Textarea } from '@dotm4x/ui'
import { fromCss, type Theme } from '@dotm4x/ui-themes/theme'
import { type ReactElement, useState } from 'react'

import { type Kind, kinds, names } from './files.ts'

const hints: { [kind in Kind]: { text: string; placeholder: string } } = {
  theme: {
    text: 'Paste a theme stylesheet to keep editing it.',
    placeholder: "[data-theme='custom'] { … }",
  },
  code: {
    text: 'Paste a component to run it. It replaces the code.',
    placeholder: 'export default function App() { … }',
  },
  styles: {
    text: 'Paste the styles the code uses. They replace the ones written.',
    placeholder: '.screen { … }',
  },
}

/** Takes what somebody already has: a theme, a component, or its styles. */
export function ImportDialog({
  onTheme,
  onCode,
  onStyles,
}: {
  onTheme: (theme: Theme) => void
  onCode: (code: string) => void
  onStyles: (css: string) => void
}): ReactElement {
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState<Kind>('theme')
  const [pasted, setPasted] = useState<{ [kind in Kind]: string }>({
    theme: '',
    code: '',
    styles: '',
  })

  const take = () => {
    if (kind === 'theme') {
      onTheme(fromCss(pasted.theme))
    } else if (kind === 'code') {
      onCode(pasted.code)
    } else {
      onStyles(pasted.styles)
    }

    setPasted({ ...pasted, [kind]: '' })
    setOpen(false)
  }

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
          <Dialog.Title>Import</Dialog.Title>
          <Dialog.Description>{hints[kind].text}</Dialog.Description>
        </Dialog.Header>
        <Tabs
          value={kind}
          onValueChange={(next) => {
            if (next) {
              setKind(next as Kind)
            }
          }}
        >
          <Tabs.List aria-label="What to import">
            {kinds.map((one) => (
              <Tabs.Trigger key={one} value={one}>
                {names[one]}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {kinds.map((one) => (
            <Tabs.Content key={one} value={one}>
              <Textarea
                aria-label={names[one]}
                placeholder={hints[one].placeholder}
                rows={8}
                value={pasted[one]}
                onChange={(event) => {
                  setPasted({ ...pasted, [one]: event.target.value })
                }}
              />
            </Tabs.Content>
          ))}
        </Tabs>
        <Dialog.Footer>
          <Button disabled={pasted[kind].trim() === ''} size="small" onClick={take}>
            Import
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  )
}
