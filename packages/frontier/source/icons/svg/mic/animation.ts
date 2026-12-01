import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The capsule picks up a voice and the stand answers.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['scaleY(1)', 'scaleY(1.18)', 'scaleY(0.9)', 'scaleY(1.08)', 'scaleY(1)'],
      },
      origin: '12px 14px',
      duration: 0.85,
    },
    {
      parts: [1],
      keyframes: { transform: ['scale(1)', 'scale(1.12)', 'scale(1)'] },
      origin: '12px 11px',
      delay: 0.15,
      duration: 0.6,
    },
  ],
}
