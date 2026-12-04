import { expect, it } from 'vitest'

import { googleFontUrls, googleFontValue } from '../source/google-fonts.js'
import { emptyTheme, fromCss, toCss } from '../source/theme.js'

const lora = googleFontValue('Lora', 'serif')

it('asks only for the families the picker wrote', () => {
  expect(
    googleFontUrls({
      '--frontier-font-family': lora,
      '--frontier-font-family-mono': "'Geist Mono Variable', ui-monospace, monospace",
    }),
  ).toEqual(['https://fonts.googleapis.com/css?family=Lora:400,500,600,700&display=swap'])
})

it('exports the import and reads the theme back', () => {
  const theme = { ...emptyTheme, shared: { '--frontier-font-family': lora } }
  const css = toCss(theme)

  expect(css.startsWith("@import url('https://fonts.googleapis.com/css?family=Lora:")).toBe(true)
  expect(fromCss(css)).toEqual(theme)
})
