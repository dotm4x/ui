import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The screen opens.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.15)', 'scaleY(1.08)', 'scaleY(1)'] },
      origin: '12px 15px',
      duration: 0.75,
    },
    {
      parts: [1],
      keyframes: { transform: ['scaleX(1)', 'scaleX(1.08)', 'scaleX(1)'] },
      delay: 0.5,
      duration: 0.35,
    },
  ],
}
