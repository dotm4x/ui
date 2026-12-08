import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextTyping}. */
export type TextTypingProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * The text, or the phrases to take turns.
   */
  children: string | readonly string[]
  /**
   * Milliseconds each letter takes.
   * @default 60
   */
  speed?: number | undefined
  /**
   * Milliseconds a finished phrase stays.
   * @default 1600
   */
  pause?: number | undefined
  /**
   * Whether a cursor follows the text.
   * @default true
   */
  cursor?: boolean | undefined
}
