import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link ShakeEffect}. */
export type ShakeEffectProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * Shakes each time this changes.
   */
  trigger?: string | number | boolean | undefined
}
