import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The robot tilts its head one way and the other.
  animation: [
    {
      parts: [0, 1, 2, 3, 4, 5],
      keyframes: {
        transform: ['rotate(0deg)', 'rotate(-10deg)', 'rotate(8deg)', 'rotate(0deg)'],
      },
      origin: '12px 14px',
      duration: 0.7,
    },
  ],
}
