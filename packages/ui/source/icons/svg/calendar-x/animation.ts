import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.8px)',
          'translate(0.0px, 0.45px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.45,
    },
    {
      parts: [4, 5],
      origin: '12px 15.5px',
      keyframes: { transform: ['rotate(-90deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
