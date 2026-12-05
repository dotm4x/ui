import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { Home } from '#/pages/home/index.ts'

export const metadata: Metadata = {
  title: { absolute: 'Frontier: Change the look. Keep the behavior.' },
}

export default function Page(): ReactElement {
  return <Home />
}
