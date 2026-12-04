'use client'

import { Button, ChevronDown, ChevronLeft, ChevronRight, Dialog } from '@rayscale/frontier'
import { type CSSProperties, type ReactElement, useState } from 'react'

import { type TView, views } from './view-list.js'

function Thumb({
  view,
  mode,
  style,
}: {
  view: (typeof views)[number]
  mode: 'dark' | 'light'
  style: CSSProperties
}): ReactElement {
  return (
    <span
      aria-hidden="true"
      className="theme-editor__thumb"
      data-mode={mode}
      data-theme="frontier"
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
  value: TView
  onChange: (view: TView) => void
  mode: 'dark' | 'light'
  /** The variables of the theme, for the thumbnails. */
  style: CSSProperties
}): ReactElement {
  const [open, setOpen] = useState(false)
  const index = views.findIndex((view) => view.value === value)
  const current = views[index] ?? views[0]
  const step = (by: number) => {
    const next = views[(index + by + views.length) % views.length]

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
            <Thumb mode={mode} style={style} view={current} />
            <span>{current.label}</span>
            <ChevronDown />
          </Button>
        </Dialog.Trigger>
        <Dialog.Content className="theme-editor__views">
          <Dialog.Header>
            <Dialog.Title>Previews</Dialog.Title>
            <Dialog.Description>See your theme on a different kind of screen.</Dialog.Description>
          </Dialog.Header>
          <ul className="theme-editor__gallery">
            {views.map((view) => (
              <li key={view.value}>
                <button
                  aria-pressed={view.value === value}
                  className="theme-editor__view-card"
                  type="button"
                  onClick={() => {
                    onChange(view.value)
                    setOpen(false)
                  }}
                >
                  <Thumb mode={mode} style={style} view={view} />
                  <strong>{view.label}</strong>
                  <small>{view.about}</small>
                </button>
              </li>
            ))}
          </ul>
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
