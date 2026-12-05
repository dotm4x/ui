import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { readProps } from './build/props.ts'
import { readTypes } from './build/types.ts'
import { demoLocation } from './demos.ts'
import { contentDirectory } from './pages.ts'
import type { TDocumentationPage } from './types.ts'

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

  for (const [tag, of = ''] of body.matchAll(/<ApiProps of="([^"]+)" \/>/g)) {
    const rows = (await readProps(of)).map((prop) =>
      [
        `\`${prop.name}\``,
        `\`${prop.type}\``,
        prop.fallback ?? (prop.required ? 'Required' : '—'),
        prop.description || '—',
      ]
        .map((cell) => cell.replaceAll('|', '\\|').replaceAll(/\s+/g, ' '))
        .join(' | '),
    )
    const table = ['| Prop | Type | Default | Description |', '| --- | --- | --- | --- |']

    body = body.replace(tag, () => [...table, ...rows.map((row) => `| ${row} |`)].join('\n'))
  }

  for (const [tag, name = ''] of body.matchAll(/<ApiType name="([^"]+)" \/>/g)) {
    const [type] = await readTypes([name])
    const rows = (type?.fields ?? []).map(
      (field) =>
        `| \`${field.name}\` | \`${field.type.replaceAll('|', '\\|')}\` | ${field.description || '—'} |`,
    )

    body = body.replace(tag, () =>
      ['| Field | Type | Description |', '| --- | --- | --- |', ...rows].join('\n'),
    )
  }

  const { title, description } = page.frontmatter

  return `${[`# ${title}`, description, body].filter(Boolean).join('\n\n')}\n`
}
