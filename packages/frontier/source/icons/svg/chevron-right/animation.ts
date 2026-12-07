import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The chevron taps to the right.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(3.5px, 0px)',
          'translate(-1.16667px, 0px)',
          'translate(1.75px, 0px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.8,
    },
  ],
  morph: [
    [9, 6, 10.5, 7.5, 12, 9, 13.5, 10.5, 15, 12],
    [9, 18, 10.5, 16.5, 12, 15, 13.5, 13.5, 15, 12],
    [15, 12, 15, 12, 15, 12, 15, 12, 15, 12],
  ],
}
