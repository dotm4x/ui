import { expect, it } from 'vitest'

import {
  groupTokens,
  searchTokens,
  type TabId,
} from '../../../../source/components/playground/theme/token-groups.ts'

const names = [
  '--m4x-color-primary',
  '--m4x-color-shadow',
  '--m4x-font-size-md',
  '--m4x-radius-md',
  '--m4x-easing-spring',
  '--m4x-blur-medium',
  '--m4x-something-new',
]
const tabs: TabId[] = ['colors', 'typography', 'layout', 'effects']

it('puts every variable in exactly one tab', () => {
  const placed = tabs.flatMap((tab) => groupTokens(names, tab).flatMap((group) => group.names))

  expect([...placed].sort()).toEqual([...names].sort())
})

it('narrows a tab to the query', () => {
  expect(groupTokens(names, 'colors', 'PRIM').flatMap((group) => group.names)).toEqual([
    '--m4x-color-primary',
  ])
})

it('searches every tab at once', () => {
  expect(searchTokens(names, 'md').map((group) => group.title)).toEqual([
    'Typography: Sizes',
    'Layout: Corners',
  ])
})
