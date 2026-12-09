import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextSpotlight}. */
export type TextSpotlightProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The text.
   */
  children: string
}
