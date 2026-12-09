import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { runCode } from '#/components/playground/run-code.ts'
import { readScreens } from '#/components/playground/screen-sources.ts'
import { packCode, unpackCode } from '#/components/playground/share.ts'

afterEach(cleanup)

describe('playground', () => {
  it('takes the component a file exports by name, and says what it cannot import', () => {
    const Named = runCode('export function Example() { return <p>Hi</p> }')
    render(<Named />)

    expect(screen.getByText('Hi')).toBeInTheDocument()
    expect(() => runCode("import x from 'lodash'\nexport default () => x")).toThrow('lodash')
    expect(() => runCode('const a = 1')).toThrow('Export a component')
  })

  it('writes every screen as one file that runs', async () => {
    for (const [view, { code, css }] of Object.entries(await readScreens())) {
      // Every class the screen wears is written in its styles.
      for (const name of code.match(/(?<=className="[^"]*)screen-[a-z-]+/g) ?? []) {
        expect(css, `${view} ${name}`).toContain(`.${name}`)
      }

      expect(code, view).not.toContain('./parts')
      expect(code, view).not.toContain('use client')
      const Screen = runCode(code)
      const { container } = render(<Screen />)

      expect(container.firstElementChild, view).not.toBeNull()
      cleanup()
    }
  }, 30_000)

  it('carries code in an address and back', async () => {
    const code = (await readScreens()).dashboard.code
    const packed = await packCode(code)

    expect(packed).toMatch(/^[\w-]+$/)
    expect(packed.length).toBeLessThan(code.length)
    expect(await unpackCode(packed)).toBe(code)
    expect(await unpackCode('nonsense')).toBeUndefined()
  })
})
