import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M12 12.5v2l1.5 1' }],
  ['circle', { cx: 12, cy: 14.5, r: 3.5 }],
]

/**
 * A recent file.
 */
export const FileClock = createAnimatedIcon({ name: 'FileClock', iconNode, ...ownMotion })
