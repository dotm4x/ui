import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The chevron taps downward.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, 3.5px)',
          'translate(0px, -1.16667px)',
          'translate(0px, 1.75px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.8,
    },
  ],
  morph: [
    [6, 9, 7.5, 10.5, 9, 12, 10.5, 13.5, 12, 15],
    [18, 9, 16.5, 10.5, 15, 12, 13.5, 13.5, 12, 15],
    [12, 15, 12, 15, 12, 15, 12, 15, 12, 15],
  ],
}
