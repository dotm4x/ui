import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scan-search/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8V5a2 2 0 0 1 2-2h3' }],
  ['path', { d: 'M16 3h3a2 2 0 0 1 2 2v3' }],
  ['path', { d: 'M21 16v3a2 2 0 0 1-2 2h-3' }],
  ['path', { d: 'M8 21H5a2 2 0 0 1-2-2v-3' }],
  ['path', { d: 'M14 14l2.5 2.5' }],
  ['circle', { cx: 11.5, cy: 11.5, r: 3 }],
]

/**
 * Scans for something.
 */
export const ScanSearch = createAnimatedIcon({ name: 'ScanSearch', iconNode, ...ownMotion })
