'use client'

import { Button, CopyButton, Input, Sheet, Tabs, Upload } from '@dotm4x/ui'
import { encodeTheme, type Theme, toCss, toThemeName } from '@dotm4x/ui-themes/theme'
import { type ReactElement, useState } from 'react'

import { HighlightedCode } from '#/components/documentation/highlighted-code.tsx'

import { download } from './download.ts'
import { files, type Kind, kinds, names } from './files.ts'

const about: { [kind in Kind]: string } = {
  theme: 'Import the file after the styles of the package, and set data-theme on the root.',
  code: 'The component that is running, as a file for your project.',
  styles: 'The styles the component uses, beside its file.',
}

/** What the project is made of, each file to copy or to download. */
export function ExportSheet({
  theme,
  code,
  css,
  onChange,
}: {
  theme: Theme
  code: string
  css: string
  onChange: (theme: Theme) => void
}): ReactElement {
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState<Kind>('theme')
  const texts = { theme: toCss(theme), code, styles: css }
  const fileOf = (kind: Kind) => (kind === 'theme' ? `${toThemeName(theme.name)}.css` : files[kind])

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
          <Sheet.Title>Export</Sheet.Title>
          <Sheet.Description>{about[kind]}</Sheet.Description>
        </Sheet.Header>
        <div className="theme-editor__export">
          <Tabs
            value={kind}
            onValueChange={(next) => {
              if (next) {
                setKind(next as Kind)
              }
            }}
          >
            <Tabs.List aria-label="What to export">
              {kinds.map((one) => (
                <Tabs.Trigger key={one} value={one}>
                  {names[one]}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            {kinds.map((one) => (
              <Tabs.Content key={one} value={one}>
                <div className="theme-editor__export">
                  {one === 'theme' && (
                    <Input
                      label="Name"
                      value={theme.name}
                      onChange={(event) => {
                        onChange({ ...theme, name: event.target.value })
                      }}
                    />
                  )}
                  <div className="theme-editor__buttons">
                    <CopyButton label="Copy" value={texts[one]} variant="primary" />
                    <Button
                      size="small"
                      variant="secondary"
                      onClick={() => {
                        download(texts[one], fileOf(one))
                      }}
                    >
                      Download
                    </Button>
                    {/* The address is only asked for in the browser, as the sheet opens. */}
                    {open && one === 'theme' && (
                      <CopyButton label="Copy link" value={address()} variant="secondary" />
                    )}
                  </div>
                  <HighlightedCode
                    code={texts[one]}
                    language={one === 'code' ? 'tsx' : 'css'}
                    title={fileOf(one)}
                  />
                </div>
              </Tabs.Content>
            ))}
          </Tabs>
        </div>
      </Sheet.Content>
    </Sheet>
  )
}
