'use client'

import { Button, Header, NavigationMenu } from '@rayscale/frontier'
import { usePathname } from 'next/navigation'
import type { ReactElement } from 'react'
import { siGithub } from 'simple-icons'

import { BrandIcon } from '#/components/brand-icon/index.js'
import { Logo } from '#/components/logo/index.js'
import { ModeToggle } from '#/components/mode/index.js'
import { SiteSearch } from '#/components/site-search/index.js'
import type { TSearchGroup } from '#/documentation/search-entries.js'
import { sitePath } from '#/site-path.js'

import { useNarrow } from './use-narrow.js'

import './site-header.css'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Documentation', href: '/documentation' },
  { label: 'Components', href: '/documentation/components' },
  { label: 'Icons', href: '/documentation/icons' },
  { label: 'Themes', href: '/themes' },
]

/** The link the visitor is in: the longest one that the path starts with. */
function currentLink(pathname: string): string | undefined {
  return links
    .filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href
}

export interface TSiteHeaderProps {
  search: readonly TSearchGroup[]
}

/** The header of every page. It collapses its links into a panel on narrow screens. */
export function SiteHeader({ search }: TSiteHeaderProps): ReactElement {
  const pathname = usePathname()
  const current = currentLink(pathname)
  const narrow = useNarrow()
  // The bar at the bottom takes over the links there; the editor keeps its menu.
  const bottomBar = narrow && pathname !== '/themes/editor'

  return (
    <>
      <Header mode="dynamic" className="site-header">
        <a className="site-header__brand" href={sitePath('/')} aria-label="Frontier">
          <Logo />
        </a>
        {!bottomBar && (
          <Header.NavigationMenu className="site-header__nav" label="Main">
            <NavigationMenu.List>
              {links.map((link) => (
                <NavigationMenu.Item key={link.href}>
                  <NavigationMenu.Link href={sitePath(link.href)} active={current === link.href}>
                    {link.label}
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              ))}
            </NavigationMenu.List>
          </Header.NavigationMenu>
        )}
        <div className="site-header__actions">
          <SiteSearch groups={search} />
          <Button asChild variant="ghost" size="icon">
            <a aria-label="Frontier on GitHub" href="https://github.com/rayscale/frontier">
              <BrandIcon brand={siGithub} />
            </a>
          </Button>
          <ModeToggle />
        </div>
      </Header>
    </>
  )
}
