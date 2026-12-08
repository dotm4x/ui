import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

const svg = join(process.cwd(), 'source', 'icons', 'svg')
// Read as one object: turning an hourglass over moves all of it.
const wholeOnly = new Set(['hammer', 'hourglass'])
const shapes = /<(path|circle|rect|line|polyline|polygon|ellipse)\b/g

describe('icon micro-interactions', () => {
  it('moves the parts of every icon of more than one shape, not only the whole', () => {
    const whole = readdirSync(svg, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .filter((name) => {
        const count = readFileSync(join(svg, name, 'icon.svg'), 'utf8').match(shapes)?.length ?? 0
        const motion = readFileSync(join(svg, name, 'animation.ts'), 'utf8')
        const some = [...motion.matchAll(/parts:\s*\[([^\]]*)\]/g)].some(
          ([, list = '']) => list.split(',').filter((part) => part.trim()).length < count,
        )

        return count > 1 && !some && !wholeOnly.has(name)
      })

    expect(whole).toEqual([])
  })
})
