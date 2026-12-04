import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.js'

export const metadata: Metadata = { title: 'Icons', robots: { index: false } }

/** The page moved into the documentation. A static site has no server to redirect with. */
export default function Page(): ReactElement {
  return (
    <main>
      <meta httpEquiv="refresh" content="0; url=/documentation/icons" />
      <p>
        This page moved to <a href={sitePath('/documentation/icons')}>the documentation</a>.
      </p>
    </main>
  )
}
