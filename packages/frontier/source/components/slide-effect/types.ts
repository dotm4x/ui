import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link SlideEffect}. */
export type SlideEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * The way it travels.
   * @default 'up'
   */
  direction?: 'up' | 'down' | 'left' | 'right' | undefined
  /**
   * How far it travels, in pixels.
   * @default 32
   */
  distance?: number | undefined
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
