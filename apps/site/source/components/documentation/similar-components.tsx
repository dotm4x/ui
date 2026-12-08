import type { ReactElement } from 'react'

import { ComponentList } from '#/components/component-gallery/index.ts'
import type { DocumentationPage } from '#/documentation/types.ts'

import { createHeading } from './documentation-heading.tsx'

const Heading = createHeading('h2')

export function SimilarComponents({
  pages,
}: {
  pages: readonly DocumentationPage[]
}): ReactElement {
  return (
    <>
      <Heading id="more-like-this">More like this</Heading>
      <ComponentList pages={pages} labelledBy="more-like-this" />
    </>
  )
}
