import { describe, expect, it } from 'vitest'

import {
  fitWidth,
  zoomAround,
} from '../../../../../source/components/content/infinite-canvas/helpers/view.js'

describe('canvas view', () => {
  it('keeps the point under the cursor while zooming', () => {
    const before = { x: 10, y: 20, zoom: 1 }
    const after = zoomAround(before, 2, { x: 110, y: 70 })

    expect((110 - after.x) / after.zoom).toBe(110 - before.x)
    expect((70 - after.y) / after.zoom).toBe(70 - before.y)
  })

  it('fits the width, centered, and never enlarges', () => {
    const wide = fitWidth({ width: 1000, height: 100 }, { width: 564, height: 400 }, 0.1)

    expect(wide.zoom).toBe(0.5)
    expect(wide.x).toBe(32)
    expect(fitWidth({ width: 100, height: 100 }, { width: 564, height: 400 }, 0.1).zoom).toBe(1)
  })
})
