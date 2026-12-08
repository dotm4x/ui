import type { IconOwnMotion } from '../../types.js'

export const ownMotion: IconOwnMotion = {
  animation: [
    {
      parts: [0],
      origin: '12px 12px',
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.92)', 'scaleX(1.04)', 'scaleX(1)'] },
      duration: 0.6,
    },
  ],
}
