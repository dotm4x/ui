import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'rotate(0deg) translate(0px, 0px)',
          'rotate(-24deg) translate(-1px, -1.5px)',
          'rotate(12deg) translate(0.5px, 0.5px)',
          'rotate(0deg) translate(0px, 0px)',
        ],
      },
      duration: 0.8,
    },
  ],
}
