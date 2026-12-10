import type { ReactElement, ReactNode } from 'react'

import { ModeProvider } from '#/components/mode/index.ts'
import { SiteBottomBar } from '#/components/site-header/index.ts'
import { PathnameProvider } from '#/router.tsx'

import '@dotm4x/ui/styles.css'
import '#/site.css'

/** What every island of a whole page starts with: its address and the color mode. */
export function SiteRoot({
  pathname,
  children,
}: {
  pathname: string
  children: ReactNode
}): ReactElement {
  return (
    <PathnameProvider pathname={pathname}>
      <ModeProvider>
        {children}
        <SiteBottomBar />
      </ModeProvider>
    </PathnameProvider>
  )
}
