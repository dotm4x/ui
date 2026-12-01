import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The letters hop as they are spoken.
  animation: [
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2px)', 'translate(0px, 0px)'],
      },
      duration: 0.5,
    },
    {
      parts: [2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2px)', 'translate(0px, 0px)'],
      },
      delay: 0.25,
      duration: 0.5,
    },
  ],
}
