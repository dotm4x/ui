import type { ReactElement, ReactNode } from 'react'

import { SiteHeader } from '#/components/site-header/index.ts'
import type { NavigationPage } from '#/documentation/types.ts'

import { DocumentationBreadcrumbs } from './documentation-breadcrumbs.tsx'
import { DocumentationNav, DocumentationNavSheet } from './documentation-nav.tsx'
import { DocumentationProvider } from './documentation-provider.tsx'

import './documentation.css'

/** The documentation frame: the shared site header, the floating tree, and the page. */
export function DocumentationLayout({
  pages,
  children,
}: {
  pages: readonly NavigationPage[]
  children: ReactNode
}): ReactElement {
  return (
    <DocumentationProvider pages={pages}>
      <SiteHeader />
      <div className="documentation-layout">
        <DocumentationNav />
        <div className="documentation-layout__inset">
          <div className="documentation-layout__trail">
            <DocumentationNavSheet />
            <DocumentationBreadcrumbs />
          </div>
          <main id="content">{children}</main>
        </div>
      </div>
    </DocumentationProvider>
  )
}
