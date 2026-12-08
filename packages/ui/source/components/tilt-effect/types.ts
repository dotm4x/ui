import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TiltEffect}. */
export type TiltEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * The furthest it tips, in degrees.
   * @default 12
   */
  max?: number | undefined
}
