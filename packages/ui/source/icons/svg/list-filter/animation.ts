import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.06)', 'scaleX(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1.12)', 'scaleX(1)'] },
      delay: 0.12,
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.3)', 'scaleX(1.3)', 'scaleX(1)'] },
      delay: 0.24,
      duration: 0.6,
    },
  ],
}
