import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The dot jumps and the stem follows.
  animation: [
    {
      parts: [2],
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -3px)',
          'translate(0px, 0.5px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.55,
    },
    {
      parts: [1],
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.7)', 'scaleY(1.12)', 'scaleY(1)'] },
      origin: '12px 16px',
      delay: 0.25,
      duration: 0.55,
    },
  ],
}
