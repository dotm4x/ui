import { join } from 'node:path'

import { readTypes, typeNames } from './types.ts'

export interface PropDoc {
  name: string
  type: string
  required: boolean
  description: string
  fallback: string | undefined
}

interface Extracted extends PropDoc {
  written?: string
}

interface ComponentApi {
  experimental?: boolean
  props?: Extracted[]
  parts?: { [part: string]: ComponentApi }
}

const library = join(process.cwd(), '..', '..', 'packages', 'frontier')

let api: Promise<{ [component: string]: ComponentApi }> | undefined

// The extractor of the MCP server, so what a page and an assistant say never differ. It
// type-checks the whole library, so it is loaded only when a page asks and kept from then on.
async function readApi(): Promise<{ [component: string]: ComponentApi }> {
  const { extractApi } = await import('../../../../mcp/scripts/extract-api.mjs')
  return extractApi(library).components as { [component: string]: ComponentApi }
}

/** Whether the part is marked `@experimental` in the library. */
export async function readExperimental(of: string): Promise<boolean> {
  api ??= readApi()
  const [component = '', ...parts] = of.split('.')
  let node = (await api)[component]

  for (const part of parts) {
    node = node?.parts?.[part]
  }

  return node?.experimental === true
}

/** The props of a component or one of its parts, written as `Avatar.Image`. */
export async function readProps(of: string): Promise<PropDoc[]> {
  api ??= readApi()
  const components = await api
  const [component = '', ...parts] = of.split('.')
  let node = components[component]

  for (const part of parts) {
    node = node?.parts?.[part]
  }

  if (!node?.props) {
    throw new Error(`The library has no component "${of}" with props.`)
  }

  return node.props.map(({ name, type, written, required, description, fallback }) => ({
    name,
    type: written ?? type,
    required,
    description,
    fallback,
  }))
}

/** The types a page names: in the tables it writes and in the ones generated for its parts. */
export async function pageTypeNames(source: string): Promise<string[]> {
  // The words of a keyboard table, such as Space or Close, are not types.
  const written = source.replace(/\n## Keyboard\n[\s\S]*?(?=\n## |$)/, '')
  const rows = written.split('\n').filter((line) => line.startsWith('|'))
  const parts = [...source.matchAll(/<ApiProps of="([^"]+)" \/>/g)].map(([, of = '']) => of)
  const generated = (await Promise.all(parts.map(readProps))).flat().map((prop) => prop.type)

  const types = await readTypes(typeNames([...rows, ...generated].join('\n')))

  return types.map((type) => type.name)
}
