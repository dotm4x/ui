'use client'

import { Pager } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import type { getNeighbours } from '#/documentation/navigation.ts'
import { sitePath } from '#/site-path.ts'

/** Links to the pages before and after the current one. */
export function DocumentationPager({
  previous,
  next,
}: ReturnType<typeof getNeighbours>): ReactElement | null {
  if (!previous && !next) {
    return null
  }

  return (
    <Pager
      className="documentation-pager"
      previous={previous && { ...previous, href: sitePath(previous.href) }}
      next={next && { ...next, href: sitePath(next.href) }}
      label="Page navigation"
    />
  )
}
