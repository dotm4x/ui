import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The items step out in turn.
  animation: [
    {
      parts: [0, 3],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2.5px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
      delay: 0,
    },
    {
      parts: [1, 4],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2.5px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
      delay: 0.14,
    },
    {
      parts: [2, 5],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2.5px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
      delay: 0.28,
    },
  ],
}
