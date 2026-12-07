import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { Home } from '#/pages/home/index.js'

export const metadata: Metadata = {
  title: { absolute: 'Frontier: React components that move with purpose' },
}

export default function Page(): ReactElement {
  return <Home />
}
