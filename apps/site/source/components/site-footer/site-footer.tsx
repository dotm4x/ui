import { Button, Footer, Paragraph } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { Wordmark } from '#/components/logo/index.ts'
import { sitePath } from '#/site-path.ts'

import './site-footer.css'

const sections = [
  {
    heading: 'Docs',
    links: [
      ['Introduction', '/documentation'],
      ['Installation', '/documentation/installation'],
      ['Theming', '/documentation/theming'],
      ['Accessibility', '/documentation/accessibility'],
      ['Changelog', '/documentation/changelog'],
    ],
  },
  {
    heading: 'Library',
    links: [
      ['Components', '/documentation/components'],
      ['Illustrations', '/documentation/components/illustrations'],
      ['Icons', '/documentation/icons'],
      ['Blocks', '/documentation/blocks'],
      ['Themes', '/themes'],
    ],
  },
  {
    heading: 'Resources',
    links: [
      ['Guidelines', '/documentation/guidelines'],
      ['Agents', '/documentation/agents'],
      ['Credits', '/documentation/credits'],
      ['llms.txt', '/llms.txt'],
      ['npm', 'https://www.npmjs.com/package/@dotm4x/ui'],
      ['MIT License', 'https://github.com/dotm4x/ui/blob/main/LICENSE'],
    ],
  },
] as const

/** The footer of the marketing pages. */
export function SiteFooter(): ReactElement {
  return (
    <Footer className="site-footer">
      <Footer.Content className="site-footer__content">
        <Footer.Brand className="site-footer__brand">
          <span aria-label="dotm4x/ui" role="img">
            <Wordmark />
          </span>
          <Paragraph className="site-footer__slogan">
            A design system you can make your own.
          </Paragraph>
          <Button render={<a href={sitePath('/documentation/installation')} />} size="small">
            Get started
          </Button>
        </Footer.Brand>
        {sections.map(({ heading, links }) => (
          <Footer.Section key={heading}>
            <Footer.Heading>{heading}</Footer.Heading>
            <ul className="site-footer__links">
              {links.map(([label, href]) => (
                <li key={href}>
                  {/* A file, not a page of the app: the browser opens it itself. */}
                  <a
                    href={sitePath(href)}
                    data-astro-reload={href.endsWith('.txt') ? '' : undefined}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Footer.Section>
        ))}
      </Footer.Content>
      <Footer.Bottom>
        <span className="site-footer__credit">
          Built and designed by <a href="https://github.com/dotm4x">dotm4x</a>. The source code is
          available on <a href="https://github.com/dotm4x/ui">GitHub</a>.
        </span>
      </Footer.Bottom>
    </Footer>
  )
}
