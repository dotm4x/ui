import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The ring flinches and the cross twists.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scale(1)', 'scale(0.85)', 'scale(1.08)', 'scale(1)'] },
      duration: 0.6,
    },
    {
      parts: [1, 2],
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-35deg)',
          'rotate(20deg)',
          'rotate(-8deg)',
          'rotate(0deg)',
        ],
      },
      delay: 0.15,
      duration: 0.7,
    },
  ],
}
