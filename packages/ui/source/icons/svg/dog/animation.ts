import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '7px 6px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(16deg)', 'rotate(-8deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '17px 6px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-16deg)', 'rotate(8deg)', 'rotate(0deg)'] },
      delay: 0.1,
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 11px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.1)', 'scaleY(1)', 'scaleY(1)'] },
      delay: 0.35,
      duration: 0.35,
    },
    {
      parts: [0, 4],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.93)', 'scale(1.03)', 'scale(1)'] },
      delay: 0.2,
      duration: 0.6,
    },
  ],
}
