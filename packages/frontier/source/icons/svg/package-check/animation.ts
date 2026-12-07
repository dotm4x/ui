import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The package settles and is ticked off.
  animation: [
    {
      parts: [0, 1, 2],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.9)', 'scaleY(1)'] },
      origin: '12px 20px',
      duration: 0.45,
    },
    {
      parts: [3],
      keyframes: {
        transform: [
          'scale(1) rotate(0deg)',
          'scale(0.65) rotate(-18deg)',
          'scale(1.35) rotate(10deg)',
          'scale(0.92) rotate(-3deg)',
          'scale(1) rotate(0deg)',
        ],
      },
      origin: '17px 17px',
      delay: 0.25,
      duration: 0.7,
    },
  ],
}
