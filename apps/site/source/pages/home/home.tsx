import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.js'

import { Hero } from './hero.js'
import { Wall } from './wall.js'

import './home.css'

const places = [
  {
    href: '/themes',
    title: 'Themes',
    body: 'Start from one in the catalogue, or make your own in the editor.',
  },
  {
    href: '/documentation/icons',
    title: 'Icons that move',
    body: 'Every icon has an animation of its own, and can turn into another.',
  },
  {
    href: '/documentation/agents',
    title: 'Ready for your assistant',
    body: 'An MCP server with the documentation, the components, and the themes.',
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
