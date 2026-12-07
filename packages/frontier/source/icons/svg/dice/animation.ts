import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The die is thrown: it tumbles over, lands with a bounce, and its pips settle one by one.
  animation: [
    {
      keyframes: {
        transform: [
          'translateY(0px) rotate(0deg) scale(1)',
          'translateY(-4px) rotate(180deg) scale(0.9)',
          'translateY(1px) rotate(360deg) scale(1.06)',
          'translateY(0px) rotate(360deg) scale(1)',
        ],
      },
      duration: 0.75,
    },
    ...[1, 2, 3, 4, 5].map((pip) => ({
      parts: [pip],
      keyframes: { opacity: [1, 0.15, 1] },
      delay: 0.35 + pip * 0.08,
      duration: 0.25,
    })),
  ],
}
