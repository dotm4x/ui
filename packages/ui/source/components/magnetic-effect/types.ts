import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link MagneticEffect}. */
export type MagneticEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * How much of the way to the pointer it goes.
   * @default 0.35
   */
  strength?: number | undefined
}
