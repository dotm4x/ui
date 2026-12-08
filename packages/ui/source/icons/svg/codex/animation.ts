import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The mark swells and settles.
  animation: [
    {
      keyframes: {
        transform: ['scale(1)', 'scale(1.14)', 'scale(0.97)', 'scale(1)'],
      },
      duration: 0.7,
    },
  ],
}
