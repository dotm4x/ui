import { expect, it } from 'vitest'

import { parseChangelog } from '../../../source/components/changelog/parse-changelog.ts'

it('splits the changelog into versions and kinds of change, without commit hashes', () => {
  const markdown = `# package

## 1.1.0

### Minor Changes

- d7510c8: Add a thing.

### Patch Changes

- Fix a thing.

## 1.0.0

### Major Changes

- Drop a thing.
`

  expect(
    parseChangelog(markdown).map(({ version, groups }) => [
      version,
      groups.map(({ kind, body }) => [kind, body.trim()]),
    ]),
  ).toEqual([
    [
      '1.1.0',
      [
        ['New', '- Add a thing.'],
        ['Fixed', '- Fix a thing.'],
      ],
    ],
    ['1.0.0', [['Breaking', '- Drop a thing.']]],
  ])
})
