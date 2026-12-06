import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The strokes cross each other one after the other.
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(370deg)', 'rotate(360deg)'] },
      duration: 0.65,
    },
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-370deg)', 'rotate(-360deg)'] },
      delay: 0.15,
      duration: 0.65,
    },
  ],
  morph: [
    [5, 12, 8.5, 12, 12, 12, 15.5, 12, 19, 12],
    [12, 5, 12, 8.5, 12, 12, 12, 15.5, 12, 19],
    [12, 12, 12, 12, 12, 12, 12, 12, 12, 12],
  ],
}
