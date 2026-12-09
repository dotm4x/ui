import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link SpotlightEffect}. */
export type SpotlightEffectProps = Omit<ComponentPropsWithoutRef<'div'>, 'color'> & {
  /**
   * Any CSS color for the light.
   * @default a tint of the text color
   */
  color?: string | undefined
}
