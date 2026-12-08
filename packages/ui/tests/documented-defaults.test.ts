import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import ts from 'typescript'
import { expect, it } from 'vitest'

const components = join(process.cwd(), 'source', 'components')

// Only a value written out can be compared: `'primary'`, `10`, `false`. Prose and constants are not.
const literal = /^(?:'[^']*'|-?[\d.]+|true|false|null|\[\])$/

// The pages show the `@default` of a prop, so it has to be what the component really does.
it('writes in `@default` what the code uses when the prop is left out', () => {
  const wrong: string[] = []

  // Each component sits in the folder of its group; what they share and the drawings do not.
  const directories = (path: string) =>
    readdirSync(path, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
  const folders = directories(components)
    .filter((group) => group !== 'internal' && group !== 'illustrations')
    .flatMap((group) => directories(join(components, group)).map((name) => join(group, name)))

  for (const component of folders) {
    const folder = join(components, component)
    const files = readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter(
      (file) => /\.tsx?$/.test(file) && !file.includes('.stories.'),
    )
    const used = new Map<string, Set<string>>()
    const documented: [string, string][] = []

    for (const file of files) {
      const source = ts.createSourceFile(
        file,
        readFileSync(join(folder, file), 'utf8'),
        ts.ScriptTarget.Latest,
        true,
      )
      const visit = (node: ts.Node): void => {
        if (
          ts.isBindingElement(node) &&
          node.initializer &&
          ts.isObjectBindingPattern(node.parent)
        ) {
          const name = (node.propertyName ?? node.name).getText().replaceAll("'", '')
          used.set(name, (used.get(name) ?? new Set()).add(node.initializer.getText()))
        }

        if (ts.isPropertySignature(node)) {
          const tag = ts.getJSDocTags(node).find((found) => found.tagName.text === 'default')
          const value = ts.getTextOfJSDocComment(tag?.comment)?.replaceAll('`', '').trim()

          if (value && literal.test(value)) {
            documented.push([node.name.getText().replaceAll("'", ''), value])
          }
        }

        ts.forEachChild(node, visit)
      }

      visit(source)
    }

    for (const [name, value] of documented) {
      const real = [...(used.get(name) ?? [])].filter((found) => literal.test(found))

      if (real.length > 0 && !real.includes(value)) {
        wrong.push(`${component}: ${name} says ${value}, the code uses ${real.join(' or ')}`)
      }
    }
  }

  expect(wrong).toEqual([])
})
