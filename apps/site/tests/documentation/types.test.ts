import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { expect, it } from 'vitest'

import { pageTypeNames } from '../../source/documentation/build/props.ts'
import { readTypes } from '../../source/documentation/build/types.ts'

// The props come from type-checking the whole library, which takes a while.
it('can show every type the Avatar page names, and those they use', async () => {
  const page = await readFile(
    join(process.cwd(), 'documentation/content/components/content/avatar/index.mdx'),
    'utf8',
  )
  const named = await pageTypeNames(page)
  const shown = (await readTypes(named)).map((type) => type.name)

  expect(shown).toEqual(expect.arrayContaining([...named, 'TPose', 'TAnchors', 'TTraits']))
}, 60_000)
