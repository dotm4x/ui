import { emptyTheme } from '@dotm4x/ui-themes/theme'
import { expect, it } from 'vitest'

import {
  historyReducer,
  startHistory,
} from '../../../../source/components/playground/theme/history.ts'

it('takes a change back and makes it again, with a drag as one step', () => {
  const named = (name: string) => ({ ...emptyTheme, name })
  let history = startHistory(named('a'))
  history = historyReducer(history, { type: 'change', theme: named('b'), at: 1000 })
  history = historyReducer(history, { type: 'change', theme: named('c'), at: 1100 })

  expect(history.past).toHaveLength(1)

  history = historyReducer(history, { type: 'undo' })
  expect(history.present.name).toBe('a')
  expect(historyReducer(history, { type: 'redo' }).present.name).toBe('c')
})
