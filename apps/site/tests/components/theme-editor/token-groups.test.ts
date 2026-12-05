import { expect, it } from 'vitest'

import {
  groupTokens,
  searchTokens,
  type TTabId,
} from '../../../source/components/theme-editor/token-groups.ts'

const names = [
  '--frontier-color-primary',
  '--frontier-color-shadow',
  '--frontier-font-size-md',
  '--frontier-radius-md',
  '--frontier-easing-spring',
  '--frontier-blur-medium',
  '--frontier-something-new',
]
const tabs: TTabId[] = ['colors', 'typography', 'layout', 'effects']

it('puts every variable in exactly one tab', () => {
  const placed = tabs.flatMap((tab) => groupTokens(names, tab).flatMap((group) => group.names))

  expect([...placed].sort()).toEqual([...names].sort())
})

it('narrows a tab to the query', () => {
  expect(groupTokens(names, 'colors', 'PRIM').flatMap((group) => group.names)).toEqual([
    '--frontier-color-primary',
  ])
})

it('searches every tab at once', () => {
  expect(searchTokens(names, 'md').map((group) => group.title)).toEqual([
    'Typography: Sizes',
    'Layout: Corners',
  ])
})
