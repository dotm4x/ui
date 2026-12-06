import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The roof lifts and drops back onto the house.
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.7,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.7,
    },
  ],
}
