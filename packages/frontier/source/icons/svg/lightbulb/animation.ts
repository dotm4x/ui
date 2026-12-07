import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The bulb flickers on.
  animation: [
    { parts: [0], keyframes: { opacity: [1, 0.25, 1, 0.25, 1] }, duration: 0.6 },
    {
      parts: [0],
      keyframes: { transform: ['scale(1)', 'scale(1.12)', 'scale(1)'] },
      origin: '12px 15px',
      delay: 0.5,
      duration: 0.45,
    },
    {
      parts: [1, 2],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.6)', 'scaleX(1)'] },
      delay: 0.5,
      duration: 0.4,
    },
  ],
}
