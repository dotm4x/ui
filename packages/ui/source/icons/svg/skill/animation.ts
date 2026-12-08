import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '18px 6px',
      keyframes: {
        transform: [
          'scale(1) rotate(0deg)',
          'scale(0.55) rotate(-30deg)',
          'scale(1.1) rotate(8deg)',
          'scale(1) rotate(0deg)',
        ],
      },
      duration: 0.7,
    },
    {
      parts: [0, 1, 2],
      origin: '12px 20px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 0.75px)',
          'translate(0px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
  ],
}
