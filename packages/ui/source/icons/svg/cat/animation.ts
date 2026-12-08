import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.1)', 'scaleY(1)', 'scaleY(1)'] },
      duration: 0.4,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1px)',
          'translate(0.0px, -0.25px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(6deg)', 'rotate(-4deg)', 'rotate(0deg)'] },
      delay: 0.4,
      duration: 0.5,
    },
  ],
}
