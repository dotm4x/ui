import type { MDXComponents } from 'mdx/types'
import type { ReactElement } from 'react'

import { usePageData } from '#/components/documentation/page-data.tsx'
import { runMdx } from '#/documentation/run-mdx.ts'

import { type Release, ReleaseTimeline } from './release-timeline.tsx'

export interface ReleaseSource {
  version: string
  date: string | undefined
  groups: { kind: Release['groups'][number]['kind']; code: string }[]
}

/** What changed in each version. */
export function Changelog({ components }: { components: MDXComponents }): ReactElement {
  const releases: Release[] = usePageData().releases.map(({ version, date, groups }) => ({
    version,
    date,
    groups: groups.map(({ kind, code }) => {
      const Content = runMdx(code)

      return { kind, content: <Content components={components} /> }
    }),
  }))

  return <ReleaseTimeline releases={releases} />
}
