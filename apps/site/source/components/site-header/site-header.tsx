'use client'

import { Button, Github, Header, NavigationMenu } from '@rayscale/frontier'
import { usePathname } from 'next/navigation'
import type { ReactElement } from 'react'

import { Logo } from '#/components/logo/index.ts'
import { ModeToggle } from '#/components/mode/index.ts'
import { SiteSearch } from '#/components/site-search/index.ts'
import type { SearchGroup } from '#/documentation/search-entries.ts'
import { sitePath } from '#/site-path.ts'

import { useNarrow } from './use-narrow.ts'

import './site-header.css'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Documentation', href: '/documentation' },
  { label: 'Components', href: '/documentation/components' },
  { label: 'Icons', href: '/documentation/icons' },
  { label: 'Themes', href: '/themes' },
]

/** The pages under Documentation, opened from the header. */
const guides = [
  { label: 'Introduction', href: '/documentation', text: 'A design system you can make your own.' },
  {
    label: 'Installation',
    href: '/documentation/installation',
    text: 'How to add Frontier to your project.',
  },
  { label: 'Theming', href: '/documentation/theming', text: 'Make it look like yours.' },
  {
    label: 'Agents',
    href: '/documentation/agents',
    text: 'Connect your assistant with the MCP server.',
  },
  {
    label: 'Accessibility',
    href: '/documentation/accessibility',
    text: 'Usable by everyone, from the start.',
  },
  {
    label: 'Changelog',
    href: '/documentation/changelog',
    text: 'What changed, version by version.',
  },
]

/** The categories of the components, opened from the header. */
const categories = [
  {
    label: 'All components',
    href: '/documentation/components',
    text: 'The building blocks of your interface.',
  },
  {
    label: 'Actions',
    href: '/documentation/components/actions',
    text: 'Controls that trigger one operation.',
  },
  {
    label: 'Content',
    href: '/documentation/components/content',
    text: 'Components that present and organize content.',
  },
  {
    label: 'Feedback',
    href: '/documentation/components/feedback',
    text: 'Indicators of progress, status, and results.',
  },
  {
    label: 'Fields',
    href: '/documentation/components/fields',
    text: 'Controls for typing and editing a value.',
  },
  {
    label: 'Navigation',
    href: '/documentation/components/navigation',
    text: 'Controls that move between views and levels.',
  },
  {
    label: 'Overlays',
    href: '/documentation/components/overlays',
    text: 'Surfaces that appear above the page.',
  },
  {
    label: 'Selection',
    href: '/documentation/components/selection',
    text: 'Controls that choose on, off, or an option.',
  },
  {
    label: 'Backgrounds',
    href: '/documentation/components/backgrounds',
    text: 'Decoration behind your content.',
  },
  { label: 'Text', href: '/documentation/components/text', text: 'Ways for words to arrive.' },
  {
    label: 'Effects',
    href: '/documentation/components/effects',
    text: 'Movement for anything inside.',
  },
]

/** The links that open a panel instead of going to a page. */
const panels: { [href: string]: typeof guides | undefined } = {
  '/documentation': guides,
  '/documentation/components': categories,
}

/** The link the visitor is in: the longest one that the path starts with. */
function currentLink(pathname: string): string | undefined {
  return links
    .filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href
}

export interface SiteHeaderProps {
  search: readonly SearchGroup[]
}

/** The header of every page. It collapses its links into a panel on narrow screens. */
export function SiteHeader({ search }: SiteHeaderProps): ReactElement {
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
              {links.map((link) =>
                panels[link.href] ? (
                  <NavigationMenu.Item key={link.href} value={link.href}>
                    <NavigationMenu.Trigger data-current={current === link.href || undefined}>
                      {link.label}
                    </NavigationMenu.Trigger>
                    <NavigationMenu.Content className="site-header__guides">
                      {panels[link.href]?.map((guide) => (
                        <NavigationMenu.Link
                          key={guide.href}
                          href={sitePath(guide.href)}
                          active={pathname === guide.href}
                          closeOnClick
                        >
                          <span className="site-header__guide">{guide.label}</span>
                          <span className="site-header__guide-text">{guide.text}</span>
                        </NavigationMenu.Link>
                      ))}
                    </NavigationMenu.Content>
                  </NavigationMenu.Item>
                ) : (
                  <NavigationMenu.Item key={link.href}>
                    <NavigationMenu.Link href={sitePath(link.href)} active={current === link.href}>
                      {link.label}
                    </NavigationMenu.Link>
                  </NavigationMenu.Item>
                ),
              )}
            </NavigationMenu.List>
          </Header.NavigationMenu>
        )}
        <div className="site-header__actions">
          <SiteSearch groups={search} />
          <Button asChild variant="ghost" size="icon">
            <a aria-label="Frontier on GitHub" href="https://github.com/rayscale/frontier">
              <Github size={20} />
            </a>
          </Button>
          <ModeToggle />
        </div>
      </Header>
    </>
  )
}
