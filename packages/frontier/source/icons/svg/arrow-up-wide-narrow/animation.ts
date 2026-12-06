import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0.0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '14px 6px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.1,
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '14px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '14px 18px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.30000000000000004,
      duration: 0.5,
    },
  ],
}
