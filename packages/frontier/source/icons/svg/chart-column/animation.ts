import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '9px 16px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.2)', 'scaleY(1)'] },
      duration: 0.55,
    },
    {
      parts: [2],
      origin: '13px 16px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.15)', 'scaleY(1)'] },
      delay: 0.12,
      duration: 0.55,
    },
    {
      parts: [3],
      origin: '17px 16px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.25)', 'scaleY(1)'] },
      delay: 0.24,
      duration: 0.55,
    },
  ],
}
