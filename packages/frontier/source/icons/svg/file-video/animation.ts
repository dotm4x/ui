import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The page lifts and the film starts.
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
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.35)', 'scale(1)'] },
      origin: '12px 14.5px',
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
