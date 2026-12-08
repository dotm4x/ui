import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: {
        transform: ['scale(1)', 'scale(1.1)', 'scale(0.96)', 'scale(1.06)', 'scale(1)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.35)', 'scaleY(0.8)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
