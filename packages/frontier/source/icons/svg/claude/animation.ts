import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The burst turns once.
  animation: [
    {
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(360deg)'],
      },
      duration: 0.9,
    },
  ],
}
