import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The letter leans further.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(3px, 0px)',
          'translate(-1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-3px, 0px)',
          'translate(1px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [2],
      keyframes: { transform: ['rotate(0deg)', 'rotate(12deg)', 'rotate(-4deg)', 'rotate(0deg)'] },
      duration: 0.65,
    },
  ],
}
