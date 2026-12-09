import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

export const metadata: Metadata = {
  title: 'Theme editor',
  robots: { index: false, follow: true },
}

// The editor is part of the playground now. Links kept elsewhere carry their theme after `#`,
// which a plain redirect would lose, so the page sends the whole address on.
const move = `location.replace(${JSON.stringify(sitePath('/playground'))} + location.hash)`

export default function Page(): ReactElement {
  return (
    <main>
      <script>{move}</script>
      <p>
        The theme editor is now in the <a href={sitePath('/playground')}>playground</a>.
      </p>
    </main>
  )
}
