import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The box hops and its lid follows.
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.92)', 'scale(1.04)', 'scale(1)'] },
      duration: 0.7,
    },
    {
      parts: [1, 2],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.92)', 'scale(1.04)', 'scale(1)'] },
      duration: 0.7,
    },
  ],
}
