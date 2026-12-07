import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The sun turns and its rays shine out in order.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scale(1)', 'scale(0.75)', 'scale(1.15)', 'scale(1)'] },
      duration: 0.6,
    },
    { parts: [1], keyframes: { opacity: [1, 0, 1] }, delay: 0, duration: 0.35 },
    { parts: [8], keyframes: { opacity: [1, 0, 1] }, delay: 0.07, duration: 0.35 },
    { parts: [4], keyframes: { opacity: [1, 0, 1] }, delay: 0.14, duration: 0.35 },
    { parts: [6], keyframes: { opacity: [1, 0, 1] }, delay: 0.21, duration: 0.35 },
    { parts: [2], keyframes: { opacity: [1, 0, 1] }, delay: 0.28, duration: 0.35 },
    { parts: [7], keyframes: { opacity: [1, 0, 1] }, delay: 0.35, duration: 0.35 },
    { parts: [3], keyframes: { opacity: [1, 0, 1] }, delay: 0.42, duration: 0.35 },
    { parts: [5], keyframes: { opacity: [1, 0, 1] }, delay: 0.49, duration: 0.35 },
  ],
}
