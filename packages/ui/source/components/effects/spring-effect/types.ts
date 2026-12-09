import type { ComponentPropsWithoutRef, ReactNode } from 'react'

/** Props for {@link SpringEffect}. */
export type SpringEffectProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  /**
   * What can be pulled.
   */
  children?: ReactNode | undefined
}
