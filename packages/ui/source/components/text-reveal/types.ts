import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextReveal}. */
export type TextRevealProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /** The text to bring in. */
  children: string
}
