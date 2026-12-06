import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2.5px)',
          'translate(0.0px, 0.62px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 1.2px)',
          'translate(0.0px, -0.3px)',
          'translate(0px, 0px)',
        ],
      },
      delay: 0.15,
      duration: 0.45,
    },
    {
      parts: [1],
      origin: '12px 18px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.95)', 'scaleY(1.02)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
