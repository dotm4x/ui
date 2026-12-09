import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextCounter}. */
export type TextCounterProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * Where the count ends.
   */
  value: number
  /**
   * Where it starts.
   * @default 0
   */
  from?: number | undefined
  /**
   * Seconds the count takes.
   * @default 1.6
   */
  duration?: number | undefined
  /**
   * The language the number is written in.
   * @default the reader's
   */
  locale?: string | undefined
  /**
   * How the number is written.
   * @default no decimals
   */
  format?: Intl.NumberFormatOptions | undefined
}
