import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

const content = join(process.cwd(), 'documentation/content')
const blocks = readdirSync(join(content, 'blocks'), { withFileTypes: true }).filter((entry) =>
  entry.isDirectory(),
)
const components = new Set(
  readdirSync(join(content, 'components'), { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('index.mdx'))
    .map((file) => file.split('/').at(-2)),
)

describe('block pages', () => {
  it.each(blocks)('$name lists every component its demo uses', ({ name }) => {
    const folder = join(content, 'blocks', name)
    const demo = readFileSync(join(folder, 'demos/default.tsx'), 'utf8')
    const page = readFileSync(join(folder, 'index.mdx'), 'utf8')
    const list = page.split('\n## Components\n')[1] ?? ''
    const imported = /import \{([^}]*)\} from '@rayscale\/frontier'/.exec(demo)?.[1] ?? ''
    const used = imported
      .split(',')
      .map((part) =>
        part
          .trim()
          .replace(/([a-z])([A-Z])/g, '$1-$2')
          .toLowerCase(),
      )
      .filter((slug) => components.has(slug))

    expect(existsSync(join(folder, 'demos/default.tsx'))).toBe(true)
    expect(used.filter((slug) => !list.includes(`/documentation/components/${slug})`))).toEqual([])
    expect(used.length).toBeGreaterThan(0)
  })
})
