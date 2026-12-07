import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The pin drops into place.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -5px)',
          'translate(0px, 0px)',
          'translate(0px, -1.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.75,
    },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(0.3)', 'scale(1.4)', 'scale(1)'] },
      origin: '12px 10px',
      delay: 0.45,
      duration: 0.5,
    },
  ],
}
