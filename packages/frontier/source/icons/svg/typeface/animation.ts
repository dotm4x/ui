import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The letters take turns.
  animation: [
    {
      parts: [0, 1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.55,
    },
    {
      parts: [2, 3],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2.5px)', 'translate(0px, 0px)'],
      },
      delay: 0.25,
      duration: 0.55,
    },
  ],
}
