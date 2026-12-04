'use client'

import { Footer } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { Logo } from '#/components/logo/index.js'
import { sitePath } from '#/site-path.js'

import './site-footer.css'

/** The footer of the marketing pages. */
export function SiteFooter(): ReactElement {
  return (
    <Footer className="site-footer">
      <Footer.Content>
        <Footer.Brand>
          <span className="site-footer__brand">
            <Logo aria-hidden="false" aria-label="Frontier" role="img" />
          </span>
          <p className="site-footer__summary">Change the look. Keep the manners.</p>
        </Footer.Brand>
        <Footer.Section>
          <Footer.Heading>Documentation</Footer.Heading>
          <ul className="site-footer__links">
            <li>
              <a href={sitePath('/documentation')}>Introduction</a>
            </li>
            <li>
              <a href={sitePath('/documentation/installation')}>Installation</a>
            </li>
            <li>
              <a href={sitePath('/documentation/theming')}>Theming</a>
            </li>
            <li>
              <a href={sitePath('/documentation/changelog')}>Changelog</a>
            </li>
          </ul>
        </Footer.Section>
        <Footer.Section>
          <Footer.Heading>Library</Footer.Heading>
          <ul className="site-footer__links">
            <li>
              <a href={sitePath('/documentation/components')}>Components</a>
            </li>
            <li>
              <a href={sitePath('/documentation/icons')}>Icons</a>
            </li>
            <li>
              <a href={sitePath('/documentation/guidelines')}>Guidelines</a>
            </li>
            <li>
              <a href={sitePath('/themes')}>Themes</a>
            </li>
          </ul>
        </Footer.Section>
        <Footer.Section>
          <Footer.Heading>Elsewhere</Footer.Heading>
          <ul className="site-footer__links">
            <li>
              <a href="https://github.com/rayscale/frontier">GitHub</a>
            </li>
            <li>
              <a href="https://www.npmjs.com/package/@rayscale/frontier">npm</a>
            </li>
            <li>
              <a href={sitePath('/llms.txt')} data-native="">
                llms.txt
              </a>
            </li>
          </ul>
        </Footer.Section>
      </Footer.Content>
      <Footer.Bottom>Frontier is licensed under the MIT License.</Footer.Bottom>
    </Footer>
  )
}
