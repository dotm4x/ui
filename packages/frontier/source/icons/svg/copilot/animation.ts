import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The pilot tilts its head one way and the other.
  animation: [
    {
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      duration: 0.7,
    },
  ],
}
