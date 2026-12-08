import type { Colors } from './palette.js'
import type { Traits } from './seed.js'
import { characterShapes, type Shape } from './shapes.js'

/** The world a seed draws a character from. */
export interface CharacterCast {
  /** The silhouettes a seed chooses among. */
  shapes: readonly Shape[]
  /**
   * Gives the colors in place of the ones made from the seed, from the same choices of the seed.
   * @default any color, made from the seed
   */
  colors?: ((traits: Traits) => Colors) | undefined
}

/**
 * Your own world of characters: what is left out comes from the one of dotm4x/ui.
 *
 * @experimental
 */
export function defineCast(cast: Partial<CharacterCast> = {}): CharacterCast {
  return {
    shapes: characterShapes,
    ...cast,
  }
}
