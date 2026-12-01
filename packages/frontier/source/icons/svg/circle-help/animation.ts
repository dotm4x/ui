import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The question wonders aloud.
  animation: [
    {
      parts: [1, 2],
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(-16deg)',
          'rotate(12deg)',
          'rotate(-6deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.8,
    },
    {
      parts: [2],
      keyframes: { transform: ['scale(1)', 'scale(1.8)', 'scale(1)'] },
      origin: '12px 17px',
      delay: 0.55,
      duration: 0.4,
    },
  ],
}
