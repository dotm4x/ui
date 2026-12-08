import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { toKebabCase } from '../../source/documentation/demos.ts'

const root = join(process.cwd(), '../..')
const componentsSource = join(root, 'packages/ui/source/components')
const componentsContent = join(root, 'apps/site/documentation/content/components')

function directories(path: string): string[] {
  return readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
}

function documentedPages(): Map<string, string> {
  const pages = new Map<string, string>()
  for (const category of directories(componentsContent)) {
    for (const component of directories(join(componentsContent, category))) {
      pages.set(component, join(componentsContent, category, component))
    }
  }

  return pages
}

describe('component documentation', () => {
  const pages = documentedPages()
  // The drawings share one folder, and what the components share is not a component.
  const components = directories(componentsSource)
    .filter((group) => group !== 'internal' && group !== 'illustrations')
    .flatMap((group) => directories(join(componentsSource, group)))

  it.each(components)('documents %s', (component) => {
    const directory = pages.get(component)
    expect(directory, `missing a page for ${component}`).toBeDefined()
    expect(existsSync(join(directory ?? '', 'index.mdx'))).toBe(true)
  })

  it.each([...pages.entries()])('has a demo file for each demo of %s', (_name, directory) => {
    const source = readFileSync(join(directory, 'index.mdx'), 'utf8')
    const names = [...source.matchAll(/<Demo name="([^"]+)"/g)].map((match) => match[1] ?? '')
    for (const name of names) {
      expect(existsSync(join(directory, 'demos', `${toKebabCase(name)}.tsx`))).toBe(true)
    }
  })
})

describe('component demos', () => {
  const pages = [...documentedPages()].map(([name, directory]) => ({
    name,
    directory,
    markdown: readFileSync(join(directory, 'index.mdx'), 'utf8'),
  }))

  it('gives every component a default demo, which its preview draws', () => {
    const without = pages.filter(
      ({ directory, markdown }) =>
        !existsSync(join(directory, 'demos/default.tsx')) ||
        !markdown.includes('<Demo name="default" />'),
    )

    expect(without.map(({ name }) => name)).toEqual([])
  })

  it('says what every demo shows, in the text before it', () => {
    const bare = pages.flatMap(({ name, markdown }) => {
      const blocks = markdown.split(/\n\s*\n/).map((block) => block.trim())

      return blocks.flatMap((block, index) =>
        block.startsWith('<Demo ') && /^[#<]/.test(blocks[index - 1] ?? '#')
          ? [`${name}: ${block}`]
          : [],
      )
    })

    expect(bare).toEqual([])
  })
})
