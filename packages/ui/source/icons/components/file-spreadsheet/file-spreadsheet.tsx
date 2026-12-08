import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/file-spreadsheet/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'M8.5 15h7M12 12v6' }],
  ['rect', { x: 8.5, y: 12, width: 7, height: 6, rx: 1 }],
]

/**
 * A spreadsheet.
 */
export const FileSpreadsheet = createAnimatedIcon({
  name: 'FileSpreadsheet',
  iconNode,
  ...ownMotion,
})
