import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextWeight}. */
export type TextWeightProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The text.
   */
  children: string
}
