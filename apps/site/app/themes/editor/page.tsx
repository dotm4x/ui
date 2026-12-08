import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { SiteHeader } from '#/components/site-header/index.ts'
import { ThemeEditorSection } from '#/components/theme-editor/index.ts'

export const metadata: Metadata = {
  title: 'Theme editor',
  description: 'Build a theme for dotm4x/ui, see it on real components, and take its stylesheet.',
}

/** The theme editor takes the whole window: no sidebar and no footer. */
export default function Page(): ReactElement {
  return (
    <>
      <SiteHeader />
      <main aria-label="Theme editor">
        <ThemeEditorSection />
      </main>
    </>
  )
}
