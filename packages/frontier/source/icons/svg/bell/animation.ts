import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The bell swings from its top and the clapper follows late.
  animation: [
    {
      parts: [0],
      origin: '12px 3px',
      keyframes: {
        transform: [
          'rotate(0deg)',
          'rotate(18deg)',
          'rotate(-15deg)',
          'rotate(10deg)',
          'rotate(-6deg)',
          'rotate(0deg)',
        ],
      },
      duration: 0.9,
    },
    {
      parts: [1],
      origin: '12px 3px',
      keyframes: {
        transform: [
          'translateX(0px) rotate(0deg)',
          'translateX(-3px) rotate(10deg)',
          'translateX(3px) rotate(-9deg)',
          'translateX(-2px) rotate(6deg)',
          'translateX(1px) rotate(-3deg)',
          'translateX(0px) rotate(0deg)',
        ],
      },
      delay: 0.1,
      duration: 0.9,
    },
  ],
}
