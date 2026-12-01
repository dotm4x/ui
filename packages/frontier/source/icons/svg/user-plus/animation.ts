import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The person nods and the plus turns in.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, 1.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.55,
    },
    {
      parts: [2, 3],
      keyframes: {
        transform: [
          'rotate(0deg) scale(0.4)',
          'rotate(110deg) scale(1.25)',
          'rotate(90deg) scale(1)',
        ],
      },
      origin: '19px 11px',
      delay: 0.2,
      duration: 0.7,
    },
  ],
}
