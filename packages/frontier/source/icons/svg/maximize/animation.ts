import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The corners push outward.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(-2px, -2px)', 'translate(0px, 0px)'],
      },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2px, -2px)', 'translate(0px, 0px)'],
      },
      duration: 0.65,
    },
    {
      parts: [2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2px, 2px)', 'translate(0px, 0px)'],
      },
      duration: 0.65,
    },
    {
      parts: [3],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(-2px, 2px)', 'translate(0px, 0px)'],
      },
      duration: 0.65,
    },
  ],
}
