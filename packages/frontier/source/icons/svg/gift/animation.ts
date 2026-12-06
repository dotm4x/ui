import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0, 3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2.8px)',
          'translate(0.0px, 0.7px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.55,
    },
    {
      parts: [1, 2],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.9)', 'scaleY(1.05)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 8px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      delay: 0.35,
      duration: 0.5,
    },
  ],
}
