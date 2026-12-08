import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bookmark/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z' }]]

/**
 * Keeps for later.
 */
export const Bookmark = createAnimatedIcon({ name: 'Bookmark', iconNode, ...ownMotion })
