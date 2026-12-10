import type { ReactElement } from 'react'

import { createHeading } from '#/components/documentation/documentation-heading.tsx'
import { usePageData } from '#/components/documentation/page-data.tsx'

import { type ComponentCard, ComponentCards } from './component-cards.tsx'

import './component-gallery.css'

const GroupHeading = createHeading('h2')

export interface ComponentGroup {
  /** Both missing on the page of a group, which already has the title. */
  id: string | undefined
  title: string | undefined
  cards: ComponentCard[]
}

/** Components as cards, each with a live miniature of itself. */
export function ComponentList({
  cards,
  labelledBy,
}: {
  cards: readonly ComponentCard[]
  labelledBy?: string | undefined
}): ReactElement {
  return <ComponentCards cards={cards} labelledBy={labelledBy} />
}

/** The components of the page's data, under their groups. */
export function ComponentGallery(): ReactElement {
  return (
    <>
      {usePageData().gallery.map(({ id, title, cards }) =>
        title === undefined ? (
          <ComponentList cards={cards} key="cards" />
        ) : (
          <section key={id} aria-labelledby={id}>
            <GroupHeading id={id}>{title}</GroupHeading>
            <ComponentList cards={cards} labelledBy={id} />
          </section>
        ),
      )}
    </>
  )
}
