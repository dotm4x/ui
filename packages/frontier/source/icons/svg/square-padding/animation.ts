import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.15)', 'scaleX(1)'] },
      duration: 0.5,
    },
    {
      parts: [3],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.15)', 'scaleX(1)'] },
      delay: 0.1,
      duration: 0.5,
    },
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.15)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.5,
    },
    {
      parts: [5],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.15)', 'scaleY(1)'] },
      delay: 0.30000000000000004,
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.9)', 'scale(1.05)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
