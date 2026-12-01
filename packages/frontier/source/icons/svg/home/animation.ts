import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The roof lifts and drops back onto the house.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -3px)',
          'translate(0px, 0.8px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.9)', 'scaleY(1.04)', 'scaleY(1)'] },
      origin: '12px 20px',
      delay: 0.3,
      duration: 0.55,
    },
  ],
}
