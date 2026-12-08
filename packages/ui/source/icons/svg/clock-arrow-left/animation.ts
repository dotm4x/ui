import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-2px, 0px)',
          'translate(0.5px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] },
      duration: 0.8,
    },
  ],
}
