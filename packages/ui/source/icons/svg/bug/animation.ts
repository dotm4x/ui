import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.6px, 0px)',
          'translate(1.6px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.8,
    },
    {
      parts: [3, 4, 5],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.6px, 0px)',
          'translate(1.6px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.8,
    },
  ],
}
