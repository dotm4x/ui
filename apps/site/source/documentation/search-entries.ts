import type { TDocumentationPage } from './types.js'

export interface TSearchEntry {
  label: string
  href: string
  description?: string | undefined
}

export interface TSearchGroup {
  label: string
  items: TSearchEntry[]
}

function groupOf(path: string): string {
  if (path.startsWith('/documentation/components')) {
    return 'Components'
  }

  return path.startsWith('/documentation/guidelines') ? 'Guidelines' : 'Documentation'
}

/** The pages of the documentation as the search offers them, components first. */
export function searchGroups(pages: readonly TDocumentationPage[]): TSearchGroup[] {
  return ['Components', 'Documentation', 'Guidelines'].map((label) => ({
    label,
    items: pages
      .filter((page) => groupOf(page.path) === label)
      .map((page) => ({
        label: page.frontmatter.title,
        href: page.path,
        description: page.frontmatter.description,
      })),
  }))
}
