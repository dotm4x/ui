import { type ButtonHTMLAttributes, forwardRef, useId, useMemo, useState } from 'react'

import { CalendarDays as CalendarIcon } from '../../../icons/index.js'
import { resolveLabelledBy } from '../../internal/helpers/resolve-labelled-by.js'
import { useLocale } from '../../internal/i18n/context.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Popover } from '../../overlays/popover/popover.js'
import { Calendar } from '../../selection/calendar/calendar.js'
import { Field } from '../field/field.js'

import { messages } from './messages.js'

/** Props for {@link DatePicker}, in addition to native `button` attributes. */
export type DatePickerProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'defaultValue' | 'type' | 'value'
> & {
  /** Selected date for controlled use. `null` means no date is selected. Omit it to let the picker manage its own selection. */
  value?: Date | null | undefined
  /**
   * Selected date when uncontrolled. Defaults to no selection.
   * @default `null`
   */
  defaultValue?: Date | null | undefined
  /** Called with the newly selected date. Not called when the selected date is chosen again. */
  onValueChange?: ((date: Date) => void) | undefined
  /** Controlled open state of the calendar popup. Omit it to let the picker manage its own state. */
  open?: boolean | undefined
  /**
   * Initial open state when uncontrolled. Defaults to `false`.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /** Called with the requested open state when the calendar opens or closes. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /**
   * Prevents interaction. The trigger is disabled and the calendar cannot open.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Shows the selected date without allowing a change. The calendar cannot open.
   * @default `false`
   */
  readOnly?: boolean | undefined
  /** Earliest selectable date. Only its calendar day is used. */
  minDate?: Date | undefined
  /** Latest selectable date. Only its calendar day is used. */
  maxDate?: Date | undefined
  /** Returns `true` for dates that cannot be selected. */
  isDateDisabled?: ((date: Date) => boolean) | undefined
  /**
   * Text shown in the trigger when no date is selected. Defaults to `Select a date`, translated.
   * @default The word for `'Select a date'` in the language
   */
  placeholder?: string | undefined
  /**
   * BCP 47 locale used to format the selected date and the calendar. Defaults to the runtime locale.
   * @default locale of the user
   */
  locale?: string | undefined
  /**
   * Formats the selected date for the trigger. Replaces the default locale-aware format.
   * @default locale format
   */
  formatDate?: ((date: Date) => string) | undefined
}

/**
 * A date field that opens a {@link Calendar} in a {@link Popover}. Selecting an
 * enabled date updates the value, reports it, and closes the calendar.
 */
export const DatePicker = forwardRef<HTMLButtonElement, DatePickerProps>(function DatePicker(
  {
    value: valueProp,
    defaultValue = null,
    onValueChange,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    disabled = false,
    readOnly = false,
    minDate,
    maxDate,
    isDateDisabled,
    placeholder: placeholderProp,
    locale: localeProp,
    formatDate,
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
  const placeholder = placeholderProp ?? text.selectDate

  const labelId = useId()
  const valueId = useId()
  const [internalValue, setInternalValue] = useState(defaultValue)
  const [internalOpen, setInternalOpen] = useState(defaultOpen)

  const valueControlled = valueProp !== undefined
  const value = valueControlled ? valueProp : internalValue
  const interactive = !disabled && !readOnly
  const openState = interactive && (openProp ?? internalOpen)

  const formatter = useMemo(
    () => new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }),
    [locale],
  )
  const displayText = value ? (formatDate?.(value) ?? formatter.format(value)) : placeholder

  const setOpen = (nextOpen: boolean) => {
    if (!interactive) {
      return
    }

    if (openProp === undefined) {
      setInternalOpen(nextOpen)
    }

    onOpenChange?.(nextOpen)
  }

  const handleSelect = (date: Date) => {
    if (!valueControlled) {
      setInternalValue(date)
    }

    onValueChange?.(date)
    setOpen(false)
  }

  const classes = ['m4x-date-picker__trigger', className].filter(Boolean).join(' ')
  const labelledBy = resolveLabelledBy(ariaLabel, ariaLabelledBy, labelId, valueId)

  return (
    <>
      {ariaLabel && (
        <span id={labelId} hidden>
          {ariaLabel}
        </span>
      )}
      <Popover open={openState} onOpenChange={setOpen}>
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
            <span className="m4x-field__icon m4x-date-picker__icon" aria-hidden="true">
              <CalendarIcon />
            </span>
            <span
              id={valueId}
              className="m4x-field__value m4x-date-picker__value"
              data-placeholder={value ? undefined : ''}
            >
              {displayText}
            </span>
          </Field.Box>
        </Popover.Trigger>
        <Popover.Content aria-label={text.chooseDate} align="start">
          <Calendar
            value={value}
            onValueChange={handleSelect}
            minDate={minDate}
            maxDate={maxDate}
            isDateDisabled={isDateDisabled}
            locale={locale}
          />
        </Popover.Content>
      </Popover>
    </>
  )
})
