import type { DocumentationPage } from './types.ts'

export interface SearchEntry {
  label: string
  href: string
  description?: string | undefined
  /** Other words that find the entry. */
  keywords?: string[] | undefined
  /** The name of a sidebar icon. */
  icon?: string | undefined
}

export interface SearchGroup {
  label: string
  items: SearchEntry[]
}

function groupOf(path: string): string {
  if (path.startsWith('/documentation/components')) {
    return 'Components'
  }

  return path.startsWith('/documentation/guidelines') ? 'Guidelines' : 'Documentation'
}

/** The icon of a page, or else of the closest section above it that has one. */
function iconOf(page: DocumentationPage, pages: readonly DocumentationPage[]): string {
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
export function searchGroups(pages: readonly DocumentationPage[]): SearchGroup[] {
  return ['Components', 'Documentation', 'Guidelines'].map((label) => ({
    label,
    items: pages
      .filter((page) => groupOf(page.path) === label)
      .map((page): SearchEntry => ({
        label: page.frontmatter.title,
        href: page.path,
        description: page.frontmatter.description,
        keywords: page.frontmatter.tags,
        icon: iconOf(page, pages),
      })),
  }))
}
