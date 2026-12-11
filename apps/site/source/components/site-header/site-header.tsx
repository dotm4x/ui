import {
  BuildingDrawing,
  Button,
  ComponentsDrawing,
  Github,
  Header,
  NavigationMenu,
  SkipLink,
} from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { Appearance } from '#/components/appearance/index.ts'
import { Wordmark } from '#/components/logo/index.ts'
import { SiteSearch } from '#/components/site-search/index.ts'
import { renderSidebarIcon } from '#/documentation/icons.tsx'
import { usePathname } from '#/router.tsx'
import { sitePath } from '#/site-path.ts'

import { useNarrow } from './use-narrow.ts'

import './site-header.css'

const links: { label: string; icon: string; href: string; also?: string }[] = [
  { label: 'Home', icon: 'home', href: '/' },
  { label: 'Documentation', icon: 'book', href: '/documentation' },
  { label: 'Components', icon: 'layout-grid', href: '/documentation/components' },
  { label: 'Icons', icon: 'shapes', href: '/documentation/icons' },
  { label: 'Create', icon: 'square-pen', href: '/playground', also: '/themes' },
]

interface Option {
  label: string
  icon: string
  href: string
  text: string
}

interface Panel {
  columns: { title: string; options: Option[] }[]
  featured?: { href: string; title: string; text: string; action: string; media: ReactElement }
  footer?: { href: string; label: string }
}

const option = (label: string, icon: string, path: string, text: string): Option => ({
  label,
  icon,
  href: `/documentation${path}`,
  text,
})

const category = (label: string, icon: string, folder: string, text: string): Option =>
  option(label, icon, `/components/${folder}`, text)

/** The links that open a panel instead of going to a page. */
const panels: { [href: string]: Panel | undefined } = {
  '/documentation': {
    columns: [
      {
        title: 'Start',
        options: [
          option('Introduction', 'home', '', 'A design system you can make your own.'),
          option('Installation', 'download', '/installation', 'Add it to your project.'),
          option('Theming', 'palette', '/theming', 'Make it look like yours.'),
        ],
      },
      {
        title: 'Learn more',
        options: [
          option('Guidelines', 'book', '/guidelines', 'Principles, foundations, and patterns.'),
          option('Accessibility', 'accessibility', '/accessibility', 'Usable by everyone.'),
          option('Agents', 'bot', '/agents', 'MCP server, skills, and llms.txt.'),
        ],
      },
    ],
    featured: {
      href: '/themes',
      title: 'Themes',
      text: 'Change the colors, corners, and type, and copy the result.',
      action: 'See the themes',
      media: <ComponentsDrawing animate={false} />,
    },
    footer: { href: '/documentation/installation', label: 'Get started' },
  },
  '/documentation/components': {
    columns: [
      {
        title: 'Controls',
        options: [
          category('Actions', 'pointer', 'actions', 'Trigger one operation.'),
          category('Selection', 'check-circle', 'selection', 'Choose on, off, or an option.'),
          category('Fields', 'square-pen', 'fields', 'Type and edit a value.'),
          category('Navigation', 'compass', 'navigation', 'Move between views.'),
        ],
      },
      {
        title: 'Surfaces',
        options: [
          category('Overlays', 'layers', 'overlays', 'Appear above the page.'),
          category('Feedback', 'bell', 'feedback', 'Progress, status, and results.'),
          category('Content', 'file-text', 'content', 'Present and organize.'),
          category('Layout', 'ruler', 'layout', 'Arrange what is inside.'),
        ],
      },
      {
        title: 'Visuals',
        options: [
          category('Backgrounds', 'image', 'backgrounds', 'Behind your content.'),
          category('Text', 'case-sensitive', 'text', 'Ways for words to arrive.'),
          category('Effects', 'sparkles', 'effects', 'Movement for anything inside.'),
          category(
            'Illustrations',
            'paintbrush',
            'illustrations',
            'For what is missing or underway.',
          ),
        ],
      },
    ],
    featured: {
      href: '/documentation/components/illustrations',
      title: 'Illustrations',
      text: 'Drawings for what is missing or underway.',
      action: 'See them all',
      media: <BuildingDrawing animate={false} />,
    },
    footer: { href: '/documentation/components', label: 'All components' },
  },
  '/playground': {
    columns: [
      {
        title: 'Make it yours',
        options: [
          {
            label: 'Playground',
            icon: 'square-pen',
            href: '/playground',
            text: 'Try the library with your own code.',
          },
          { label: 'Themes', icon: 'palette', href: '/themes', text: 'Ready looks to start from.' },
        ],
      },
    ],
  },
}

/** The link the visitor is in: the longest one that the path starts with. */
function currentLink(pathname: string): string | undefined {
  return links
    .flatMap(({ href, also }) => [href, ...(also ? [also] : [])].map((path) => ({ href, path })))
    .filter(({ path }) => pathname === path || pathname.startsWith(`${path}/`))
    .sort((a, b) => b.path.length - a.path.length)[0]?.href
}

/** The inside of a panel: its columns, the card beside them, and the link under them. */
function SitePanel({
  panel,
  pathname,
}: {
  panel: Panel | undefined
  pathname: string
}): ReactElement | null {
  if (!panel) {
    return null
  }

  const { columns, featured, footer } = panel

  return (
    <NavigationMenu.Content className="site-header__panel">
      <NavigationMenu.Columns>
        {columns.map(({ title, options }) => (
          <NavigationMenu.Group key={title}>
            <NavigationMenu.GroupLabel>{title}</NavigationMenu.GroupLabel>
            {options.map(({ label, icon, href, text }) => (
              <NavigationMenu.Link
                key={href}
                className={href === featured?.href ? 'site-header__promoted' : undefined}
                href={sitePath(href)}
                active={pathname === href}
                icon={renderSidebarIcon(icon)}
                description={text}
                closeOnClick
              >
                {label}
              </NavigationMenu.Link>
            ))}
          </NavigationMenu.Group>
        ))}
      </NavigationMenu.Columns>
      {featured && (
        <NavigationMenu.Aside>
          <NavigationMenu.Featured
            href={sitePath(featured.href)}
            media={featured.media}
            description={featured.text}
            action={featured.action}
            closeOnClick
          >
            {featured.title}
          </NavigationMenu.Featured>
        </NavigationMenu.Aside>
      )}
      {footer && (
        <NavigationMenu.Footer>
          <NavigationMenu.Link href={sitePath(footer.href)} closeOnClick>
            {footer.label}
          </NavigationMenu.Link>
        </NavigationMenu.Footer>
      )}
    </NavigationMenu.Content>
  )
}

/** The header of every page. It collapses its links into a panel on narrow screens. */
export function SiteHeader(): ReactElement {
  const pathname = usePathname()
  const current = currentLink(pathname)
  const narrow = useNarrow()
  // The bar at the bottom takes over the links there; the playground keeps its menu.
  const bottomBar = narrow && pathname !== '/playground'

  return (
    <>
      <SkipLink />
      <Header mode="fixed" className="site-header">
        <a className="site-header__brand" href={sitePath('/')} aria-label="dotm4x/ui">
          <Wordmark />
        </a>
        {!bottomBar && (
          <Header.NavigationMenu className="site-header__nav" label="Main">
            <NavigationMenu.List>
              {links.map((link) =>
                panels[link.href] ? (
                  <NavigationMenu.Item key={link.href} value={link.href}>
                    <NavigationMenu.Trigger
                      data-current={current === link.href || undefined}
                      icon={renderSidebarIcon(link.icon)}
                    >
                      {link.label}
                    </NavigationMenu.Trigger>
                    <SitePanel panel={panels[link.href]} pathname={pathname} />
                  </NavigationMenu.Item>
                ) : (
                  <NavigationMenu.Item key={link.href}>
                    <NavigationMenu.Link
                      href={sitePath(link.href)}
                      active={current === link.href}
                      icon={renderSidebarIcon(link.icon)}
                    >
                      {link.label}
                    </NavigationMenu.Link>
                  </NavigationMenu.Item>
                ),
              )}
            </NavigationMenu.List>
          </Header.NavigationMenu>
        )}
        <div className="site-header__actions">
          <SiteSearch />
          <Button
            render={<a aria-label="dotm4x/ui on GitHub" href="https://github.com/dotm4x/ui" />}
            variant="ghost"
            size="icon"
          >
            <Github size={20} />
          </Button>
          <Appearance />
        </div>
      </Header>
    </>
  )
}
