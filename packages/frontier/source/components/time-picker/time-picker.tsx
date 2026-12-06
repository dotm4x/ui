import { forwardRef, useId } from 'react'

import { Clock as ClockIcon } from '../../icons/index.js'
import { resolveLabelledBy } from '../../internal/helpers/resolve-labelled-by.js'
import { useLocale } from '../../internal/i18n/context.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Field } from '../field/field.js'
import { Popover } from '../popover/popover.js'

import { useTimePicker } from './hooks/use-time-picker.js'
import { messages } from './messages.js'
import { TimePickerPopup } from './parts/popup.js'
import type { TimePickerProps } from './types.js'

import './time-picker.css'

export type { TimePickerFormat, TimePickerProps } from './types.js'

/**
 * A time-of-day field that opens a popup with hour, minute, and optional
 * AM/PM choices. Each choice updates the value immediately, so the popup
 * stays open until the user closes it with Escape or an outside press.
 */
export const TimePicker = forwardRef<HTMLButtonElement, TimePickerProps>(function TimePicker(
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

  const labelId = useId()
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
  const labelledBy = resolveLabelledBy(ariaLabel, ariaLabelledBy, labelId, picker.valueId)

  return (
    <>
      {ariaLabel && (
        <span id={labelId} hidden>
          {ariaLabel}
        </span>
      )}
      <Popover open={picker.openState} onOpenChange={picker.setOpen}>
        <Popover.Trigger>
          <Field.Box
            ref={ref}
            className={classes}
            render={
              <button
                {...props}
                disabled={disabled}
                aria-labelledby={labelledBy}
                data-readonly={readOnly || undefined}
                type="button"
              />
            }
          >
            <span className="frontier-field__icon frontier-time-picker__icon" aria-hidden="true">
              <ClockIcon />
            </span>
            <span
              id={picker.valueId}
              className="frontier-field__value frontier-time-picker__value"
              data-placeholder={picker.selected === undefined ? '' : undefined}
            >
              {picker.displayText}
            </span>
          </Field.Box>
        </Popover.Trigger>
        <TimePickerPopup picker={picker} />
      </Popover>
    </>
  )
})
