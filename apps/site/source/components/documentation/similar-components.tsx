import type { ReactElement } from 'react'

import type { ComponentCard } from '#/components/component-gallery/component-cards.tsx'
import { ComponentList } from '#/components/component-gallery/index.ts'

import { createHeading } from './documentation-heading.tsx'

const Heading = createHeading('h2')

export function SimilarComponents({ cards }: { cards: readonly ComponentCard[] }): ReactElement {
  return (
    <>
      <Heading id="more-like-this">More like this</Heading>
      <ComponentList cards={cards} labelledBy="more-like-this" />
    </>
  )
}
