import { describe, expect, it } from 'vitest'

import { installationOf, similarPages } from '../../source/documentation/component-pages.ts'
import type { DocumentationPage } from '../../source/documentation/types.ts'

function page(group: string, name: string, tags: string[] = []): DocumentationPage {
  return {
    path: `/documentation/components/${name}`,
    file: `components/${group}/${name}/index.mdx`,
    frontmatter: { title: name, tags },
  }
}

const date = page('fields', 'date-picker', ['date', 'calendar'])
const pages = [
  date,
  page('actions', 'button'),
  page('selection', 'calendar', ['date']),
  page('fields', 'input'),
]

describe('similarPages', () => {
  it('puts shared words before the same group, and leaves the page itself out', () => {
    expect(similarPages(date, pages, 2).map(({ frontmatter }) => frontmatter.title)).toEqual([
      'calendar',
      'input',
    ])
  })
})

describe('installationOf', () => {
  it('adds the optional packages only to the component that needs them', () => {
    expect(installationOf(date).commands.npm).toBe('npm install @rayscale/frontier')
    expect(installationOf(page('content', 'model-viewer')).commands.npm).toBe(
      'npm install @rayscale/frontier @google/model-viewer three',
    )
  })
})
