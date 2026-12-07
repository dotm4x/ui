import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The bubble pops up from its tail.
  animation: [
    {
      keyframes: {
        transform: [
          'scale(1) rotate(0deg)',
          'scale(0.82) rotate(-8deg)',
          'scale(1.1) rotate(5deg)',
          'scale(1) rotate(0deg)',
        ],
      },
      origin: '3px 21px',
      duration: 0.7,
    },
  ],
}
