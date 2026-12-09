import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { PlaygroundFrame } from '#/components/playground/frame.tsx'

import '#/components/playground/theme/theme-editor.css'
import '#/components/playground/frame.css'

export const metadata: Metadata = { title: 'Preview', robots: { index: false, follow: false } }

export default function Page(): ReactElement {
  return <PlaygroundFrame />
}
