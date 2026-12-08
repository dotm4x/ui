import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link FadeEffect}. */
export type FadeEffectProps = ComponentPropsWithoutRef<'div'> & {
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
