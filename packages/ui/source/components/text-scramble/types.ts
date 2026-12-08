import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextScramble}. */
export type TextScrambleProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The text.
   */
  children: string
  /**
   * Milliseconds until every letter has settled.
   * @default 900
   */
  duration?: number | undefined
}
