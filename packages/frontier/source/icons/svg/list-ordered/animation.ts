import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The numbers count while the lines follow.
  animation: [
    {
      parts: [3],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2px)', 'translate(0px, 0px)'],
      },
      duration: 0.55,
    },
    {
      parts: [4],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2px)', 'translate(0px, 0px)'],
      },
      duration: 0.55,
      delay: 0.25,
    },
    {
      parts: [0, 1, 2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
      delay: 0.15,
    },
  ],
}
