import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The sound leaves the speaker wave by wave.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scale(1)', 'scale(1.1)', 'scale(1)'] },
      origin: '7px 12px',
      duration: 0.35,
    },
    {
      parts: [1],
      keyframes: { opacity: [0, 1], transform: ['translateX(-3px)', 'translateX(0px)'] },
      delay: 0.2,
      duration: 0.4,
    },
    {
      parts: [2],
      keyframes: {
        opacity: [0, 0, 1],
        transform: ['translateX(-4px)', 'translateX(-4px)', 'translateX(0px)'],
      },
      delay: 0.3,
      duration: 0.55,
    },
  ],
}
