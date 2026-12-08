import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { Home } from '#/pages/home/index.ts'

export const metadata: Metadata = {
  title: { absolute: 'dotm4x/ui: A design system you can make your own.' },
}

export default function Page(): ReactElement {
  return <Home />
}
