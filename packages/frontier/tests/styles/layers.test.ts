import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

const sourceRoot = path.join(import.meta.dirname, '../../source')

describe('cascade layer', () => {
  it('holds every rule of the components, the icons, and what they share', () => {
    const outside = ['components', 'icons', 'internal'].flatMap((folder) =>
      readdirSync(path.join(sourceRoot, folder), { encoding: 'utf8', recursive: true })
        .filter((file) => file.endsWith('.css'))
        .filter((file) => {
          const css = readFileSync(path.join(sourceRoot, folder, file), 'utf8').trim()

          // One block holds the whole file: only its closing brace starts a line.
          return css !== '' && !/^@layer frontier \{(?:\n(?: .*)?)*\n\}$/.test(css)
        })
        .map((file) => path.join(folder, file)),
    )

    expect(outside).toEqual([])
  })
})
