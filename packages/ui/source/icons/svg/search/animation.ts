import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The lens looks around and the handle follows.
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-2px, 0px)',
          'translate(0px, -2px)',
          'translate(1.5px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.8,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, -1px)',
          'translate(0.8px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.08,
      duration: 0.8,
    },
  ],
}
