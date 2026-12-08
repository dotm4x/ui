import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link LensEffect}. */
export type LensEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * How many times larger it shows.
   * @default 1.8
   */
  zoom?: number | undefined
  /**
   * Width of the glass, in pixels.
   * @default 130
   */
  size?: number | undefined
}
