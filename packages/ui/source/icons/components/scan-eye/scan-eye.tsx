import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scan-eye/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8V5a2 2 0 0 1 2-2h3' }],
  ['path', { d: 'M16 3h3a2 2 0 0 1 2 2v3' }],
  ['path', { d: 'M21 16v3a2 2 0 0 1-2 2h-3' }],
  ['path', { d: 'M8 21H5a2 2 0 0 1-2-2v-3' }],
  ['path', { d: 'M7 12c1.5-2.5 3-3.5 5-3.5s3.5 1 5 3.5c-1.5 2.5-3 3.5-5 3.5s-3.5-1-5-3.5' }],
  ['circle', { cx: 12, cy: 12, r: 1.5 }],
]

/**
 * Scans an eye.
 */
export const ScanEye = createAnimatedIcon({ name: 'ScanEye', iconNode, ...ownMotion })
