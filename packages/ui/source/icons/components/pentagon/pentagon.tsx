import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pentagon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 3l9 7-3.5 11h-11L3 10z' }]]

/**
 * A pentagon.
 */
export const Pentagon = createAnimatedIcon({ name: 'Pentagon', iconNode, ...ownMotion })
