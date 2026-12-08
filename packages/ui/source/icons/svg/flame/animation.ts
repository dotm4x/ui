import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.35)', 'scaleY(0.8)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.05)', 'scaleY(0.97)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.6,
    },
  ],
}
