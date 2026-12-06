import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  // The figure stretches: head, arms, and legs.
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: {
        transform: [
          'translate(0px, 0px)',
          'translate(0px, -1.2px)',
          'translate(0.0px, 0.3px)',
          'translate(0px, 0px)',
        ],
      },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '12px 11px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-14deg)', 'rotate(10deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 11px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.7)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [4],
      origin: '12px 14px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(1.3)', 'scaleX(0.9)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      duration: 0.5,
    },
  ],
}
