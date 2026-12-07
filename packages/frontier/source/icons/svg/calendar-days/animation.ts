import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The rings tug and the days fill in one by one.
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
      keyframes: { transform: ['scale(1)', 'scale(0)', 'scale(1.8)', 'scale(1)'] },
      origin: '8px 14px',
      delay: 0.15,
      duration: 0.35,
    },
    {
      parts: [5],
      keyframes: { transform: ['scale(1)', 'scale(0)', 'scale(1.8)', 'scale(1)'] },
      origin: '12px 14px',
      delay: 0.24,
      duration: 0.35,
    },
    {
      parts: [6],
      keyframes: { transform: ['scale(1)', 'scale(0)', 'scale(1.8)', 'scale(1)'] },
      origin: '8px 18px',
      delay: 0.33,
      duration: 0.35,
    },
    {
      parts: [7],
      keyframes: { transform: ['scale(1)', 'scale(0)', 'scale(1.8)', 'scale(1)'] },
      origin: '12px 18px',
      delay: 0.42,
      duration: 0.35,
    },
  ],
}
