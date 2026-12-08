import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link ParticlesEffect}. */
export type ParticlesEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * CSS colors of the dots.
   * @default colors of the theme
   */
  colors?: readonly string[] | undefined
  /**
   * How many dots fly.
   * @default 14
   */
  count?: number | undefined
  /**
   * How far they get, in pixels.
   * @default 56
   */
  radius?: number | undefined
}
