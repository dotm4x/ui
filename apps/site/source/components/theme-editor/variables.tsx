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
  Search,
} from '@rayscale/frontier'
import { type ReactElement, useState } from 'react'

import type { TToken } from '#/components/token-reference/tokens.js'

import { toHex } from './colors.js'
import { isColorToken, type TMode, type TTheme } from './theme.js'

const groups: readonly [string, string, RegExp][] = [
  ['accent', 'Accent colors', /color-(?:primary|on-primary|secondary|on-secondary)/],
  ['surfaces', 'Surfaces', /color-surface/],
  ['text', 'Text colors', /color-text/],
  ['lines', 'Borders and focus', /(?:color-(?:border|focus)|--frontier-(?:border|focus))/],
  ['status', 'Status colors', /color-(?:on-)?(?:danger|success|warning|info)/],
  ['radius', 'Corners', /--frontier-radius/],
  ['type', 'Type', /--frontier-(?:font-size|font-weight|line-height)/],
  ['sizes', 'Sizes and spacing', /--frontier-(?:control-size|icon-size|item-height|spacing)/],
  ['effects', 'Blur and duration', /--frontier-(?:blur|duration)/],
]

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

/** Every variable of the system, grouped and searchable, for what the quick choices leave out. */
export function Variables({
  tokens,
  theme,
  mode,
  valueOf,
  onChange,
}: {
  tokens: readonly TToken[]
  theme: TTheme
  mode: TMode
  /** What the preview shows for a variable. */
  valueOf: (token: string) => string
  onChange: (token: string, value: string | undefined) => void
}): ReactElement {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<string[]>([])
  const wanted = query.trim().toLowerCase()
  const shown = groups
    .map(([id, title, match]) => ({
      id,
      title,
      tokens: tokens.filter(({ name }) => match.test(name) && name.includes(wanted)),
    }))
    .filter((group) => group.tokens.length > 0)

  const field = ({ name }: TToken) => {
    const own = (isColorToken(name) ? theme[mode] : theme.shared)[name]
    const value = own ?? valueOf(name)
    const reset = own !== undefined && (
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
    )

    if (isColorToken(name)) {
      return (
        <div key={name} className="theme-editor__variable">
          <Popover>
            <Popover.Trigger>
              <Button className="theme-editor__color" variant="ghost">
                <ColorSwatch color={value || 'transparent'} label={short(name)} size="sm" />
                <span>{short(name)}</span>
              </Button>
            </Popover.Trigger>
            <Popover.Content align="start" aria-label={short(name)}>
              <ColorPicker.Root
                value={toHex(value)}
                onValueChange={(color) => {
                  onChange(name, color)
                }}
              >
                <div className="theme-editor__picker">
                  <ColorPicker.Area />
                  <ColorPicker.Slider channel="hue" />
                  <ColorPicker.Input label={short(name)} />
                </div>
              </ColorPicker.Root>
            </Popover.Content>
          </Popover>
          {reset}
        </div>
      )
    }

    const unit = unitOf(value)
    const number = Number.parseFloat(value)

    return (
      <div key={name} className="theme-editor__variable">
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
        {reset}
      </div>
    )
  }

  return (
    <div className="theme-editor__variables">
      <Input
        aria-label="Search variables"
        leadingIcon={<Search />}
        placeholder="Search variables"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
        }}
      />
      <Accordion
        type="multiple"
        // A search opens what it found.
        value={wanted ? shown.map((group) => group.id) : open}
        onValueChange={setOpen}
      >
        {shown.map((group) => (
          <Accordion.Item key={group.id} title={group.title} value={group.id}>
            <div className="theme-editor__list">{group.tokens.map(field)}</div>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}
