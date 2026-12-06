import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '5px 19px',
      keyframes: { transform: ['rotate(0deg)', 'rotate(-20deg)', 'rotate(10deg)', 'rotate(0deg)'] },
      duration: 0.6,
    },
  ],
}
