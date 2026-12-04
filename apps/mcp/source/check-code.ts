// Compares code with the API of the version this content describes. Nothing here names a
// particular change: what exists comes from the types, and the hints from the changelog.
import type { TApiComponent, TApiPart, TContent } from './content.js'

export interface TProblem {
  line: number
  message: string
  /** Release notes that mention what was not found. */
  notes?: string[]
}

interface TAttribute {
  name: string
  /** The text of a plain string value. */
  value: string | undefined
}

/** The attributes of the tag that starts at `from`, which is just past its name. */
function readAttributes(code: string, from: number): TAttribute[] {
  const attributes: TAttribute[] = []
  let at = from
  let depth = 0
  let quote = ''

  while (at < code.length) {
    const character = code.charAt(at)

    if (quote) {
      quote = character === quote ? '' : quote
    } else if (character === '"' || character === "'" || character === '`') {
      quote = character
    } else if (character === '{') {
      depth += 1
    } else if (character === '}') {
      depth -= 1
    } else if (depth === 0) {
      if (character === '>') {
        break
      }

      const found = /^([A-Za-z_][\w:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/.exec(code.slice(at))

      if (found && /\s/.test(code.charAt(at - 1))) {
        attributes.push({ name: found[1] ?? '', value: found[2] ?? found[3] })
        at += found[0].length
        continue
      }
    }

    at += 1
  }

  return attributes
}

/** Release notes that name something, newest first. */
export function notesAbout(content: TContent, ...names: string[]): string[] {
  const mentioned = (note: string, name: string) =>
    new RegExp(`\`[^\`]*(?<![\\w])${name.replaceAll('.', '\\.')}(?![\\w])[^\`]*\``).test(note)

  return content.changes
    .flatMap(({ version, notes }) =>
      notes
        .filter((note) => names.every((name) => mentioned(note, name)))
        .map((note) => `${version}: ${note}`),
    )
    .slice(0, 2)
}

function hint(content: TContent, ...tries: string[][]): { notes?: string[] } {
  for (const names of tries) {
    const notes = notesAbout(content, ...names)

    if (notes.length > 0) {
      return { notes }
    }
  }

  return {}
}

function checkTag(
  content: TContent,
  tag: string,
  part: TApiPart | TApiComponent,
  attributes: TAttribute[],
  line: number,
): TProblem[] {
  if (part.props === undefined || part.native === undefined) {
    return []
  }

  const native = new Set(content.api.nativeSets[part.native])
  const component = tag.split('.')[0] ?? tag

  return attributes.flatMap(({ name, value }): TProblem[] => {
    if (/^(data-|aria-)/.test(name) || name === 'key' || name === 'ref') {
      return []
    }

    const own = part.props?.find((prop) => prop.name === name)

    if (!own && !native.has(name)) {
      const takes = part.props?.map((prop) => prop.name).join(', ') ?? ''

      return [
        {
          line,
          message: `\`${tag}\` has no \`${name}\` prop. Its own props: ${takes || 'none'}.`,
          ...hint(content, [component, name], [name]),
        },
      ]
    }

    if (own?.values && value !== undefined && !own.values.includes(value)) {
      return [
        {
          line,
          message: `\`${name}="${value}"\` is not a value of \`${tag}\`. It takes: ${own.values.join(', ')}.`,
          ...hint(content, [component, value], [value]),
        },
      ]
    }

    return []
  })
}

export function checkCode(content: TContent, code: string): TProblem[] {
  const { api } = content
  const known = new Set(api.exports)
  const lineOf = (at: number) => code.slice(0, at).split('\n').length
  const imported = new Map<string, string>()
  const problems: TProblem[] = []
  const imports = /import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*['"]@rayscale\/frontier['"]/g

  for (const match of code.matchAll(imports)) {
    for (const item of (match[1] ?? '').split(',')) {
      const [name = '', alias] = item
        .trim()
        .replace(/^type\s+/, '')
        .split(/\s+as\s+/)

      if (!name) {
        continue
      }

      if (known.has(name)) {
        imported.set(alias ?? name, name)
      } else {
        problems.push({
          line: lineOf(match.index),
          message: `\`${name}\` is not exported by @rayscale/frontier.`,
          ...hint(content, [name]),
        })
      }
    }
  }

  for (const [local, name] of imported) {
    const component = api.components[name]

    if (!component) {
      continue
    }

    const escaped = local.replaceAll('$', '\\$')

    for (const match of code.matchAll(new RegExp(`<${escaped}((?:\\.\\w+)*)(?=[\\s/>])`, 'g'))) {
      const path = (match[1] ?? '').split('.').filter(Boolean)
      const tag = [name, ...path].join('.')
      const line = lineOf(match.index)
      const part = path[0] === undefined ? component : component.parts?.[path[0]]

      if (!part) {
        const parts = Object.keys(component.parts ?? {}).join(', ')

        problems.push({
          line,
          message: `\`${tag}\` does not exist. Parts of \`${name}\`: ${parts || 'none'}.`,
          ...hint(content, [name, `.${path[0] ?? ''}`], [`.${path[0] ?? ''}`], [name]),
        })
        continue
      }

      const attributes = readAttributes(code, match.index + match[0].length)
      problems.push(...checkTag(content, tag, part, attributes, line))
    }

    if (component.methods) {
      for (const match of code.matchAll(new RegExp(`(?<![\\w.])${escaped}\\.(\\w+)\\s*\\(`, 'g'))) {
        const method = match[1] ?? ''

        if (!component.methods.includes(method)) {
          problems.push({
            line: lineOf(match.index),
            message: `\`${name}.${method}\` does not exist. It has: ${component.methods.join(', ')}.`,
            ...hint(content, [`${name}.${method}`], [name, method]),
          })
        }
      }
    }
  }

  return problems.sort((a, b) => a.line - b.line)
}
