import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The glass sweeps around, looking.
  animation: [
    {
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(-3px, 0px)',
          'translate(0px, -3px)',
          'translate(2px, 0px)',
          'translate(0px, 0px)',
        ],
      },
    },
  ],
}
