import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import { contentDirectory } from '#/documentation/pages.ts'
import type { DocumentationPage } from '#/documentation/types.ts'

import type { ComponentCard } from './component-cards.tsx'
import type { ComponentGroup } from './component-gallery.tsx'

/** The demo that stands for a component: the default one, or else the first it has. */
function previewOf(directory: string): string | undefined {
  const demos = join(contentDirectory, directory, 'demos')

  if (!existsSync(demos)) {
    return undefined
  }

  const files = readdirSync(demos).filter((file) => file.endsWith('.tsx'))

  // A demo made for the card, when the default one would not read at that size.
  const chosen = ['preview.tsx', 'default.tsx'].find((file) => files.includes(file))

  return chosen ?? files.sort()[0]
}

function cardOf(page: DocumentationPage): ComponentCard {
  const directory = page.file.split('/').slice(0, -1).join('/')
  const file = previewOf(directory)

  return {
    path: page.path,
    title: page.frontmatter.title,
    directory: file === undefined ? undefined : directory,
    file,
  }
}

export function readCards(pages: readonly DocumentationPage[]): ComponentCard[] {
  return pages.map(cardOf)
}

/**
 * Every component, under the group it belongs to. On the page of a group, only the components of
 * that group, under the title of the page.
 */
export function readGallery(
  current: DocumentationPage,
  pages: readonly DocumentationPage[],
): ComponentGroup[] {
  const componentsOf = (group: DocumentationPage): DocumentationPage[] => {
    const place = `${group.file.split('/').slice(0, 2).join('/')}/`

    return pages
      .filter((page) => page.file.startsWith(place) && page.file.split('/').length === 4)
      .sort((a, b) => a.frontmatter.title.localeCompare(b.frontmatter.title))
  }

  const groups = pages
    .filter((page) => page.file.startsWith('components/') && page.file.split('/').length === 3)
    .sort((a, b) => (a.frontmatter.order ?? 999) - (b.frontmatter.order ?? 999))

  if (groups.some((group) => group.path === current.path)) {
    return [{ id: undefined, title: undefined, cards: readCards(componentsOf(current)) }]
  }

  return groups.map((group) => ({
    id: group.file.split('/')[1],
    title: group.frontmatter.title,
    cards: readCards(componentsOf(group)),
  }))
}
