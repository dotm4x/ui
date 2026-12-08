import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link BlurEffect}. */
export type BlurEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * How blurred it starts, in pixels.
   * @default 10
   */
  amount?: number | undefined
  /**
   * Seconds it waits before it starts.
   * @default 0
   */
  delay?: number | undefined
  /**
   * Seconds it takes.
   * @default 0.6
   */
  duration?: number | undefined
}
