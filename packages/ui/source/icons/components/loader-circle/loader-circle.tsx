import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/loader-circle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M21 12a9 9 0 1 1-6.2-8.56' }]]

/**
 * Shows that work is in progress.
 */
export const LoaderCircle = createAnimatedIcon({ name: 'LoaderCircle', iconNode, ...ownMotion })
