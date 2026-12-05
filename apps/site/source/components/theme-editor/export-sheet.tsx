'use client'

import { encodeTheme, toCss, toThemeName, type TTheme } from '@frontier/themes/theme'
import { Button, CopyButton, Input, Sheet, Upload } from '@rayscale/frontier'
import { type ReactElement, useState } from 'react'

import { HighlightedCode } from '#/components/documentation/highlighted-code.tsx'

import { downloadCss } from './download.ts'

/** The stylesheet of the theme: copy, download, or share. */
export function ExportSheet({
  theme,
  onChange,
}: {
  theme: TTheme
  onChange: (theme: TTheme) => void
}): ReactElement {
  const [open, setOpen] = useState(false)
  const css = toCss(theme)
  const file = `${toThemeName(theme.name)}.css`

  const address = () =>
    `${window.location.origin}${window.location.pathname}#theme=${encodeTheme(theme)}`

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Sheet.Trigger>
        <Button size="small">
          <Upload />
          Export
        </Button>
      </Sheet.Trigger>
      <Sheet.Content size="large">
        <Sheet.Header>
          <Sheet.Title>Export theme</Sheet.Title>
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
            <CopyButton label="Copy CSS" value={css} variant="primary" />
            <Button
              size="small"
              variant="secondary"
              onClick={() => {
                downloadCss(css, file)
              }}
            >
              Download
            </Button>
            {/* The address is only asked for in the browser, as the sheet opens. */}
            {open && <CopyButton label="Copy link" value={address()} variant="secondary" />}
          </div>
          <HighlightedCode code={css} language="css" title={file} />
        </div>
      </Sheet.Content>
    </Sheet>
  )
}
