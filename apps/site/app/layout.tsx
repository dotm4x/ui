import type { Metadata } from 'next'
import type { ReactElement, ReactNode } from 'react'

import { ClientLinks } from '#/components/client-links/index.ts'
import { ModeProvider, modeScript } from '#/components/mode/index.ts'
import { SiteBottomBar } from '#/components/site-header/index.ts'
import { siteUrl } from '#/documentation/site-url.ts'

import '@dotm4x/ui/styles.css'
import '#/site.css'

const description = 'Components, motion, themes, and illustrations for every state.'

export const metadata: Metadata = {
  // The origin only: Next already puts the base path in front of the images it finds.
  metadataBase: new URL('/', siteUrl),
  title: {
    default: 'dotm4x/ui: A design system you can make your own.',
    template: '%s · dotm4x/ui',
  },
  description,
  // Each page names its own address as the one to index.
  alternates: { canonical: './' },
  openGraph: { siteName: 'dotm4x/ui', type: 'website', description },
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
