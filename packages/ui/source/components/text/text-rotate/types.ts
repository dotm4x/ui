import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextRotate}. */
export type TextRotateProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The words to go through.
   */
  words: readonly string[]
  /**
   * Milliseconds each word stays.
   * @default 2200
   */
  interval?: number | undefined
}
