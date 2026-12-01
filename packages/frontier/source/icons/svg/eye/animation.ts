import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The eye blinks.
  animation: [
    { keyframes: { transform: ['scaleY(1)', 'scaleY(0.1)', 'scaleY(1)'] }, duration: 0.5 },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(1.25)', 'scale(1)'] },
      delay: 0.5,
      duration: 0.5,
    },
  ],
}
