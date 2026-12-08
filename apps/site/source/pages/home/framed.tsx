'use client'

import { GuideFrame } from '@dotm4x/ui'
import type { ReactElement, ReactNode } from 'react'

/** The opening of the page, between guide lines that draw themselves in. */
export function Framed({ children }: { children: ReactNode }): ReactElement {
  return (
    <GuideFrame animate="draw" className="home__frame" extend={48} interactive>
      {children}
    </GuideFrame>
  )
}
