import type { ComponentPropsWithoutRef } from 'react'

import type { Accessory } from '../../content/avatar/character/accessories.js'
import type { CharacterCast } from '../../content/avatar/character/cast.js'
import type { Expression } from '../../content/avatar/character/expressions.js'
import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'

/** What the characters of a {@link BlobsBackground} look like and how they move. */
export type BlobsOptions = Omit<BackdropOptions, 'colors'> & {
  /**
   * The expression they all wear, such as `Happy`.
   * @default `Idle`
   */
  expression?: Expression | undefined
  /**
   * What they all wear.
   * @default none
   */
  accessories?: readonly Accessory[] | undefined
  /**
   * Your own shapes and colors, from `defineCast`.
   * @default dotm4x/ui's
   */
  cast?: CharacterCast | undefined
  /**
   * How hard they fall: `0` leaves them floating.
   * @default 1
   */
  gravity?: number | undefined
}

/** Props for {@link BlobsBackground}. */
export type BlobsBackgroundProps = ComponentPropsWithoutRef<'div'> &
  BlobsOptions & {
    /**
     * The names the characters are drawn from.
     * @default nine names
     */
    seeds?: readonly string[] | undefined
  }
