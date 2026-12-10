import {
  Button,
  ChevronDown,
  Collapsible,
  ColorPanel,
  ColorSwatch,
  Inline,
  Input,
  Popover,
  RotateCcw,
  Slider,
} from '@dotm4x/ui'
import { isColorToken, isSafeValue, type Mode, type Theme } from '@dotm4x/ui-themes/theme'
import { type ReactElement, useState } from 'react'

import { toHex } from './colors.ts'
import { LiveColorPicker } from './live-color-picker.tsx'
import type { TokenGroup } from './token-groups.ts'
import { rangeOf, tokenLabel } from './token-label.ts'

/** A value typed by hand; the theme takes it on Enter or on leaving the field. */
function TextValue({
  label,
  value,
  onCommit,
  leading,
}: {
  label: string
  value: string
  onCommit: (value: string) => void
  leading?: ReactElement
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
      leadingIcon={leading}
      leadingIconInteractive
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

const unitOf = (value: string) => /[a-z%]+$/i.exec(value)?.[0] ?? ''

/** A slider and a field for one number. Dragging only paints; letting go changes the theme. */
function NumberValue({
  name,
  value,
  onPreview,
  onCommit,
}: {
  name: string
  value: string
  onPreview: (value: string) => void
  onCommit: (value: string) => void
}): ReactElement {
  const [draft, setDraft] = useState<number>()
  const unit = unitOf(value)
  const number = draft ?? Number.parseFloat(value)
  const label = tokenLabel(name)

  return (
    <div className="theme-editor__number">
      <Slider
        {...rangeOf(name, unit, Number.parseFloat(value))}
        thumbLabels={[`${label} slider`]}
        value={number}
        onValueChange={(next) => {
          if (typeof next === 'number') {
            setDraft(next)
            onPreview(`${String(next)}${unit}`)
          }
        }}
        onValueCommitted={(next) => {
          setDraft(undefined)

          if (typeof next === 'number') {
            onCommit(`${String(next)}${unit}`)
          }
        }}
      />
      <TextValue label={label} value={`${String(number)}${unit}`} onCommit={onCommit} />
    </div>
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
  groups: readonly TokenGroup[]
  theme: Theme
  mode: Mode
  /** What the preview shows for a variable. */
  valueOf: (token: string) => string
  onChange: (token: string, value: string | undefined) => void
  /** Paints values without changing the theme yet. */
  onPreview: (values: { [token: string]: string }) => void
  /** Opens every group, as for the results of a search. */
  expanded?: boolean
}): ReactElement {
  const [open, setOpen] = useState<string[]>(() => groups.slice(0, 1).map((group) => group.id))
  const ownOf = (name: string) => (isColorToken(name) ? theme[mode] : theme.shared)[name]

  const control = (name: string, value: string) => {
    const label = tokenLabel(name)
    const commit = (next: string) => {
      onChange(name, next)
    }

    if (isColorToken(name)) {
      return (
        <TextValue
          label={label}
          leading={
            <Popover>
              <Popover.Trigger>
                <Button
                  aria-label={`Pick ${label}`}
                  className="theme-editor__swatch"
                  size="icon-small"
                  variant="ghost"
                >
                  <ColorSwatch color={value || 'transparent'} label={label} size="small" />
                </Button>
              </Popover.Trigger>
              <Popover.Content align="start" aria-label={label}>
                <LiveColorPicker
                  value={toHex(value)}
                  onCommit={commit}
                  onPreview={(color) => {
                    onPreview({ [name]: color })
                  }}
                >
                  <div className="theme-editor__picker">
                    <ColorPanel.Area />
                    <ColorPanel.Slider channel="hue" />
                    <ColorPanel.Input label={`${label} color`} />
                  </div>
                </LiveColorPicker>
              </Popover.Content>
            </Popover>
          }
          value={value}
          onCommit={commit}
        />
      )
    }

    // Lists, functions and words are not numbers: typed as they are.
    return /^-?[\d.]+[a-z%]*$/i.test(value) ? (
      <NumberValue
        name={name}
        value={value}
        onCommit={commit}
        onPreview={(next) => {
          onPreview({ [name]: next })
        }}
      />
    ) : (
      <TextValue label={label} value={value} onCommit={commit} />
    )
  }

  const row = (name: string) => {
    const own = ownOf(name)

    return (
      <div key={name} className="theme-editor__variable">
        <span className="theme-editor__name" title={name}>
          {tokenLabel(name)}
        </span>
        {/* The slot is there with or without the button, so the field never changes size. */}
        <Inline render={<span />} gap={0} wrap={false} align="stretch" justify="center">
          {own !== undefined && (
            <Button
              aria-label={`Reset ${tokenLabel(name)}`}
              size="icon-small"
              variant="ghost"
              onClick={() => {
                onChange(name, undefined)
              }}
            >
              <RotateCcw />
            </Button>
          )}
        </Inline>
        {control(name, own ?? valueOf(name))}
      </div>
    )
  }

  return (
    <div className="theme-editor__variables">
      {groups.map((group) => {
        const changed = group.names.filter((name) => ownOf(name) !== undefined).length

        return (
          <Collapsible
            key={group.id}
            open={expanded || open.includes(group.id)}
            onOpenChange={(next) => {
              setOpen(next ? [...open, group.id] : open.filter((id) => id !== group.id))
            }}
          >
            <Collapsible.Trigger className="theme-editor__group">
              <span>{group.title}</span>
              {changed > 0 && <small>{changed} changed</small>}
              <ChevronDown />
            </Collapsible.Trigger>
            <Collapsible.Content>
              <div className="theme-editor__list">{group.names.map(row)}</div>
            </Collapsible.Content>
          </Collapsible>
        )
      })}
    </div>
  )
}
