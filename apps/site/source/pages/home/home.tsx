import type { ReactElement } from 'react'

import { Hero } from './hero.tsx'
import { Places } from './places.tsx'
import { Wall } from './wall.tsx'

import './home.css'

export function Home(): ReactElement {
  return (
    <main id="content" className="home">
      <div className="home__band home__band--opening">
        <Hero />
      </div>
      <div className="home__band">
        <Wall />
      </div>
      <div className="home__band">
        <Places />
      </div>
    </main>
  )
}
