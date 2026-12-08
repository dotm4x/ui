import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The strokes snap one after the other.
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.4)', 'scale(1.25)', 'scale(1)'] },
      duration: 0.55,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.4)', 'scale(1.25)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.55,
    },
  ],
  morph: [
    [6, 6, 9, 9, 12, 12, 15, 15, 18, 18],
    [18, 6, 15, 9, 12, 12, 9, 15, 6, 18],
    [12, 12, 12, 12, 12, 12, 12, 12, 12, 12],
  ],
}
