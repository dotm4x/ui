import type { ReactElement } from 'react'

import { ThemeCatalog } from '#/components/theme-catalog/index.ts'
import { ThemeDetail } from '#/components/theme-detail/index.ts'
import { LandingLayout } from '#/layout/index.ts'
import { Home } from '#/pages/home/index.ts'
import { NotFound } from '#/pages/not-found/index.ts'

import { SiteRoot } from './site-root.tsx'

export type LandingScreen =
  | { screen: 'home' }
  | { screen: 'not-found' }
  | { screen: 'themes' }
  | { screen: 'theme'; name: string }

function Screen(props: LandingScreen): ReactElement {
  switch (props.screen) {
    case 'home':
      return <Home />
    case 'not-found':
      return <NotFound />
    case 'themes':
      return (
        <main id="content">
          <ThemeCatalog />
        </main>
      )
    case 'theme':
    default:
      return (
        <main id="content">
          <ThemeDetail name={props.name} />
        </main>
      )
  }
}

export default function LandingIsland({
  pathname,
  ...screen
}: LandingScreen & { pathname: string }): ReactElement {
  return (
    <SiteRoot pathname={pathname}>
      <LandingLayout>
        <Screen {...screen} />
      </LandingLayout>
    </SiteRoot>
  )
}
