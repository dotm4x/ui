import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { SiteHeader } from '#/components/site-header/index.js'
import { ThemeEditorSection } from '#/components/theme-editor/index.js'
import { loadDocumentation } from '#/documentation/pages.js'
import { searchGroups } from '#/documentation/search-entries.js'

export const metadata: Metadata = {
  title: 'Theme editor',
  description: 'Build a theme for Frontier, see it on real components, and take its stylesheet.',
}

/** The theme editor takes the whole window: no sidebar and no footer. */
export default async function Page(): Promise<ReactElement> {
  const { pages } = await loadDocumentation()

  return (
    <>
      <SiteHeader search={searchGroups(pages)} />
      <main aria-label="Theme editor">
        <ThemeEditorSection />
      </main>
    </>
  )
}
