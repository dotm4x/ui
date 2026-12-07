import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The arrow leaves upward and returns from below.
  animation: [
    {
      parts: [0, 1],
      keyframes: {
        transform: [
          'translateY(0px)',
          'translateY(-5px)',
          'translateY(6px)',
          'translateY(-1px)',
          'translateY(0px)',
        ],
        opacity: [1, 0, 0, 1, 1],
      },
      duration: 0.85,
    },
    {
      parts: [2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, 1.5px)', 'translate(0px, 0px)'],
      },
      delay: 0.1,
      duration: 0.4,
    },
  ],
}
