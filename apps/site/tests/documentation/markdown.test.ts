import { describe, expect, it } from 'vitest'

import { markdownPath, pageMarkdown } from '../../source/documentation/markdown.ts'
import { findPage, loadDocumentation } from '../../source/documentation/pages.ts'

describe('page Markdown', () => {
  it('has the title and the source of each demo in place of its tag', async () => {
    const { pages } = await loadDocumentation()
    const page = findPage(pages, '/documentation/components/button')

    if (!page) {
      throw new Error('Expected the Button page.')
    }

    const markdown = await pageMarkdown(page)

    expect(markdownPath(page)).toBe('/markdown/components/button.md')
    expect(markdown).toMatch(/^# Button\n/)
    expect(markdown).toContain('export default function Default()')
    expect(markdown).not.toContain('<Demo ')
  })
})
