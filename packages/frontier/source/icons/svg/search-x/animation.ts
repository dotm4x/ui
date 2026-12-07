import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The glass shakes its head and finds nothing.
  animation: [
    {
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-14deg)',
          'rotate(12deg)',
          'rotate(-8deg)',
          'rotate(4deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.8,
    },
    {
      parts: [2, 3],
      keyframes: { transform: ['scale(1)', 'scale(0.5)', 'scale(1.3)', 'scale(1)'] },
      origin: '11px 11px',
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
