import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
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
