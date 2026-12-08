import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { evaluate } from '@mdx-js/mdx'
import type { MDXComponents } from 'mdx/types'
import type { ReactElement } from 'react'
import * as runtime from 'react/jsx-runtime'
import remarkGfm from 'remark-gfm'

import { parseChangelog } from './parse-changelog.ts'
import { type Release, ReleaseTimeline } from './release-timeline.tsx'

/** What changed in each version, read from the package as the site is built. */
export async function Changelog({
  components,
}: {
  components: MDXComponents
}): Promise<ReactElement> {
  const frontier = join(process.cwd(), '..', '..', 'packages', 'frontier')
  const dates = JSON.parse(await readFile(join(frontier, 'release-dates.json'), 'utf8')) as {
    [version: string]: string | undefined
  }
  const render = async (markdown: string): Promise<ReactElement> => {
    const { default: Content } = await evaluate(markdown, {
      ...runtime,
      format: 'md',
      remarkPlugins: [remarkGfm],
    })

    return <Content components={components} />
  }

  const releases: Release[] = await Promise.all(
    parseChangelog(await readFile(join(frontier, 'CHANGELOG.md'), 'utf8')).map(
      async ({ version, groups }) => ({
        version,
        date: dates[version],
        groups: await Promise.all(
          groups.map(async ({ kind, body }) => ({ kind, content: await render(body) })),
        ),
      }),
    ),
  )

  return <ReleaseTimeline releases={releases} />
}
