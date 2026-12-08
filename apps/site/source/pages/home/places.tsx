'use client'

import { GuideFrame } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

const places = [
  {
    href: '/themes',
    title: 'Restyle, do not fork',
    body: 'A theme changes the look. The behavior stays.',
  },
  {
    href: '/documentation/components/illustrations',
    title: 'Every state is drawn',
    body: 'Empty, broken, offline, not found.',
  },
  {
    href: '/documentation/accessibility',
    title: 'Keyboard first',
    body: 'Focus and reduced motion are already handled.',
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
