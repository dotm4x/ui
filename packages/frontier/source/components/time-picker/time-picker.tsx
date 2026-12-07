import { forwardRef, useState } from 'react'

import { ChevronDown, Clock as ClockIcon } from '../../icons/index.js'
import { useLocale } from '../../internal/i18n/context.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Field } from '../field/field.js'
import { Popover } from '../popover/popover.js'

import { parseTyped } from './helpers/parse-typed.js'
import { useTimePicker } from './hooks/use-time-picker.js'
import { messages } from './messages.js'
import { TimePickerPopup } from './parts/popup.js'
import type { TimePickerProps } from './types.js'

import './time-picker.css'

export type { TimePickerFormat, TimePickerProps } from './types.js'

const defaultPresets = ['09:00', '12:00', '18:00'] as const

/**
 * A time-of-day field: people type the time, or open a popup with hour, minute, and optional
 * AM/PM choices. Each choice updates the value immediately, so the popup
 * stays open until the user closes it with Escape or an outside press.
 */
export const TimePicker = forwardRef<HTMLInputElement, TimePickerProps>(function TimePicker(
  {
    value,
    defaultValue = null,
    onValueChange,
    open,
    defaultOpen = false,
    onOpenChange,
    disabled = false,
    readOnly = false,
    placeholder: placeholderProp,
    format = '24h',
    minuteStep = 1,
    minTime,
    maxTime,
    presets = defaultPresets,
    locale: localeProp,
    className,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    ...props
  },
  ref,
) {
  const providedLocale = useLocale()
  const locale = localeProp ?? providedLocale
  const text = useMessages(messages)
  const placeholder = placeholderProp ?? text.selectTime

  const picker = useTimePicker({
    value,
    defaultValue,
    onValueChange,
    open,
    defaultOpen,
    onOpenChange,
    disabled,
    readOnly,
    placeholder,
    format,
    minuteStep,
    minTime,
    maxTime,
    locale,
  })

  const classes = ['frontier-time-picker__trigger', className].filter(Boolean).join(' ')
  const [draft, setDraft] = useState<string | null>(null)

  // What was typed counts when people leave the field or press Enter. Anything else is undone.
  const commitDraft = () => {
    const typed = draft === null ? undefined : parseTyped(draft, format, picker.dayPeriods)
    setDraft(null)

    if (typed !== undefined) {
      picker.selectTime(typed)
    }
  }

  return (
    <>
      <Popover open={picker.openState} onOpenChange={picker.setOpen}>
        <Field.Box className={classes}>
          <span className="frontier-field__icon frontier-time-picker__icon" aria-hidden="true">
            <ClockIcon />
          </span>
          <input
            {...props}
            ref={ref}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            autoComplete="off"
            className="frontier-field__control frontier-time-picker__value"
            disabled={disabled}
            inputMode="text"
            placeholder={placeholder}
            readOnly={readOnly}
            type="text"
            value={draft ?? (picker.selected === undefined ? '' : picker.displayText)}
            onBlur={(event) => {
              props.onBlur?.(event)
              commitDraft()
            }}
            onChange={(event) => {
              props.onChange?.(event)
              setDraft(event.target.value)
            }}
            onKeyDown={(event) => {
              props.onKeyDown?.(event)

              if (event.defaultPrevented) {
                return
              }

              if (event.key === 'Enter') {
                commitDraft()
              } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault()
                const step = event.key === 'ArrowUp' ? minuteStep : -minuteStep
                setDraft(null)
                picker.selectTime(((picker.selected ?? 0) + step + 1440) % 1440)
              }
            }}
          />
          <Popover.Trigger>
            <button
              data-icon-press=""
              aria-label={text.chooseTime}
              className="frontier-time-picker__open"
              disabled={disabled || readOnly}
              type="button"
            >
              <ChevronDown aria-hidden="true" />
            </button>
          </Popover.Trigger>
        </Field.Box>
        <TimePickerPopup picker={picker} presets={presets} />
      </Popover>
    </>
  )
})
