import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { anatomyOf } from '../../source/documentation/build/anatomy.ts'

const components = join(process.cwd(), 'documentation', 'content', 'components')
const section = /\n## Anatomy\n\n```tsx\n[\s\S]*?\n```\n/

/** The page with its anatomy as the demos have it now. */
function withAnatomy(folder: string, page: string): string {
  const demos = join(folder, 'demos')
  const sources = readdirSync(demos)
    .filter((file) => file.endsWith('.tsx'))
    // The default example first: it sets the order of the parts.
    .sort((a, b) => Number(b === 'default.tsx') - Number(a === 'default.tsx') || a.localeCompare(b))
    .map((file) => readFileSync(join(demos, file), 'utf8'))
  const roots = new Set([...page.matchAll(/<ApiProps of="(\w+)/g)].map(([, name = '']) => name))
  const anatomy = anatomyOf(sources, roots)
  const bare = page.replace(section, '')

  return anatomy
    ? bare.replace(
        '\n## Examples\n',
        `\n## Anatomy\n\n\`\`\`tsx\n${anatomy}\n\`\`\`\n\n## Examples\n`,
      )
    : bare
}

describe('anatomy sections', () => {
  // Run with UPDATE_ANATOMY=1 to write them again after changing a demo.
  it('match the demos of each component', () => {
    const stale: string[] = []

    for (const entry of readdirSync(components, { recursive: true, encoding: 'utf8' })) {
      if (!entry.endsWith('index.mdx') || entry.split('/').length < 3) {
        continue
      }

      const file = join(components, entry)
      const page = readFileSync(file, 'utf8')
      const next = withAnatomy(join(file, '..'), page)

      if (next === page) {
        continue
      }

      if (process.env.UPDATE_ANATOMY) {
        writeFileSync(file, next)
      } else {
        stale.push(entry)
      }
    }

    expect(stale).toEqual([])
  })
})
