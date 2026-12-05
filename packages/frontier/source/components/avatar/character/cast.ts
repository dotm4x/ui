import { type Accessory, characterAccessories } from './accessories.js'
import { characterPalette, type Colors } from './palette.js'
import { characterShapes, type Shape } from './shapes.js'

/** The world a seed draws a character from. */
export interface CharacterCast {
  /** The silhouettes a seed chooses among. */
  shapes: readonly Shape[]
  /** The pairs of colors a seed chooses among. */
  palette: readonly Colors[]
  /** One of these may come with a seed. */
  accessories: readonly Accessory[]
}

/** Your own world of characters: what is left out comes from the one of Frontier. */
export function defineCast(cast: Partial<CharacterCast> = {}): CharacterCast {
  return {
    shapes: characterShapes,
    palette: characterPalette,
    accessories: characterAccessories,
    ...cast,
  }
}
