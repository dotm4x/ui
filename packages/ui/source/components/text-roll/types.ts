import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextRoll}. */
export type TextRollProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The text.
   */
  children: string
}
