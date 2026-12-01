import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The two bars dip one after the other.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.55)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.55)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.65,
    },
  ],
  morph: [
    [10, 19, 6, 19, 6, 5, 10, 5, 10, 19],
    [14, 5, 18, 5, 18, 19, 14, 19, 14, 5],
    [6, 12, 6, 12, 6, 12, 6, 12, 6, 12],
  ],
}
