import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      duration: 0.5,
    },
    {
      parts: [0],
      origin: '12px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.05)', 'scaleY(0.97)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 20px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.05)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
