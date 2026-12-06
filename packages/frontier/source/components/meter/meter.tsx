import { Meter as BaseMeter } from '@base-ui/react/meter'
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import { useLocale } from '../../internal/i18n/context.js'

import './meter.css'

/** Bar thickness preset. */
export type MeterSize = 'small' | 'medium' | 'large'

/** What the amount means, which sets its color. */
export type MeterVariant = 'primary' | 'success' | 'danger'

/** Props for a bar that shows an amount within a known range. */
export type MeterProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'color' | 'role'> & {
  /** The amount. It is kept between `min` and `max`. */
  value: number
  /**
   * What the amount means. Defaults to `primary`.
   * @default `'primary'`
   */
  variant?: MeterVariant | undefined
  /**
   * How the number is written, as the options of `Intl.NumberFormat`. Defaults to a percent.
   * @default Percent
   */
  format?: Intl.NumberFormatOptions | undefined
  /** Visible label of the meter. Pass `aria-label` when there is none. */
  label?: ReactNode | undefined
  /** Language the number is written in. */
  locale?: Intl.LocalesArgument | undefined
  /**
   * TValue of a full bar. Defaults to `100`.
   * @default `100`
   */
  max?: number | undefined
  /**
   * TValue of an empty bar. Defaults to `0`.
   * @default `0`
   */
  min?: number | undefined
  /**
   * Shows the number beside the label.
   * @default `false`
   */
  showValue?: boolean | undefined
  /**
   * Bar thickness preset. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: MeterSize | undefined
}

/**
 * Renders a bar that shows how much of a known range an amount takes, such as the storage used.
 * It looks like a linear `Progress`, which is for a task that moves towards its end instead. It
 * forwards its ref to the element with the `meter` role. It is built on Base UI.
 */
export const Meter = forwardRef<HTMLDivElement, MeterProps>(function Meter(
  {
    className,
    format,
    label,
    locale: localeProp,
    max = 100,
    min = 0,
    showValue = false,
    size = 'medium',
    value,
    variant = 'primary',
    ...props
  },
  ref,
) {
  const providedLocale = useLocale()
  const locale = localeProp ?? providedLocale
  return (
    <BaseMeter.Root
      {...props}
      {...omitUndefined({ format, locale })}
      ref={ref}
      className={classNames(
        'frontier-meter',
        `frontier-meter--${size}`,
        `frontier-meter--${variant}`,
        className,
      )}
      max={max}
      min={min}
      value={Math.min(Math.max(value, min), max)}
    >
      {label && <BaseMeter.Label className="frontier-meter__label">{label}</BaseMeter.Label>}
      {showValue && <BaseMeter.Value className="frontier-meter__value" />}
      <BaseMeter.Track className="frontier-meter__track">
        <BaseMeter.Indicator className="frontier-meter__indicator" />
      </BaseMeter.Track>
    </BaseMeter.Root>
  )
})
