import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The marks speak in turn.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.55,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.55,
      delay: 0.25,
    },
  ],
}
