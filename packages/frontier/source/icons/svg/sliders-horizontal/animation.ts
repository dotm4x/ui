import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(5px, 0px)',
          'translate(-1.25px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-5px, 0px)',
          'translate(1.25px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
  ],
}
