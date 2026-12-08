import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '3px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1.1)', 'scaleY(1)'] },
      duration: 0.55,
    },
    {
      parts: [1],
      origin: '7.5px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.4)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.55,
    },
    {
      parts: [2],
      origin: '12px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.2,
      duration: 0.55,
    },
    {
      parts: [3],
      origin: '16.5px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.4)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.30000000000000004,
      duration: 0.55,
    },
    {
      parts: [4],
      origin: '21px 12px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.4)', 'scaleY(1.1)', 'scaleY(1)'] },
      delay: 0.4,
      duration: 0.55,
    },
  ],
}
