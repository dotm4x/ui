import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [1],
      origin: '12px 12px',
      keyframes: { transform: ['scale(1)', 'scale(0.6)', 'scale(1.2)', 'scale(1)'] },
      duration: 0.55,
    },
    {
      parts: [2],
      origin: '9px 5px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.15)', 'scaleY(1)'] },
      duration: 0.55,
    },
    {
      parts: [3],
      origin: '15px 5px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.15)', 'scaleY(1)'] },
      delay: 0.05,
      duration: 0.55,
    },
    {
      parts: [4],
      origin: '9px 19px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.15)', 'scaleY(1)'] },
      delay: 0.1,
      duration: 0.55,
    },
    {
      parts: [5],
      origin: '15px 19px',
      keyframes: { transform: ['scaleY(1)', 'scaleY(0.5)', 'scaleY(1.15)', 'scaleY(1)'] },
      delay: 0.15,
      duration: 0.55,
    },
    {
      parts: [6],
      origin: '5px 9px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.15)', 'scaleX(1)'] },
      delay: 0.2,
      duration: 0.55,
    },
    {
      parts: [7],
      origin: '5px 15px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.15)', 'scaleX(1)'] },
      delay: 0.25,
      duration: 0.55,
    },
    {
      parts: [8],
      origin: '19px 9px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.15)', 'scaleX(1)'] },
      delay: 0.3,
      duration: 0.55,
    },
    {
      parts: [9],
      origin: '19px 15px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.5)', 'scaleX(1.15)', 'scaleX(1)'] },
      delay: 0.35,
      duration: 0.55,
    },
  ],
}
