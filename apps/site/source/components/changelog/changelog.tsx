import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { evaluate } from '@mdx-js/mdx'
import type { MDXComponents } from 'mdx/types'
import type { ReactElement } from 'react'
import * as runtime from 'react/jsx-runtime'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

/** The changelog of the package, without its title and the commit each entry came from. */
export function readableChangelog(markdown: string): string {
  return markdown.replace(/^# .*\n/, '').replaceAll(/^- [0-9a-f]{7,40}: /gm, '- ')
}

/** What changed in each version, read from the package as the site is built. */
export async function Changelog({
  components,
}: {
  components: MDXComponents
}): Promise<ReactElement> {
  const file = join(process.cwd(), '..', '..', 'packages', 'frontier', 'CHANGELOG.md')
  const source = readableChangelog(await readFile(file, 'utf8'))
  const { default: Content } = await evaluate(source, {
    ...runtime,
    format: 'md',
    rehypePlugins: [rehypeSlug],
    remarkPlugins: [remarkGfm],
  })

  return <Content components={components} />
}
