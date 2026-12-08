import { expect, it } from 'vitest'

import { appPath, sitePath } from '../source/site-path.ts'

it('puts the pages of the site under its folder, and nothing else', () => {
  expect(sitePath('/themes', '/ui')).toBe('/ui/themes')
  expect(sitePath('/', '/ui')).toBe('/ui')
  expect(sitePath('#usage', '/ui')).toBe('#usage')
  expect(sitePath('https://example.com/x', '/ui')).toBe('https://example.com/x')
  expect(sitePath('/themes', '')).toBe('/themes')
})

it('reads the path of the app back, and knows what is outside', () => {
  expect(appPath('/ui/themes', '/ui')).toBe('/themes')
  expect(appPath('/ui', '/ui')).toBe('/')
  expect(appPath('/uish', '/ui')).toBeUndefined()
  expect(appPath('/themes', '')).toBe('/themes')
})
