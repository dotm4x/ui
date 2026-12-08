import type { ReactElement, ReactNode } from 'react'

import { SiteHeader } from '#/components/site-header/index.ts'
import { loadDocumentation } from '#/documentation/pages.ts'
import type { DocumentationPage, NavigationPage } from '#/documentation/types.ts'

import { DocumentationBreadcrumbs } from './documentation-breadcrumbs.tsx'
import { DocumentationNav, DocumentationNavSheet } from './documentation-nav.tsx'
import { DocumentationProvider } from './documentation-provider.tsx'

import './documentation.css'

/** What the tree and the trail read of a page. The rest would be sent again with every page. */
function navigationPage({ path, treePath, frontmatter }: DocumentationPage): NavigationPage {
  const { title, icon, order, status, sidebar } = frontmatter
  const page = { path, treePath, frontmatter: { title, icon, order, status, sidebar } }

  // A missing value is still written into the page data unless its key is gone.
  return JSON.parse(JSON.stringify(page)) as NavigationPage
}

/** The documentation frame: the shared site header, the floating tree, and the page. */
export async function DocumentationLayout({
  children,
}: {
  children: ReactNode
}): Promise<ReactElement> {
  const { pages } = await loadDocumentation()

  return (
    <DocumentationProvider pages={pages.map(navigationPage)}>
      <SiteHeader />
      <div className="documentation-layout">
        <DocumentationNav />
        <div className="documentation-layout__inset">
          <div className="documentation-layout__trail">
            <DocumentationNavSheet />
            <DocumentationBreadcrumbs />
          </div>
          {children}
        </div>
      </div>
    </DocumentationProvider>
  )
}
