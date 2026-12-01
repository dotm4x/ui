import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The signal leaves wave after wave.
  animation: [
    { parts: [2], keyframes: { opacity: [1, 0, 1] }, duration: 0.4 },
    { parts: [1], keyframes: { opacity: [1, 0, 1] }, delay: 0.2, duration: 0.4 },
    { parts: [0], keyframes: { opacity: [1, 0.2, 1] }, delay: 0.4, duration: 0.5 },
  ],
}
