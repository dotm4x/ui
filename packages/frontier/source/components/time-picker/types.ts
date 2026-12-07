import type { InputHTMLAttributes } from 'react'

/** Display format for the trigger and the popup. */
export type TimePickerFormat = '12h' | '24h'

/**
 * Props for {@link TimePicker}, in addition to native `input` attributes.
 *
 * Values use the normalized `HH:mm` 24-hour string format, for example
 * `"09:30"` or `"23:05"`, regardless of `format`.
 */
export type TimePickerProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'defaultValue' | 'type' | 'value'
> & {
  /** Selected time as `HH:mm` for controlled use. `null` or an invalid string shows the placeholder. Omit it to let the picker manage its own selection. */
  value?: string | null | undefined
  /**
   * Selected time as `HH:mm` when uncontrolled. Defaults to no selection.
   * @default `null`
   */
  defaultValue?: string | null | undefined
  /** Called with the newly selected time as `HH:mm`. Not called when the selection is unchanged. */
  onValueChange?: ((time: string) => void) | undefined
  /** Controlled open state of the popup. Omit it to let the picker manage its own state. */
  open?: boolean | undefined
  /**
   * Initial open state when uncontrolled. Defaults to `false`.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /** Called with the requested open state when the popup opens or closes. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /**
   * Prevents interaction. The field is disabled and the popup cannot open.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Shows the selected time without allowing a change. The popup cannot open.
   * @default `false`
   */
  readOnly?: boolean | undefined
  /**
   * Text shown in the trigger when no time is selected. Defaults to `Select a time`.
   * @default `'Select a time'`
   */
  placeholder?: string | undefined
  /**
   * Hour display. `24h` shows 00 to 23 without a period column. `12h` shows 1 to 12 with an AM/PM column. Defaults to `24h`.
   * @default `'24h'`
   */
  format?: TimePickerFormat | undefined
  /**
   * Minute increment offered in the popup. Must be a whole number that divides 60. Defaults to `1`.
   * @default `1`
   */
  minuteStep?: number | undefined
  /** Earliest selectable time as `HH:mm`, inclusive. */
  minTime?: string | undefined
  /** Latest selectable time as `HH:mm`, inclusive. Must not be earlier than `minTime`. Ranges that cross midnight are not supported. */
  maxTime?: string | undefined
  /**
   * Times offered as shortcuts under the columns, as `HH:mm`. An empty list hides them.
   * @default `['09:00', '12:00', '18:00']`
   */
  presets?: readonly string[] | undefined
  /**
   * BCP 47 locale used for the AM and PM labels. Defaults to the runtime locale.
   * @default locale of the user
   */
  locale?: string | undefined
}

export type Period = 'am' | 'pm'

export interface TimeConstraints {
  step: number
  min?: number | undefined
  max?: number | undefined
}

export type DayPeriodLabels = { [TKey in Period]: string }
