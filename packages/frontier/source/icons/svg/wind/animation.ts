import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(2.5px, 0px)',
          'translate(-0.62px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(2.5px, 0px)',
          'translate(-0.62px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(2.5px, 0px)',
          'translate(-0.62px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
