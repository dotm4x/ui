import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link ZoomEffect}. */
export type ZoomEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * The scale it starts at.
   * @default 0.8
   */
  from?: number | undefined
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
