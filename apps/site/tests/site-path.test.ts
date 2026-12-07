import { expect, it } from 'vitest'

import { appPath, sitePath } from '../source/site-path.ts'

it('puts the pages of the site under its folder, and nothing else', () => {
  expect(sitePath('/themes', '/frontier')).toBe('/frontier/themes')
  expect(sitePath('/', '/frontier')).toBe('/frontier')
  expect(sitePath('#usage', '/frontier')).toBe('#usage')
  expect(sitePath('https://example.com/x', '/frontier')).toBe('https://example.com/x')
  expect(sitePath('/themes', '')).toBe('/themes')
})

it('reads the path of the app back, and knows what is outside', () => {
  expect(appPath('/frontier/themes', '/frontier')).toBe('/themes')
  expect(appPath('/frontier', '/frontier')).toBe('/')
  expect(appPath('/frontierish', '/frontier')).toBeUndefined()
  expect(appPath('/themes', '')).toBe('/themes')
})
