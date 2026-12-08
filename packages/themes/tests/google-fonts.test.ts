import { expect, it } from 'vitest'

import { googleFontUrls, googleFontValue } from '../source/google-fonts.ts'
import { emptyTheme, fromCss, toCss } from '../source/theme.ts'

const lora = googleFontValue('Lora', 'serif')

it('asks only for the families the picker wrote', () => {
  expect(
    googleFontUrls({
      '--m4x-font-family': lora,
      '--m4x-font-family-mono': "'Geist Mono Variable', ui-monospace, monospace",
    }),
  ).toEqual(['https://fonts.googleapis.com/css?family=Lora:400,500,600,700&display=swap'])
})

it('exports the import and reads the theme back', () => {
  const theme = { ...emptyTheme, shared: { '--m4x-font-family': lora } }
  const css = toCss(theme)

  expect(css.startsWith("@import url('https://fonts.googleapis.com/css?family=Lora:")).toBe(true)
  expect(fromCss(css)).toEqual(theme)
})
