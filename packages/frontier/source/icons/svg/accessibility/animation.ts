import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The whole mark swells once.
  animation: [
    {
      parts: [0, 1, 2, 3, 4],
      keyframes: { transform: ['scale(1)', 'scale(1.12)', 'scale(1)'] },
      duration: 0.6,
    },
  ],
}
