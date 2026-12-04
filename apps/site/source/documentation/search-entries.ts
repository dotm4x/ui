import type { TDocumentationPage } from './types.js'

export interface TSearchEntry {
  label: string
  href: string
  description?: string | undefined
  /** The name of a sidebar icon. */
  icon?: string | undefined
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

/** The icon of a page, or else of the closest section above it that has one. */
function iconOf(page: TDocumentationPage, pages: readonly TDocumentationPage[]): string {
  let path = page.treePath ?? page.path

  while (path.length > '/documentation'.length) {
    const icon = pages.find((candidate) => candidate.path === path)?.frontmatter.icon

    if (icon) {
      return icon
    }

    path = path.slice(0, path.lastIndexOf('/'))
  }

  return page.frontmatter.icon ?? (groupOf(page.path) === 'Guidelines' ? 'book' : 'file-text')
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
        icon: iconOf(page, pages),
      })),
  }))
}
