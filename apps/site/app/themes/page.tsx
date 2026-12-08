import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { ThemeCatalog } from '#/components/theme-catalog/index.ts'
import { LandingLayout } from '#/layout/landing-layout.tsx'

export const metadata: Metadata = {
  title: 'Themes',
  description:
    'Themes for dotm4x/ui: see each on real components, take its stylesheet, or edit it.',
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
