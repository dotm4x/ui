import type { ReactElement } from 'react'

import { Framed } from './framed.tsx'
import { Hero } from './hero.tsx'
import { Places } from './places.tsx'
import { Wall } from './wall.tsx'

import './home.css'

export function Home(): ReactElement {
  return (
    <main className="home">
      <Framed>
        <Hero />
      </Framed>
      <Wall />
      <Places />
    </main>
  )
}
