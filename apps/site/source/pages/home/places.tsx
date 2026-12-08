'use client'

import { GuideFrame } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

const places = [
  {
    href: '/themes',
    title: 'Make it yours',
    body: 'Start from a theme, and change only what you need.',
  },
  {
    href: '/documentation/components',
    title: 'Works for everyone',
    body: 'Keyboard, focus, and motion are taken care of from the start.',
  },
  {
    href: '/documentation/installation',
    title: 'Ready when you are',
    body: 'Add it to your project and build with the pieces you need.',
  },
]

/** Where to go next, one cell for each. */
export function Places(): ReactElement {
  return (
    <nav aria-label="Explore">
      <GuideFrame animate="draw" className="home__frame" columns={3} interactive>
        {places.map(({ href, title, body }) => (
          <GuideFrame.Cell key={href} className="home__place">
            <a href={sitePath(href)}>
              <strong>{title}</strong>
              <span>{body}</span>
            </a>
          </GuideFrame.Cell>
        ))}
      </GuideFrame>
    </nav>
  )
}
