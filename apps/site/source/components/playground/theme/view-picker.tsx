'use client'

import {
  Button,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChoiceGrid,
  Dialog,
  Tooltip,
} from '@dotm4x/ui'
import { type CSSProperties, type ReactElement, useState } from 'react'

import { type View, views } from './view-list.ts'

/** What the preview shows: what is written, or a screen made to judge a theme. */
export type Preview = View | 'code'

/** Code that came from no template, as from a link or a demo, drawn as lines of it. */
const custom = {
  value: 'code',
  label: 'Custom',
  about: 'Code of its own',
  blocks: [
    [1, 1, 5, 1, 'accent'],
    [2, 3, 8, 1, 'soft'],
    [3, 4, 6, 1, 'soft'],
    [3, 5, 8, 1, 'soft'],
    [2, 6, 4, 1, 'soft'],
    [1, 8, 2, 1, 'accent'],
  ],
} as const

function Thumb({
  view,
  mode,
  style,
}: {
  view: (typeof views)[number] | typeof custom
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
  const index = views.findIndex((view) => view.value === value)
  const current = views[index] ?? custom
  const close = () => {
    // Long enough to see the border reach the card.
    setTimeout(() => {
      setOpen(false)
    }, 400)
  }

  const step = (by: number) => {
    // From code of its own, forward is the first template and back is the last.
    const from = index < 0 && by < 0 ? 0 : index
    const next = views[(from + by + views.length) % views.length]

    if (next) {
      onChange(next.value)
    }
  }

  return (
    <div className="theme-editor__switcher">
      <Tooltip content="Previous template">
        <Button
          aria-label="Previous template"
          size="icon-small"
          variant="ghost"
          onClick={() => {
            step(-1)
          }}
        >
          <ChevronLeft />
        </Button>
      </Tooltip>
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
              Each one is code to change, with the theme on it. Undo brings the last one back.
            </Dialog.Description>
          </Dialog.Header>
          <ChoiceGrid
            aria-label="Templates"
            value={value}
            onValueChange={(next) => {
              const chosen = views.find((view) => view.value === next)

              if (chosen) {
                onChange(chosen.value)
                close()
              }
            }}
          >
            {views.map((view) => (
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
      <Tooltip content="Next template">
        <Button
          aria-label="Next template"
          size="icon-small"
          variant="ghost"
          onClick={() => {
            step(1)
          }}
        >
          <ChevronRight />
        </Button>
      </Tooltip>
    </div>
  )
}
