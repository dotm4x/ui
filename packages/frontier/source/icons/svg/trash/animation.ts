import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The lid opens on its hinge while the can shakes.
  animation: [
    {
      parts: [0, 1],
      origin: '4px 7px',
      keyframes: {
        transform: [
          'translateY(0px) rotate(0deg)',
          'translateY(-1px) rotate(-14deg)',
          'translateY(-1px) rotate(-14deg)',
          'translateY(0px) rotate(0deg)',
        ],
      },
    },
    {
      parts: [2],
      keyframes: {
        transform: [
          'translateX(0px)',
          'translateX(-1px)',
          'translateX(1px)',
          'translateX(-0.5px)',
          'translateX(0px)',
        ],
      },
      delay: 0.25,
      duration: 0.5,
    },
  ],
}
