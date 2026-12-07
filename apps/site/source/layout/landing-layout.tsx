import type { ReactElement, ReactNode } from 'react'

import { SiteFooter } from '#/components/site-footer/index.js'
import { SiteHeader } from '#/components/site-header/index.js'
import { loadDocumentation } from '#/documentation/pages.js'
import { searchGroups } from '#/documentation/search-entries.js'

import './landing-layout.css'

/** The frame of the marketing pages: header, page, and footer. */
export async function LandingLayout({ children }: { children: ReactNode }): Promise<ReactElement> {
  const { pages } = await loadDocumentation()

  return (
    <div className="landing-layout">
      <SiteHeader search={searchGroups(pages)} />
      <div className="landing-layout__page">{children}</div>
      <SiteFooter />
    </div>
  )
}
