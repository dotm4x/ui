import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0.0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 2px)',
          'translate(0.0px, -0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [4, 5],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-2px, 0px)',
          'translate(0.5px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.5,
    },
    {
      parts: [6, 7],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(2px, 0px)',
          'translate(-0.5px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.1,
      duration: 0.5,
    },
  ],
}
