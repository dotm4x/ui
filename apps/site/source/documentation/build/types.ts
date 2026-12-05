import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

import ts from 'typescript'

export interface TypeField {
  name: string
  type: string
  required: boolean
  description: string
}

export interface TypeDoc {
  name: string
  description: string
  /** What the type is, when it is not only a set of fields. */
  definition: string | undefined
  fields: readonly TypeField[]
}

type Declaration = ts.InterfaceDeclaration | ts.TypeAliasDeclaration

const librarySource = join(process.cwd(), '..', '..', 'packages', 'frontier', 'source')

// Only parsed, not type-checked: what a page shows is the type as its author wrote it.
let declarations: Promise<ReadonlyMap<string, Declaration>> | undefined

async function readDeclarations(): Promise<ReadonlyMap<string, Declaration>> {
  const files = (await readdir(librarySource, { recursive: true })).filter(
    (file) => /\.tsx?$/.test(file) && !file.includes('.stories.'),
  )
  const found = new Map<string, Declaration>()

  await Promise.all(
    files.map(async (file) => {
      const text = await readFile(join(librarySource, file), 'utf8')
      const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true)

      for (const node of source.statements) {
        const exported =
          ts.canHaveModifiers(node) &&
          ts.getModifiers(node)?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)

        if (exported && (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node))) {
          found.set(node.name.text, node)
        }
      }
    }),
  )

  return found
}

const oneLine = (text: string): string =>
  text
    .replaceAll(/\/\*\*[\s\S]*?\*\//g, '')
    .replaceAll(/\s+/g, ' ')
    .replace(/ \| undefined$/, '')
    .trim()

const comment = (node: ts.Node): string =>
  ts
    .getJSDocCommentsAndTags(node)
    .flatMap((doc) => (ts.isJSDoc(doc) ? [ts.getTextOfJSDocComment(doc.comment) ?? ''] : []))
    .join(' ')
    .replaceAll(/\{@link ([^}]+)\}/g, '$1')
    .replaceAll(/\s+/g, ' ')

function describe(name: string, node: Declaration): TypeDoc {
  let members: ts.NodeArray<ts.TypeElement> | undefined

  if (ts.isInterfaceDeclaration(node)) {
    ;({ members } = node)
  } else if (ts.isTypeLiteralNode(node.type)) {
    ;({ members } = node.type)
  }

  const fields: TypeField[] = []
  const others: string[] = []

  for (const member of members ?? []) {
    if (ts.isPropertySignature(member) && member.type) {
      fields.push({
        name: member.name.getText(),
        type: oneLine(member.type.getText()),
        required: !member.questionToken,
        description: comment(member),
      })
    } else if (ts.isMethodSignature(member)) {
      fields.push({
        name: member.name.getText(),
        type: oneLine(member.getText().slice(member.name.getText().length)),
        required: !member.questionToken,
        description: comment(member),
      })
    } else {
      others.push(oneLine(member.getText()))
    }
  }

  let definition = others.length > 0 ? others.join('; ') : undefined

  if (!members && ts.isTypeAliasDeclaration(node)) {
    definition = oneLine(node.type.getText())
  }

  return { name, description: comment(node), definition, fields }
}

/** The words of a piece of text that may name a type; `readTypes` ignores those that do not. */
export const typeNames = (text: string): string[] => [
  ...new Set(text.match(/\b[A-Z][A-Za-z]+\b/g) ?? []),
]

/** The types asked for, and every type of the library that they use in turn. */
export async function readTypes(names: readonly string[]): Promise<TypeDoc[]> {
  // Read once for a build or a test run; read again while developing, as the comments change.
  const kept = process.env.NODE_ENV === 'development' ? undefined : declarations
  declarations = kept ?? readDeclarations()
  const all = await declarations
  const queue = [...names]
  const docs = new Map<string, TypeDoc>()

  for (const name of queue) {
    const node = all.get(name)

    if (node && !docs.has(name)) {
      const doc = describe(name, node)
      docs.set(name, doc)
      queue.push(
        ...typeNames([doc.definition ?? '', ...doc.fields.map((field) => field.type)].join(' ')),
      )
    }
  }

  return [...docs.values()]
}
