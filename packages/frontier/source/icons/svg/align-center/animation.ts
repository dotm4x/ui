import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The lines gather in the middle.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1)'] },
      duration: 0.6,
      delay: 0,
    },
    {
      parts: [1],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1)'] },
      duration: 0.6,
      delay: 0.12,
    },
    {
      parts: [2],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1)'] },
      duration: 0.6,
      delay: 0.24,
    },
  ],
}
