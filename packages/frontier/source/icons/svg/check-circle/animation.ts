import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The ring swells and the check punches out inside it.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scale(1)', 'scale(0.85)', 'scale(1.1)', 'scale(1)'] },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: {
        transform: [
          'scale(1) rotate(0deg)',
          'scale(0.65) rotate(-18deg)',
          'scale(1.35) rotate(10deg)',
          'scale(0.92) rotate(-3deg)',
          'scale(1) rotate(0deg)',
        ],
      },
      delay: 0.15,
      duration: 0.7,
    },
  ],
}
