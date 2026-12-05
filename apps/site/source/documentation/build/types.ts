import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

import ts from 'typescript'

export interface TTypeField {
  name: string
  type: string
  required: boolean
  description: string
}

export interface TTypeDoc {
  name: string
  description: string
  /** What the type is, when it is not only a set of fields. */
  definition: string | undefined
  fields: readonly TTypeField[]
}

type TDeclaration = ts.InterfaceDeclaration | ts.TypeAliasDeclaration

const librarySource = join(process.cwd(), '..', '..', 'packages', 'frontier', 'source')

// Only parsed, not type-checked: what a page shows is the type as its author wrote it.
let declarations: Promise<ReadonlyMap<string, TDeclaration>> | undefined

async function readDeclarations(): Promise<ReadonlyMap<string, TDeclaration>> {
  const files = (await readdir(librarySource, { recursive: true })).filter(
    (file) => /\.tsx?$/.test(file) && !file.includes('.stories.'),
  )
  const found = new Map<string, TDeclaration>()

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

function describe(name: string, node: TDeclaration): TTypeDoc {
  let members: ts.NodeArray<ts.TypeElement> | undefined

  if (ts.isInterfaceDeclaration(node)) {
    ;({ members } = node)
  } else if (ts.isTypeLiteralNode(node.type)) {
    ;({ members } = node.type)
  }

  const fields: TTypeField[] = []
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

/** The names of types written in a piece of text. */
export const typeNames = (text: string): string[] => [
  ...new Set(text.match(/\bT[A-Z][A-Za-z]+\b/g) ?? []),
]

/** The types asked for, and every type of the library that they use in turn. */
export async function readTypes(names: readonly string[]): Promise<TTypeDoc[]> {
  // Read once for a build; read again each time while developing, as the comments change.
  const kept = process.env.NODE_ENV === 'production' ? declarations : undefined
  declarations = kept ?? readDeclarations()
  const all = await declarations
  const queue = [...names]
  const docs = new Map<string, TTypeDoc>()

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
