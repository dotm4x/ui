import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-branch/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 18, r: 3 }],
  ['circle', { cx: 18, cy: 6, r: 3 }],
  ['path', { d: 'M6 3v12' }],
  ['path', { d: 'M18 9a9 9 0 0 1-9 9' }],
]

/**
 * A branch.
 */
export const GitBranch = createAnimatedIcon({ name: 'GitBranch', iconNode, ...ownMotion })
