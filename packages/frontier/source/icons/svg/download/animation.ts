import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The arrow drops out of sight, falls again from above, and the tray takes the blow.
  animation: [
    {
      parts: [0, 1],
      keyframes: {
        transform: [
          'translateY(0px)',
          'translateY(5px)',
          'translateY(-6px)',
          'translateY(1px)',
          'translateY(0px)',
        ],
        opacity: [1, 0, 0, 1, 1],
      },
      duration: 0.85,
    },
    {
      parts: [2],
      keyframes: { transform: ['translateY(0px)', 'translateY(2px)', 'translateY(0px)'] },
      delay: 0.6,
      duration: 0.4,
    },
  ],
}
