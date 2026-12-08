import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/archive-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 5, rx: 1 }],
  ['path', { d: 'M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8' }],
  ['path', { d: 'M9.5 12.0l5.0 5.0' }],
  ['path', { d: 'M14.5 12.0l-5.0 5.0' }],
]

/**
 * Discards an archive.
 */
export const ArchiveX = createAnimatedIcon({ name: 'ArchiveX', iconNode, ...ownMotion })
