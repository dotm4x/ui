import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The square is pressed in.
  animation: [
    {
      keyframes: { transform: ['scale(1)', 'scale(0.65)', 'scale(1.12)', 'scale(1)'] },
      duration: 0.6,
    },
  ],
  morph: [
    [6, 6, 18, 6, 18, 18, 6, 18, 6, 6],
    [6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
    [6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
  ],
}
