import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-candlestick/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M9 7v3M9 14v3' }],
  ['path', { d: 'M16 9v2M16 15v3' }],
  ['rect', { x: 7, y: 10, width: 4, height: 4, rx: 2 }],
  ['rect', { x: 14, y: 11, width: 4, height: 4, rx: 2 }],
]

/**
 * Market candles.
 */
export const ChartCandlestick = createAnimatedIcon({
  name: 'ChartCandlestick',
  iconNode,
  ...ownMotion,
})
