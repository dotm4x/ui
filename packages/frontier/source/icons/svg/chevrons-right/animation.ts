import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The two chevrons run to the right, one after the other.
  animation: [
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(3px, 0px)', 'translate(0px, 0px)'],
      },
      duration: 0.65,
    },
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(3px, 0px)', 'translate(0px, 0px)'],
      },
      delay: 0.2,
      duration: 0.65,
    },
  ],
}
