import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { ThemeCatalog } from '#/components/theme-catalog/index.js'
import { LandingLayout } from '#/layout/landing-layout.js'

export const metadata: Metadata = {
  title: 'Themes',
  description: 'Themes for Frontier: see each on real components, take its stylesheet, or edit it.',
}

export default function Page(): ReactElement {
  return (
    <LandingLayout>
      <main>
        <ThemeCatalog />
      </main>
    </LandingLayout>
  )
}
