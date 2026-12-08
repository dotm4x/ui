import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link CharactersBackground}. */
export type CharactersBackgroundProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * The names the characters are drawn from, up to eight.
   * @default eight names
   */
  seeds?: readonly string[] | undefined
}
