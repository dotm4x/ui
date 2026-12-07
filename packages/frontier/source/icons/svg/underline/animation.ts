import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The letter drops and the line gives under it.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 2.5px)',
          'translate(0px, -0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.2)', 'scaleX(1)'] },
      origin: '12px 20px',
      delay: 0.3,
      duration: 0.55,
    },
  ],
}
