import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-e/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M16.4 4.3L7.6 4.3L7.6 19.7L16.4 19.7M7.6 12L14.2 12' }]]

/**
 * The letter E.
 */
export const LetterE = createAnimatedIcon({ name: 'LetterE', iconNode, ...ownMotion })
