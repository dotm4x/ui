import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link BlobsBackground}. */
export type BlobsBackgroundProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * The names the characters are drawn from.
   * @default nine names
   */
  seeds?: readonly string[] | undefined
}
