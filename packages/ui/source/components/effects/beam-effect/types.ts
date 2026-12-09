import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link BeamEffect}. */
export type BeamEffectProps = Omit<ComponentPropsWithoutRef<'div'>, 'color'> & {
  /**
   * Any CSS color for the light.
   * @default the info color
   */
  color?: string | undefined
  /**
   * Seconds one lap takes.
   * @default 4
   */
  duration?: number | undefined
}
