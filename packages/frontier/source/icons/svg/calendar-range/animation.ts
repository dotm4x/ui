import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The rings tug and the range stretches.
  animation: [
    {
      parts: [1, 2],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -1.5px)', 'translate(0px, 0px)'],
      },
      duration: 0.4,
    },
    {
      parts: [4],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.25)', 'scaleX(1)'] },
      origin: '12px 15px',
      delay: 0.25,
      duration: 0.65,
    },
  ],
}
