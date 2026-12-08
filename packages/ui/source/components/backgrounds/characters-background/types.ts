import type { ComponentPropsWithoutRef } from 'react'

import type { Accessory } from '../../content/avatar/character/accessories.js'
import type { CharacterCast } from '../../content/avatar/character/cast.js'
import type { Expression } from '../../content/avatar/character/expressions.js'
import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'

/** Props for {@link CharactersBackground}. */
export type CharactersBackgroundProps = ComponentPropsWithoutRef<'div'> &
  Omit<BackdropOptions, 'colors'> & {
    /**
     * The names the characters are drawn from, up to eight.
     * @default eight names
     */
    seeds?: readonly string[] | undefined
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
  }
