'use client'

import { Footer } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { Logo } from '#/components/logo/index.js'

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
          <p className="site-footer__summary">A design language for the web.</p>
        </Footer.Brand>
        <Footer.Section>
          <Footer.Heading>Documentation</Footer.Heading>
          <ul className="site-footer__links">
            <li>
              <a href="/documentation">Introduction</a>
            </li>
            <li>
              <a href="/documentation/installation">Installation</a>
            </li>
            <li>
              <a href="/documentation/theming">Theming</a>
            </li>
            <li>
              <a href="/documentation/changelog">Changelog</a>
            </li>
          </ul>
        </Footer.Section>
        <Footer.Section>
          <Footer.Heading>Library</Footer.Heading>
          <ul className="site-footer__links">
            <li>
              <a href="/documentation/components">Components</a>
            </li>
            <li>
              <a href="/documentation/icons">Icons</a>
            </li>
            <li>
              <a href="/documentation/guidelines">Guidelines</a>
            </li>
            <li>
              <a href="/themes">Theme editor</a>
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
              <a href="/llms.txt" data-native="">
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
