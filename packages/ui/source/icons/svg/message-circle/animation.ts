import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The bubble pops up from its tail.
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.94)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.7,
    },
  ],
}
