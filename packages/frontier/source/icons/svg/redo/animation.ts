import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The arrow pushes forward and its tail follows.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(3.5px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(2px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.65,
      delay: 0.12,
    },
  ],
}
