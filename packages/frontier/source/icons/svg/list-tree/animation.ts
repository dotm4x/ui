import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '8px 6px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.08)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 18px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [4, 5],
      origin: '3px 6px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.8)', 'scaleY(1.05)', 'scaleY(1)'] },
      duration: 0.6,
    },
  ],
}
