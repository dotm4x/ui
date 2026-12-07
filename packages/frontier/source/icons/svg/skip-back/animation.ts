import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The triangle hits the bar.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(3px, 0px)',
          'translate(-3px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.65)', 'scaleY(1.15)', 'scaleY(1)'] },
      delay: 0.35,
      duration: 0.4,
    },
  ],
}
