import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextScroll}. */
export type TextScrollProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The text.
   */
  children: string
}
