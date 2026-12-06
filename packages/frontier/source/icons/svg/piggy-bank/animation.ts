import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 3px)',
          'translate(0.0px, -0.75px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '15px 11px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1)', 'scaleY(1)'] },
      delay: 0.4,
      duration: 0.3,
    },
    {
      parts: [0],
      origin: '12px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.95)', 'scaleY(1.04)', 'scaleY(1)'] },
      delay: 0.35,
      duration: 0.45,
    },
  ],
}
