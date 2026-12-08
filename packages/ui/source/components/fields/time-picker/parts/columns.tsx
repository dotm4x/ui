import type { ReactElement, ReactNode } from 'react'

import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { CurrentRail } from '../../../internal/primitives/current-rail/current-rail.js'
import { useRevealSelection } from '../helpers/reveal-selection.js'

import '../../../internal/styles/visually-hidden.css'

interface TimeColumnProps {
  legend: string
  children: ReactNode
}

export function TimeColumn({ legend, children }: TimeColumnProps): ReactElement {
  const list = useRevealSelection()

  return (
    <fieldset className="m4x-time-picker__column">
      <legend className="m4x-time-picker__legend">{legend}</legend>
      <div className="m4x-time-picker__list" ref={list}>
        <AnimatedHighlight followTargetShape />
        {children}
        <CurrentRail selector="[data-selected]" />
      </div>
    </fieldset>
  )
}

interface TimeOptionProps {
  name: string
  value: string
  label: string
  checked: boolean
  disabled: boolean
  highlighted: boolean
  onHover: (hovering: boolean) => void
  onSelect: () => void
}

export function TimeOption({
  name,
  value,
  label,
  checked,
  disabled,
  highlighted,
  onHover,
  onSelect,
}: TimeOptionProps): ReactElement {
  return (
    <label
      className="m4x-time-picker__option"
      data-selected={checked ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-highlighted={highlighted ? '' : undefined}
      onPointerEnter={() => {
        onHover(true)
      }}
      onPointerLeave={() => {
        onHover(false)
      }}
    >
      <input
        className="m4x-time-picker__input m4x-visually-hidden"
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onSelect}
      />
      <span>{label}</span>
    </label>
  )
}
