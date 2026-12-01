import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The dots rise in a wave.
  animation: [
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2.5px)', 'translate(0px, 0px)'],
      },
      delay: 0,
      duration: 0.55,
    },
    {
      parts: [2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2.5px)', 'translate(0px, 0px)'],
      },
      delay: 0.16,
      duration: 0.55,
    },
    {
      parts: [3],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2.5px)', 'translate(0px, 0px)'],
      },
      delay: 0.32,
      duration: 0.55,
    },
  ],
}
