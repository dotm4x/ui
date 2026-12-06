import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.5px, 1.5px)',
          'translate(0.38px, -0.38px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.5px, -1.5px)',
          'translate(-0.38px, 0.38px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [4, 5],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.5px, 1.5px)',
          'translate(-0.38px, -0.38px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [6, 7],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.5px, -1.5px)',
          'translate(0.38px, 0.38px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
  ],
}
