import { type CSSProperties, forwardRef } from 'react'

import { Character } from '../../content/avatar/character/character.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'

import type { CharactersBackgroundProps } from './types.js'

import './characters-background.css'

export type { CharactersBackgroundProps } from './types.js'

const names = ['Ada', 'Grace', 'Alan', 'Linus', 'Margaret', 'Dennis', 'Barbara', 'Ken']

// Around the edges, so the middle stays free for the content.
const places = [
  [8, 14],
  [82, 10],
  [4, 62],
  [88, 56],
  [22, 80],
  [68, 82],
  [30, 6],
  [60, 4],
] as const

/** Characters that float around the content and watch the pointer. */
export const CharactersBackground = forwardRef<HTMLDivElement, CharactersBackgroundProps>(
  function CharactersBackground(
    {
      seeds = names,
      expression,
      accessories,
      cast,
      speed = 1,
      interactive = true,
      className,
      ...props
    },
    ref,
  ) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('m4x-characters-background', className)}
        layer={seeds.slice(0, places.length).map((seed, index) => {
          const [left, top] = places[index] ?? places[0]
          const style: CSSProperties = {
            left: `${String(left)}%`,
            top: `${String(top)}%`,
            animationDelay: `${String(index * -1.3)}s`,
            animationDuration: `${String(7 / (speed || 1))}s`,
            animationPlayState: speed === 0 ? 'paused' : undefined,
          }

          return (
            <span key={seed} style={style}>
              <Character
                animated
                accessories={accessories}
                cast={cast}
                expression={expression}
                lookAt={interactive ? 'pointer' : undefined}
                seed={seed}
              />
            </span>
          )
        })}
      />
    )
  },
)
