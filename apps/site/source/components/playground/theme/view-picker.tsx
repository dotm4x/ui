'use client'

import { Button, ChevronDown, ChevronLeft, ChevronRight, ChoiceGrid, Dialog } from '@dotm4x/ui'
import { type CSSProperties, type ReactElement, useState } from 'react'

import { type View, views } from './view-list.ts'

/** What the preview shows: what is written, or a screen made to judge a theme. */
export type Preview = View | 'code'

/** Your own code, drawn like the screens, as lines of it. */
const own = {
  value: 'code',
  label: 'My code',
  about: 'What you have written',
  blocks: [
    [1, 1, 5, 1, 'accent'],
    [2, 3, 8, 1, 'soft'],
    [3, 4, 6, 1, 'soft'],
    [3, 5, 8, 1, 'soft'],
    [2, 6, 4, 1, 'soft'],
    [1, 8, 2, 1, 'accent'],
  ],
} as const

// Every template, and what you wrote: one list.
const walk = [own, ...views]

function Thumb({
  view,
  mode,
  style,
}: {
  view: (typeof walk)[number]
  mode: 'dark' | 'light'
  style: CSSProperties
}): ReactElement {
  return (
    <span
      aria-hidden="true"
      className="theme-editor__thumb"
      data-mode={mode}
      data-theme="m4x"
      style={style}
    >
      {view.blocks.map(([column, row, width, height, paint], index) => (
        <span
          key={index}
          data-paint={paint}
          style={{
            gridColumn: `${String(column)} / span ${String(width)}`,
            gridRow: `${String(row)} / span ${String(height)}`,
          }}
        />
      ))}
    </span>
  )
}

/**
 * The one control of the preview: the current one, arrows to walk through them, and a gallery to
 * choose by looking, each drawn in the theme's colors.
 */
export function ViewPicker({
  value,
  onChange,
  mode,
  style,
}: {
  mode: 'dark' | 'light'
  onChange: (preview: Preview) => void
  /** The variables of the theme, for the thumbnails. */
  style: CSSProperties
  value: Preview
}): ReactElement {
  const [open, setOpen] = useState(false)
  // Thumbnails take the theme's colors only: its corners and sizes would turn them into blobs.
  const colors = Object.fromEntries(
    Object.entries(style).filter(([token]) => token.startsWith('--m4x-color-')),
  )
  const index = walk.findIndex((view) => view.value === value)
  const current = walk[index] ?? own
  const close = () => {
    // Long enough to see the border reach the card.
    setTimeout(() => {
      setOpen(false)
    }, 400)
  }

  const step = (by: number) => {
    const next = walk[(index + by + walk.length) % walk.length]

    if (next) {
      onChange(next.value)
    }
  }

  return (
    <div className="theme-editor__switcher">
      <Button
        aria-label="Previous preview"
        size="icon-small"
        variant="ghost"
        onClick={() => {
          step(-1)
        }}
      >
        <ChevronLeft />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <Dialog.Trigger>
          <Button
            aria-label={`Preview: ${current.label}`}
            className="theme-editor__current"
            size="small"
            variant="outline"
          >
            <Thumb mode={mode} style={colors} view={current} />
            <span>{current.label}</span>
            <ChevronDown />
          </Button>
        </Dialog.Trigger>
        <Dialog.Content className="theme-editor__views">
          <Dialog.Header>
            <Dialog.Title>Templates</Dialog.Title>
            <Dialog.Description>
              Each one is code you can change, with your theme on it.
            </Dialog.Description>
          </Dialog.Header>
          <ChoiceGrid
            aria-label="Templates"
            value={value}
            onValueChange={(next) => {
              const chosen = walk.find((view) => view.value === next)

              if (chosen) {
                onChange(chosen.value)
                close()
              }
            }}
          >
            {walk.map((view) => (
              <ChoiceGrid.Item key={view.value} value={view.value}>
                <ChoiceGrid.Media>
                  <Thumb mode={mode} style={colors} view={view} />
                </ChoiceGrid.Media>
                <ChoiceGrid.Title>{view.label}</ChoiceGrid.Title>
                <ChoiceGrid.Description>{view.about}</ChoiceGrid.Description>
              </ChoiceGrid.Item>
            ))}
          </ChoiceGrid>
        </Dialog.Content>
      </Dialog>
      <Button
        aria-label="Next preview"
        size="icon-small"
        variant="ghost"
        onClick={() => {
          step(1)
        }}
      >
        <ChevronRight />
      </Button>
    </div>
  )
}
