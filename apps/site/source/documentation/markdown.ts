import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { demoLocation } from './demos.js'
import { contentDirectory } from './pages.js'
import type { TDocumentationPage } from './types.js'

/** The address of the Markdown of a page, without the address of the site. */
export function markdownPath(page: TDocumentationPage): string {
  return `/markdown${page.path.slice('/documentation'.length) || '/index'}.md`
}

/** A page as Markdown a person or an assistant can read: each demo is replaced by its source. */
export async function pageMarkdown(page: TDocumentationPage): Promise<string> {
  const source = await readFile(join(contentDirectory, page.file), 'utf8')
  let body = source.replace(/^---\n[\s\S]*?\n---\n/, '').trim()

  for (const [tag, name = ''] of body.matchAll(/<Demo name="([^"]+)" \/>/g)) {
    const { directory, file } = demoLocation(page, name)
    const code = await readFile(join(contentDirectory, directory, 'demos', file), 'utf8')

    body = body.replace(tag, () => `\`\`\`tsx\n${code.trim()}\n\`\`\``)
  }

  const { title, description } = page.frontmatter

  return `${[`# ${title}`, description, body].filter(Boolean).join('\n\n')}\n`
}
