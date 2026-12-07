import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The sun rises over the hills.
  animation: [
    {
      parts: [2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, 4px)', 'translate(0px, 0px)'],
      },
      duration: 0.7,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, 2px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
      delay: 0.15,
    },
  ],
}
