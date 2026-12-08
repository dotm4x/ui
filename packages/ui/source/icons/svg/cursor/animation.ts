import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The cube dips and springs back.
  animation: [
    {
      keyframes: {
        transform: ['scale(1)', 'scale(0.86)', 'scale(1.08)', 'scale(1)'],
      },
      duration: 0.6,
    },
  ],
}
