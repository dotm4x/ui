import { Meter as BaseMeter } from '@base-ui/react/meter'
import { type CSSProperties, forwardRef, type HTMLAttributes, type ReactNode } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { TCssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import {
  resolveColor,
  resolveThickness,
  resolveTrackColor,
} from '../../internal/helpers/resolve-bar.js'
import { resolveRadius, type TRadiusToken } from '../../internal/helpers/resolve-radius.js'

import './meter.css'

/** Bar thickness preset. */
export type TMeterSize = 'small' | 'medium' | 'large'

/** Indicator color token names. */
export type TMeterColor = 'primary' | 'success' | 'danger'

/** Track color token names. */
export type TMeterTrackColor = 'subtle' | 'default' | 'strong'

/** Props for a bar that shows an amount within a known range. */
export type TMeterProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'color' | 'role'> & {
  /** The amount. It is kept between `min` and `max`. */
  value: number
  /** Indicator color. A token name, or any CSS color. Defaults to the primary color. */
  color?: TMeterColor | (string & NonNullable<unknown>) | undefined
  /** How the number is written, as the options of `Intl.NumberFormat`. Defaults to a percent. */
  format?: Intl.NumberFormatOptions | undefined
  /** Visible label of the meter. Pass `aria-label` when there is none. */
  label?: ReactNode | undefined
  /** Language the number is written in. */
  locale?: Intl.LocalesArgument | undefined
  /** TValue of a full bar. Defaults to `100`. */
  max?: number | undefined
  /** TValue of an empty bar. Defaults to `0`. */
  min?: number | undefined
  /** Corner radius of the bar: a token name, pixels, or CSS. Defaults to a pill shape. */
  radius?: TRadiusToken | number | (string & NonNullable<unknown>) | undefined
  /** Shows the number beside the label. */
  showValue?: boolean | undefined
  /** Bar thickness preset. Defaults to `medium`. */
  size?: TMeterSize | undefined
  /** Bar thickness: pixels, or CSS. It wins over `size`. */
  thickness?: number | (string & NonNullable<unknown>) | undefined
  /** Track color. A token name, or any CSS color. */
  trackColor?: TMeterTrackColor | (string & NonNullable<unknown>) | undefined
}

/**
 * Renders a bar that shows how much of a known range an amount takes, such as the storage used.
 * It looks like a linear `Progress`, which is for a task that moves towards its end instead. It
 * forwards its ref to the element with the `meter` role. It is built on Base UI.
 */
export const Meter = forwardRef<HTMLDivElement, TMeterProps>(function Meter(
  {
    className,
    color,
    format,
    label,
    locale,
    max = 100,
    min = 0,
    radius,
    showValue = false,
    size = 'medium',
    style,
    thickness,
    trackColor,
    value,
    ...props
  },
  ref,
) {
  const inlineStyle: CSSProperties & TCssCustomProperties = { ...style }
  const custom = {
    '--_meter-color': resolveColor(color),
    '--_meter-radius': resolveRadius(radius),
    '--_meter-thickness': resolveThickness(thickness),
    '--_meter-track-color': resolveTrackColor(trackColor),
  } as const
  Object.assign(inlineStyle, omitUndefined(custom))

  return (
    <BaseMeter.Root
      {...props}
      {...omitUndefined({ format, locale })}
      ref={ref}
      className={classNames('frontier-meter', `frontier-meter--${size}`, className)}
      max={max}
      min={min}
      style={inlineStyle}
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
