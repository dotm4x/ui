import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-fork/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 5, r: 2.5 }],
  ['circle', { cx: 18, cy: 5, r: 2.5 }],
  ['circle', { cx: 12, cy: 19, r: 2.5 }],
  ['path', { d: 'M6 7.5c0 4 3 4.5 6 4.5s6-.5 6-4.5' }],
  ['path', { d: 'M12 12v4.5' }],
]

/**
 * Forks.
 */
export const GitFork = createAnimatedIcon({ name: 'GitFork', iconNode, ...ownMotion })
