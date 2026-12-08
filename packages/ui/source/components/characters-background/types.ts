import type { ComponentPropsWithoutRef } from 'react'

import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'
import type { Accessory } from '../avatar/character/accessories.js'
import type { CharacterCast } from '../avatar/character/cast.js'
import type { Expression } from '../avatar/character/expressions.js'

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
