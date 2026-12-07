import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The folder hops.
  animation: [
    {
      keyframes: {
        transform: [
          'translateY(0px) scaleY(1)',
          'translateY(-2px) scaleY(1.06)',
          'translateY(0px) scaleY(0.92)',
          'translateY(0px) scaleY(1)',
        ],
      },
      origin: '12px 19px',
      duration: 0.7,
    },
  ],
}
