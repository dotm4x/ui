import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The letter swells.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scaleX(1)', 'scaleX(1.2)', 'scaleX(0.95)', 'scaleX(1)'] },
      origin: '7px 12px',
      duration: 0.6,
    },
    {
      parts: [1],
      keyframes: { transform: ['scaleX(1)', 'scaleX(1.2)', 'scaleX(0.95)', 'scaleX(1)'] },
      origin: '7px 12px',
      delay: 0.12,
      duration: 0.6,
    },
  ],
}
