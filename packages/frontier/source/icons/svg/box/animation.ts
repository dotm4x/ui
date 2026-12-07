import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The box hops and its lid follows.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2.5px)',
          'translate(0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2px)', 'translate(0px, 0px)'],
      },
      delay: 0.35,
      duration: 0.45,
    },
  ],
}
