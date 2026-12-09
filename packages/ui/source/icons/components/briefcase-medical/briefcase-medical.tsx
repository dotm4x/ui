import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/briefcase-medical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 8, width: 18, height: 12, rx: 1 }],
  ['path', { d: 'M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3' }],
  ['path', { d: 'M12 11v6' }],
  ['path', { d: 'M9 14h6' }],
]

/**
 * A medical bag.
 */
export const BriefcaseMedical = createAnimatedIcon({
  name: 'BriefcaseMedical',
  iconNode,
  ...ownMotion,
})
