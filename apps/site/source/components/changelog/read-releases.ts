import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import remarkGfm from 'remark-gfm'

import { compileMdx } from '#/documentation/compile.ts'

import type { ReleaseSource } from './changelog.tsx'
import { parseChangelog } from './parse-changelog.ts'

/** What changed in each version, read from the package as the site is built. */
export async function readReleases(): Promise<ReleaseSource[]> {
  const library = join(process.cwd(), '..', '..', 'packages', 'ui')
  const dates = JSON.parse(await readFile(join(library, 'release-dates.json'), 'utf8')) as {
    [version: string]: string | undefined
  }

  return Promise.all(
    parseChangelog(await readFile(join(library, 'CHANGELOG.md'), 'utf8')).map(
      async ({ version, groups }) => ({
        version,
        date: dates[version],
        groups: await Promise.all(
          groups.map(async ({ kind, body }) => ({
            kind,
            code: await compileMdx(body, { format: 'md', remarkPlugins: [remarkGfm] }),
          })),
        ),
      }),
    ),
  )
}
