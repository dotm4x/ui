import { createIcon } from '../../create-icon.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  [
    'path',
    { d: 'M7 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L8.500 4.600A1 1 0 0 0 7 5.500Z' },
  ],
]

/**
 * Plays media.
 */
export const Play = createIcon({ name: 'Play', iconNode })
