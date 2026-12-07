import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The cover swings open.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.05)', 'scaleX(1)'] },
      origin: '5px 12px',
      duration: 0.7,
    },
    {
      parts: [1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, 1.5px)', 'translate(0px, 0px)'],
      },
      delay: 0.2,
      duration: 0.5,
    },
  ],
}
