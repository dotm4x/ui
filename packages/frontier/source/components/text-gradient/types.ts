import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextGradient}. */
export type TextGradientProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The text.
   */
  children: string
  /**
   * CSS colors to slide through.
   * @default colors of the theme
   */
  colors?: readonly string[] | undefined
  /**
   * How fast they slide: `0` holds them still.
   * @default 1
   */
  speed?: number | undefined
}
