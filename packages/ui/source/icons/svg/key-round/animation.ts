import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 1, 2, 3],
      origin: '8px 8px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(18deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(1.2px, 1.2px)',
          'translate(-0.3px, -0.3px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.4,
      duration: 0.5,
    },
  ],
}
