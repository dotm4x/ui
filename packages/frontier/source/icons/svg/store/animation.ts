import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The awning flaps and the door opens.
  animation: [
    {
      parts: [0],
      keyframes: { transform: ['scaleY(1)', 'scaleY(1.2)', 'scaleY(0.92)', 'scaleY(1)'] },
      origin: '12px 4px',
      duration: 0.7,
    },
    {
      parts: [2],
      keyframes: { transform: ['scaleX(1)', 'scaleX(0.4)', 'scaleX(1)'] },
      origin: '10px 18px',
      delay: 0.3,
      duration: 0.55,
    },
  ],
}
