import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The line strikes the eye out, which flinches.
  animation: [
    {
      parts: [3],
      keyframes: { transform: ['scale(1)', 'scale(0.5)', 'scale(1.25)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [0, 1, 2],
      keyframes: { transform: ['scale(1)', 'scale(0.82)', 'scale(1)'] },
      delay: 0.25,
      duration: 0.6,
    },
  ],
}
