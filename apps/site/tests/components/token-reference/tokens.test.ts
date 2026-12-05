import { describe, expect, it } from 'vitest'

import { readTokens } from '../../../source/components/token-reference/tokens.ts'

describe('token reference', () => {
  it('reads each variable once, with its light value', () => {
    const css = `
      :root { /* --frontier-color-old: red; */ --frontier-color-text: black;
        --frontier-shadow-md:
          0 1px 2px black,
          0 2px 4px black; }
      [data-mode='dark'] { --frontier-color-text: white; }
    `

    expect(readTokens(css)).toEqual([
      { name: '--frontier-color-text', value: 'black' },
      { name: '--frontier-shadow-md', value: '0 1px 2px black, 0 2px 4px black' },
    ])
  })
})
