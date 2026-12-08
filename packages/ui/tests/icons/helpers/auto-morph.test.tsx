import { describe, expect, it } from 'vitest'

import {
  drawMorph,
  pairStrokes,
  planMorph,
  type Stroke,
  turn,
} from '../../../source/icons/helpers/auto-morph.js'

const line = (x1: number, y1: number, x2: number, y2: number): Stroke =>
  Array.from(
    { length: 48 },
    (_, index) => [x1 + ((x2 - x1) * index) / 47, y1 + ((y2 - y1) * index) / 47] as const,
  )

describe('automatic icon morph', () => {
  it('turns a drawing that is the other one rotated', () => {
    const chevron = [line(6, 9, 12, 15), line(12, 15, 18, 9)]

    expect(planMorph(chevron, turn(chevron, 180)).kind).toBe('turn')
  })

  it('keeps a shared line still and draws it in the direction that moves least', () => {
    const shared = line(4, 12, 20, 12)
    const pairs = pairStrokes([shared], [[...shared].reverse(), line(12, 4, 12, 20)])

    expect(pairs.from).toHaveLength(2)
    expect(pairs.to[0]).toEqual(shared)
  })

  it('morphs close drawings and swaps distant or unreadable ones', () => {
    expect(planMorph([line(4, 8, 20, 8)], [line(4, 10, 18, 13)]).kind).toBe('morph')
    expect(planMorph([line(1, 1, 4, 1)], [line(20, 23, 23, 21)]).kind).toBe('swap')
    expect(planMorph(undefined, [line(1, 1, 4, 1)]).kind).toBe('swap')
  })

  it('ends on the target drawing', () => {
    const plan = planMorph([line(4, 8, 20, 8)], [line(4, 10, 18, 13)])

    expect(plan.kind !== 'swap' && drawMorph(plan, 1).paths[0]).toMatch(/L18\.00 13\.00$/)
  })
})
