import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.07)', 'scale(0.97)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(1.07)', 'scale(0.97)', 'scale(1)'] },
      delay: 0.25,
      duration: 0.6,
    },
  ],
}
