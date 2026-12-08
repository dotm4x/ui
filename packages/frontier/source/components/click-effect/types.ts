import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link ClickEffect}. */
export type ClickEffectProps = Omit<ComponentPropsWithoutRef<'div'>, 'color'> & {
  /**
   * Any CSS color for the sparks.
   * @default the text color
   */
  color?: string | undefined
  /**
   * How many sparks fly.
   * @default 8
   */
  count?: number | undefined
}
