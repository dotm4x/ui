import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(180deg)'] },
      duration: 0.7,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.2px)',
          'translate(0.0px, 0.3px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.65,
      duration: 0.35,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.2px)',
          'translate(0.0px, -0.3px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.65,
      duration: 0.35,
    },
  ],
}
