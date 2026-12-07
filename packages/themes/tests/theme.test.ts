import { describe, expect, it } from 'vitest'

import { contrast, decodeTheme, encodeTheme, fromCss, toCss, toThemeName } from '../source/theme.ts'

const theme = {
  name: 'acme',
  light: { '--frontier-color-primary': '#2563eb' },
  dark: { '--frontier-color-primary': '#60a5fa' },
  shared: { '--frontier-radius-lg': '0' },
}

describe('theme editor model', () => {
  it('writes a stylesheet and reads it back', () => {
    expect(toCss(theme)).toContain("[data-theme='acme'][data-mode='dark']")
    expect(fromCss(toCss(theme))).toEqual(theme)
    expect(decodeTheme(encodeTheme(theme))).toEqual(theme)
  })

  it('takes only safe variables of the system from pasted or shared text', () => {
    const read = fromCss(
      ':root { color: red; --frontier-color-text: url(https://x.test/a); --other: 1; --frontier-radius-sm: 2px }',
    )

    expect(read.shared).toEqual({ '--frontier-radius-sm': '2px' })
    expect(read.light).toEqual({})
    expect(decodeTheme('%E0%A4%A')).toBeUndefined()
    expect(toThemeName(" My Theme']{ ")).toBe('my-theme')
  })

  it('measures contrast as WCAG does', () => {
    expect(contrast([0, 0, 0], [255, 255, 255])).toBeCloseTo(21)
    expect(contrast([119, 119, 119], [255, 255, 255])).toBeCloseTo(4.48, 1)
  })
})
