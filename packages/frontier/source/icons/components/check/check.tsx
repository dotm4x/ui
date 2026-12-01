import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/check/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [['path', { d: 'M20 6 9 17l-5-5' }]]

/**
 * Confirms a value or a completed step, as in a checked box.
 */
export const Check = createAnimatedIcon({ name: 'Check', iconNode, ...ownMotion })
