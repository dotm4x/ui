import type { TIconOwnMotion } from '../../types.js'

export const ownMotion: TIconOwnMotion = {
  // The big spark turns and the small one twinkles.
  animation: [
    {
      parts: [0],
      keyframes: {
        transform: ['rotate(0deg) scale(1)', 'rotate(45deg) scale(0.7)', 'rotate(90deg) scale(1)'],
      },
      origin: '12px 10px',
      duration: 0.8,
    },
    { parts: [1, 2], keyframes: { opacity: [1, 0, 1, 0, 1] }, delay: 0.2, duration: 0.8 },
  ],
}
