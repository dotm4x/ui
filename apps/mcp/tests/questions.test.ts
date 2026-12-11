// What an assistant is likely to ask, and what has to come back. Add a case when an answer is bad.
import { describe, expect, it } from 'vitest'

import { adviceFor, checkCode } from '../source/check-code.js'
import generated from '../source/content.generated.json'
import type { Content } from '../source/content.js'
import { findIcons, getChanges, getProps, searchDocs } from '../source/queries.js'

const content = generated as unknown as Content
const check = (code: string) => checkCode(content, code).map((problem) => problem.message)

describe('questions', () => {
  it.each([
    ['how do I make a date picker', 'date-picker'],
    ['which component shows a sidebar', 'sidebar'],
    ['how to use tabs', 'tabs'],
    ['como hago un boton button', 'button'],
  ])('answers "%s"', (question, id) => {
    expect(
      searchDocs(content, question)
        .map((match) => match.id)
        .slice(0, 3),
    ).toContain(id)
  })

  it('finds icons from a sentence', () => {
    expect(findIcons(content, 'icon for search').length).toBeGreaterThan(0)
  })

  it('answers with the changelog and the code of demos, not their tags', () => {
    const changelog = content.pages.find((page) => page.path === 'changelog')

    expect(changelog?.body).toContain('0.1.0-alpha')
    expect(content.components.filter((item) => item.body.includes('<Demo '))).toEqual([])
  })

  it('reads props from the types', () => {
    expect(JSON.stringify(getProps(content, 'button'))).toContain('variant')
  })

  it('gives what changed after a version', () => {
    expect(getChanges(content, content.changes[1]?.version)?.length).toBe(1)
    expect(getChanges(content, '9.9.9')).toBeUndefined()
  })

  it('has blocks that stand on their own', () => {
    expect(content.blocks.length).toBeGreaterThan(5)

    for (const block of content.blocks) {
      expect(check(block.code), block.title).toEqual([])
    }
  })
})

describe('check_code', () => {
  const wrap = (names: string, jsx: string) =>
    `import { ${names} } from '@dotm4x/ui'\n\nexport const A = () => ${jsx}\n`

  it('accepts what exists, native attributes and expressions included', () => {
    const jsx =
      '<Button variant="outline" onClick={() => a > b} data-x="1" aria-label="Go">Go</Button>'

    expect(check(wrap('Button', jsx))).toEqual([])
  })

  it('finds unknown imports, parts, props, values, and methods', () => {
    expect(check(wrap('Buton', '<Buton />'))[0]).toContain('not exported')
    expect(check(wrap('Select', '<Select.Nope />'))[0]).toContain('does not exist')
    expect(check(wrap('Button', '<Button varient="x" />'))[0]).toContain('no `varient` prop')
    expect(check(wrap('Button', '<Button size="huge" />'))[0]).toContain('is not a value')
    expect(check(wrap('toast', "<p onClick={() => toast.nope('x')} />"))[0]).toContain('toast.nope')
  })

  it('explains a removed name with the release notes', () => {
    // Its own notes: which names have been removed depends on the releases made so far.
    const released = [{ version: '1.0.0', notes: ['`Select.Root` is gone: use `Select`.'] }]
    const [problem] = checkCode(
      { ...content, changes: released },
      wrap('Select', '<Select.Root />'),
    )

    expect(problem?.notes?.join()).toContain('.Root')
  })

  it('passes every demo of the documentation', () => {
    const failures = content.components.flatMap((component) =>
      Object.entries(component.demos).flatMap(([demo, code]) =>
        check(code).map((message) => `${component.name}/${demo}: ${message}`),
      ),
    )

    expect(failures).toEqual([])
  })
})

describe('check_code advice', () => {
  const advise = (code: string) => adviceFor(content, code).map((item) => item.message)

  it('advises layout components, native elements, and tokens in code that uses the library', () => {
    const messages = advise(`import { Button } from '@dotm4x/ui'
export const A = () => (
  <div style={{ display: 'flex', gap: 8, color: '#333' }}>
    <button>Save</button>
    <h2>Title</h2>
  </div>
)`)

    expect(messages).toEqual(
      expect.arrayContaining([
        expect.stringContaining('layout components'),
        expect.stringContaining('native `<button>`'),
        expect.stringContaining('native `<h2>`'),
        expect.stringContaining('fixed color'),
      ]),
    )
  })

  it('names only components the library has, and stays quiet for code without it', () => {
    const [layout] = adviceFor(
      content,
      `import { Button } from '@dotm4x/ui'\nconst A = () => <section className="flex gap-4" />`,
    )

    expect(layout?.use?.every((name) => content.api.exports.includes(name))).toBe(true)
    expect(layout?.use).toContain('Stack')
    expect(adviceFor(content, '<div style={{ display: "flex" }} />')).toEqual([])
  })

  it('finds the practices that are not layout', () => {
    const messages = advise(`import { Card } from '@dotm4x/ui'
const A = () => <img src="a.png" style={{ outline: 'none', marginLeft: 4 }} className="m4x-card" />`)

    expect(messages).toEqual(
      expect.arrayContaining([
        expect.stringContaining('`alt`'),
        expect.stringContaining('focus outline'),
        expect.stringContaining('logical properties'),
        expect.stringContaining('internal classes'),
      ]),
    )
  })
})
