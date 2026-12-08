import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The antenna wiggles and the eyes blink.
  animation: [
    {
      parts: [0],
      origin: '12px 8px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(14deg)',
          'rotate(-10deg)',
          'rotate(5deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [3, 4],
      origin: '12px 14px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.15)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.35,
      duration: 0.4,
    },
    {
      parts: [1],
      origin: '4px 14px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.2)', 'scaleX(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '20px 14px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.2)', 'scaleX(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
