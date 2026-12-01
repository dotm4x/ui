import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The person says hello.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -2px)',
          'translate(0px, 1px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.65,
    },
    {
      parts: [1],
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.1)', 'scaleY(0.95)', 'scaleY(1)'] },
      origin: '12px 21px',
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
