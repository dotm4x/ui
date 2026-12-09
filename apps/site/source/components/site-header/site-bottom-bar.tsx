'use client'

import { Book, BottomNavigation, LayoutGrid, Palette, Shapes } from '@dotm4x/ui'
import { usePathname } from 'next/navigation'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

import { useNarrow } from './use-narrow.ts'

// Four, so each keeps its label on a phone. Home is the logo, and "Docs" is what fits.
const destinations = [
  { label: 'Docs', href: '/documentation', icon: <Book /> },
  { label: 'Components', href: '/documentation/components', icon: <LayoutGrid /> },
  { label: 'Icons', href: '/documentation/icons', icon: <Shapes /> },
  { label: 'Themes', href: '/themes', icon: <Palette /> },
]

/**
 * The sections of the site, where a thumb reaches them. It lives in the root layout, so it stays
 * mounted from page to page and its mark can travel.
 */
export function SiteBottomBar(): ReactElement | null {
  const pathname = usePathname()
  const narrow = useNarrow()
  // The longest one the path starts with: Components and Icons are inside the documentation.
  const current = destinations
    .filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href

  // The playground takes the whole window, so nothing floats over it.
  if (!narrow || pathname.startsWith('/playground')) {
    return null
  }

  return (
    <BottomNavigation
      aria-label="Main"
      className="site-bottom-bar"
      scrollBehavior="minimize"
      value={current ?? ''}
    >
      <BottomNavigation.List>
        {destinations.map(({ label, href, icon }) => (
          <BottomNavigation.Item key={href} href={sitePath(href)} icon={icon} value={href}>
            {label}
          </BottomNavigation.Item>
        ))}
      </BottomNavigation.List>
    </BottomNavigation>
  )
}
