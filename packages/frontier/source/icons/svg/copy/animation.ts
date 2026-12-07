import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The two sheets part and come back together.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2px, 2px)', 'translate(0px, 0px)'],
      },
      duration: 0.7,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(-1.5px, -1.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.7,
    },
  ],
  morph: [
    [9, 9, 20, 9, 20, 20, 9, 20, 9, 9],
    [5, 15, 5, 6, 7, 4, 16, 4, 16, 4],
    [9, 9, 9, 9, 9, 9, 9, 9, 9, 9],
  ],
}
