import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-1.8px, 0px)',
          'translate(0.45px, 0.0px)',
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
          'translate(1.8px, 0px)',
          'translate(-0.45px, 0.0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.7)', 'scaleY(1.08)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
