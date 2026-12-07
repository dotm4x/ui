import { describe, expect, it } from 'vitest'

import { pagePathFromFile } from '../../source/documentation/build/manifest.js'
import { llmsIndex } from '../../source/documentation/llms.js'
import { searchGroups } from '../../source/documentation/search-entries.js'

const pages = [
  {
    path: '/documentation/components/button',
    treePath: '/documentation/components/actions/button',
    file: 'components/actions/button/index.mdx',
    frontmatter: { title: 'Button', description: 'Triggers an action.' },
  },
  {
    path: '/documentation/installation',
    file: 'installation/index.mdx',
    frontmatter: { title: 'Install' },
  },
]

describe('addresses and indexes', () => {
  it('leaves the group of a component out of its address', () => {
    expect(pagePathFromFile('components/actions/button/index.mdx')).toBe(
      '/documentation/components/button',
    )
    expect(pagePathFromFile('components/actions/index.mdx')).toBe(
      '/documentation/components/actions',
    )
  })

  it('offers components first in the search', () => {
    expect(searchGroups(pages).map((group) => [group.label, group.items.length])).toEqual([
      ['Components', 1],
      ['Documentation', 1],
      ['Guidelines', 0],
    ])
  })

  it('lists every page with its whole address for assistants', () => {
    expect(llmsIndex(pages, 'https://example.com')).toContain(
      '- [Button](https://example.com/documentation/components/button): Triggers an action.',
    )
  })
})
