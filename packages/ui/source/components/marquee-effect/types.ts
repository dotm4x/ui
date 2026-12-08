import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link MarqueeEffect}. */
export type MarqueeEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * Seconds one full turn takes.
   * @default 20
   */
  duration?: number | undefined
  /**
   * Whether it travels the other way.
   * @default false
   */
  reverse?: boolean | undefined
  /**
   * Whether it stops under the pointer or with the focus.
   * @default true
   */
  pauseOnHover?: boolean | undefined
}
