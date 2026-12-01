import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The small picture pops out of the screen.
  animation: [
    {
      parts: [1],
      keyframes: {
        transform: [
          'translate(0px, 0px) scale(1)',
          'translate(-6px, -4px) scale(1.5)',
          'translate(0px, 0px) scale(1)',
        ],
      },
      origin: '15px 14px',
      duration: 0.8,
    },
  ],
}
