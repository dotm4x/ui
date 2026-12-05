import { join } from 'node:path'

import { typeNames } from './types.ts'

export interface TPropDoc {
  name: string
  type: string
  required: boolean
  description: string
  fallback: string | undefined
}

interface TExtracted extends TPropDoc {
  written?: string
}

interface TComponentApi {
  props?: TExtracted[]
  parts?: { [part: string]: TComponentApi }
}

const library = join(process.cwd(), '..', '..', 'packages', 'frontier')

let api: Promise<{ [component: string]: TComponentApi }> | undefined

// The extractor of the MCP server, so what a page and an assistant say never differ. It
// type-checks the whole library, so it is loaded only when a page asks and kept from then on.
async function readApi(): Promise<{ [component: string]: TComponentApi }> {
  const { extractApi } = await import('../../../../mcp/scripts/extract-api.mjs')
  return extractApi(library).components as { [component: string]: TComponentApi }
}

/** The props of a component or one of its parts, written as `Avatar.Image`. */
export async function readProps(of: string): Promise<TPropDoc[]> {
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
  const rows = source.split('\n').filter((line) => line.startsWith('|'))
  const parts = [...source.matchAll(/<ApiProps of="([^"]+)" \/>/g)].map(([, of = '']) => of)
  const generated = (await Promise.all(parts.map(readProps))).flat().map((prop) => prop.type)

  return typeNames([...rows, ...generated].join('\n'))
}
