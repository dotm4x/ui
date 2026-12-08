import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/step-forward/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 5l9 7-9 7z' }],
  ['path', { d: 'M5 5v14' }],
]

/**
 * One step ahead.
 */
export const StepForward = createAnimatedIcon({ name: 'StepForward', iconNode, ...ownMotion })
