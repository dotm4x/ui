import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The links pull apart and join.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2px, -2px)', 'translate(0px, 0px)'],
      },
      duration: 0.7,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(-2px, 2px)', 'translate(0px, 0px)'],
      },
      duration: 0.7,
    },
  ],
}
