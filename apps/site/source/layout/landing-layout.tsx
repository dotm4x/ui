import type { ReactElement, ReactNode } from 'react'

import { SiteFooter } from '#/components/site-footer/index.ts'
import { SiteHeader } from '#/components/site-header/index.ts'
import { loadDocumentation } from '#/documentation/pages.ts'
import { searchGroups } from '#/documentation/search-entries.ts'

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
