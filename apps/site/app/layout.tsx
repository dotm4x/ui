import type { Metadata } from 'next'
import Script from 'next/script'
import type { ReactElement, ReactNode } from 'react'

import { ClientLinks } from '#/components/client-links/index.js'
import { ModeProvider, modeScript } from '#/components/mode/index.js'
import { SiteBottomBar } from '#/components/site-header/index.js'
import { siteUrl } from '#/documentation/site-url.js'

import '@rayscale/frontier/styles.css'
import '#/site.css'

const description =
  'Design system whose themes decide the look and whose guidelines decide the behavior. React components, icons, and an MCP server.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Frontier: Change the look. Keep the manners.',
    template: '%s · Frontier',
  },
  description,
  openGraph: { siteName: 'Frontier', type: 'website', description },
  twitter: { card: 'summary' },
}

/** The document: the mode, client-side link routing, and the global styles. */
export default function RootLayout({ children }: { children: ReactNode }): ReactElement {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="frontier-mode" strategy="beforeInteractive">
          {modeScript}
        </Script>
        <ModeProvider>
          <ClientLinks />
          {children}
          <SiteBottomBar />
        </ModeProvider>
      </body>
    </html>
  )
}
