'use client'

import { Button, CopyButton, Input, Sheet, Textarea } from '@rayscale/frontier'
import { type ReactElement, useState } from 'react'

import { HighlightedCode } from '#/components/documentation/highlighted-code.js'

import { encodeTheme, fromCss, toCss, toThemeName, type TTheme } from './theme.js'

/** The stylesheet of the theme: copy, download, share, or start from another. */
export function ExportSheet({
  theme,
  onChange,
}: {
  theme: TTheme
  onChange: (theme: TTheme) => void
}): ReactElement {
  const [open, setOpen] = useState(false)
  const [pasted, setPasted] = useState('')
  const css = toCss(theme)
  const file = `${toThemeName(theme.name)}.css`

  const download = () => {
    const url = URL.createObjectURL(new Blob([css], { type: 'text/css' }))
    const link = document.createElement('a')
    link.href = url
    link.download = file
    link.click()
    URL.revokeObjectURL(url)
  }

  const address = () =>
    `${window.location.origin}${window.location.pathname}#theme=${encodeTheme(theme)}`

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Sheet.Trigger>
        <Button size="small">Get CSS</Button>
      </Sheet.Trigger>
      <Sheet.Content size="large">
        <Sheet.Header>
          <Sheet.Title>Your theme</Sheet.Title>
          <Sheet.Description>
            Import the file after the styles of the package, and set data-theme on the root.
          </Sheet.Description>
        </Sheet.Header>
        <div className="theme-editor__export">
          <Input
            label="Name"
            value={theme.name}
            onChange={(event) => {
              onChange({ ...theme, name: event.target.value })
            }}
          />
          <div className="theme-editor__buttons">
            <CopyButton label="Copy CSS" value={css} />
            {/* The address is only asked for in the browser, as the sheet opens. */}
            {open && <CopyButton label="Copy link" value={address()} />}
            <Button size="small" variant="outline" onClick={download}>
              Download
            </Button>
          </div>
          <HighlightedCode code={css} language="css" title={file} />
          <Textarea
            label="Start from a stylesheet"
            placeholder="Paste a theme to keep editing it"
            rows={4}
            value={pasted}
            onChange={(event) => {
              setPasted(event.target.value)
            }}
          />
          <Button
            disabled={pasted.trim() === ''}
            size="small"
            variant="secondary"
            onClick={() => {
              onChange(fromCss(pasted))
              setPasted('')
              setOpen(false)
            }}
          >
            Load it
          </Button>
        </div>
      </Sheet.Content>
    </Sheet>
  )
}
