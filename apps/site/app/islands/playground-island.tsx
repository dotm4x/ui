import type { ComponentProps, ReactElement } from 'react'

import { Playground } from '#/components/playground/playground.tsx'
import { SiteHeader } from '#/components/site-header/index.ts'

import { SiteRoot } from './site-root.tsx'

export default function PlaygroundIsland({
  pathname,
  ...playground
}: ComponentProps<typeof Playground> & { pathname: string }): ReactElement {
  return (
    <SiteRoot pathname={pathname}>
      <SiteHeader />
      <main aria-label="Playground">
        <Playground {...playground} />
      </main>
    </SiteRoot>
  )
}
