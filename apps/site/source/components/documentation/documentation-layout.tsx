import type { ReactElement, ReactNode } from 'react'

import { SiteHeader } from '#/components/site-header/index.ts'
import { loadDocumentation } from '#/documentation/pages.ts'
import { searchGroups } from '#/documentation/search-entries.ts'

import { DocumentationBreadcrumbs } from './documentation-breadcrumbs.tsx'
import { DocumentationNav, DocumentationNavSheet } from './documentation-nav.tsx'
import { DocumentationProvider } from './documentation-provider.tsx'

import './documentation.css'

/** The documentation frame: the shared site header, the floating tree, and the page. */
export async function DocumentationLayout({
  children,
}: {
  children: ReactNode
}): Promise<ReactElement> {
  const { pages } = await loadDocumentation()

  return (
    <DocumentationProvider pages={pages}>
      <SiteHeader search={searchGroups(pages)} />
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
