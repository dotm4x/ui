import { describe, expect, it } from 'vitest'

import { readTokens } from '../../../source/components/token-reference/tokens.ts'

describe('token reference', () => {
  it('reads each variable once, with its light value', () => {
    const css = `
      :root { /* --m4x-color-old: red; */ --m4x-color-text: black;
        --m4x-shadow-md:
          0 1px 2px black,
          0 2px 4px black; }
      [data-mode='dark'] { --m4x-color-text: white; }
    `

    expect(readTokens(css)).toEqual([
      { name: '--m4x-color-text', value: 'black' },
      { name: '--m4x-shadow-md', value: '0 1px 2px black, 0 2px 4px black' },
    ])
  })
})
