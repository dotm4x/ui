import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/app-window-mac-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 16, rx: 2 }],
  ['path', { d: 'M2 9h20' }],
  ['path', { d: 'M5.5 6.5h.01M8.5 6.5h.01M11.5 6.5h.01' }],
  ['path', { d: 'M12 12.0v5.0' }],
  ['path', { d: 'M9.5 14.5h5.0' }],
]

/**
 * A window with a change.
 */
export const AppWindowMacPlus = createAnimatedIcon({
  name: 'AppWindowMacPlus',
  iconNode,
  ...ownMotion,
})
