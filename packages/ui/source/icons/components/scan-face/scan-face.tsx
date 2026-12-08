import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scan-face/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8V5a2 2 0 0 1 2-2h3' }],
  ['path', { d: 'M16 3h3a2 2 0 0 1 2 2v3' }],
  ['path', { d: 'M21 16v3a2 2 0 0 1-2 2h-3' }],
  ['path', { d: 'M8 21H5a2 2 0 0 1-2-2v-3' }],
  ['path', { d: 'M9 10v1M15 10v1' }],
  ['path', { d: 'M9.5 15a3.5 3.5 0 0 0 5 0' }],
]

/**
 * Scans a face.
 */
export const ScanFace = createAnimatedIcon({ name: 'ScanFace', iconNode, ...ownMotion })
