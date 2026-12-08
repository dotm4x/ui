import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { expect, it } from 'vitest'

import { pageTypeNames } from '../../source/documentation/build/props.ts'
import { readTypes } from '../../source/documentation/build/types.ts'

const content = join(process.cwd(), 'documentation/content/components')

// A section that would come out empty is worse than none, and a page that names a type shows it.
it('gives a Types section to the pages that have types to show, and only to those', async () => {
  const files = (await readdir(content, { recursive: true })).filter((f) => f.endsWith('index.mdx'))
  const wrong: string[] = []

  for (const file of files) {
    const source = await readFile(join(content, file), 'utf8')
    const shown = new Set([...source.matchAll(/<ApiType name="([^"]+)" \/>/g)].map(([, n]) => n))
    const types = (await readTypes(await pageTypeNames(source))).filter((t) => !shown.has(t.name))

    if (source.includes('<ApiTypes />') !== types.length > 0) {
      wrong.push(`${file} ${String(types.length)}`)
    }
  }

  expect(wrong).toEqual([])
}, 240_000)
