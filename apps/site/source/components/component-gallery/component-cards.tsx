'use client'

import { ChoiceGrid } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

import { ComponentPreview } from './component-preview.tsx'

export interface TComponentCard {
  path: string
  title: string
  directory: string | undefined
  file: string | undefined
}

/** The cards of one group: each is a link to its page, under a highlight that glides between them. */
export function ComponentCards({
  cards,
  labelledBy,
}: {
  cards: readonly TComponentCard[]
  labelledBy: string | undefined
}): ReactElement {
  return (
    <ChoiceGrid aria-labelledby={labelledBy} className="component-gallery" minItemWidth="14rem">
      {cards.map(({ path, title, directory, file }) => (
        <ChoiceGrid.Item key={path} aria-label={title} href={sitePath(path)}>
          <ComponentPreview directory={directory} file={file} />
          <ChoiceGrid.Title>{title}</ChoiceGrid.Title>
        </ChoiceGrid.Item>
      ))}
    </ChoiceGrid>
  )
}
