import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The lines settle against the left.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(-2.5px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
      delay: 0,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(-2.5px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
      delay: 0.12,
    },
    {
      parts: [2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(-2.5px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
      delay: 0.24,
    },
  ],
}
