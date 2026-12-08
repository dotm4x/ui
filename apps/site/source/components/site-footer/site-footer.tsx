'use client'

import { Button, Footer, Github } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { Wordmark } from '#/components/logo/index.ts'
import { ModeToggle } from '#/components/mode/index.ts'
import { sitePath } from '#/site-path.ts'

import './site-footer.css'

const sections = [
  {
    heading: 'Start',
    links: [
      ['Introduction', '/documentation'],
      ['Installation', '/documentation/installation'],
      ['Theming', '/documentation/theming'],
      ['Accessibility', '/documentation/accessibility'],
    ],
  },
  {
    heading: 'Library',
    links: [
      ['Components', '/documentation/components'],
      ['Icons', '/documentation/icons'],
      ['Themes', '/themes'],
      ['Guidelines', '/documentation/guidelines'],
    ],
  },
  {
    heading: 'Resources',
    links: [
      ['Changelog', '/documentation/changelog'],
      ['Agents', '/documentation/agents'],
      ['llms.txt', '/llms.txt'],
      ['npm', 'https://www.npmjs.com/package/@dotm4x/ui'],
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
          <p className="site-footer__slogan">Change the look. Keep the behavior.</p>
          <Button asChild size="small">
            <a href={sitePath('/documentation/installation')}>Get started</a>
          </Button>
        </Footer.Brand>
        {sections.map(({ heading, links }) => (
          <Footer.Section key={heading}>
            <Footer.Heading>{heading}</Footer.Heading>
            <ul className="site-footer__links">
              {links.map(([label, href]) => (
                <li key={href}>
                  {/* A file, not a page of the app: the browser opens it itself. */}
                  <a href={sitePath(href)} data-native={href.endsWith('.txt') ? '' : undefined}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Footer.Section>
        ))}
      </Footer.Content>
      <Footer.Bottom>
        <span>dotm4x/ui is licensed under the MIT License.</span>
        <span className="site-footer__actions">
          <Button asChild variant="ghost" size="icon">
            <a aria-label="dotm4x/ui on GitHub" href="https://github.com/dotm4x/ui">
              <Github size={20} />
            </a>
          </Button>
          <ModeToggle />
        </span>
      </Footer.Bottom>
    </Footer>
  )
}
