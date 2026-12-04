'use client'

import {
  Accordion,
  Button,
  ColorPicker,
  ColorSwatch,
  Input,
  NumberField,
  Popover,
  RotateCcw,
} from '@rayscale/frontier'
import { type ReactElement, useState } from 'react'

import { toHex } from './colors.js'
import { LiveColorPicker } from './live-color-picker.js'
import { isColorToken, isSafeValue, type TMode, type TTheme } from './theme.js'
import type { TTokenGroup } from './token-groups.js'

const short = (token: string) => token.replace(/^--frontier-(?:color-)?/, '')

function unitOf(value: string): string {
  return /[a-z%]+$/i.exec(value)?.[0] ?? ''
}

function stepOf(unit: string, token: string): number {
  if (unit === 'rem') {
    return 0.0625
  }

  if (token.includes('line-height')) {
    return 0.05
  }

  return token.includes('font-weight') ? 100 : 1
}

/** A value typed by hand; the theme takes it on Enter or on leaving the field. */
function TextValue({
  label,
  value,
  onCommit,
}: {
  label: string
  value: string
  onCommit: (value: string) => void
}): ReactElement {
  const [draft, setDraft] = useState<string>()
  const commit = () => {
    const next = draft?.trim()
    setDraft(undefined)

    if (next && next !== value && isSafeValue(next)) {
      onCommit(next)
    }
  }

  return (
    <Input
      aria-label={label}
      className="theme-editor__text"
      spellCheck={false}
      value={draft ?? value}
      onBlur={commit}
      onChange={(event) => {
        setDraft(event.target.value)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          commit()
        }
      }}
    />
  )
}

/** The variables of one tab, grouped, for what the quick choices leave out. */
export function Variables({
  groups,
  expanded = false,
  theme,
  mode,
  valueOf,
  onChange,
  onPreview,
}: {
  groups: readonly TTokenGroup[]
  theme: TTheme
  mode: TMode
  /** What the preview shows for a variable. */
  valueOf: (token: string) => string
  onChange: (token: string, value: string | undefined) => void
  /** Paints values without changing the theme yet. */
  onPreview: (values: { [token: string]: string }) => void
  /** Opens every group, as for the results of a search. */
  expanded?: boolean
}): ReactElement {
  const [open, setOpen] = useState<string[]>(() => groups.slice(0, 1).map((group) => group.id))

  const field = (name: string) => {
    const own = (isColorToken(name) ? theme[mode] : theme.shared)[name]
    const value = own ?? valueOf(name)
    // The slot is there with or without the button, so the field never changes size.
    const reset = (
      <span className="theme-editor__reset">
        {own !== undefined && (
          <Button
            aria-label={`Reset ${short(name)}`}
            size="icon-small"
            variant="ghost"
            onClick={() => {
              onChange(name, undefined)
            }}
          >
            <RotateCcw />
          </Button>
        )}
      </span>
    )

    if (isColorToken(name)) {
      return (
        <div key={name} className="theme-editor__variable">
          <Popover>
            <Popover.Trigger>
              <Button
                aria-label={`Pick ${short(name)}`}
                className="theme-editor__color"
                size="icon-small"
                variant="ghost"
              >
                <ColorSwatch color={value || 'transparent'} label={short(name)} size="sm" />
              </Button>
            </Popover.Trigger>
            <Popover.Content align="start" aria-label={short(name)}>
              <LiveColorPicker
                value={toHex(value)}
                onPreview={(color) => {
                  onPreview({ [name]: color })
                }}
                onCommit={(color) => {
                  onChange(name, color)
                }}
              >
                <div className="theme-editor__picker">
                  <ColorPicker.Area />
                  <ColorPicker.Slider channel="hue" />
                  <ColorPicker.Input label={`${short(name)} color`} />
                </div>
              </LiveColorPicker>
            </Popover.Content>
          </Popover>
          <span className="theme-editor__name">{short(name)}</span>
          {reset}
          <TextValue
            label={short(name)}
            value={value}
            onCommit={(next) => {
              onChange(name, next)
            }}
          />
        </div>
      )
    }

    // Lists, functions and words are not numbers: typed as they are.
    if (!/^-?[\d.]+[a-z%]*$/i.test(value)) {
      return (
        <div key={name} className="theme-editor__variable">
          <span className="theme-editor__name">{short(name)}</span>
          {reset}
          <TextValue
            label={short(name)}
            value={value}
            onCommit={(next) => {
              onChange(name, next)
            }}
          />
        </div>
      )
    }

    const unit = unitOf(value)
    const number = Number.parseFloat(value)

    return (
      <div key={name} className="theme-editor__variable">
        {reset}
        <NumberField
          label={unit ? `${short(name)} (${unit})` : short(name)}
          min={name.includes('offset') ? -8 : 0}
          step={stepOf(unit, name)}
          value={Number.isFinite(number) ? number : null}
          format={{ maximumFractionDigits: 4 }}
          onValueChange={(next) => {
            onChange(name, next === null ? undefined : `${String(next)}${unit}`)
          }}
        />
      </div>
    )
  }

  return (
    <div className="theme-editor__variables">
      <Accordion
        type="multiple"
        value={expanded ? groups.map((group) => group.id) : open}
        onValueChange={setOpen}
      >
        {groups.map((group) => (
          <Accordion.Item key={group.id} title={group.title} value={group.id}>
            <div className="theme-editor__list">{group.names.map(field)}</div>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}
