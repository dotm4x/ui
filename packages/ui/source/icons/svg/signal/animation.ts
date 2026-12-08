import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '4px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      duration: 0.5,
    },
    {
      parts: [1],
      origin: '9px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.5,
    },
    {
      parts: [2],
      origin: '14px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      delay: 0.3,
      duration: 0.5,
    },
    {
      parts: [3],
      origin: '19px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      delay: 0.44999999999999996,
      duration: 0.5,
    },
  ],
}
