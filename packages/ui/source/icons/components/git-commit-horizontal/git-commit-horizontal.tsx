import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/git-commit-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['path', { d: 'M2 12h6' }],
  ['path', { d: 'M16 12h6' }],
]

/**
 * A commit.
 */
export const GitCommitHorizontal = createAnimatedIcon({
  name: 'GitCommitHorizontal',
  iconNode,
  ...ownMotion,
})
