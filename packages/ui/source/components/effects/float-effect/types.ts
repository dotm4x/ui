import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link FloatEffect}. */
export type FloatEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * How far it rises, in pixels.
   * @default 8
   */
  distance?: number | undefined
  /**
   * Seconds one rise and fall takes.
   * @default 4
   */
  duration?: number | undefined
}
