import { forwardRef, type HTMLAttributes } from 'react'

import { ArrowDown, ArrowUp } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { NumberFlow } from '../number-flow/index.js'

import './stat.css'

export type TStatPartProps = HTMLAttributes<HTMLDivElement>

export type TStatValueProps = TStatPartProps & {
  /** A number, which rolls when it changes. Leave it out and pass children for anything else. */
  value?: number | undefined
  /**
   * How the number is written, as the options of `Intl.NumberFormat`.
   * @default `percent`
   */
  format?: Intl.NumberFormatOptions | undefined
  /**
   * Language the number is written in.
   */
  locale?: string | undefined
}

export type TStatChangeProps = TStatPartProps & {
  /** How much it changed. With the default format `0.08` reads as `+8%`. */
  value: number
  /**
   * Which direction is good news. Defaults to `up`.
   * @default `'up'`
   */
  goodWhen?: 'up' | 'down' | undefined
  /**
   * How the number is written, as the options of `Intl.NumberFormat`.
   * @default `percent`
   */
  format?: Intl.NumberFormatOptions | undefined
  /**
   * Language the number is written in.
   */
  locale?: string | undefined
}

const percent: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 1,
  signDisplay: 'exceptZero',
}

function part(name: string) {
  return forwardRef<HTMLDivElement, TStatPartProps>(function StatPart(
    { className, ...props },
    ref,
  ) {
    return <div {...props} ref={ref} className={classNames(name, className)} />
  })
}

function getDirection(value: number): 'up' | 'down' | undefined {
  if (value === 0) {
    return undefined
  }

  return value > 0 ? 'up' : 'down'
}

const Group = part('frontier-stat-group')
const Root = part('frontier-stat')
const Label = part('frontier-stat__label')
const Description = part('frontier-stat__description')

const Value = forwardRef<HTMLDivElement, TStatValueProps>(function StatValue(
  { children, className, format, locale, value, ...props },
  ref,
) {
  return (
    <div {...props} ref={ref} className={classNames('frontier-stat__value', className)}>
      {value === undefined ? (
        children
      ) : (
        <NumberFlow value={value} format={format} locale={locale} />
      )}
    </div>
  )
})

const Change = forwardRef<HTMLDivElement, TStatChangeProps>(function StatChange(
  { children, className, format = percent, goodWhen = 'up', locale, value, ...props },
  ref,
) {
  const direction = getDirection(value)
  let tone = 'neutral'

  if (direction !== undefined) {
    tone = direction === goodWhen ? 'good' : 'bad'
  }

  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-stat__change', className)}
      data-tone={tone}
    >
      <span className="frontier-stat__amount">
        {direction === 'up' && <ArrowUp animate />}
        {direction === 'down' && <ArrowDown animate />}
        {new Intl.NumberFormat(locale, format).format(value)}
      </span>
      {children !== undefined && <span className="frontier-stat__context">{children}</span>}
    </div>
  )
})

type TStatRootComponent = typeof Root

export interface TStatComponent extends TStatRootComponent {
  /** Several metrics in as many columns as fit. */
  Group: typeof Group
  /** What is measured. */
  Label: typeof Label
  /** The figure. */
  Value: typeof Value
  /** How it moved, with an arrow, and what it compares with. */
  Change: typeof Change
  /** Any other detail, such as a chart. */
  Description: typeof Description
}

/** A metric with its label, figure, and change, for dashboards. */
export const Stat: TStatComponent = Object.assign(Root, {
  Group,
  Label,
  Value,
  Change,
  Description,
})
