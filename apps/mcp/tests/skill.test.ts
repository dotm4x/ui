import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import generated from '../source/content.generated.json'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
const skill = read('../../../skills/dotm4x-ui/SKILL.md')
const server = read('../source/server.ts')

describe('dotm4x-ui skill', () => {
  it('names only tools the server has', () => {
    const named = [...skill.matchAll(/`([a-z]+(?:_[a-z]+)+)`/g)].map(([, name]) => name)

    expect(named.length).toBeGreaterThan(8)

    for (const name of named) {
      expect(server).toContain(`'${String(name)}'`)
    }
  })

  it('names only guidelines that exist', () => {
    const ids = generated.guidelines.map(({ id }) => id)
    const named = [...skill.matchAll(/`((?:patterns|foundations|content)\/[a-z-]+)`/g)]

    expect(named.length).toBeGreaterThan(0)

    for (const [, id] of named) {
      expect(ids).toContain(id)
    }
  })
})
