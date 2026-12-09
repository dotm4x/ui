import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-0.35px, 0.35px)',
          'translate(1.05px, -1.05px)',
          'translate(1.05px, -1.05px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0.35px, -0.35px)',
          'translate(-1.05px, 1.05px)',
          'translate(-1.05px, 1.05px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.7,
    },
  ],
}
