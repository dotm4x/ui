import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letter-m/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M7.6 19.7L7.6 4.3L12 13.1L16.4 4.3L16.4 19.7' }]]

/**
 * The letter M.
 */
export const LetterM = createAnimatedIcon({ name: 'LetterM', iconNode, ...ownMotion })
