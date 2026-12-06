import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '5px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      duration: 0.45,
    },
    {
      parts: [1],
      origin: '10px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.45,
    },
    {
      parts: [2],
      origin: '15px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      delay: 0.3,
      duration: 0.45,
    },
    {
      parts: [3],
      origin: '20px 20px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.2)', 'scaleY(1.12)', 'scaleY(1)'] },
      delay: 0.44999999999999996,
      duration: 0.45,
    },
    {
      parts: [4],
      origin: '3px 17px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.2)', 'scaleX(1.1)', 'scaleX(1)'] },
      delay: 0.5,
      duration: 0.45,
    },
  ],
}
