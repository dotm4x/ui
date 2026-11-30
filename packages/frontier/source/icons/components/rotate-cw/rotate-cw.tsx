import { createIcon } from '../../create-icon.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M20 12a8 8 0 1 1-2.5-5.8' }],
  ['path', { d: 'M20 4v4.5h-4.5' }],
]

/**
 * Goes forward a few seconds.
 */
export const RotateCw = createIcon({ name: 'RotateCw', iconNode })
