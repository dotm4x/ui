import { emptyTheme } from '@dotm4x/ui-themes/theme'
import { expect, it } from 'vitest'

import {
  historyReducer,
  startHistory,
} from '../../../../source/components/playground/theme/history.ts'

it('takes a change back and makes it again, with a drag as one step', () => {
  const named = (name: string) => ({ ...emptyTheme, name })
  const work = { code: 'one', css: '', scene: 'cards' }
  let history = startHistory({ theme: named('a'), work })
  history = historyReducer(history, { type: 'change', next: { theme: named('b') }, at: 1000 })
  history = historyReducer(history, { type: 'change', next: { theme: named('c') }, at: 1100 })

  expect(history.past).toHaveLength(1)

  history = historyReducer(history, { type: 'undo' })
  expect(history.present.theme.name).toBe('a')
  expect(historyReducer(history, { type: 'redo' }).present.theme.name).toBe('c')
})

it('brings back the code of before a template, leaving the theme as it is', () => {
  const mine = { code: 'written', css: 'styled', scene: 'cards' }
  let history = startHistory({ theme: emptyTheme, work: mine })
  history = historyReducer(history, {
    type: 'change',
    next: { work: { code: 'template', css: '', scene: 'store' } },
    at: 1000,
  })
  history = historyReducer(history, { type: 'write', work: { code: 'template, edited' } })
  history = historyReducer(history, { type: 'undo' })

  expect(history.present).toEqual({ theme: emptyTheme, work: mine })
  expect(historyReducer(history, { type: 'redo' }).present.work.code).toBe('template, edited')
})
