import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '8px 8px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      duration: 0.4,
    },
    {
      parts: [2],
      origin: '16px 8px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.12,
      duration: 0.4,
    },
    {
      parts: [3],
      origin: '8px 12px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.24,
      duration: 0.4,
    },
    {
      parts: [4],
      origin: '16px 12px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.36,
      duration: 0.4,
    },
    {
      parts: [5],
      origin: '8px 16px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.48,
      duration: 0.4,
    },
    {
      parts: [6],
      origin: '16px 16px',
      keyframes: { transform: ['scale(1)', 'scale(2.2)', 'scale(0.8)', 'scale(1)'] },
      delay: 0.5,
      duration: 0.4,
    },
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(14deg)', 'rotate(-10deg)', 'rotate(0deg)'] },
      duration: 0.5,
    },
  ],
}
