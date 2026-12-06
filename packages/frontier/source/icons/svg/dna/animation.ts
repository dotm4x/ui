import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 6px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.2)', 'scaleX(1.1)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 18px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.2)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [0, 1],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
