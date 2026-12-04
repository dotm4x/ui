import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.js'

import { Hero } from './hero.js'
import { IconWall } from './icon-wall.js'
import { Mosaic } from './mosaic.js'
import { Showpieces } from './showpieces.js'

import './home.css'

const reasons = [
  {
    title: 'Accessible from the start',
    body: 'Components render native elements, work with a keyboard, and name what they do.',
  },
  {
    title: 'One set of tokens',
    body: 'Color, corners, spacing, and motion are CSS variables. Change one and all of it follows.',
  },
  {
    title: 'Motion you can turn off',
    body: 'Everything that moves respects the reduced motion preference of the person.',
  },
  {
    title: 'One stylesheet',
    body: 'Import it once. Your own styles win over it without fighting specificity.',
  },
]

export function Home(): ReactElement {
  return (
    <main className="home">
      <Hero />

      <section className="home__section" aria-labelledby="home-try">
        <div className="home__heading">
          <h2 id="home-try">The real components</h2>
          <p>
            Everything below works. To give it your own look, open the{' '}
            <a href={sitePath('/themes/editor')}>theme editor</a>.
          </p>
        </div>
        <Mosaic />
      </section>

      <section className="home__section" aria-labelledby="home-icons">
        <div className="home__heading">
          <h2 id="home-icons">Icons that move</h2>
          <p>
            Every icon has an animation of its own. Point at one, play it from code, or turn it into
            another.
          </p>
        </div>
        <IconWall />
      </section>

      <section className="home__section" aria-labelledby="home-large">
        <div className="home__heading">
          <h2 id="home-large">The hard ones are done</h2>
          <p>Editors, players, and viewers, with the same tokens as the smallest button.</p>
        </div>
        <Showpieces />
      </section>

      <section className="home__section" aria-labelledby="home-why">
        <div className="home__heading">
          <h2 id="home-why">What it is made of</h2>
        </div>
        <dl className="home__reasons">
          {reasons.map(({ title, body }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="home__section" aria-labelledby="home-agents">
        <div className="home__heading">
          <h2 id="home-agents">Ready for your coding assistant</h2>
          <p>
            Connect the <a href={sitePath('/documentation/agents')}>MCP server</a>, or point it at{' '}
            <a href={sitePath('/llms.txt')} data-native="">
              llms.txt
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  )
}
