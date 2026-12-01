'use client'

import { Button, Eye, EyeOff, Menu, MorphIcon, Pause, Play, X } from '@rayscale/frontier'
import { useState } from 'react'

const pairs = [
  { label: 'Play and close', from: Play, to: X },
  { label: 'Menu', from: Menu, to: X },
  { label: 'Play and pause', from: Play, to: Pause },
  { label: 'Visibility', from: Eye, to: EyeOff },
]

export default function Morph() {
  const [on, setOn] = useState<readonly string[]>([])

  return (
    <>
      {pairs.map(({ label, from, to }) => (
        <Button
          key={label}
          aria-label={label}
          aria-pressed={on.includes(label)}
          size="icon"
          variant="outline"
          onClick={() => {
            setOn(on.includes(label) ? on.filter((item) => item !== label) : [...on, label])
          }}
        >
          <MorphIcon icon={on.includes(label) ? to : from} />
        </Button>
      ))}
    </>
  )
}
