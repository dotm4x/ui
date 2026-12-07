import type { Metadata } from 'next'
import type { ReactElement, ReactNode } from 'react'

import { ClientLinks } from '#/components/client-links/index.ts'
import { ModeProvider, modeScript } from '#/components/mode/index.ts'
import { SiteBottomBar } from '#/components/site-header/index.ts'
import { siteUrl } from '#/documentation/site-url.ts'

import '@rayscale/frontier/styles.css'
import '#/site.css'

const description =
  'Accessible components and icons with considered defaults. A design system you can make your own.'

export const metadata: Metadata = {
  // The origin only: Next already puts the base path in front of the images it finds.
  metadataBase: new URL('/', siteUrl),
  title: {
    default: 'Frontier: Change the look. Keep the manners.',
    template: '%s · Frontier',
  },
  description,
  openGraph: { siteName: 'Frontier', type: 'website', description },
  twitter: { card: 'summary_large_image' },
}

/** The document: the mode, client-side link routing, and the global styles. */
export default function RootLayout({ children }: { children: ReactNode }): ReactElement {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* A plain script, so it runs before the first paint. `next/script` waits for Next. */}
        <script>{modeScript}</script>
      </head>
      <body>
        <ModeProvider>
          <ClientLinks />
          {children}
          <SiteBottomBar />
        </ModeProvider>
      </body>
    </html>
  )
}
