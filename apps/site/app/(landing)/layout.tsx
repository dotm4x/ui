import type { ReactElement, ReactNode } from 'react'

import { LandingLayout } from '#/layout/index.ts'

export default function Layout({ children }: { children: ReactNode }): ReactElement {
  return <LandingLayout>{children}</LandingLayout>
}
