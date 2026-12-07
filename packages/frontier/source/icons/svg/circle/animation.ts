import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The ring squeezes and springs.
  animation: [
    {
      keyframes: { transform: ['scale(1)', 'scale(0.7)', 'scale(1.2)', 'scale(0.95)', 'scale(1)'] },
      duration: 0.7,
    },
  ],
}
