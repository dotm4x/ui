import { readdirSync } from 'node:fs'
import { join } from 'node:path'

import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { ComponentSketch, sketches, still } from '#/components/component-sketches/index.ts'

const content = join(process.cwd(), 'documentation', 'content', 'components')
const folders = (path: string) =>
  readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
// The illustrations are drawings already.
const components = folders(content)
  .filter((group) => group !== 'illustrations')
  .flatMap((group) => folders(join(content, group)))

afterEach(cleanup)

describe('component sketches', () => {
  it('draws every component that has a page, and nothing else', () => {
    expect(Object.keys(sketches).sort()).toEqual([...components].sort())
  })

  it.each(components)('draws %s', (name) => {
    const { container } = render(<ComponentSketch name={name} />)

    expect(container.querySelector('.sketch')?.childElementCount).toBeGreaterThan(0)
  })
  it('moves every one that does something', () => {
    // The beam moves with a pseudo-element of its own.
    const motionless = components.filter((name) => {
      const { container } = render(<ComponentSketch name={name} />)
      const moves = container.querySelector('[class*="sketch-"]:not(.sketch), .sketch__beam')
      cleanup()

      return !moves && !still.has(name)
    })

    expect(motionless.join(' ')).toBe('')
  })
})
