import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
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
