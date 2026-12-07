import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [3],
      origin: '4px 15px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '10px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '10px 18px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '3px 6px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.04)', 'scaleX(1)'] },
      duration: 0.6,
    },
  ],
}
