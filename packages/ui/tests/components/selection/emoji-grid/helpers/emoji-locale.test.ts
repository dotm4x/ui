import { describe, expect, it } from 'vitest'

import { emojiLocale } from '../../../../../source/components/selection/emoji-grid/helpers/emoji-locale.js'

describe('emojiLocale', () => {
  it('maps a locale to the emoji data that serves it', () => {
    expect(['es-MX', 'es-AR', 'pt-BR', 'zh-CN', 'zh-TW', 'ar'].map(emojiLocale)).toEqual([
      'es-mx',
      'es',
      'pt',
      'zh',
      'zh-hant',
      'en',
    ])
  })
})
