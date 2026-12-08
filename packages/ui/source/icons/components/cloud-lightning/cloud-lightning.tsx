import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-lightning/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 15a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1-.5 7z' }],
  ['path', { d: 'M13 15l-3 4h4l-3 4' }],
]

/**
 * A storm.
 */
export const CloudLightning = createAnimatedIcon({ name: 'CloudLightning', iconNode, ...ownMotion })
