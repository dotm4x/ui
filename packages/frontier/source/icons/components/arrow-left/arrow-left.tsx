import { createIcon } from '../../create-icon.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M19 12H5' }],
  ['path', { d: 'm11 6-6 6 6 6' }],
]

/**
 * Points back to the previous destination.
 */
export const ArrowLeft = createIcon({ name: 'ArrowLeft', iconNode })
