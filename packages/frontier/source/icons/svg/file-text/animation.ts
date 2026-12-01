import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The page lifts and its lines step out in turn.
  animation: [
    {
      parts: [0, 1],
      keyframes: {
        transform: ['translate(0px, 0px)', 'translate(0px, -2px)', 'translate(0px, 0px)'],
      },
      duration: 0.6,
    },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(1.25)', 'scale(1)'] },
      origin: '19px 3px',
      delay: 0.15,
      duration: 0.5,
    },
    {
      parts: [2],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.2)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.5,
    },
    {
      parts: [3],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1.2)', 'scaleX(1)'] },
      delay: 0.45,
      duration: 0.5,
    },
  ],
}
