import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextWeightHover}. */
export type TextWeightHoverProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The text.
   */
  children: string
}
