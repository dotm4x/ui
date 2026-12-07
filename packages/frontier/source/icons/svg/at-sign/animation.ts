import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The ring rocks around the letter.
  animation: [
    {
      parts: [1],
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-45deg)',
          'rotate(20deg)',
          'rotate(-8deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.8,
    },
    {
      parts: [0],
      keyframes: { transform: ['scale(1)', 'scale(0.65)', 'scale(1.2)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
