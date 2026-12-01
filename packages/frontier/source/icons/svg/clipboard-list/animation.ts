import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The clip tugs and the lines step out in turn.
  animation: [
    {
      parts: [5],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -1.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.35,
    },
    {
      parts: [1, 2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2px, 0px)', 'translate(0px, 0px)'],
      },
      delay: 0.15,
      duration: 0.5,
    },
    {
      parts: [3, 4],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2px, 0px)', 'translate(0px, 0px)'],
      },
      delay: 0.4,
      duration: 0.5,
    },
  ],
}
