import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '9px 14px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-8deg)', 'rotate(6deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
    {
      parts: [2],
      origin: '15px 12px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(8deg)', 'rotate(-6deg)', 'rotate(0deg)'] },
      delay: 0.15,
      duration: 0.6,
    },
    {
      parts: [0],
      origin: '12px 21px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.06)', 'scaleY(0.97)', 'scaleY(1)'] },
      duration: 0.6,
    },
    {
      parts: [3],
      origin: '12px 21px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.8)', 'scaleX(1.05)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.6,
    },
  ],
}
