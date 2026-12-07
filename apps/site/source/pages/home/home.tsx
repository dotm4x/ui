import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

import { Hero } from './hero.tsx'
import { Wall } from './wall.tsx'

import './home.css'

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

export function Home(): ReactElement {
  return (
    <main className="home">
      <Hero />
      <Wall />
      <nav className="home__places" aria-label="Explore">
        {places.map(({ href, title, body }) => (
          <a key={href} href={sitePath(href)}>
            <strong>{title}</strong>
            <span>{body}</span>
          </a>
        ))}
      </nav>
    </main>
  )
}
