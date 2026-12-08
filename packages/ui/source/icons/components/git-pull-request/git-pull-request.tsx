import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-pull-request/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 5, r: 2.5 }],
  ['circle', { cx: 6, cy: 19, r: 2.5 }],
  ['circle', { cx: 18, cy: 19, r: 2.5 }],
  ['path', { d: 'M6 7.5v9' }],
  ['path', { d: 'M18 16.5V9a3 3 0 0 0-3-3h-4' }],
  ['path', { d: 'M14 3l-3 3 3 3' }],
]

/**
 * Asks to merge.
 */
export const GitPullRequest = createAnimatedIcon({ name: 'GitPullRequest', iconNode, ...ownMotion })
