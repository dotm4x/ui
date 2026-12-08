import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-merge/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 5, r: 2.5 }],
  ['circle', { cx: 6, cy: 19, r: 2.5 }],
  ['circle', { cx: 18, cy: 15, r: 2.5 }],
  ['path', { d: 'M6 7.5v9' }],
  ['path', { d: 'M6 8c0 4 4 7 9.5 7' }],
]

/**
 * Merges branches.
 */
export const GitMerge = createAnimatedIcon({ name: 'GitMerge', iconNode, ...ownMotion })
