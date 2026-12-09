import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/step-back/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 5l-9 7 9 7z' }],
  ['path', { d: 'M19 5v14' }],
]

/**
 * One step back.
 */
export const StepBack = createAnimatedIcon({ name: 'StepBack', iconNode, ...ownMotion })
