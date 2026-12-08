import { describe, expect, it } from 'vitest'

import { toArabicData } from '../../../../../source/components/selection/emoji-grid/helpers/arabic-emoji.js'

describe('toArabicData', () => {
  it('names the emoji in Arabic, and leaves out loose parts and newer ones', () => {
    const data = toArabicData(
      [
        { emoji: '❤️', label: 'red heart', version: 0.6, group: 0 },
        { emoji: '🏻', label: 'light skin tone', version: 1, group: 2 },
        { emoji: '🫩', label: 'too new', version: 16, group: 0 },
      ],
      { '❤': { tts: ['قلب أحمر'], default: ['قلب'] } },
      15.1,
    )

    expect(data.emojis).toEqual([
      { emoji: '❤️', category: 0, label: 'قلب أحمر', tags: ['قلب'], version: 0.6 },
    ])
  })
})
