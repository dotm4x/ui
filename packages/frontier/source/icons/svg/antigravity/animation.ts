import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The mark lifts off and settles.
  animation: [
    {
      keyframes: {
        transform: ['translateY(0px)', 'translateY(-3px)', 'translateY(0.6px)', 'translateY(0px)'],
      },
      duration: 0.8,
    },
  ],
}
