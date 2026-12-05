import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The frame stretches up and settles.
  animation: [
    {
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(1.14)', 'scaleY(0.94)', 'scaleY(1)'],
      },
      duration: 0.6,
    },
  ],
}
