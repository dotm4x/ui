import type { DocumentationPage, NavigationPage } from './types.ts'

/** What the tree and the trail read of a page. The rest would be sent again with every page. */
export function navigationPages(pages: readonly DocumentationPage[]): NavigationPage[] {
  return pages.map(({ path, treePath, frontmatter }) => {
    const { title, icon, order, status, sidebar } = frontmatter
    const page = { path, treePath, frontmatter: { title, icon, order, status, sidebar } }

    // A missing value is still written into the page data unless its key is gone.
    return JSON.parse(JSON.stringify(page)) as NavigationPage
  })
}
