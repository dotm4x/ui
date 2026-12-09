'use client'

import { ChoiceGrid } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { ComponentSketch, sketches } from '#/components/component-sketches/index.ts'
import { sitePath } from '#/site-path.ts'

import { ComponentPreview } from './component-preview.tsx'

export interface ComponentCard {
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
  cards: readonly ComponentCard[]
  labelledBy: string | undefined
}): ReactElement {
  return (
    <ChoiceGrid aria-labelledby={labelledBy} className="component-gallery" minItemWidth="14rem">
      {cards.map(({ path, title, directory, file }) => (
        <ChoiceGrid.Item key={path} aria-label={title} href={sitePath(path)}>
          {/* The illustrations are drawings already, so they show themselves. */}
          {sketches[path.slice(path.lastIndexOf('/') + 1)] ? (
            <ComponentSketch name={path.slice(path.lastIndexOf('/') + 1)} />
          ) : (
            <ComponentPreview directory={directory} file={file} />
          )}
          <ChoiceGrid.Title>{title}</ChoiceGrid.Title>
        </ChoiceGrid.Item>
      ))}
    </ChoiceGrid>
  )
}
