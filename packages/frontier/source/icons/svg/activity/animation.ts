import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The pulse beats twice.
  animation: [
    {
      keyframes: {
        transform: [
          'scaleY(1)',
          'scaleY(1.35)',
          'scaleY(0.7)',
          'scaleY(1.2)',
          'scaleY(0.9)',
          'scaleY(1)',
        ],
      },
      duration: 0.85,
    },
  ],
}
