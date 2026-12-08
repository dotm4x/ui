import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-compare/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 6, r: 2.5 }],
  ['circle', { cx: 18, cy: 18, r: 2.5 }],
  ['path', { d: 'M11 6h5a2 2 0 0 1 2 2v7.5' }],
  ['path', { d: 'M13 18H8a2 2 0 0 1-2-2V8.5' }],
  ['path', { d: 'M13 3.5L10.5 6 13 8.5' }],
  ['path', { d: 'M11 15.5l2.5 2.5-2.5 2.5' }],
]

/**
 * Compares branches.
 */
export const GitCompare = createAnimatedIcon({ name: 'GitCompare', iconNode, ...ownMotion })
