import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The tiles trade places around the grid.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2.2px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, 2.2px)', 'translate(0px, 0px)'],
      },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [3],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(-2.2px, 0px)', 'translate(0px, 0px)'],
      },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2.2px)', 'translate(0px, 0px)'],
      },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
