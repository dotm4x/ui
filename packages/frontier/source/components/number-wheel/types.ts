import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link NumberWheel}. */
export type NumberWheelProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The number the wheel stops on.
   */
  value: number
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
