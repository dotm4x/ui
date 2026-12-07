import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The pen writes on the sheet.
  animation: [
    {
      parts: [1],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-3px, 3px)',
          'translate(-1px, 1.5px)',
          'translate(-2.5px, 2px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.85,
    },
    {
      parts: [0],
      keyframes: { transform: ['scale(1)', 'scale(0.95)', 'scale(1)'] },
      delay: 0.3,
      duration: 0.4,
    },
  ],
}
