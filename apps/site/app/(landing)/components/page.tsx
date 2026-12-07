import type { Metadata } from 'next'
import type { ReactElement } from 'react'

export const metadata: Metadata = { title: 'Components', robots: { index: false } }

/** The page moved into the documentation. A static site has no server to redirect with. */
export default function Page(): ReactElement {
  return (
    <main>
      <meta httpEquiv="refresh" content="0; url=/documentation/components" />
      <p>
        This page moved to <a href="/documentation/components">the documentation</a>.
      </p>
    </main>
  )
}
