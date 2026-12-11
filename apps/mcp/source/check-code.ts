// Compares code with the API of the version this content describes. Nothing here names a
// particular change: what exists comes from the types, and the hints from the changelog.
import type { ApiComponent, ApiPart, Content } from './content.js'

export interface Problem {
  line: number
  message: string
  /** Release notes that mention what was not found. */
  notes?: string[]
}

interface Attribute {
  name: string
  /** The text of a plain string value. */
  value: string | undefined
}

/** The attributes of the tag that starts at `from`, which is just past its name. */
function readAttributes(code: string, from: number): Attribute[] {
  const attributes: Attribute[] = []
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
export function notesAbout(content: Content, ...names: string[]): string[] {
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

function hint(content: Content, ...tries: string[][]): { notes?: string[] } {
  for (const names of tries) {
    const notes = notesAbout(content, ...names)

    if (notes.length > 0) {
      return { notes }
    }
  }

  return {}
}

function checkTag(
  content: Content,
  tag: string,
  part: ApiPart | ApiComponent,
  attributes: Attribute[],
  line: number,
): Problem[] {
  if (part.props === undefined || part.native === undefined) {
    return []
  }

  const native = new Set(content.api.nativeSets[part.native])
  const component = tag.split('.')[0] ?? tag

  return attributes.flatMap(({ name, value }): Problem[] => {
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

export function checkCode(content: Content, code: string): Problem[] {
  const { api } = content
  const known = new Set(api.exports)
  const lineOf = (at: number) => code.slice(0, at).split('\n').length
  const imported = new Map<string, string>()
  const problems: Problem[] = []
  const imports = /import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*['"]@dotm4x\/ui['"]/g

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
          message: `\`${name}\` is not exported by @dotm4x/ui.`,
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

/** A way of writing code that works, but that the library already has a better answer for. */
export interface Advice {
  line: number
  message: string
  /** What to use instead, as far as @dotm4x/ui has it. */
  use?: string[]
}

const flexOrGrid =
  /(?:display\s*:\s*['"`]?(?:inline-)?(?:flex|grid)|flexDirection|gridTemplate|\bgap\s*:)/
const utilityLayout =
  /(?:^|[\s"'`])(?:flex|inline-flex|grid|gap-\d+|space-[xy]-\d+|items-center|justify-(?:between|center))(?=$|[\s"'`])/

/** Native elements that the library has a component for, in the order they are looked up. */
const native: [string, string[]][] = [
  ['button', ['Button']],
  ['input', ['Input', 'Checkbox', 'Switch', 'RadioGroup']],
  ['select', ['Select']],
  ['textarea', ['Textarea']],
  ['dialog', ['Dialog']],
  ['hr', ['Separator']],
  ['table', ['Table', 'DataTable']],
  ['progress', ['Progress']],
  ['details', ['Accordion', 'Collapsible']],
  ['kbd', ['Shortcut']],
  ['h1', ['Heading']],
  ['h2', ['Heading']],
  ['h3', ['Heading']],
  ['h4', ['Heading']],
  ['h5', ['Heading']],
  ['h6', ['Heading']],
  ['p', ['Paragraph', 'Text']],
]

/**
 * Practices of the library that code can follow or skip, read from its text: layout with the layout
 * components, the components instead of their native elements, tokens instead of fixed values, and
 * the parts people may not reach into. Only runs on code that imports @dotm4x/ui.
 */
export function adviceFor(content: Content, code: string): Advice[] {
  if (!/from\s*['"]@dotm4x\/ui['"]/.test(code)) {
    return []
  }

  const known = new Set(content.api.exports)
  const lineOf = (at: number) => code.slice(0, at).split('\n').length
  const advice: Advice[] = []
  const add = (at: number, message: string, use: string[] = []) => {
    advice.push({ line: lineOf(at), message, use: use.filter((name) => known.has(name)) })
  }

  // The tag a match is in, up to its `>`: attributes may hold `=>`, which a plain stop would cut.
  const tags =
    /<(div|section|article|nav|header|footer|main|aside|ul|ol|form|fieldset|span)\b((?:[^<>]|=>)*)>/g

  for (const match of code.matchAll(tags)) {
    const attributes = match[2] ?? ''
    const style = /style=\{\{([^}]*)\}\}/.exec(attributes)?.[1] ?? ''
    const className = /className=(?:"([^"]*)"|\{?['"`]([^'"`]*)['"`])/.exec(attributes)
    const classes = className?.[1] ?? className?.[2] ?? ''

    if (flexOrGrid.test(style) || utilityLayout.test(classes)) {
      add(
        match.index,
        `Arrange with the layout components, not a \`<${match[1] ?? 'div'}>\` styled with flex or grid.`,
        ['Stack', 'Inline', 'Grid', 'Center', 'Split', 'Spacer'],
      )
    }

    if (
      /(?:placeItems|alignItems)\s*:\s*['"]center['"][^}]*justifyContent\s*:\s*['"]center['"]/.test(
        style,
      )
    ) {
      add(match.index, 'Centring both ways is `Center`.', ['Center'])
    }

    if (/position\s*:\s*['"]sticky['"]/.test(style)) {
      add(match.index, 'A bar that holds while the page scrolls is `Sticky`.', ['Sticky'])
    }

    if (/aspectRatio\s*:/.test(style)) {
      add(match.index, 'Keeping a proportion is `AspectRatio`.', ['AspectRatio'])
    }
  }

  for (const [tag, use] of native) {
    for (const match of code.matchAll(new RegExp(`<${tag}(?=[\\s/>])`, 'g'))) {
      add(match.index, `Use the component, not the native \`<${tag}>\`.`, use)
    }
  }

  for (const match of code.matchAll(/<img\b((?:[^<>]|=>)*)>/g)) {
    if (!/\balt=/.test(match[1] ?? '')) {
      add(match.index, 'An image needs `alt`, empty when it is only decoration.')
    }
  }

  for (const match of code.matchAll(/#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl|hsla|oklch)\(/g)) {
    add(match.index, 'A fixed color: use a `--m4x-color-*` token, so themes and modes still work.')
  }

  for (const match of code.matchAll(/(?<![-\w])m4x-[a-z][\w-]*/g)) {
    add(match.index, 'Do not use the internal classes of a component. Change its look with tokens.')
  }

  for (const match of code.matchAll(/outline\s*:\s*['"]?(?:none|0)\b/g)) {
    add(match.index, 'Removing the focus outline leaves keyboard users lost. Keep the focus ring.')
  }

  for (const match of code.matchAll(
    /\b(?:margin|padding|border)(?:Left|Right)\b|textAlign\s*:\s*['"](?:left|right)['"]/g,
  )) {
    add(
      match.index,
      'Use logical properties (`marginInlineStart`, `textAlign: start`), for right-to-left.',
    )
  }

  return advice.sort((a, b) => a.line - b.line)
}
