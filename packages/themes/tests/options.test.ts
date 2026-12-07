import { describe, expect, it } from 'vitest'

import {
  accents,
  answerOf,
  catalog,
  corners,
  findThemes,
  presets,
  relatedThemes,
  shuffled,
  withAccent,
  withAnswer,
} from '../source/options.js'
import { emptyTheme, fromCss, toCss } from '../source/theme.js'

describe('theme editor choices', () => {
  it('answers a choice and says which answer a theme holds', () => {
    const sharp = withAnswer(emptyTheme, corners, 'none')

    expect(answerOf(emptyTheme, corners)).toBe('default')
    expect(answerOf(sharp, corners)).toBe('none')
    expect(answerOf({ ...sharp, shared: { '--frontier-radius-lg': '3px' } }, corners)).toBe(
      undefined,
    )
    expect(withAnswer(sharp, corners, 'default').shared).toEqual({})
  })

  it('swaps the accent without losing other colors', () => {
    const own = { ...emptyTheme, light: { '--frontier-color-text': '#111' } }
    const blue = withAccent(own, accents[1]?.colors ?? { light: {}, dark: {} })
    const back = withAccent(blue, { light: {}, dark: {} })

    expect(blue.light['--frontier-color-primary']).toBe('#1d4ed8')
    expect(back.light).toEqual({ '--frontier-color-text': '#111' })
  })

  it('builds presets and random themes from the same choices', () => {
    expect(presets[0]).toMatchObject({ light: {}, dark: {}, shared: {} })
    expect(shuffled('x', () => 0).shared['--frontier-radius-lg']).toBe('0')
  })

  it('offers themes that have their own name and survive their stylesheet', () => {
    expect(new Set(presets.map(({ name }) => name)).size).toBe(catalog.length)

    for (const theme of presets.slice(1)) {
      expect(fromCss(toCss(theme))).toEqual(theme)
    }
  })

  it('finds themes by words and by tag', () => {
    expect(findThemes(' MONOSPACED ', null).map(({ theme }) => theme.name)).toEqual(['terminal'])
    expect(findThemes('', 'Dense').map(({ theme }) => theme.name)).toEqual(['terminal', 'ledger'])
    expect(findThemes('serif', 'Dense')).toEqual([])
  })
})

describe('related themes', () => {
  it('offers others that share a tag, never the theme itself', () => {
    const own = catalog.find(({ theme }) => theme.name === 'ocean')?.tags ?? []
    const related = relatedThemes('ocean')

    expect(related.length).toBeGreaterThan(0)
    expect(related.length).toBeLessThanOrEqual(3)

    for (const item of related) {
      expect(item.theme.name).not.toBe('ocean')
      expect(item.tags.some((tag) => own.includes(tag))).toBe(true)
    }

    expect(relatedThemes('nope')).toEqual([])
  })
})
