import ts from 'typescript'

interface Part {
  name: string
  children: Part[]
}

function merge(into: Part[], part: Part): void {
  const same = into.find((other) => other.name === part.name)

  if (!same) {
    into.push(part)
    return
  }

  for (const child of part.children) {
    merge(same.children, child)
  }
}

function draw(parts: Part[], depth: number): string[] {
  return parts.flatMap(({ name, children }) => {
    const indent = '  '.repeat(depth)

    return children.length === 0
      ? [`${indent}<${name} />`]
      : [`${indent}<${name}>`, ...draw(children, depth + 1), `${indent}</${name}>`]
  })
}

/**
 * How the parts of a component nest, read from the JSX of its examples. `roots` are the names of
 * the component and its relatives. Returns nothing for a component of a single element.
 */
export function anatomyOf(
  sources: readonly string[],
  roots: ReadonlySet<string>,
): string | undefined {
  const tree: Part[] = []
  const names = new Set<string>()

  for (const source of sources) {
    const file = ts.createSourceFile(
      'demo.tsx',
      source,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    )

    const visit = (node: ts.Node, into: Part[]): void => {
      let target = into

      if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
        const opening = ts.isJsxElement(node) ? node.openingElement : node
        const name = opening.tagName.getText(file)

        if (roots.has(name.split('.')[0] ?? '')) {
          const part: Part = { name, children: [] }
          names.add(name)
          ts.forEachChild(node, (child) => {
            visit(child, part.children)
          })
          merge(into, part)
          return
        }

        target = into
      }

      ts.forEachChild(node, (child) => {
        visit(child, target)
      })
    }

    visit(file, tree)
  }

  // A part found alone, such as one an example puts in a helper, says nothing about the nesting.
  const whole = tree.filter((part) => !part.name.includes('.'))

  return names.size > 1 ? draw(whole.length > 0 ? whole : tree, 0).join('\n') : undefined
}
