import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link ShineEffect}. */
export type ShineEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * Whether it keeps sweeping on its own.
   * @default false
   */
  loop?: boolean | undefined
}
