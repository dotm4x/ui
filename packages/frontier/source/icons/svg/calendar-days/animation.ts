import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The rings tug and the days fill in one by one.
  animation: [
    {
      parts: [4],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      duration: 0.45,
    },
    {
      parts: [5],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.1,
      duration: 0.45,
    },
    {
      parts: [6],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.2,
      duration: 0.45,
    },
    {
      parts: [7],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.3,
      duration: 0.45,
    },
    {
      parts: [8],
      origin: '12px 12px',
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.4,
      duration: 0.45,
    },
  ],
}
