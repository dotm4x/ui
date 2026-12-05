import { characterAccessories, type TAccessory } from './accessories.js'
import { characterPalette, type TColors } from './palette.js'
import { characterShapes, type TShape } from './shapes.js'

/** The world a seed draws a character from. */
export interface TCast {
  /** The silhouettes a seed chooses among. */
  shapes: readonly TShape[]
  /** The pairs of colors a seed chooses among. */
  palette: readonly TColors[]
  /** One of these may come with a seed. */
  accessories: readonly TAccessory[]
}

/** Your own world of characters: what is left out comes from the one of Frontier. */
export function defineCast(cast: Partial<TCast> = {}): TCast {
  return {
    shapes: characterShapes,
    palette: characterPalette,
    accessories: characterAccessories,
    ...cast,
  }
}
